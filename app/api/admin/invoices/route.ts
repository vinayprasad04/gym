import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Invoice from '@/lib/models/Invoice';
import User from '@/lib/models/User';
import Plan from '@/lib/models/Plan';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    await connectDB();

    let query: any = {};

    if (status && status !== 'all') {
      query.status = status;
    }

    const skip = (page - 1) * limit;

    const invoices = await Invoice.find(query)
      .populate('userId', 'name email phone')
      .populate('planId', 'name durationInDays')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    let filteredInvoices = invoices;

    if (search) {
      filteredInvoices = invoices.filter((invoice: any) =>
        invoice.invoiceId.toLowerCase().includes(search.toLowerCase()) ||
        invoice.userId.name.toLowerCase().includes(search.toLowerCase()) ||
        invoice.userId.phone.includes(search)
      );
    }

    const total = await Invoice.countDocuments(query);

    return NextResponse.json({
      invoices: filteredInvoices,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get invoices error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}