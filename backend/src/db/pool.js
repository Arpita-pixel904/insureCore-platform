import pg from "pg";
import "dotenv/config";

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
});

export async function testDbConnection() {
  if (!process.env.DATABASE_URL) {
    console.warn("DATABASE_URL not set; skipping PostgreSQL connection check.");
    return false;
  }
  const client = await pool.connect();
  try {
    await client.query("SELECT 1");
    console.log("PostgreSQL connected successfully.");
    return true;
  } finally {
    client.release();
  }
}