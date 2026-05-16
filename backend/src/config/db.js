const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true, //if  true and if all connections are busy then wait for new connection to be available,if false throw error
  connectionLimit: 10, //maximum number of connections in the pool
  queueLimit: 0 //maximum number of requests waiting for a connection,0 is unlimited
});

module.exports = pool;


/*
connectionLimit: 10 does NOT mean:

“Only 10 users can use the website.”

It means:

“At most 10 database connections can actively talk to MySQL at the exact same time.”*/