const db = require('../config/database');

class UserService {
  static getAllUsers(callback) {
    db.query('SELECT * FROM users', callback);
  }

  static getUserById(id, callback) {
    db.query('SELECT * FROM users WHERE id = ?', [id], callback);
  }

  static createUser(data, callback) {
    db.query('INSERT INTO users SET ?', data, callback);
  }
}

module.exports = UserService;