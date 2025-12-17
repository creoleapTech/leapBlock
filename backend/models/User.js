const { dbRun, dbGet, dbAll } = require('../database');
const bcrypt = require('bcrypt');

class User {
  static async create(username, email, password) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await dbRun(
      'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
      [username, email, hashedPassword]
    );
    return result.id;
  }

  static async findByUsername(username) {
    return dbGet('SELECT * FROM users WHERE username = ?', [username]);
  }

  static async findByEmail(email) {
    return dbGet('SELECT * FROM users WHERE email = ?', [email]);
  }

  static async findById(id) {
    return dbGet('SELECT * FROM users WHERE id = ?', [id]);
  }

  static async verifyPassword(storedPassword, plainPassword) {
    return bcrypt.compare(plainPassword, storedPassword);
  }

  static async update(id, username, email) {
    await dbRun(
      'UPDATE users SET username = ?, email = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [username, email, id]
    );
  }

  static async delete(id) {
    await dbRun('DELETE FROM users WHERE id = ?', [id]);
  }
}

module.exports = User;
