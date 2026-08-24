export const REQUEST_CODE_ACCEPTED_MESSAGE = 'If the address can receive email, a code is on its way.';

export function clientIp(headers: Headers) {
  return headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}
