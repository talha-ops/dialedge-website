# DialEdge Telecom Website

A modern, responsive landing page for DialEdge Telecom featuring VoIP and communication solutions.

## Features

- **Modern UI/UX**: Beautiful, responsive design with smooth animations
- **Multiple Sections**: Hero, Services, Industries, Features, Process, Impact, Testimonials, Team, CTA, and more
- **Contact & Pricing Forms**: Functional forms with backend integration
- **Email Integration**: Nodemailer setup for form submissions
- **React Router**: Multi-page navigation
- **React Icons**: Consistent icon library throughout

## Tech Stack

### Frontend
- React
- React Router DOM
- React Icons
- CSS3 with animations

### Backend
- Node.js
- Express
- Nodemailer
- CORS

## Project Structure

```
DialEdge/
├── landing-page/          # React frontend
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── sections/  # Individual section components
│   │   │   ├── ContactUs.jsx
│   │   │   ├── Pricing.jsx
│   │   │   └── landingpage.jsx
│   │   └── App.js
│   └── package.json
├── backend/               # Node.js backend
│   ├── server.js
│   ├── .env
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Git

### Frontend Setup

1. Navigate to the landing-page directory:
```bash
cd landing-page
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with your email configuration:
```env
PORT=5000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
ADMIN_EMAIL=your-email@gmail.com
```

**Note:** For Gmail, you need to generate an App Password:
1. Go to your Google Account settings
2. Enable 2-Step Verification
3. Generate an App Password for "Mail"
4. Use that password in `SMTP_PASS`

4. Start the backend server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

## Deployment

### Frontend
The React app can be built for production:
```bash
cd landing-page
npm run build
```

### Backend
The backend server can be deployed to platforms like:
- Heroku
- Railway
- DigitalOcean
- AWS

Make sure to set environment variables in your hosting platform.

## License

© 2025 DialEdge Telecom - All Rights Reserved

