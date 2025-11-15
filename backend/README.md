# DialEdge Backend Server

Backend server for DialEdge Telecom website with email functionality using Nodemailer.

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
# Server Configuration
PORT=5000

# SMTP Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Admin Email (where form submissions will be sent)
ADMIN_EMAIL=admin@dialedgetelecom.com
```

### 3. Gmail Setup (if using Gmail)

If you're using Gmail, you'll need to:

1. Enable 2-Step Verification on your Google Account
2. Generate an App Password:
   - Go to your Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
   - Use this app password as `SMTP_PASS` in your `.env` file

### 4. Other Email Providers

For other email providers (Outlook, Yahoo, etc.), update the SMTP settings accordingly:

**Outlook/Hotmail:**
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
```

**Yahoo:**
```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
```

### 5. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:5000` by default.

## API Endpoints

### POST /api/contact
Handles contact form submissions.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "contactNo": "+1234567890",
  "teamsId": "optional",
  "websiteUrl": "https://example.com",
  "companyName": "Example Corp"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Contact form submitted successfully. We will get back to you soon!"
}
```

### POST /api/pricing
Handles pricing form submissions.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "contactNo": "+1234567890",
  "websiteUrl": "https://example.com",
  "companyName": "Example Corp",
  "description": "I need pricing for...",
  "queryAbout": "GET A FREE QUOTE"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Pricing request submitted successfully. We will get back to you soon with a customized quote!"
}
```

### GET /api/health
Health check endpoint to verify server is running.

## Email Functionality

Both endpoints send two emails:
1. **Admin Email**: Sent to `ADMIN_EMAIL` with form submission details
2. **User Confirmation Email**: Sent to the user's email address confirming receipt

## Notes

- Make sure your frontend is configured to send requests to `http://localhost:5000` (or your configured PORT)
- The server uses CORS to allow requests from your React frontend
- All form fields are validated before sending emails

