import { connectDB } from '@/lib/mongodb';
import Destination from '@/models/Destination';

export async function DELETE(req, { params }) {
  try {
    await connectDB();
    const deleted = await Destination.findByIdAndDelete(params.id);
    if (!deleted) return Response.json({ success: false, error: 'Not found' }, { status: 404 });
    return Response.json({ success: true, message: 'Deleted successfully' });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
