import { connectDB } from '@/lib/mongodb';
import Contact from '@/models/Contact';

export async function POST(req) {
  try {
    await connectDB();
    const { fullName, email, phone, destination, message, userId } = await req.json();

    if (!fullName || !email || !phone || !destination || !message) {
      return Response.json({ success: false, error: 'All fields are required' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json({ success: false, error: 'Invalid email address' }, { status: 400 });
    }

    const contact = await Contact.create({
      fullName,
      email,
      phone,
      destination,
      message,
      userId: userId || null,
    });

    return Response.json({ success: true, data: contact }, { status: 201 });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
