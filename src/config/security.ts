import crypto from 'crypto';

let devEphemeralSecret: string | null = null;

/** Returns the validated JWT secret from environment; fails fast in production if missing or weak. */
export const getJwtSecret = (): string => {
  const configured = (process.env.JWT_SECRET || '').trim();
  if (configured.length >= 32) {
    return configured;
  }

  if (process.env.NODE_ENV === 'production') {
    throw new Error(
      '[Security] Fatal configuration error: JWT_SECRET environment variable must be set to at least 32 characters in production.'
    );
  }

  if (!devEphemeralSecret) {
    devEphemeralSecret = crypto.randomBytes(32).toString('hex');
    console.warn(
      '[Security] JWT_SECRET is missing or shorter than 32 chars in non-production mode; using an ephemeral per-process secret.'
    );
  }
  return devEphemeralSecret;
};

/** Validates required security environment configuration at server boot. */
export const validateSecurityEnv = (): void => {
  getJwtSecret();
};

const signScopedToken = (scope: string, identifier: string): string =>
  crypto
    .createHmac('sha256', getJwtSecret())
    .update(`${scope}:${identifier.trim()}`)
    .digest('hex');

const verifyScopedToken = (token: unknown, scope: string, identifier: string): boolean => {
  if (typeof token !== 'string' || !token.trim() || !identifier) return false;
  const expected = signScopedToken(scope, identifier);
  const actualBuf = Buffer.from(token.trim(), 'utf8');
  const expectedBuf = Buffer.from(expected, 'utf8');
  if (actualBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(actualBuf, expectedBuf);
};

export const generateOrderAccessToken = (orderNumber: string): string =>
  signScopedToken('order_access', orderNumber);

export const verifyOrderAccessToken = (token: unknown, orderNumber: string): boolean =>
  verifyScopedToken(token, 'order_access', orderNumber);

export const generateQuoteResponseToken = (requestNumber: string): string =>
  signScopedToken('quote_respond', requestNumber);

export const verifyQuoteResponseToken = (token: unknown, requestNumber: string): boolean =>
  verifyScopedToken(token, 'quote_respond', requestNumber);
