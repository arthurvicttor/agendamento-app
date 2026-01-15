const db = require("../database/sqlite");

exports.create = ({ date, time, email }) => {
  return new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO appointments (date, time, email, status)
       VALUES (?, ?, ?, ?)`,
      [date, time, email, "pendente"],
      function (err) {
        if (err) reject(err);
        resolve(this.lastID);
      }
    );
  });
};

exports.findAll = () => {
  return new Promise((resolve, reject) => {
    db.all(`SELECT * FROM appointments`, (err, rows) => {
      if (err) reject(err);
      resolve(rows);
    });
  });
};

exports.updateStatus = (id, status) => {
  return new Promise((resolve, reject) => {
    db.run(
      `UPDATE appointments SET status = ? WHERE id = ?`,
      [status, id],
      (err) => {
        if (err) reject(err);
        resolve();
      }
    );
  });
};
