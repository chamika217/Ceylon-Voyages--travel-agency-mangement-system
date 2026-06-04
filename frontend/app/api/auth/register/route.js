import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import { signToken } from '@/lib/jwt';
import { cookies } from 'next/headers';

export async function POST(req) {
  try {
    await connectDB();
    const { fullName, email, password } = await req.json();

    if (!fullName || !email || !password) {
      return Response.json({ success: false, error: 'All fields are required' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json({ success: false, error: 'Invalid email address' }, { status: 400 });
    }

    if (password.length < 6) {
      return Response.json({ success: false, error: 'Password must be at least 6 characters' }, { status: 400 });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return Response.json({ success: false, error: 'Email already registered' }, { status: 400 });
    }

    const user = await User.create({ fullName, email, password });

    const token = signToken({ id: user._id, fullName: user.fullName, email: user.email, role: 'user' });

    const cookieStore = cookies();
    cookieStore.set('user_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });

    return Response.json({ success: true, user: { fullName: user.fullName, email: user.email } });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
