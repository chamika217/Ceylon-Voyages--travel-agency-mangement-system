import { verifyToken } from '@/lib/jwt';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get('user_token')?.value;
    if (!token) return Response.json({ success: false, user: null });

    const decoded = verifyToken(token);
    if (!decoded) return Response.json({ success: false, user: null });

    return Response.json({ success: true, user: { id: decoded.id, fullName: decoded.fullName, email: decoded.email } });
  } catch {
    return Response.json({ success: false, user: null });
  }
}
