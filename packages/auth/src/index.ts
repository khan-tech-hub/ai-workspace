export interface AuthTokenPayload {
  sub: string;
  role: string;
  exp: number;
}

export const createTokenSubject = (userId: string) => `user:${userId}`;

export const isTokenExpired = (payload: AuthTokenPayload) =>
  payload.exp <= Math.floor(Date.now() / 1000);
