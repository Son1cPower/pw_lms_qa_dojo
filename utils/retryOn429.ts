import { expect, type APIResponse } from '@playwright/test';

export async function retryOn429(send: () => Promise<APIResponse>, title: string) {
  let response = await send();
  await expect
    .poll(
      async () => {
        if (response.status() === 429) response = await send();
        return response.status();
      },
      { message: `${title} is throttled`, timeout: 15_000 },
    )
    .not.toBe(429);
  return response;
}
