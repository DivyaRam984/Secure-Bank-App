import mysql from 'mysql2/promise';

const parseDbUrl = (url) => {
  try {
    const u = new URL(url);
    const port = u.port || 3306;
    const sslMode = u.searchParams.get('ssl-mode') === 'REQUIRED';
    return {
      host: u.hostname,
      port: parseInt(port, 10),
      user: u.username,
      password: u.password,
      database: (u.pathname || '/').replace(/^\//, '') || 'defaultdb',
      ssl: sslMode ? { rejectUnauthorized: false } : undefined,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    };
  } catch (e) {
    throw new Error('Invalid DATABASE_URL: ' + e.message);
  }
};

let pool = null;

export async function getPool() {
  if (pool) return pool;
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is required');
  const config = parseDbUrl(url);
  pool = mysql.createPool(config);
  return pool;
}

/** Connect to MySQL and verify; call before using routes. */
export async function connect() {
  try {
    const p = await getPool();
    const conn = await p.getConnection();
    try {
      await conn.ping();
    } finally {
      conn.release();
    }
    console.log('MySQL connected');
  } catch (err) {
    console.error('MySQL connection failed:', err.message);
    throw new Error('Database connection failed. Check DATABASE_URL and network.');
  }
}

export async function query(sql, params = []) {
  const p = await getPool();
  const [rows] = await p.execute(sql, params);
  return rows;
}

export default { getPool, connect, query };
