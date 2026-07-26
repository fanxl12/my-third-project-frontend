export async function mockFetch<T>(
  data: T,
  delayMs: number,
  shouldReject = false,
  signal?: AbortSignal,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (shouldReject) {
        reject(new Error('Network timeout'))
      } else {
        resolve(data)
      }
    }, delayMs)

    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    })
  })
}
