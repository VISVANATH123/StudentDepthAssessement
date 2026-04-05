# SLDAS Frontend - Setup Instructions

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API running on `http://localhost:5000`

## Installation

### 1. Navigate to Frontend Directory
```bash
cd frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create .env File (Optional)
Create a `.env` file in the frontend directory:

```
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start the Development Server
```bash
npm start
```

The frontend will open automatically on `http://localhost:3000`

## Available Scripts

### Development
```bash
npm start
```
Runs the app in development mode.

### Build
```bash
npm run build
```
Builds the app for production.

### Testing
```bash
npm test
```
Launches the test runner.

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Button.js
│   │   ├── Card.js
│   │   ├── Modal.js
│   │   ├── Loader.js
│   │   └── ProtectedRoute.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── layouts/
│   │   ├── Navbar.js
│   │   └── Sidebar.js
│   ├── pages/
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── AdminDashboard.js
│   │   ├── FacultyDashboard.js
│   │   ├── StudentDashboard.js
│   │   └── NotFound.js
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   │   └── constants.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
└── tailwind.config.js
```

## Features

### Authentication
- User registration and login
- JWT token management
- Automatic token refresh on 401
- Persistent login with localStorage

### Admin Panel
- User management (Create, Read, Update, Delete)
- Course management
- System analytics and statistics
- View all assessments and results

### Faculty Dashboard
- Create assessments with multiple questions
- Set cognitive levels for each question
- Manage assessment status (Draft, Published, Closed)
- View student submissions
- Grade submissions and provide feedback
- Automatic learning depth calculation

### Student Dashboard
- View available assessments
- Attempt assessments with timer
- Submit answers
- View results with detailed analysis
- Track learning depth progression
- Analysis by cognitive level
- Performance recommendations

### Analytics
- Cognitive level performance charts
- Progress over time visualization
- Class-wide performance distribution
- Individual learning depth scores
- Strength and weakness identification

## Key Components

### AuthContext
Global authentication state management with login, register, logout, and user session.

### ProtectedRoute
Role-based route protection ensuring unauthorized users cannot access restricted pages.

### API Service
Centralized API client with:
- Automatic token injection in headers
- Unified error handling
- Base URL configuration
- Organized API endpoints by role

## Styling

The application uses Tailwind CSS with custom configuration:

- **Primary Colors**: Blue (#3b82f6) and Purple (#8b5cf6)
- **Responsive**: Mobile-first design
- **Dark Mode**: Supported with class-based styling
- **Components**: Pre-built cards, buttons, modals, and loaders

## Development Tips

1. **State Management**: Use React Context API for global state
2. **API Calls**: Always use the api service from `/services/api.js`
3. **Error Handling**: Catch errors and display user-friendly messages
4. **Loading States**: Use the Loader component for async operations
5. **Responsive**: Test on mobile and desktop devices

## Demo Credentials

```
Admin:
Email: admin@sldas.com
Password: password123

Faculty:
Email: faculty@sldas.com
Password: password123

Student:
Email: student@sldas.com
Password: password123
```

## Troubleshooting

- **Blank Page**: Check console for errors, ensure backend is running
- **API Connection Failed**: Verify backend is on localhost:5000
- **Login Loop**: Clear localStorage and cache, try again
- **Components Not Rendering**: Check browser console for React errors
- **Styling Issues**: Ensure Tailwind is properly configured

## Building for Production

1. Update `REACT_APP_API_URL` to production backend URL
2. Build the app:
   ```bash
   npm run build
   ```
3. Deploy the `build/` folder to your hosting service
4. Configure your server to serve `index.html` for all routes (SPA routing)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lazy loading of components
- Optimized bundle with code splitting
- Image optimization
- Efficient state management
- Memoization of expensive components
