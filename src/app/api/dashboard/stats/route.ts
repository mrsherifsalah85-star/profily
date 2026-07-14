import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const teacherId = new URL(request.url).searchParams.get('teacherId');
  if (!teacherId) return NextResponse.json({ error: 'Missing teacherId' }, { status: 400 });
  try {
    return NextResponse.json({
      stats: { total: 0, pending: 0, confirmed: 0, cancelled: 0 },
      recentOrders: []
    });
  } catch { return NextResponse.json({ error: 'Server error' }, { status: 500 }); }
}
