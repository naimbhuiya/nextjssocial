// lib/db.js
import mysql from 'mysql2/promise';
import 'dotenv/config';
// import env from 'dotenv';
// env.config();
export const db = await mysql.createConnection({
  host: process.env.HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS ,
  database: process.env.DB,
});


