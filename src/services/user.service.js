const db = require('../database/db');

const createUser = (nome, email) => {
  return new Promise((resolve, reject) => {
    const query = `INSERT INTO usuarios (nome, email) VALUES (?, ?)`;
    db.run(query, [nome, email], function (err) {
      if (err) return reject(err);
      resolve({ id: this.lastID, nome, email, status: 'ativo' });
    });
  });
};

const getAllUsers = () => {
  return new Promise((resolve, reject) => {
    db.all(`SELECT * FROM usuarios`, [], (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
};

const getUserById = (id) => {
  return new Promise((resolve, reject) => {
    db.get(`SELECT * FROM usuarios WHERE id = ?`, [id], (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });
};

const updateUser = (id, nome, status) => {
  return new Promise((resolve, reject) => {
    const query = `UPDATE usuarios SET nome = ?, status = ? WHERE id = ?`;
    db.run(query, [nome, status, id], function (err) {
      if (err) return reject(err);
      resolve(this.changes);
    });
  });
};

const deactivateUser = (id) => {
  return new Promise((resolve, reject) => {
    const query = `UPDATE usuarios SET status = 'inativo' WHERE id = ?`;
    db.run(query, [id], function (err) {
      if (err) return reject(err);
      resolve(this.changes);
    });
  });
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deactivateUser,
};