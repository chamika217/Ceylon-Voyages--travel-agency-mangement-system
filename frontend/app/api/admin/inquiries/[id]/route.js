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

export async function DELETE(req, { params }) {
  try {
    const auth = await authenticate();
    if (!auth) return Response.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    await connectDB();
    const deleted = await Contact.findByIdAndDelete(params.id);
    if (!deleted) return Response.json({ success: false, error: 'Not found' }, { status: 404 });

    return Response.json({ success: true, message: 'Deleted successfully' });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
