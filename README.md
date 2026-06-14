# AI & Robotics Workshop Landing Page

A full-stack web application for a professional workshop landing page with registration functionality. Built with React.js, TypeScript, Tailwind CSS, and Express.js with MongoDB.

## Features

### Frontend
- ✅ Responsive Hero Section with CTA button
- ✅ Workshop Details Section (age, duration, mode, fee, start date)
- ✅ 7 Comprehensive Learning Outcomes
- ✅ Interactive FAQ Section with collapsible items
- ✅ Registration Form with real-time validation
- ✅ Loading states and success/error notifications
- ✅ Tailwind CSS for modern styling
- ✅ TypeScript for type safety
- ✅ Smooth scroll navigation

### Backend
- ✅ Express.js REST API
- ✅ POST /api/enquiry endpoint
- ✅ Input validation with Joi
- ✅ MongoDB integration with Mongoose
- ✅ CORS support for frontend integration
- ✅ Error handling and logging
- ✅ TypeScript support

## Tech Stack

### Frontend
- **React 19.2** with TypeScript
- **Vite 8** for fast development
- **Tailwind CSS 4** for styling
- **Lucide React** for icons
- **Axios** for HTTP requests

### Backend
- **Express.js 5** with TypeScript
- **Mongoose 9** for MongoDB
- **Joi** for validation
- **Node.js 18+**

## Project Structure

```
Ai-Workshop/
├── client/                          # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Hero.tsx            # Hero section
│   │   │   ├── WorkshopDetails.tsx # Details cards
│   │   │   ├── LearningOutcomes.tsx # Outcomes list
│   │   │   ├── FAQ.tsx             # FAQ accordion
│   │   │   └── RegistrationForm.tsx # Form with validation
│   │   ├── App.tsx                 # Main App component
│   │   ├── App.css                 # Global styles
│   │   ├── index.css               # Tailwind directives
│   │   └── main.tsx                # Entry point
│   ├── package.json
│   ├── vite.config.ts              # Vite configuration with proxy
│   ├── tailwind.config.js           # Tailwind configuration
│   └── tsconfig.json               # TypeScript config
│
└── server/                          # Express backend
    ├── src/
    │   ├── models/
    │   │   └── Enquiry.ts          # MongoDB schema
    │   ├── routes/
    │   │   └── enquiry.ts          # API routes
    │   ├── middleware/
    │   │   └── validation.ts       # Request validation
    │   ├── app.ts                  # Express app setup
    │   └── index.ts                # Server entry point
    ├── package.json
    ├── tsconfig.json               # TypeScript config
    ├── .env.example                # Environment variables template
    └── dist/                        # Compiled JavaScript (generated)
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or Atlas)

### Installation

1. **Clone the repository**
```bash
cd Ai-Workshop
```

2. **Setup Frontend**
```bash
cd client
npm install
```

3. **Setup Backend**
```bash
cd ../server
npm install
```

### Configuration

1. **Backend Environment Variables**

Create `.env` in the server directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/kidrove-workshop
NODE_ENV=development
```

For MongoDB Atlas:
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/kidrove-workshop
NODE_ENV=development
```

## Running the Application

### Development Mode

**Terminal 1 - Start Backend Server**
```bash
cd server
npm run dev
```
Server will run on http://localhost:5000

**Terminal 2 - Start Frontend**
```bash
cd client
npm run dev
```
Frontend will run on http://localhost:5173

### Production Build

**Build Frontend**
```bash
cd client
npm run build
npm run preview
```

**Build Backend**
```bash
cd server
npm run build
npm start
```

## API Documentation

### Enquiry Endpoint

#### POST /api/enquiry
Submit a workshop registration enquiry.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210"
}
```

**Validation Rules:**
- Name: 2-100 characters, required
- Email: Valid email format, required
- Phone: 10 digits, required

**Success Response (201):**
```json
{
  "success": true,
  "message": "Thank you for your enquiry! We will contact you soon.",
  "data": {
    "id": "ObjectId",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "createdAt": "2026-07-15T10:30:00Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email address"
    }
  ]
}
```

### Health Check
- **GET /api/health** - Check if API is running

## Form Validation

The registration form includes comprehensive client-side validation:
- ✅ Real-time field validation
- ✅ Error messages for each field
- ✅ Email format validation
- ✅ Phone number format validation
- ✅ Name length validation
- ✅ Loading state during submission
- ✅ Success/error notifications

## Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables
4. Deploy automatically

### Backend (Render)
1. Push code to GitHub
2. Connect repository to Render
3. Set environment variables
4. Deploy automatically

## Bonus Features Implemented

✅ **TypeScript** - Full type safety across frontend and backend
✅ **Tailwind CSS** - Modern, responsive design
✅ **Form Validation** - Client-side and server-side validation
✅ **Loading States** - Visual feedback during submission
✅ **MongoDB Integration** - Persistent data storage
✅ **CORS** - Proper cross-origin configuration
✅ **Error Handling** - Comprehensive error messages
✅ **Icons** - Lucide React for beautiful icons
✅ **Responsive Design** - Mobile-first approach

## Code Quality

- ✅ Clean, readable code with proper comments
- ✅ Component-based architecture
- ✅ Type-safe implementation
- ✅ Separation of concerns
- ✅ Reusable components
- ✅ Proper error handling

## Testing

To test the application:

1. **Frontend**
   - Open http://localhost:5173
   - Fill registration form
   - Submit and verify success message

2. **Backend API**
   - Use curl or Postman
   - Test POST /api/enquiry endpoint
   - Verify MongoDB data

Example curl command:
```bash
curl -X POST http://localhost:5000/api/enquiry \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "9876543210"
  }'
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Fast load times with Vite
- Optimized production builds
- Lazy loading components
- CSS optimization with Tailwind
- Efficient API calls with Axios

## Security

- Input validation on both client and server
- CORS protection
- Environment variables for sensitive data
- MongoDB data validation
- No hardcoded secrets

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT License - feel free to use this project for any purpose.

## Support

For issues or questions:
1. Check the FAQ section
2. Review code comments
3. Check browser console for errors
4. Verify MongoDB connection

---

**Created for: Kidrove Workshop Landing Page Challenge**
**Workshop**: AI & Robotics Summer Workshop
**Duration**: 4 Weeks
**Target Age**: 8-14 Years
**Fee**: ₹2,999
**Start Date**: 15 July 2026
