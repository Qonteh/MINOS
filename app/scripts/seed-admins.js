const bcrypt = require('bcryptjs');
const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: '',
  database: 'mining_web'
});

async function seedAdmins() {
  // Hash passwords
  const eugene_pass = await bcrypt.hash('eugene051@', 10);
  const abdul_pass = await bcrypt.hash('Qontetina051@', 10);

  // Insert admins
  await pool.query(`
    INSERT INTO admin_users (username, email, password)
    VALUES 
      ('eugene', 'eugene@gmail.com', $1),
      ('abdulyusuph', 'abdulyusuph051@gmail.com', $2)
    ON CONFLICT (email) DO UPDATE SET password = EXCLUDED.password
  `, [eugene_pass, abdul_pass]);

  console.log('Admins created!');
  process.exit(0);
}

seedAdmins();