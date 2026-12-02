#!/usr/bin/env bash
# Run on the operator's Mac. SSH handles the password prompt on its controlling terminal.
set -euo pipefail

die() { echo "$*" >&2; exit 1; }
valid_ipv4() {
    local ip=$1 octet
    [[ $ip =~ ^([0-9]{1,3}\.){3}[0-9]{1,3}$ ]] || return 1
    local IFS=.
    for octet in $ip; do
        [[ $octet = 0 || $octet != 0* ]] && (( 10#$octet <= 255 )) || return 1
    done
}

(( $# <= 3 )) || die "Usage: bash $0 [proxy-ip [game-ip profile-ip]]"
proxy_ip=${1:-}
game_ip=${2:-}
profile_ip=${3:-}
settings_dir="${XDG_CONFIG_HOME:-$HOME/.config}/geoconflict"
clients_file="$settings_dir/telegram-proxy-clients"
if [[ -z $game_ip && -z $profile_ip && -f $clients_file ]]; then
    read -r game_ip profile_ip < "$clients_file"
fi
[[ -n $proxy_ip ]] || read -rp "IPv4 нового VPS: " proxy_ip
[[ -n $game_ip ]] || read -rp "Исходящий IPv4 Game Server: " game_ip
[[ -n $profile_ip ]] || read -rp "Исходящий IPv4 Profile Server: " profile_ip
for ip in "$proxy_ip" "$game_ip" "$profile_ip"; do
    valid_ipv4 "$ip" || die "Некорректный IPv4: $ip"
done
[[ $proxy_ip != "$game_ip" && $proxy_ip != "$profile_ip" ]] || die "Укажи отдельный VPS для прокси."

ssh -T "root@$proxy_ip" bash -s -- "$game_ip" "$profile_ip" <<'REMOTE'
set -euo pipefail
export LC_ALL=C DEBIAN_FRONTEND=noninteractive
die() { echo "$*" >&2; exit 1; }
. /etc/os-release
[[ $ID = ubuntu && -d /run/systemd/system ]] || die "Требуется Ubuntu с systemd."
exec 9>/run/lock/geoconflict-telegram-proxy.lock
flock -n 9 || die "Установка уже выполняется."
service=geoconflict-telegram-proxy.service
unit=/etc/systemd/system/$service
config=/etc/geoconflict-telegram-proxy.conf
marker='# Managed by setup-telegram-proxy.sh'
for file in "$unit" "$config"; do
    if [[ -e $file || -L $file ]]; then
        [[ -f $file && ! -L $file && $(head -1 "$file") = "$marker" ]] || die "Файл уже используется: $file"
    fi
done
listeners=$(ss -H -ltnp 'sport = :8888')
if [[ -n $listeners ]]; then
    pid=$(systemctl show "$service" --property=MainPID --value)
    [[ -f $unit && $pid != 0 && $listeners == *"pid=$pid,"* ]] || die "Порт 8888 уже занят."
fi
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
cat > "$work/config" <<CONF
$marker
Port 8888
Listen 0.0.0.0
Timeout 60
MaxClients 100
Syslog On
LogLevel Warning
Allow 127.0.0.1
Allow $1
Allow $2
ConnectPort 443
CONF
cat > "$work/unit" <<UNIT
$marker
[Unit]
Description=Geoconflict Telegram egress proxy
After=network.target

[Service]
ExecStart=/usr/bin/tinyproxy -d -c $config
DynamicUser=yes
NoNewPrivileges=yes
Restart=on-failure
RestartSec=3

[Install]
WantedBy=multi-user.target
UNIT
# Installing only the binary keeps the distribution's generic proxy service off this host.
if [[ ! -x /usr/bin/tinyproxy ]]; then
    apt-get update
    apt-get install -y --no-install-recommends tinyproxy-bin
fi
[[ -x /usr/bin/tinyproxy ]] || die "Не найден /usr/bin/tinyproxy."
# Existing installations keep their access policy; changing clients is a separate operation.
for item in config unit; do
    if [[ $item = config ]]; then dest=$config; else dest=$unit; fi
    if [[ -e $dest ]]; then
        cmp -s "$work/$item" "$dest" || die "Действующая конфигурация отличается: $dest"
    else
        install -m 0644 "$work/$item" "$dest.new"
        mv -T "$dest.new" "$dest"
    fi
done
systemctl daemon-reload
systemctl enable --now "$service"
if command -v ufw >/dev/null; then
    status=$(ufw status)
    if [[ $status = 'Status: active'* ]]; then
        for client in "$1" "$2"; do
            ufw allow from "$client" to any port 8888 proto tcp
        done
    fi
fi
code=$(curl -4 --noproxy '' --proxy http://127.0.0.1:8888 --retry 2 --retry-connrefused \
    --connect-timeout 4 --max-time 12 --silent --show-error --output /dev/null \
    --write-out '%{http_code}' https://api.telegram.org/)
[[ $code =~ ^[23][0-9]{2}$ ]] || die "Telegram через локальный прокси вернул HTTP $code."
echo "Прокси запущен. Telegram через него ответил HTTP $code."
REMOTE

umask 077
mkdir -p "$settings_dir"
saved=$(mktemp "$settings_dir/telegram-proxy-clients.XXXXXX")
trap 'rm -f -- "$saved"' EXIT
printf '%s %s\n' "$game_ip" "$profile_ip" > "$saved"
mv -f "$saved" "$clients_file"
