const UserService = require('../services/user.service');

class UserController {
  static getAll(req, res) {
    UserService.getAllUsers((err, results) => {
      if (err) return res.status(500).send(err);
      res.json(results);
    });
  }

  static getById(req, res) {
    const id = req.params.id;

    UserService.getUserById(id, (err, results) => {
      if (err) return res.status(500).send(err);
      res.json(results);
    });
  }

  static create(req, res) {
    UserService.createUser(req.body, (err, result) => {
      if (err) return res.status(500).send(err);
      res.status(201).json(result);
    });
  }
}

module.exports = UserController;