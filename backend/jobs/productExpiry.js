const cron = require('node-cron');
const Product = require('../models/Product');

async function expireProducts() {
  const result = await Product.updateMany({ active: true, expiresAt: { $lte: new Date() } }, { active: false });
  if (result.modifiedCount) console.log(`Archived ${result.modifiedCount} expired product(s).`);
}

function startProductExpiryJob() {
  cron.schedule('0 2 * * *', () => expireProducts().catch((error) => console.error('Product expiry job failed:', error.message)));
}

module.exports = { expireProducts, startProductExpiryJob };
