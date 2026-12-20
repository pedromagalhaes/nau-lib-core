export type SubscribeResult = { ok: true } | { ok: false; reason: 'invalid' | 'network' }

export interface SubscribeOptions {
  endpoint: string
}

// Mocked: requests never leave the browser.
export async function subscribe(
  email: string,
  options: SubscribeOptions,
): Promise<SubscribeResult> {
  void options.endpoint
  await new Promise((resolve) => setTimeout(resolve, 400))
  if (email.endsWith('@fail.example')) return { ok: false, reason: 'network' }
  return { ok: true }
}
