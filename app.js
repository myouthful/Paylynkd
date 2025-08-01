// app.js
const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const monoWebhookRoutes = require('./routes/webhookRoutes');
const authRoutes = require('./routes/authRoutes');
const bankRoutes = require('./routes/bankRoutes');
const emandateRoutes= require('./routes/emandateRoutes')
const debitRoutes= require('./routes/debitRoutes')


const app = express();


app.use(helmet());
app.use(cors());
app.use(express.json({ verify: rawBodySaver }));
app.use(morgan('dev'));


const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100, 
});
app.use(limiter);


app.use('/api/webhooks/mono', monoWebhookRoutes);

// Our Routes
app.use('/api/auth', authRoutes);


// Mono routes
app.use('/api/fetchBank', bankRoutes);  // -- Fetch All Bank List
app.use('/api/linkAccount',emandateRoutes)
app.use('/api/transfer',debitRoutes);



function rawBodySaver(req, res, buf, encoding) {
  if (buf && buf.length) {
    req.rawBody = buf.toString(encoding || 'utf8');
  }
}


app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

module.exports = app;
