const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/", (req, res) => {
  const {
    full_name,
    phone,
    email,
    event_type,
    event_date,
    venue,
  } = req.body;

  const sql = `
    INSERT INTO clients
    (full_name, phone, email, event_type, event_date, venue)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [full_name, phone, email, event_type, event_date, venue],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          message: "Database Error",
        });
      }

      res.status(201).json({
        message: "Client Added Successfully",
      });
    }
  );
});

router.get("/", (req, res) => {
  db.query(
    "SELECT * FROM clients",
    (err, results) => {
      if (err) {
        return res.status(500).json({
          message: "Database Error",
        });
      }

      res.json(results);
    }
  );
});

module.exports = router;