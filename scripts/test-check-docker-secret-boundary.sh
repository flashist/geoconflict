#!/bin/bash
# Exercise the image gate with scratch images; no registry pull is needed.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
if ! command -v docker >/dev/null 2>&1 || ! docker info >/dev/null 2>&1; then
    echo "SKIP: Docker is not available — this test requires a running daemon."
    exit 0
fi

umask 077
WORK=$(mktemp -d)
IMAGE_IDS="$WORK/built-image-ids"
cleanup() {
    local rc=$? img
    if [ -f "$IMAGE_IDS" ]; then
        while IFS= read -r img; do
            docker image rm -f "$img" >/dev/null || rc=1
        done < "$IMAGE_IDS"
    fi
    rm -rf "$WORK" || rc=1
    exit "$rc"
}
trap cleanup EXIT
trap 'exit 129' HUP
trap 'exit 130' INT
trap 'exit 143' TERM
: > "$IMAGE_IDS"
export TMPDIR="$WORK"
REPO="$WORK/repo"
CONTEXTS="$WORK/contexts"
GATE="$REPO/scripts/check-docker-secret-boundary.sh"
mkdir -p "$REPO/scripts" "$CONTEXTS" "$WORK/shim"
# The gate derives its hash search root from its own path; a copy isolates it from the checkout.
cp "$ROOT_DIR/scripts/check-docker-secret-boundary.sh" "$GATE"
cp "$ROOT_DIR/.dockerignore" "$REPO/.dockerignore"
printf 'FROM scratch\n' > "$REPO/Dockerfile"
printf 'harmless content match fixture\n' > "$REPO/.env.fixture"

build_img() {
    local iid
    iid=$(docker build -q "$CONTEXTS/$1") || return 1
    [ -n "$iid" ] || return 1
    printf '%s\n' "$iid" >> "$IMAGE_IDS" || return 1
    printf '%s' "$iid"
}

pass=0
fail=0
# A nonzero exit alone could be an unrelated Docker or setup failure.
check_gate() {
    local desc=$1 status=$2 pattern=$3 out rc=0
    shift 3
    out=$(bash "$GATE" "$@" 2>&1) || rc=$?
    if { { [ "$status" = pass ] && [ "$rc" -eq 0 ]; } || { [ "$status" = reject ] && [ "$rc" -ne 0 ]; }; } &&
        grep -Eq "$pattern" <<< "$out"; then
        printf 'PASS: %s (exit %s)\n' "$desc" "$rc"
        pass=$((pass + 1))
    else
        printf 'FAIL: %s (exit %s)\n%s\n' "$desc" "$rc" "$out"
        fail=$((fail + 1))
    fi
}

mkdir -p "$CONTEXTS/clean" "$CONTEXTS/content" "$CONTEXTS/example" "$CONTEXTS/named"
printf 'ordinary text\n' > "$CONTEXTS/clean/safe.txt"
printf 'FROM scratch\nCOPY safe.txt /app/safe.txt\n' > "$CONTEXTS/clean/Dockerfile"
CLEAN_ID=$(build_img clean)
check_gate 'clean image' pass 'Per-layer byte scan passed:' --inspect-image "$CLEAN_ID"

cp "$REPO/.env.fixture" "$CONTEXTS/content/payload"
printf 'FROM scratch\nCOPY payload /opt/data/blob\n' > "$CONTEXTS/content/Dockerfile"
CONTENT_ID=$(build_img content)
# Only content diagnostics include a hash followed by the neutral path.
check_gate 'fixture bytes at /opt/data/blob' reject '^[[:space:]]*[[:xdigit:]]{64}[[:space:]]+\*?/opt/data/blob$' --inspect-image "$CONTENT_ID"

printf 'example text\n' > "$CONTEXTS/example/.env.example"
printf 'FROM scratch\nCOPY .env.example /app/.env.example\n' > "$CONTEXTS/example/Dockerfile"
EXAMPLE_ID=$(build_img example)
check_gate 'example file allowed' pass 'Per-layer byte scan passed:' --inspect-image "$EXAMPLE_ID"

printf 'different harmless text\n' > "$CONTEXTS/named/.env"
printf 'FROM scratch\nCOPY .env /app/.env\n' > "$CONTEXTS/named/Dockerfile"
NAMED_ID=$(build_img named)
check_gate 'secret filename alone' reject '^[[:space:]]+/app/\.env$' --inspect-image "$NAMED_ID"

check_gate 'failed save' reject 'Error: docker save failed' --inspect-image 'sha256:0000000000000000000000000000000000000000000000000000000000000000'

cat > "$WORK/shim/docker" <<'EOF'
#!/bin/bash
[ "$1" = save ] || exit 1
exec cat "$SAVE_TAR"
EOF
chmod +x "$WORK/shim/docker"
mkdir -p "$WORK/archive/blobs/sha256"
printf '\001not a tar' > "$WORK/archive/blobs/sha256/blob"
tar -cf "$WORK/bad.tar" -C "$WORK/archive" .
PATH="$WORK/shim:$PATH" SAVE_TAR="$WORK/bad.tar" check_gate 'unreadable blob' reject 'not readable as a tar and is not JSON metadata' --inspect-image fake:img
printf '{"schemaVersion":2,"layers":[]}' > "$WORK/archive/blobs/sha256/blob"
tar -cf "$WORK/zero.tar" -C "$WORK/archive" .
PATH="$WORK/shim:$PATH" SAVE_TAR="$WORK/zero.tar" check_gate 'zero layers' reject 'found no readable layer blobs' --inspect-image fake:img

printf 'FROM scratch\nCOPY . .\n' > "$WORK/Dockerfile.broad"
check_gate 'broad COPY warns without blocking clean image' pass 'Advisory \(WARN-ONLY' --inspect-image "$CLEAN_ID" --dockerfile "$WORK/Dockerfile.broad"

printf 'Passed: %s   Failed: %s\n' "$pass" "$fail"
[ "$fail" -eq 0 ]
