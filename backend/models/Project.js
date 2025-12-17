const { dbRun, dbGet, dbAll } = require('../database');

class Project {
  static async create(userId, name, description, language = 'python') {
    const result = await dbRun(
      'INSERT INTO projects (user_id, name, description, language) VALUES (?, ?, ?, ?)',
      [userId, name, description, language]
    );
    return result.id;
  }

  static async findById(id) {
    return dbGet('SELECT * FROM projects WHERE id = ?', [id]);
  }

  static async findByUserId(userId) {
    return dbAll('SELECT * FROM projects WHERE user_id = ? ORDER BY updated_at DESC', [userId]);
  }

  static async updateCode(id, code) {
    await dbRun(
      'UPDATE projects SET code = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [code, id]
    );
  }

  static async updateMetadata(id, name, description) {
    await dbRun(
      'UPDATE projects SET name = ?, description = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [name, description, id]
    );
  }

  static async delete(id) {
    await dbRun('DELETE FROM projects WHERE id = ?', [id]);
  }

  static async getFullProject(id) {
    return dbGet(
      'SELECT * FROM projects WHERE id = ?',
      [id]
    );
  }

  static async getAllProjects() {
    return dbAll('SELECT * FROM projects ORDER BY updated_at DESC');
  }
}

module.exports = Project;
