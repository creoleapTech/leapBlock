const { dbRun, dbGet, dbAll } = require('../database');

class Session {
  static async create(userId, token, expiresAt) {
    const result = await dbRun(
      'INSERT INTO sessions (user_id, token, expires_at) VALUES (?, ?, ?)',
      [userId, token, expiresAt]
    );
    return result.id;
  }

  static async findByToken(token) {
    return dbGet('SELECT * FROM sessions WHERE token = ? AND expires_at > CURRENT_TIMESTAMP', [token]);
  }

  static async findByUserId(userId) {
    return dbAll('SELECT * FROM sessions WHERE user_id = ? AND expires_at > CURRENT_TIMESTAMP', [userId]);
  }

  static async revoke(token) {
    await dbRun('DELETE FROM sessions WHERE token = ?', [token]);
  }

  static async revokeAll(userId) {
    await dbRun('DELETE FROM sessions WHERE user_id = ?', [userId]);
  }

  static async cleanupExpired() {
    await dbRun('DELETE FROM sessions WHERE expires_at <= CURRENT_TIMESTAMP');
  }
}

module.exports = Session;
