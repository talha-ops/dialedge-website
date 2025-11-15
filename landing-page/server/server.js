const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Contact form endpoint
app.post('/api/contact', (req, res) => {
  try {
    const { firstName, lastName, email, contactNo, teamsId, websiteUrl, companyName } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !email || !contactNo || !websiteUrl || !companyName) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please fill in all required fields' 
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please enter a valid email address' 
      });
    }

    // Here you would typically save to database or send email
    // For now, we'll just log the data and return success
    console.log('Contact Form Submission:', {
      firstName,
      lastName,
      email,
      contactNo,
      teamsId: teamsId || 'Not provided',
      websiteUrl,
      companyName,
      timestamp: new Date().toISOString()
    });

    // TODO: Add database storage or email sending logic here
    // Example: await saveToDatabase(formData);
    // Example: await sendEmail(formData);

    res.status(200).json({
      success: true,
      message: 'Thank you for contacting us! We will get back to you soon.'
    });
  } catch (error) {
    console.error('Error processing contact form:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while processing your request. Please try again later.'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


