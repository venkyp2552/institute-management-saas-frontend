# Institute Management SaaS

A comprehensive multi-tenant SaaS platform for schools, coaching centers, and training institutes to manage their daily academic operations digitally.

## Features

### Public Website
- Professional landing page with hero section
- Features showcase page
- Pricing plans (Basic/Pro)
- Contact page with form

### School Admin Dashboard
- **Dashboard Overview**: Key metrics and quick actions
- **Student Management**: Add, edit, and manage student records
- **Batch Management**: Create and organize classes/batches
- **Attendance Tracking**: Digital attendance marking with reports
- **Announcements**: Broadcast updates to students and batches
- **Academic Content**: Share assignments and study materials
- **School Profile**: Manage institute information and settings
- **Reports & Analytics**: Attendance trends and student insights

### Platform Admin Dashboard
- **Multi-tenant Management**: Oversee all registered schools
- **School Activation**: Approve and manage school subscriptions
- **Platform Analytics**: Monitor growth and usage metrics
- **User Management**: Handle platform-wide user operations

### Authentication & Security
- Secure email/password authentication via Supabase
- Row Level Security (RLS) for data isolation
- Multi-tenant architecture ensuring complete data separation
- Role-based access control (Platform Admin vs School Admin)

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, RLS)
- **UI Components**: Custom components with Lucide React icons
- **Styling**: Tailwind CSS with custom Institute theme
- **Deployment**: Vercel (Frontend), Supabase (Backend)

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Supabase account
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd institute-management-saas
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new Supabase project
   - Copy your project URL and anon key
   - Run the database schema from `database/schema.sql` in your Supabase SQL editor

4. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Update `.env.local` with your actual values:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Database Setup

The application uses Supabase with PostgreSQL. The complete schema is available in `database/schema.sql` and includes:

- **Multi-tenant tables**: Schools, school_admins, platform_admins
- **Academic tables**: Students, batches, attendance, announcements, academic_content
- **Row Level Security**: Ensures data isolation between schools
- **Indexes**: Optimized for performance
- **Triggers**: Automatic timestamp updates

### Key Tables
- `schools`: Institute/school information
- `school_admins`: Users who manage schools
- `students`: Student records with batch assignments
- `batches`: Classes/groups within schools
- `attendance`: Daily attendance tracking
- `announcements`: Communication system
- `academic_content`: Assignments and materials

## Project Structure

```
src/
├── app/
│   ├── (public)/           # Public pages (landing, features, pricing)
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # School admin dashboard
│   ├── platform-admin/    # Platform admin dashboard
│   └── layout.tsx         # Root layout
├── components/
│   ├── dashboard/         # Dashboard-specific components
│   ├── layout/           # Navigation and footer
│   ├── platform-admin/   # Platform admin components
│   └── ui/               # Reusable UI components
├── lib/
│   ├── supabase/         # Supabase client configuration
│   └── utils.ts          # Utility functions
└── middleware.ts         # Authentication middleware
```

## Authentication Flow

1. **School Registration**: Schools sign up with institute details
2. **Email Verification**: Users verify email before access
3. **Role Detection**: System determines if user is platform admin or school admin
4. **Dashboard Redirect**: Users redirected to appropriate dashboard
5. **Session Management**: Automatic session handling with middleware

## Multi-Tenancy

The application implements true multi-tenancy:
- Each school's data is completely isolated
- Row Level Security policies enforce data separation
- School admins can only access their own school's data
- Platform admins have read-only access to all schools

## Deployment

### Vercel Deployment
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables for Production
```env
NEXT_PUBLIC_SUPABASE_URL=your_production_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_production_service_role_key
```

## Development Phases

This project was built following a structured 6-phase approach:

- **Phase 0**: Public website and landing pages ✅
- **Phase 1**: Technical foundation and setup ✅
- **Phase 2**: Authentication and core architecture ✅
- **Phase 3**: School admin dashboard and core features ✅
- **Phase 4**: Communication and engagement features ✅
- **Phase 5**: Payment integration (Future)
- **Phase 6**: Advanced features and optimization (Future)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the GitHub repository
- Email: support@institutesaas.com

## Roadmap

### Upcoming Features
- Payment integration with Stripe/Razorpay
- Advanced reporting and analytics
- Parent portal access
- Mobile application
- Email/SMS notifications
- Fee management system
- Teacher portal
- Advanced academic features

---

Built with ❤️ for educational institutions worldwide.
