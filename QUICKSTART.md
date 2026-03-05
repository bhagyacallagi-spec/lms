# 🚀 Quick Start Guide - LMS

## Installation & Setup (5 Minutes)

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Setup Database

**Option A: Using MySQL Server**

1. Create database:
```sql
CREATE DATABASE lms_db;
```

2. Update `.env` file with your MySQL credentials:
```env
DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/lms_db"
```

**Option B: Using SQLite (Easier for Testing)**

Change `schema.prisma`:
```prisma
datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}
```

Update `.env`:
```env
DATABASE_URL="file:./dev.db"
```

### Step 3: Run Migrations & Seed

```bash
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
```

### Step 4: Start Backend

```bash
npm run dev
```

Backend runs on: http://localhost:5000

### Step 5: Install Frontend Dependencies

Open new terminal:

```bash
cd frontend
npm install
```

### Step 6: Start Frontend

```bash
npm run dev
```

Frontend runs on: http://localhost:3000

## 🎉 You're Done!

### Login Credentials

```
Email: student@example.com
Password: password123
```

## 📝 What's Included

✅ **3 Sample Courses** with real content
✅ **Multiple Subjects** per course  
✅ **Modules & Lessons** organized hierarchically
✅ **YouTube Videos** embedded in lessons
✅ **Progress Tracking** system ready
✅ **User Authentication** working

## 🔧 Common Issues

**Port already in use?**
```bash
# Windows - Kill process on port
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Prisma errors?**
```bash
npx prisma generate
npx prisma migrate reset
```

**Module not found?**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Next Steps

1. **Explore Dashboard** - View all courses
2. **Click a Course** - See subjects and modules
3. **Watch a Lesson** - YouTube video player
4. **Mark Complete** - Track your progress
5. **Customize** - Add your own courses via Prisma Studio

```bash
npx prisma studio
```

## 🎨 Customization

### Add Your Own Course

Use Prisma Studio (visual database editor):

```bash
npx prisma studio
```

1. Click `Course` → Add entry
2. Add `Subject` linked to course
3. Add `Module` linked to subject
4. Add `Lesson` linked to module
5. Add YouTube URL to lesson

### Change Theme Colors

Edit `tailwind.config.js`:

```js
colors: {
  primary: {
    // Change these hex codes
    500: '#6366f1',
    600: '#4f46e5',
  }
}
```

## 📖 Full Documentation

See [README.md](./README.md) for complete documentation including:
- API endpoints
- OAuth setup
- Production deployment
- Architecture details

---

**Happy Learning! 🎓**
