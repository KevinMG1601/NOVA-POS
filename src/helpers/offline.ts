export function fireWrite(promise: Promise<unknown>): void {
  promise.catch((err) => {
    console.error('[NOVA POS] Error sincronizando escritura:', err);
  });
}

export function isOnline(): boolean {
  return typeof navigator === 'undefined' ? true : navigator.onLine;
}
