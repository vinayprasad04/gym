import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Plan from '@/lib/models/Plan';

// Run on every request; never pre-render this route at build time.
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();

    const plans = await Plan.find().sort({ price: 1 });

    return NextResponse.json(plans);
  } catch (error) {
    console.error('Get plans error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}