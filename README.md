# 🎓 Learning Management System (LMS)

A modern, full-featured Learning Management System built with Next.js 14, Express, Prisma, and MySQL.

## 🚀 Features

### Core Functionality
- **User Authentication** - Email/password login with JWT + OAuth (Google & GitHub)
- **Course Management** - Browse and enroll in courses
- **Subject & Module Organization** - Hierarchical content structure
- **Lesson Player** - YouTube video integration with progress tracking
- **Progress Tracking** - Mark lessons complete and track course progress
- **Responsive Design** - Mobile-friendly UI with Tailwind CSS

### Tech Stack

#### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **State Management:** Zustand
- **HTTP Client:** Axios
- **Form Handling:** React Hook Form

#### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL
- **ORM:** Prisma
- **Authentication:** JWT + Passport.js (OAuth)
- **Validation:** express-validator

## 📁 Project Structure

```
lms/
├── backend/                    # Express Backend
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   └── seed.ts            # Sample data seeder
│   ├── src/
│   │   ├── config/
│   │   │   └── passport.ts    # OAuth configuration
│   │   ├── controllers/
│   │   │   ├── authController.ts
│   │   │   ├── courseController.ts
│   │   │   ├── lessonController.ts
│   │   │   ├── progressController.ts
│   │   │   └── subjectController.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts        # JWT authentication
│   │   │   └── errorHandler.ts
│   │   ├── routes/
│   │   │   ├── authRoutes.ts
│   │   │   ├── courseRoutes.ts
│   │   │   ├── lessonRoutes.ts
│   │   │   ├── progressRoutes.ts
│   │   │   └── subjectRoutes.ts
│   │   ├── utils/
│   │   ├── server.ts          # Entry point
│   │   └── types/
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/                   # Next.js Frontend
    ├── public/
    ├── src/
    │   ├── app/
    │   │   ├── (auth)/
    │   │   │   ├── login/
    │   │   │   │   └── page.tsx
    │   │   │   └── register/
    │   │   │       └── page.tsx
    │   │   ├── (dashboard)/
    │   │   │   ├── dashboard/
    │   │   │   │   └── page.tsx
    │   │   │   ├── subjects/
    │   │   │   │   └── [id]/
    │   │   │   │       └── page.tsx
    │   │   │   └── lesson/
    │   │   │       └── [id]/
    │   │   │           └── page.tsx
    │   │   ├── api/             # API routes (optional proxy)
    │   │   ├── globals.css
    │   │   ├── layout.tsx
    │   │   └── page.tsx
    │   ├── components/
    │   │   ├── ui/
    │   │   │   ├── Button.tsx
    │   │   │   ├── Card.tsx
    │   │   │   ├── ProgressBar.tsx
    │   │   │   └── VideoPlayer.tsx
    │   │   ├── layout/
    │   │   │   ├── Sidebar.tsx
    │   │   │   ├── Header.tsx
    │   │   │   └── DashboardLayout.tsx
    │   │   ├── dashboard/
    │   │   │   ├── CourseCard.tsx
    │   │   │   └── ContinueLearning.tsx
    │   │   ├── subjects/
    │   │   │   ├── SubjectList.tsx
    │   │   │   └── ModuleTree.tsx
    │   │   └── lesson/
    │   │       └── LessonPlayer.tsx
    │   ├── lib/
    │   │   ├── api.ts          # API client
    │   │   └── utils.ts
    │   ├── store/
    │   │   ├── authStore.ts
    │   │   ├── sidebarStore.ts
    │   │   └── progressStore.ts
    │   ├── types/
    │   │   └── index.ts
    │   └── middleware.ts       # Route protection
    ├── .env.local.example
    ├── next.config.js
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    └── tsconfig.json
```

## 🛠️ Setup Instructions

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MySQL** (v8.0+) - [Download](https://dev.mysql.com/downloads/)
- **Git** - [Download](https://git-scm.com/)

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd lms
```

### Step 2: Backend Setup

#### 2.1 Install Dependencies

```bash
cd backend
npm install
```

#### 2.2 Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```env
# Database
DATABASE_URL="mysql://root:your_password@localhost:3306/lms_db"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"
REFRESH_TOKEN_SECRET="your-refresh-token-secret-change-this"
REFRESH_TOKEN_EXPIRES_IN="30d"

# OAuth - Google
# Get these from: https://console.cloud.google.com/apis/credentials
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GOOGLE_CALLBACK_URL="http://localhost:5000/api/auth/google/callback"

# OAuth - GitHub
# Get these from: https://github.com/settings/developers
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"
GITHUB_CALLBACK_URL="http://localhost:5000/api/auth/github/callback"

# Frontend URL
FRONTEND_URL="http://localhost:3000"

# Server
PORT=5000
NODE_ENV="development"
```

#### 2.3 Create MySQL Database

```sql
CREATE DATABASE lms_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### 2.4 Run Prisma Migrations

```bash
npx prisma generate
npx prisma migrate dev --name init
```

#### 2.5 Seed the Database

```bash
npx prisma db seed
```

This creates sample courses, subjects, modules, lessons, and a test user.

#### 2.6 Start Backend Server

```bash
npm run dev
```

The backend will start on `http://localhost:5000`

### Step 3: Frontend Setup

#### 3.1 Open New Terminal and Install Dependencies

```bash
cd frontend
npm install
```

#### 3.2 Configure Environment Variables

Create a `.env.local` file:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_GOOGLE_OAUTH_URL=http://localhost:5000/api/auth/google
NEXT_PUBLIC_GITHUB_OAUTH_URL=http://localhost:5000/api/auth/github
```

#### 3.3 Start Development Server

```bash
npm run dev
```

The frontend will start on `http://localhost:3000`

## 🎯 Accessing the Application

### Test Credentials

After seeding the database, use these credentials to log in:

**Email/Password Login:**
- Email: `student@example.com`
- Password: `password123`

### OAuth Setup (Optional)

#### Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:5000/api/auth/google/callback`
6. Copy Client ID and Secret to backend `.env`

#### GitHub OAuth

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Create a new OAuth App
3. Set Authorization callback URL: `http://localhost:5000/api/auth/github/callback`
4. Copy Client ID and Client Secret to backend `.env`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user
- `GET /api/auth/google` - Google OAuth
- `GET /api/auth/github` - GitHub OAuth

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses/:id/enroll` - Enroll in course

### Subjects
- `GET /api/subjects/:id` - Get subject with modules
- `GET /api/subjects/:id/progress` - Get user progress

### Lessons
- `GET /api/lessons/:id` - Get lesson details
- `GET /api/lessons/:id/navigation` - Get prev/next lessons
- `POST /api/lessons/:id/complete` - Mark lesson complete

### Progress
- `GET /api/progress/course/:courseId` - Get course progress
- `GET /api/progress/continue` - Get continue learning lessons

## 🔧 Development Scripts

### Backend

```bash
# Development mode
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Database commands
npm run prisma:generate   # Generate Prisma client
npm run prisma:migrate    # Run migrations
npm run prisma:seed       # Seed database
npm run prisma:studio     # Open Prisma Studio GUI
```

### Frontend

```bash
# Development mode
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🎨 UI Components

### Available Components

#### UI Components
- `Button` - Multiple variants (primary, secondary, outline, ghost)
- `Card` - Reusable card component with header, content, footer
- `ProgressBar` - Animated progress indicator
- `VideoPlayer` - YouTube video embed player

#### Layout Components
- `Sidebar` - Collapsible navigation with course content
- `Header` - Top navigation bar with user menu
- `DashboardLayout` - Main layout wrapper

#### Feature Components
- `CourseCard` - Course display card with progress
- `ContinueLearning` - Recently accessed lessons
- `ModuleTree` - Accordion-style module list
- `LessonPlayer` - Video player with navigation

## 📊 Database Schema

The application uses the following main entities:

- **User** - Student/instructor accounts
- **Course** - Top-level course container
- **Subject** - Course sections
- **Module** - Subject subsections
- **Lesson** - Individual learning units
- **Enrollment** - User-course enrollment records
- **Progress** - Lesson completion tracking

## 🔐 Security Features

- JWT-based authentication
- httpOnly cookies for token storage
- Password hashing with bcrypt
- Protected API routes
- CORS configuration
- Input validation

## 🚀 Deployment

### Backend Deployment

1. Set `NODE_ENV=production`
2. Update database connection string
3. Use strong JWT secrets
4. Configure production CORS settings

### Frontend Deployment

1. Update `NEXT_PUBLIC_API_URL` to production API
2. Build the application: `npm run build`
3. Start: `npm start`

Recommended platforms:
- **Frontend:** Vercel, Netlify
- **Backend:** Railway, Render, Heroku
- **Database:** PlanetScale, Railway, AWS RDS

## 🐛 Troubleshooting

### Common Issues

**Database Connection Error:**
- Verify MySQL is running
- Check DATABASE_URL in `.env`
- Ensure database exists

**Prisma Client Errors:**
```bash
npx prisma generate
```

**Port Already in Use:**
```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change PORT in backend/.env
```

**OAuth Not Working:**
- Verify callback URLs match exactly
- Check Client ID and Secret
- Ensure OAuth APIs are enabled

## 📝 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Zustand Documentation](https://docs.pmnd.rs/zustand)

## 👥 Support

For issues or questions:
1. Check this README
2. Review error logs in `backend/logs/` or browser console
3. Verify environment variables are set correctly

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

---

**Built with ❤️ using Next.js, Express, Prisma, and MySQL**
