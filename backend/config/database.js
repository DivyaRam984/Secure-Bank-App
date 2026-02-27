import mysql from 'mysql2/promise';

const parseDbUrl = (url) => {
  try {
    const u = new URL(url);
    const auth = u.username && u.password ? `${u.username}:${u.password}` : '';
    const [user, password] = auth ? Buffer.from(auth, 'utf8').toString().split(':') : ['', ''];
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

export async function query(sql, params = []) {
  const p = await getPool();
  const [rows] = await p.execute(sql, params);
  return rows;
}

export default { getPool, query };
