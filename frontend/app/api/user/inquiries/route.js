import { connectDB } from '@/lib/mongodb';
import Contact from '@/models/Contact';
import { verifyToken } from '@/lib/jwt';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get('user_token')?.value;
    if (!token) return Response.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const decoded = verifyToken(token);
    if (!decoded) return Response.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    await connectDB();
    const inquiries = await Contact.find({ userId: decoded.id }).sort({ createdAt: -1 });
    return Response.json({ success: true, data: inquiries });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
