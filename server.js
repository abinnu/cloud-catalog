const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// Vercel serves files from public/ through its CDN; express.static is for local runs.
if (!process.env.VERCEL) {
  app.use(express.static('public'));
}

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/api/services', (req, res) => {
  res.json([
    { serviceId: 'EC2', serviceName: 'Amazon Elastic Compute Cloud', category: 'IaaS', pricingModel: 'Pay-as-you-go per instance-hour' },
    { serviceId: 'Lambda', serviceName: 'AWS Lambda', category: 'PaaS', pricingModel: 'Pay per request and compute duration' },
    { serviceId: 'S3', serviceName: 'Amazon Simple Storage Service', category: 'IaaS', pricingModel: 'Pay for storage, requests, and data transfer' },
    { serviceId: 'Cloud Run', serviceName: 'Google Cloud Run', category: 'PaaS', pricingModel: 'Pay per request and allocated compute' }
  ]);
});

app.get('/api/status', (req, res) => {
  res.json({
    status: 'Operational',
    developer: 'Abinnu John Peter P',
    environment: 'Cloud PaaS'
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Cloud catalog listening on port ${PORT}`);
  });
}

module.exports = app;
