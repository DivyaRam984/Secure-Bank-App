import 'dotenv/config';
import { getPool } from '../config/database.js';

const createUserTable = `
CREATE TABLE IF NOT EXISTS User (
  UID INT AUTO_INCREMENT PRIMARY KEY,
  UName VARCHAR(255) NOT NULL UNIQUE,
  UEmail VARCHAR(255) NOT NULL,
  PhoneNumber VARCHAR(50) NOT NULL,
  Password VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

async function init() {
  try {
    const pool = await getPool();
    await pool.execute(createUserTable);
    console.log('User table ready.');
  } catch (err) {
    console.error('Init DB failed:', err.message);
    process.exit(1);
  }
  process.exit(0);
}

init();
