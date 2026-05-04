# Domestic Workers Placement Agency Platform

A **Real-Time Domestic Workforce Marketplace** connecting verified domestic workers from Jharkhand/Bihar with employers in Delhi NCR. This platform emphasizes trust through comprehensive verification systems, instant matching, and legal compliance.

![Next.js](https://img.shields.io/badge/Next.js-16.2-black)
![React](https://img.shields.io/badge/React-19.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-cyan)

## Overview

This platform solves the key pain points that cause most placement agencies to fail: lack of verification, tracking, and real-time matching capabilities. It provides a professional yet approachable experience—like a trusted friend helping families find reliable help while giving workers dignified employment opportunities.

## Features

### 1. User Roles & Authentication
- **Worker Portal**: Profile management, job applications, messaging, payment tracking
- **Client Portal**: Post jobs, browse workers, manage applications, payments
- **Admin Dashboard**: Full platform management, verifications, analytics

### 2. Real-Time Matching System
- Smart algorithm matching workers to jobs based on:
  - Skills and expertise
  - Location preferences
  - Salary expectations
  - Availability status
  - Trust scores

### 3. Live Job Marketplace
- Real-time job postings with detailed requirements
- Filter by location, work type, timing, urgency
- Instant notifications for new matching jobs

### 4. Smart Worker Profiles
- Comprehensive profile with skills, experience, hourly rates
- Multiple work type preferences (live-in, live-out, both)
- Availability status management
- Bio and special skills

### 5. Client Requirements System
- Detailed job postings with requirements
- Household size and work timing
- Special requirements and preferences
- Urgency indicators

### 6. Verification & Safety System
- KYC (Know Your Customer) verification tracking
- Police verification status
- Trust score calculation
- Verification badge display

### 7. Legal & Compliance System
- Digital employment agreements
- E-signature functionality
- Contract management
- Movement tracking for relocated workers

### 8. Communication System
- In-app messaging
- Real-time chat interface
- Conversation management
- Message history

### 9. Payment & Commission System
- Transaction history
- Payment status tracking (pending, paid, failed)
- Revenue analytics
- Invoice generation

### 10. Admin Dashboard
- Complete platform oversight
- Worker and client management
- Job matching analytics
- Verification queue management
- Complaint handling

### 11. Real-Time Notifications
- Type-based notification categories
- Read/unread status
- Direct navigation to related content
- Mark all as read functionality

### 12. Geo & Location Features
- Location-based worker matching
- Preferred area selection
- Delhi NCR coverage (South Delhi, Gurgaon, Noida, etc.)

### 13. Analytics & Growth System
- Platform statistics dashboard
- Active worker/client counts
- Job placement metrics
- Revenue tracking

## Tech Stack

- **Frontend Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **State Management**: React Context API + In-memory Store
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/jitenkr2030/Domestic-workers.git
cd Domestic-workers
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@agency.com | admin123 |
| Worker | priya@worker.com | worker123 |
| Client | amit@client.com | client123 |

## Project Structure

```
domestic-workers-app/
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   ├── admin/
│   │   │   │   ├── agreements/
│   │   │   │   ├── clients/
│   │   │   │   ├── jobs/
│   │   │   │   ├── movements/
│   │   │   │   ├── payments/
│   │   │   │   ├── verifications/
│   │   │   │   └── workers/
│   │   │   ├── applications/
│   │   │   ├── job/[id]/
│   │   │   ├── jobs/
│   │   │   ├── messages/
│   │   │   ├── my-jobs/
│   │   │   ├── notifications/
│   │   │   ├── post-job/
│   │   │   ├── profile/
│   │   │   ├── worker/[id]/
│   │   │   ├── workers/
│   │   │   └── page.tsx
│   │   ├── login/
│   │   ├── register/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   └── sidebar.tsx
│   │   ├── features/
│   │   │   ├── job-card.tsx
│   │   │   └── worker-card.tsx
│   │   └── ui/
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── input.tsx
│   │       └── select.tsx
│   ├── lib/
│   │   ├── auth.tsx
│   │   ├── store.ts
│   │   └── utils.ts
│   └── types/
│       └── index.ts
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── SPEC.md
```

## Data Store Methods

### User Management
- `getUserByEmail(email)` - Find user by email
- `getUserById(id)` - Find user by ID
- `createUser(user)` - Create new user

### Worker Management
- `getWorkerProfiles()` - Get all workers
- `getWorkerProfileById(id)` - Get worker by ID
- `createWorkerProfile(profile)` - Create worker profile
- `updateWorkerProfile(id, updates)` - Update worker profile

### Job Management
- `getJobs()` - Get all jobs
- `getJobById(id)` - Get job by ID
- `getJobsByClientId(clientId)` - Get client's jobs
- `createJob(job)` - Create new job

### Matching System
- `getMatchingWorkersForJob(job)` - Find matching workers
- `getMatchingJobsForWorker(worker)` - Find matching jobs

### Notifications
- `getNotificationsByUserId(userId)` - Get user notifications
- `createNotification(notification)` - Create notification
- `markNotificationAsRead(id)` - Mark as read
- `markAllNotificationsAsRead(userId)` - Mark all as read

### Payments & Agreements
- `getPayments()` - Get all payments
- `getAgreements()` - Get all agreements
- `signAgreement(id, role)` - E-sign agreement

## Design System

### Colors
| Color | Hex | Usage |
|-------|-----|-------|
| Primary Blue | #2563EB | Trust, buttons, links |
| Success Green | #059669 | Verification, success states |
| Warm Amber | #F59E0B | Accents, highlights |
| Background | #F8FAFC | Page backgrounds |
| Surface | #FFFFFF | Cards, modals |
| Text Primary | #1E293B | Headings, body text |
| Text Secondary | #64748B | Labels, captions |
| Error Red | #DC2626 | Error states |
| Warning Orange | #D97706 | Warning states |

### Typography
- **Font Family**: Inter (Google Fonts)
- **Fallback**: system-ui, -apple-system, sans-serif
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

## Future Enhancements

- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Real-time WebSocket notifications
- [ ] Payment gateway integration (Razorpay)
- [ ] SMS/WhatsApp integration
- [ ] Mobile app (React Native)
- [ ] AI-powered matching recommendations
- [ ] Video verification for workers
- [ ] Insurance management

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is proprietary software. All rights reserved.

## Support

For support, email support@workforce-agency.com or create an issue in the repository.

---

Built with care for the domestic workers community in India.
