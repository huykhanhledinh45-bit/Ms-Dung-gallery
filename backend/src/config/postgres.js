
const { Pool } = require("pg");

if (!process.env.DATABASE_URL) {
  throw new Error("Thiếu DATABASE_URL trong file .env");
}

const caCertificate = process.env.PGSSL_CA?.replace(/\\n/g, "\n").trim();

if (process.env.NODE_ENV === "production" && !caCertificate) {
  throw new Error("Thiếu PGSSL_CA để xác minh chứng chỉ PostgreSQL trong production.");
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: caCertificate
    ? { ca: caCertificate, rejectUnauthorized: true }
    : { rejectUnauthorized: false },
  max: 5,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000
});

module.exports = pool;
