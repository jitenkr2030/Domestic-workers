# Domestic Workers Placement Agency App - SPEC.md

## 1. Concept & Vision

A **Real-Time Domestic Workforce Marketplace** connecting verified domestic workers from Jharkhand/Bihar with employers in Delhi. The platform emphasizes trust through comprehensive verification systems, instant matching, and legal compliance—solving the key pain points that cause most agencies to fail: lack of verification, tracking, and real-time matching capabilities.

The app feels professional yet approachable—like a trusted friend helping families find reliable help while giving workers dignified employment opportunities.

## 2. Design Language

### Aesthetic Direction
Modern professional with warm, human-centric touches. Inspired by successful gig-economy platforms but with a distinctly Indian warmth—clean interfaces with subtle cultural touches.

### Color Palette
- **Primary**: #2563EB (Trust Blue - conveys reliability and professionalism)
- **Secondary**: #059669 (Success Green - verification, availability)
- **Accent**: #F59E0B (Warm Amber - warmth, human connection)
- **Background**: #F8FAFC (Soft Gray-White)
- **Surface**: #FFFFFF (Pure White cards)
- **Text Primary**: #1E293B (Dark Slate)
- **Text Secondary**: #64748B (Medium Slate)
- **Error**: #DC2626 (Alert Red)
- **Warning**: #D97706 (Caution Orange)

### Typography
- **Headings**: Inter (Google Font) - Bold, clean, highly readable
- **Body**: Inter - Regular weight for readability
- **Fallbacks**: system-ui, -apple-system, sans-serif

### Spatial System
- Base unit: 4px
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px
- Border radius: 8px (cards), 6px (buttons), 12px (modals)
- Shadows: Subtle, layered shadows for depth

### Motion Philosophy
- Subtle, purposeful animations (200-300ms ease-out)
- Page transitions: Smooth fade-in
- Micro-interactions: Button hover states, form focus states
- Loading states: Skeleton screens with shimmer effect
- No excessive animation—professionalism first

### Visual Assets
- Heroicons (SVG) for all icons
- Placeholder avatars for users (initials-based)
- Status badges with color coding
- Progress indicators for multi-step processes

## 3. Layout & Structure

### Overall Architecture
- **Navigation**: Responsive sidebar (desktop) / bottom nav (mobile)
- **Content Area**: Max-width container (1280px) with consistent padding
- **Page Types**: Dashboard views, list views, detail views, forms

### Page Structure

#### Public Pages
- Landing/Hero page with value proposition
- Login/Register flow
- About/Contact

#### Worker Dashboard
- Profile overview with verification status
- Job matches and suggestions
- Active applications
- Chat with clients
- Payment history

#### Client Dashboard
- Post new job requirement
- Browse/filter workers
- My posted jobs
- Chat with workers
- Payment management

#### Admin Dashboard
- Worker management (approve/reject)
- Client management
- Job matching overview
- Analytics & reporting
- Verification queue
- Complaint handling

### Responsive Strategy
- Mobile-first approach
- Breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl)
- Collapsible navigation on smaller screens
- Card grids that adapt from 1 to 3 columns

## 4. Features & Interactions

### Core Features

#### A. User Authentication & Roles
- **Register**: Email, phone, password with role selection (Worker/Client)
- **Login**: Email/password with remember me
- **Profile Setup**: Multi-step onboarding wizard
- **Role-based routing**: Different dashboards per role

#### B. Worker Profile System
- **Skills Selection**: Multi-select (Maid, Cook, Babysitter, Driver, Cleaner, Security)
- **Experience Level**: 0-2 years, 2-5 years, 5+ years
- **Location Preference**: Delhi NCR regions, preferred locality
- **Work Type**: Live-in / Live-out / Both
- **Availability Status**: Available (green), Busy (amber), Not Available (gray)
- **Hourly/Daily Rate**: Salary expectation input
- **Verification Badges**: KYC Verified, Police Verified, Trust Score

#### C. Client Job Posting
- **Job Requirements Form**:
  - Work type needed (Maid, Cook, etc.)
  - Salary range (min-max slider)
  - Location/Delhi area
  - Household size (1BHK, 2BHK, 3BHK, Villa)
  - Work timing preferences
  - Urgency level (Urgent/Normal)
  - Special requirements (pets, cooking preference)
- **Auto-match**: System suggests matching workers

#### D. Real-Time Matching Engine
- **Skill-based filtering**: Match job type to worker skills
- **Salary compatibility**: Worker rate within client budget
- **Location proximity**: Same/similar area matching
- **Availability status**: Only show available workers
- **Experience requirements**: Client preference vs worker experience
- **Real-time updates**: Instant notifications on matches

#### E. Application System
- **Worker applies**: One-click apply to jobs
- **Client reviews**: View worker profile, verification status
- **Accept/Reject**: Client decision with optional message
- **Status tracking**: Applied → Reviewed → Interview → Accepted/Rejected

#### F. Verification System
- **KYC Status**: Pending → In Review → Verified/Rejected
  - Aadhaar upload
  - Photo upload
  - Mobile OTP verification
- **Police Verification**: Pending → In Progress → Verified
  - Document upload
  - Expiry date tracking
- **Trust Score**: 1-5 stars based on completed jobs and ratings

#### G. In-App Communication
- **Worker ↔ Client Chat**: Real-time messaging
- **Admin Monitoring**: Can view chat logs (for disputes)
- **Quick Templates**: Pre-defined responses
- **Notification badges**: Unread message count

#### H. Payment & Commission
- **Placement Fee**: One-time fee on successful placement
- **Payment Status**: Pending → Paid → Completed
- **Invoice Generation**: Auto-generated receipts
- **Payment History**: Complete log for both parties

#### I. Admin Dashboard
- **Worker Management**: View all, approve/reject, edit
- **Client Management**: View all, manage accounts
- **Job Management**: View all postings, assist matching
- **Verification Queue**: Review submitted documents
- **Analytics**: Placements, revenue, active counts
- **Complaints**: Handle disputes

### Interaction Details

#### Button States
- Default: Solid fill
- Hover: Slight darken (opacity 90%)
- Active: Pressed effect (scale 0.98)
- Disabled: 50% opacity, no pointer events
- Loading: Spinner inside button, disabled state

#### Form Interactions
- Focus: Blue border ring (2px)
- Error: Red border, error message below
- Success: Green checkmark
- Validation: Real-time, on blur

#### Card Interactions
- Hover: Subtle shadow elevation
- Click: Navigate to detail
- Badge overlays: Status indicators

#### Loading States
- Skeleton screens for lists
- Spinner for actions
- Progress bar for uploads

### Edge Cases & Error Handling
- Empty states: Illustrated empty state with action prompt
- Network error: Retry button with error message
- Form validation: Inline errors, summary at top
- No results: Helpful message with suggestions
- Session expired: Redirect to login with message

## 5. Component Inventory

### Navigation Components
- **Sidebar**: Logo, nav items, user menu, role indicator
- **BottomNav**: Mobile navigation with 5 key items
- **Header**: Page title, breadcrumbs, actions

### Cards
- **WorkerCard**: Avatar, name, skills, rating, status, actions
- **JobCard**: Title, salary, location, posted time, applicant count
- **StatsCard**: Icon, value, label, trend indicator
- **ApplicationCard**: Worker/client info, status, actions

### Forms
- **Input**: Label, input, error, helper text
- **Select**: Dropdown with search
- **MultiSelect**: Tag-based selection
- **Slider**: Range selection (salary)
- **FileUpload**: Drag-drop zone, preview
- **Checkbox/Radio**: Styled selection controls

### Feedback
- **Toast**: Success/Error/Info notifications
- **Modal**: Confirmation dialogs, forms
- **Badge**: Status indicators
- **Tooltip**: Help text on hover
- **Progress**: Step indicator, progress bar

### Data Display
- **Table**: Sortable, paginated
- **List**: Virtual scrolling for large lists
- **Avatar**: Image with fallback to initials
- **Rating**: Star display with numeric value
- **StatusBadge**: Color-coded status

## 6. Technical Approach

### Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: React Context + useReducer for complex state
- **Database**: In-memory store (demo) / SQLite for persistence
- **API**: Next.js API Routes

### Data Model

#### User
```typescript
{
  id: string
  email: string
  password: string (hashed)
  role: 'worker' | 'client' | 'admin'
  phone: string
  createdAt: Date
}
```

#### WorkerProfile
```typescript
{
  id: string
  userId: string
  name: string
  photo: string
  skills: string[]
  experience: '0-2' | '2-5' | '5+'
  preferredLocation: string
  workType: 'live-in' | 'live-out' | 'both'
  hourlyRate: number
  availability: 'available' | 'busy' | 'unavailable'
  kycStatus: 'pending' | 'verified' | 'rejected'
  policeVerification: 'pending' | 'verified' | 'rejected'
  trustScore: number
  bio: string
}
```

#### ClientProfile
```typescript
{
  id: string
  userId: string
  name: string
  address: string
  preferredArea: string
}
```

#### Job
```typescript
{
  id: string
  clientId: string
  workType: string
  salaryMin: number
  salaryMax: number
  location: string
  householdSize: string
  workTiming: string
  urgency: 'urgent' | 'normal'
  specialRequirements: string
  status: 'open' | 'filled' | 'cancelled'
  createdAt: Date
}
```

#### Application
```typescript
{
  id: string
  jobId: string
  workerId: string
  status: 'applied' | 'reviewed' | 'interview' | 'accepted' | 'rejected'
  message: string
  createdAt: Date
}
```

#### Chat
```typescript
{
  id: string
  participants: [string, string]
  messages: Message[]
  createdAt: Date
}
```

#### Payment
```typescript
{
  id: string
  clientId: string
  workerId: string
  amount: number
  status: 'pending' | 'paid'
  createdAt: Date
}
```

### API Endpoints

#### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

#### Workers
- `GET /api/workers` - List all workers (with filters)
- `GET /api/workers/:id` - Get worker details
- `PUT /api/workers/:id` - Update worker profile
- `PUT /api/workers/:id/availability` - Update availability
- `PUT /api/workers/:id/verification` - Admin verification

#### Clients
- `GET /api/clients` - List all clients
- `GET /api/clients/:id` - Get client details

#### Jobs
- `GET /api/jobs` - List jobs (with filters)
- `POST /api/jobs` - Create new job
- `GET /api/jobs/:id` - Get job details
- `PUT /api/jobs/:id` - Update job
- `GET /api/jobs/match/:id` - Get matching workers

#### Applications
- `GET /api/applications` - List applications
- `POST /api/applications` - Apply to job
- `PUT /api/applications/:id` - Update application status

#### Chat
- `GET /api/chat` - Get user's chats
- `POST /api/chat` - Start new chat
- `GET /api/chat/:id` - Get chat messages
- `POST /api/chat/:id/messages` - Send message

#### Admin
- `GET /api/admin/analytics` - Get analytics data
- `GET /api/admin/pending-verifications` - Get pending verifications

### File Structure
```
/app
  /page.tsx (landing)
  /login/page.tsx
  /register/page.tsx
  /dashboard/
    /layout.tsx
    /page.tsx (role-based redirect)
    /worker/
      /page.tsx
      /jobs/page.tsx
      /profile/page.tsx
    /client/
      /page.tsx
      /post-job/page.tsx
      /workers/page.tsx
    /admin/
      /page.tsx
      /workers/page.tsx
      /clients/page.tsx
      /jobs/page.tsx
      /verifications/page.tsx
/components
  /ui (reusable primitives)
  /layout (navigation, etc.)
  /features (domain components)
/lib
  /store (data store)
  /utils (helpers)
/types
  /index.ts
```
