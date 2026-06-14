# Quick Start Guide

Get the AI & Robotics Workshop Landing Page running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- MongoDB running (local or cloud)
- Git installed

## 1. Install Dependencies

```bash
# Frontend dependencies
cd client
npm install

# Backend dependencies
cd ../server
npm install
```

## 2. Configure Environment

Create/verify `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/kidrove-workshop
NODE_ENV=development
```

## 3. Start Both Servers

**Terminal 1 - Backend**
```bash
cd server
npm run dev
```
✓ Should show: `✓ Server running on http://localhost:5000`

**Terminal 2 - Frontend**
```bash
cd client
npm run dev
```
✓ Should show: `➜  Local:   http://localhost:5173/`

## 4. Open in Browser

Visit: http://localhost:5173

## 5. Test the Registration Form

1. Fill in the form:
   - Name: "John Doe"
   - Email: "john@example.com"
   - Phone: "9876543210"

2. Click "Register Now"

3. Should see success message!

## Verification Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] MongoDB connected
- [ ] Form submits without errors
- [ ] Success message appears
- [ ] Data saved to MongoDB

## Troubleshooting

### "Cannot GET /api/enquiry"
- [ ] Backend not running?
- [ ] Check if port 5000 is in use

### "Connection refused"
- [ ] MongoDB not running?
- [ ] Check connection string in .env

### "CORS error"
- [ ] Restart both servers
- [ ] Check browser console for details

### "Form validation error"
- [ ] Check phone number format (10 digits)
- [ ] Check email format
- [ ] Check name length (minimum 2 characters)

## Build for Production

```bash
# Build frontend
cd client
npm run build

# Build backend
cd ../server
npm run build
```

## Next Steps

- Review DEPLOYMENT.md for production setup
- Check README.md for detailed documentation
- Explore the code structure
- Customize the workshop details in components

## Commands Reference

### Frontend
```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run linter
```

### Backend
```bash
npm run dev      # Start with ts-node
npm run build    # Compile TypeScript
npm start        # Run compiled version
npm run watch    # Watch and recompile
```

## Need Help?

1. Check error messages carefully
2. Look at browser console (Frontend)
3. Look at terminal output (Backend)
4. Review MongoDB connection
5. Verify port availability

---

**Happy coding! 🚀**
