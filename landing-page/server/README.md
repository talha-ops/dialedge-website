# Dial Edge Backend Server

This is the backend server for handling contact form submissions.

## Setup Instructions

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. The server will run on `http://localhost:5000`

## API Endpoints

### POST /api/contact
Submit contact form data.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "contactNo": "+1 555-123-4567",
  "teamsId": "optional-teams-id",
  "websiteUrl": "https://www.example.com",
  "companyName": "Example Company"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Thank you for contacting us! We will get back to you soon."
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Error message here"
}
```

### GET /api/health
Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

## Next Steps

To integrate with a database or email service, modify the `/api/contact` endpoint in `server.js`:

1. **Database Integration**: Add your database connection and save form submissions
2. **Email Service**: Integrate with services like SendGrid, Mailgun, or Nodemailer
3. **Environment Variables**: Use `.env` file for sensitive configuration

## Example: Adding Email Functionality

```javascript
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  // Your email configuration
});

// In the contact endpoint:
await transporter.sendMail({
  from: email,
  to: 'info@dialedgetelecom.com',
  subject: 'New Contact Form Submission',
  html: `...`
});
```


