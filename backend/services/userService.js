import { query } from '../config/database.js';

export async function createUser({ UName, UEmail, PhoneNumber, Password }) {
  await query(
    'INSERT INTO User (UName, UEmail, PhoneNumber, Password) VALUES (?, ?, ?, ?)',
    [UName, UEmail, PhoneNumber, Password]
  );
}

export async function findByUsername(UName) {
  const rows = await query(
    'SELECT UID, UName, UEmail, PhoneNumber, Password FROM User WHERE UName = ? LIMIT 1',
    [UName]
  );
  return rows[0] ?? null;
}
