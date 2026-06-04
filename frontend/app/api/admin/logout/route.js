import { cookies } from 'next/headers';

export async function POST() {
  const cookieStore = cookies();
  cookieStore.delete('admin_token');
  return Response.json({ success: true });
}
