import { connectDB } from '@/lib/mongodb';
import Contact from '@/models/Contact';
import { verifyToken } from '@/lib/jwt';
import { cookies } from 'next/headers';

async function authenticate() {
  const cookieStore = cookies();
  const token = cookieStore.get('admin_token')?.value;
  if (!token) return false;
  return !!verifyToken(token);
}

export async function GET() {
  try {
    const auth = await authenticate();
    if (!auth) return Response.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    await connectDB();
    const inquiries = await Contact.find({}).sort({ createdAt: -1 });
    return Response.json({ success: true, data: inquiries });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
