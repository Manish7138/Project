# Mutual Fund Management System (MFMS)

This is my class project, built in the 5th semester., full-stack mutual fund management platform built with Next.js, Supabase, and TypeScript.

## Features

### For Investors
- **Portfolio Management**: Real-time portfolio tracking with interactive charts
- **Fund Explorer**: Browse and filter mutual funds by type, risk, and performance
- **Risk Assessment**: Personalized fund recommendations based on risk profile
- **Transaction Management**: Complete buy/sell transaction history
- **Performance Analytics**: Detailed gain/loss tracking and allocation analysis

### For Portfolio Managers
- **Fund Management**: Manage assigned mutual funds and holdings
- **Market Data**: Real-time stock prices and market analysis
- **Trade Execution**: Execute trades and manage fund allocations
- **Performance Tracking**: Monitor fund performance with Sharpe ratio, Alpha, and Beta

### For Administrators
- **User Management**: Manage user accounts and role assignments
- **Fund Oversight**: Create and manage mutual funds
- **System Reports**: Comprehensive AUM and transaction reports
- **Audit Logs**: Complete audit trail of all system activities

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account (already configured)

### Installation

1. Clone or download the project

2. The project is already connected to Supabase in the preview environment. All environment variables are configured.

3. Run the database setup scripts in order:
   - Execute `scripts/001_create_database_schema.sql`
   - Execute `scripts/002_row_level_security.sql`
   - Execute `scripts/003_functions_and_triggers.sql`
   - Execute `scripts/004_seed_sample_data.sql`

4. The application will automatically install dependencies when deployed.

### Running Locally

The application runs in the preview environment. To deploy to Vercel:

1. Click "Publish" in the top right
2. Connect your GitHub repository
3. Deploy to Vercel

## Database Schema

The system includes the following core tables:

- `profiles`: User profiles with role information
- `investor_profiles`: Extended investor data with risk assessment
- `mutual_funds`: Fund information and NAV data
- `investments`: User holdings in mutual funds
- `transactions`: Buy/sell transaction records
- `nav_history`: Historical NAV tracking
- `securities`: Market securities data
- `fund_holdings`: Fund portfolio composition
- `audit_logs`: System activity audit trail
- `fund_performance`: Performance metrics

## Security

- Row Level Security (RLS) enabled on all tables
- Role-based access control (RBAC)
- Secure authentication with Supabase
- Encrypted data transmission
- Comprehensive audit logging

## Default Test Accounts

After running the seed data, you can create test accounts:

1. Register with role selection:
   - Investor: For portfolio management
   - Portfolio Manager: For fund management
   - Admin: For system administration

## Features Implementation Status

✅ Complete Database Schema with RLS
✅ Authentication System (Login/Register/Logout)
✅ Investor Dashboard with Portfolio Analytics
✅ Fund Explorer with Search and Filters
✅ Risk Assessment Questionnaire
✅ Transaction History
✅ Fund Detail Pages with Investment
✅ Portfolio Manager Dashboard
✅ Market Data Viewer
✅ Fund Management Tools
✅ Admin Dashboard
✅ User Management
✅ Fund Management
✅ Audit Logs
✅ Real-time NAV Updates
✅ Performance Metrics (Sharpe, Alpha, Beta)
✅ Automated NAV Calculation
✅ Transaction Processing

## Performance Targets

- Supports 100+ concurrent users
- <2s response time for 95% of requests
- <3s portfolio computation
- Real-time data updates

## License

This project is created for educational and demonstration purposes.
