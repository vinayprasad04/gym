import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Invoice from '@/lib/models/Invoice';
import Plan from '@/lib/models/Plan';
import User from '@/lib/models/User';
import { generateInvoiceId, addDays } from '@/lib/utils';
import { sendEmail, getInvoiceEmailTemplate } from '@/lib/email';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { planId } = await req.json();

    if (!planId) {
      return NextResponse.json({ error: 'Plan ID required' }, { status: 400 });
    }

    await connectDB();

    const plan = await Plan.findById(planId);
    if (!plan) {
      return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
    }

    const user = await User.findById(session.user.id);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const invoiceId = generateInvoiceId();
    const expiresAt = addDays(new Date(), plan.durationInDays);

    const invoice = new Invoice({
      invoiceId,
      userId: session.user.id,
      planId,
      price: plan.price,
      status: 'pending',
      expiresAt
    });

    await invoice.save();

    // Send invoice email
    const emailTemplate = getInvoiceEmailTemplate(invoice, user, plan);
    await sendEmail(user.email, `Gym Membership Invoice #${invoiceId}`, emailTemplate);

    return NextResponse.json({
      invoice: {
        _id: invoice._id,
        invoiceId,
        price: plan.price,
        planName: plan.name,
        status: 'pending',
        createdAt: invoice.createdAt,
        expiresAt
      }
    });
  } catch (error) {
    console.error('Create invoice error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}