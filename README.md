# FitZone Gym - Membership Management System

A complete Next.js gym membership management system with admin features, QR code payments, and automated reminders.

## Features

- **Public Pages**: Home, About, Contact, Training programs, Pricing
- **Authentication**: NextAuth with credentials (email/password)
- **Membership Plans**: Monthly, 3-month, 6-month, and Yearly plans
- **QR Code Payments**: Offline payment flow with QR codes
- **Admin Dashboard**: Payment management, expiry tracking, reminder system
- **Automated Reminders**: Email and Telegram notifications
- **User Dashboard**: Profile management, plan tracking, renewal

## Quick Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   ```bash
   cp .env.example .env.local
   ```
   Configure the following variables in `.env.local`:
   - `MONGODB_URI`: Your MongoDB connection string
   - `NEXTAUTH_SECRET`: Random secret for NextAuth
   - `JWT_SECRET`: Random secret for JWT tokens
   - `SMTP_*`: Email configuration (optional)
   - `TELEGRAM_*`: Telegram bot configuration (optional)

3. **Seed Database**
   ```bash
   npm run seed
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Login with Demo Accounts**
   - **Admin**: admin@gym.local / admin123
   - **User**: user@example.com / password123

6. **Production Build**
   ```bash
   npm run build
   npm start
   ```

## Environment Variables

### Required
- `MONGODB_URI`: MongoDB connection string
- `NEXTAUTH_SECRET`: Secret for NextAuth sessions
- `NEXTAUTH_URL`: Your app URL (http://localhost:3000 for development)
- `JWT_SECRET`: Secret for JWT tokens
- `SITE_URL`: Your app URL for links in emails

### Optional (Email Notifications)
- `SMTP_HOST`: SMTP server host
- `SMTP_PORT`: SMTP server port
- `SMTP_USER`: SMTP username
- `SMTP_PASS`: SMTP password

### Optional (Telegram Notifications)
- `TELEGRAM_BOT_TOKEN`: Telegram bot token
- `TELEGRAM_ADMIN_CHAT_ID`: Admin chat ID for notifications

## Directory Structure

```
├── app/                    # Next.js 13+ app directory
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── admin/             # Admin dashboard
│   ├── dashboard/         # User dashboard
│   └── pay/               # Payment pages
├── lib/                   # Utility functions
│   ├── models/            # MongoDB models
│   ├── auth.ts            # NextAuth configuration
│   ├── mongodb.ts         # Database connection
│   ├── email.ts           # Email utilities
│   └── telegram.ts        # Telegram utilities
├── scripts/               # Database and cron scripts
└── types/                 # TypeScript definitions
```

## Membership Plans

The system includes 4 pre-configured plans:
- **Monthly**: ₹1,000 (30 days)
- **3-Month**: ₹2,500 (90 days) - Most Popular
- **6-Month**: ₹4,500 (180 days)
- **Yearly**: ₹8,000 (365 days)

## Payment Flow

1. User selects a plan after logging in
2. System generates invoice with QR code
3. QR code contains link to payment confirmation page
4. User pays at gym desk or via UPI
5. User can mark as "I paid" for admin verification
6. Admin marks invoice as officially paid
7. Membership becomes active

## Admin Features

### Invoice Management
- View all invoices with filters (pending, paid, expired)
- Mark invoices as paid or cancelled
- Bulk actions for multiple invoices
- Search by name, phone, or invoice ID

### Expiry Tracking
- View members expiring in 0, 1, 2, or 7 days
- Send manual reminders via email or Telegram
- WhatsApp Web integration for manual messaging

### Automated Reminders
- Daily cron job checks for expiring memberships
- Sends email reminders to members
- Sends Telegram notifications to admins
- Creates alert records in database

## Cron Jobs & Reminders

### Local Development
Run manual expiry check:
```bash
npm run cron-run
```

### Production Setup

#### Option 1: External Cron Service
Use a service like cron-job.org to hit your cron endpoint:
```
GET https://yourdomain.com/api/cron/run
```

#### Option 2: Server Cron (if self-hosting)
Add to your server's crontab:
```bash
# Run daily at 9 AM
0 9 * * * curl https://yourdomain.com/api/cron/run
```

#### Option 3: Vercel Cron (Vercel Pro)
Create `vercel.json`:
```json
{
  "crons": [{
    "path": "/api/cron/run",
    "schedule": "0 9 * * *"
  }]
}
```

## Free vs Paid Integrations

### Free Features (Built-in)
- Email notifications via SMTP
- Telegram bot notifications
- WhatsApp Web manual messaging
- QR code generation
- Database reminders

### Paid SMS/WhatsApp APIs (Optional)
For automated SMS/WhatsApp, integrate services like:
- **Twilio**: Global SMS/WhatsApp API
- **MessageBird**: Multi-channel messaging
- **Gupshup**: WhatsApp Business API

To integrate paid providers, add credentials to `.env.local` and update the reminder functions in `/lib/email.ts` and `/lib/telegram.ts`.

## Database Models

### User
- Personal information (name, email, phone)
- Authentication (password hash)
- Role (user/admin)
- Optional Telegram ID

### Plan
- Membership details (name, duration, price)
- Benefits list

### Invoice
- Payment tracking (status, amounts, dates)
- Links to user and plan
- Unique invoice ID

### Alert
- Reminder tracking
- Links to invoice and user
- Status tracking

## Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Role-based access control
- Input validation and sanitization
- Protected API routes
- Session management

## Production Deployment

### Vercel (Recommended)
1. Connect your GitHub repository
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push

### Self-hosted
1. Build the application: `npm run build`
2. Set up MongoDB database
3. Configure environment variables
4. Set up cron job for reminders
5. Use PM2 or similar for process management

## Support & Maintenance

- Monitor database for performance
- Regularly backup MongoDB data
- Update dependencies for security
- Monitor email deliverability
- Check cron job execution logs

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational and commercial use. Customize as needed for your gym business.