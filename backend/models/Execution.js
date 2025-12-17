const { dbRun, dbGet, dbAll } = require('../database');

class Execution {
  static async create(projectId, code, language) {
    const result = await dbRun(
      'INSERT INTO executions (project_id, code, language, status) VALUES (?, ?, ?, ?)',
      [projectId, code, language, 'pending']
    );
    return result.id;
  }

  static async updateStatus(id, status, output = null, error = null, executionTime = null) {
    await dbRun(
      'UPDATE executions SET status = ?, output = ?, error = ?, execution_time = ? WHERE id = ?',
      [status, output, error, executionTime, id]
    );
  }

  static async findById(id) {
    return dbGet('SELECT * FROM executions WHERE id = ?', [id]);
  }

  static async findByProjectId(projectId, limit = 50) {
    return dbAll(
      'SELECT * FROM executions WHERE project_id = ? ORDER BY created_at DESC LIMIT ?',
      [projectId, limit]
    );
  }

  static async delete(id) {
    await dbRun('DELETE FROM executions WHERE id = ?', [id]);
  }

  static async getStats(projectId) {
    return dbGet(
      `SELECT COUNT(*) as total, 
              SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as successful,
              SUM(CASE WHEN status = 'error' THEN 1 ELSE 0 END) as failed,
              AVG(execution_time) as avg_time
       FROM executions WHERE project_id = ?`,
      [projectId]
    );
  }
}

module.exports = Execution;
