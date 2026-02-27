import 'dotenv/config';
import app from './app.js';
import { connect } from './config/database.js';

const PORT = process.env.PORT || 3001;

async function start() {
  await connect();
  app.listen(PORT, () => {
    console.log(`Secure Bank API running on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start:', err.message);
  process.exit(1);
});
