const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Nodemailer configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER, // Your email
    pass: process.env.SMTP_PASS, // Your email password or app password
  },
});

// Verify transporter configuration
transporter.verify(function (error, success) {
  if (error) {
    console.log('SMTP Configuration Error:', error);
  } else {
    console.log('SMTP Server is ready to send emails');
  }
});

// Contact Us Form Endpoint
app.post('/api/contact', async (req, res) => {
  try {
    console.log('Contact form submission received:', req.body);
    const { firstName, lastName, email, contactNo, teamsId, websiteUrl, companyName } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !email || !contactNo || !websiteUrl || !companyName) {
      console.log('Validation failed - missing required fields');
      return res.status(400).json({ 
        success: false, 
        message: 'Please fill in all required fields' 
      });
    }

    // Email content for admin
    const adminMailOptions = {
      from: `"DialEdge Contact Form" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
      subject: `New Contact Form Submission from ${firstName} ${lastName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #640A0C; border-bottom: 2px solid #640A0C; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin-top: 20px;">
            <p><strong>Name:</strong> ${firstName} ${lastName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Contact Number:</strong> ${contactNo}</p>
            ${teamsId ? `<p><strong>Teams ID:</strong> ${teamsId}</p>` : ''}
            <p><strong>Website URL:</strong> <a href="${websiteUrl}" target="_blank">${websiteUrl}</a></p>
            <p><strong>Company Name:</strong> ${companyName}</p>
          </div>
          <p style="margin-top: 20px; color: #666; font-size: 12px;">
            This email was sent from the DialEdge Telecom contact form.
          </p>
        </div>
      `,
    };

    // Confirmation email to user
    const userMailOptions = {
      from: `"DialEdge Telecom" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'Thank you for contacting DialEdge Telecom',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #640A0C; border-bottom: 2px solid #640A0C; padding-bottom: 10px;">
            Thank You for Contacting Us!
          </h2>
          <p>Dear ${firstName} ${lastName},</p>
          <p>Thank you for reaching out to DialEdge Telecom. We have received your message and our team will get back to you within 24 hours.</p>
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Your Submission Details:</strong></p>
            <p><strong>Name:</strong> ${firstName} ${lastName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Contact Number:</strong> ${contactNo}</p>
            <p><strong>Company:</strong> ${companyName}</p>
          </div>
          <p>If you have any urgent questions, please feel free to contact us directly at:</p>
          <p><strong>Phone:</strong> +1 855-608-8058</p>
          <p><strong>Email:</strong> Info@dialedgetelecom.com</p>
          <p style="margin-top: 30px;">Best regards,<br><strong>DialEdge Telecom Team</strong></p>
        </div>
      `,
    };

    // Check if SMTP is configured
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS || process.env.SMTP_PASS === 'your-app-password-here') {
      console.warn('SMTP credentials not configured properly. Email sending will fail.');
      return res.status(500).json({ 
        success: false, 
        message: 'Email service is not configured. Please contact the administrator.' 
      });
    }

    // Send both emails
    console.log('Attempting to send emails...');
    await transporter.sendMail(adminMailOptions);
    console.log('Admin email sent successfully');
    await transporter.sendMail(userMailOptions);
    console.log('User confirmation email sent successfully');

    res.status(200).json({ 
      success: true, 
      message: 'Contact form submitted successfully. We will get back to you soon!' 
    });
  } catch (error) {
    console.error('Error sending contact email:', error);
    console.error('Error details:', error.message);
    console.error('Full error:', error);
    
    // Provide more specific error messages
    let errorMessage = 'Failed to send email. Please try again later.';
    if (error.code === 'EAUTH') {
      errorMessage = 'Email authentication failed. Please check SMTP credentials.';
    } else if (error.code === 'ECONNECTION') {
      errorMessage = 'Could not connect to email server. Please check your internet connection.';
    } else if (error.message) {
      errorMessage = error.message;
    }
    
    res.status(500).json({ 
      success: false, 
      message: errorMessage 
    });
  }
});

// Pricing Form Endpoint
app.post('/api/pricing', async (req, res) => {
  try {
    console.log('Pricing form submission received:', req.body);
    const { firstName, lastName, email, contactNo, websiteUrl, companyName, description, queryAbout } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !email || !contactNo || !websiteUrl || !companyName || !description || !queryAbout) {
      console.log('Validation failed - missing required fields');
      return res.status(400).json({ 
        success: false, 
        message: 'Please fill in all required fields' 
      });
    }

    // Email content for admin
    const adminMailOptions = {
      from: `"DialEdge Pricing Form" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
      subject: `New Pricing Request from ${firstName} ${lastName} - ${queryAbout}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #640A0C; border-bottom: 2px solid #640A0C; padding-bottom: 10px;">
            New Pricing Request
          </h2>
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin-top: 20px;">
            <p><strong>Query Type:</strong> <span style="background-color: #640A0C; color: white; padding: 4px 8px; border-radius: 4px;">${queryAbout}</span></p>
            <p><strong>Name:</strong> ${firstName} ${lastName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Contact Number:</strong> ${contactNo}</p>
            <p><strong>Website URL:</strong> <a href="${websiteUrl}" target="_blank">${websiteUrl}</a></p>
            <p><strong>Company Name:</strong> ${companyName}</p>
            <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #ddd;">
              <p><strong>Description/Requirements:</strong></p>
              <p style="background-color: white; padding: 15px; border-radius: 4px; border-left: 3px solid #640A0C;">
                ${description.replace(/\n/g, '<br>')}
              </p>
            </div>
          </div>
          <p style="margin-top: 20px; color: #666; font-size: 12px;">
            This email was sent from the DialEdge Telecom pricing form.
          </p>
        </div>
      `,
    };

    // Confirmation email to user
    const userMailOptions = {
      from: `"DialEdge Telecom" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'Thank you for your pricing request - DialEdge Telecom',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #640A0C; border-bottom: 2px solid #640A0C; padding-bottom: 10px;">
            Pricing Request Received
          </h2>
          <p>Dear ${firstName} ${lastName},</p>
          <p>Thank you for your interest in DialEdge Telecom's pricing options. We have received your request for <strong>${queryAbout}</strong> and our team will review it and get back to you within 24 hours with a customized quote.</p>
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Your Request Details:</strong></p>
            <p><strong>Query Type:</strong> ${queryAbout}</p>
            <p><strong>Name:</strong> ${firstName} ${lastName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Company:</strong> ${companyName}</p>
          </div>
          <p>Our team will carefully review your requirements and provide you with the best pricing solution tailored to your needs.</p>
          <p>If you have any urgent questions, please feel free to contact us directly at:</p>
          <p><strong>Phone:</strong> +1 855-608-8058</p>
          <p><strong>Email:</strong> Info@dialedgetelecom.com</p>
          <p style="margin-top: 30px;">Best regards,<br><strong>DialEdge Telecom Team</strong></p>
        </div>
      `,
    };

    // Check if SMTP is configured
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS || process.env.SMTP_PASS === 'your-app-password-here') {
      console.warn('SMTP credentials not configured properly. Email sending will fail.');
      return res.status(500).json({ 
        success: false, 
        message: 'Email service is not configured. Please contact the administrator.' 
      });
    }

    // Send both emails
    console.log('Attempting to send emails...');
    await transporter.sendMail(adminMailOptions);
    console.log('Admin email sent successfully');
    await transporter.sendMail(userMailOptions);
    console.log('User confirmation email sent successfully');

    res.status(200).json({ 
      success: true, 
      message: 'Pricing request submitted successfully. We will get back to you soon with a customized quote!' 
    });
  } catch (error) {
    console.error('Error sending pricing email:', error);
    console.error('Error details:', error.message);
    console.error('Full error:', error);
    
    // Provide more specific error messages
    let errorMessage = 'Failed to send email. Please try again later.';
    if (error.code === 'EAUTH') {
      errorMessage = 'Email authentication failed. Please check SMTP credentials.';
    } else if (error.code === 'ECONNECTION') {
      errorMessage = 'Could not connect to email server. Please check your internet connection.';
    } else if (error.message) {
      errorMessage = error.message;
    }
    
    res.status(500).json({ 
      success: false, 
      message: errorMessage 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    success: true, 
    message: 'DialEdge Backend Server is running',
    smtpConfigured: !!(process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_PASS !== 'your-app-password-here')
  });
});

// Test email endpoint
app.post('/api/test-email', async (req, res) => {
  try {
    // Check SMTP configuration
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS || process.env.SMTP_PASS === 'your-app-password-here') {
      return res.status(400).json({
        success: false,
        message: 'SMTP not configured. Please update .env file with your Gmail App Password.',
        config: {
          hasUser: !!process.env.SMTP_USER,
          hasPass: !!process.env.SMTP_PASS,
          passIsPlaceholder: process.env.SMTP_PASS === 'your-app-password-here'
        }
      });
    }

    const testMailOptions = {
      from: `"DialEdge Test" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
      subject: 'Test Email from DialEdge Backend',
      html: '<p>This is a test email. If you received this, your email configuration is working!</p>'
    };

    await transporter.sendMail(testMailOptions);
    res.status(200).json({
      success: true,
      message: 'Test email sent successfully!'
    });
  } catch (error) {
    console.error('Test email error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to send test email',
      errorCode: error.code,
      errorDetails: error.toString()
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

