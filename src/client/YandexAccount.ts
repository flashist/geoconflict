// The SDK replaces its player before the next profile read. Invalidate
// account-scoped state synchronously, including during A → B → A switches.
let accountId: string | null = null;
let generation = 0;
const listeners = new Set<() => void>();

export function accountGeneration(): number {
  return generation;
}

export function onYandexAccountChanged(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function updateYandexAccount(id: string | null): void {
  if (id === accountId) return;
  accountId = id;
  generation += 1;
  for (const listener of listeners) listener();
}
