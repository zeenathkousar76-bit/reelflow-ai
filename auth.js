import { cookies } from 'next/headers';
import { createHash } from 'crypto';
export const token = () => createHash('sha256').update(`${process.env.APP_PASSWORD}:${process.env.SESSION_SECRET}`).digest('hex');
export async function isAuthed() { const c = await cookies(); return !!process.env.APP_PASSWORD && c.get('rf')?.value === token(); }
