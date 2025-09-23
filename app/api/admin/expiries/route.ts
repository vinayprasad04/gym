import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Invoice from '@/lib/models/Invoice';
import dayjs from 'dayjs';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const today = dayjs().startOf('day');
    const tomorrow = today.add(1, 'day');
    const dayAfter = today.add(2, 'day');
    const weekLater = today.add(7, 'day');

    const expiries = {
      today: await Invoice.find({
        status: 'paid',
        expiresAt: {
          $gte: today.toDate(),
          $lt: tomorrow.toDate()
        }
      }).populate('userId', 'name email phone telegramId').populate('planId', 'name'),

      tomorrow: await Invoice.find({
        status: 'paid',
        expiresAt: {
          $gte: tomorrow.toDate(),
          $lt: dayAfter.toDate()
        }
      }).populate('userId', 'name email phone telegramId').populate('planId', 'name'),

      dayAfter: await Invoice.find({
        status: 'paid',
        expiresAt: {
          $gte: dayAfter.toDate(),
          $lt: dayAfter.add(1, 'day').toDate()
        }
      }).populate('userId', 'name email phone telegramId').populate('planId', 'name'),

      thisWeek: await Invoice.find({
        status: 'paid',
        expiresAt: {
          $gte: dayAfter.add(1, 'day').toDate(),
          $lt: weekLater.toDate()
        }
      }).populate('userId', 'name email phone telegramId').populate('planId', 'name')
    };

    return NextResponse.json(expiries);
  } catch (error) {
    console.error('Get expiries error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}