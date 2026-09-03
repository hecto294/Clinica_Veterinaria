import jwt from 'jsonwebtoken';
import 'dotenv/config';

// 🔴 🔴 🔴 IMPORTANTE: Agrega este console.log para verificar que las variables existen
console.log('🔍 JWT_ACCESS_SECRET existe?', !!process.env.JWT_ACCESS_SECRET);
console.log('🔍 JWT_REFRESH_SECRET existe?', !!process.env.JWT_REFRESH_SECRET);

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET as string;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET as string;
const ACCESS_EXPIRES = process.env.JWT_ACCESS_EXPIRES || '15m';
const REFRESH_EXPIRES = process.env.JWT_REFRESH_EXPIRES || '7d';

// 🔴 🔴 🔴 Si no hay secretos, lanza un error claro
if (!ACCESS_SECRET || !REFRESH_SECRET) {
  console.error('❌ ERROR: JWT_ACCESS_SECRET o JWT_REFRESH_SECRET no están definidos en .env');
  process.exit(1);
}

export function signAccessToken(userId: string): string {
  return jwt.sign({ userId }, ACCESS_SECRET, { expiresIn: ACCESS_EXPIRES });
}

export function signRefreshToken(userId: string): string {
  return jwt.sign({ userId }, REFRESH_SECRET, { expiresIn: REFRESH_EXPIRES });
}

export function verifyAccessToken(token: string): { userId: string } {
  return jwt.verify(token, ACCESS_SECRET) as { userId: string };
}

export function verifyRefreshToken(token: string): { userId: string } {
  return jwt.verify(token, REFRESH_SECRET) as { userId: string };
}