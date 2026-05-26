const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


// MUMBAI DATE/TIME
function getMumbaiTime() {
  const now = new Date();

  const date = now.toLocaleDateString("en-GB", {
    timeZone: "Asia/Kolkata",
  });

  const time = now.toLocaleTimeString("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return { date, time };
}


// CREATE FORM
app.post("/api/forms", (req, res) => {
  const { id, amount, plant } = req.body;

  const { date, time } = getMumbaiTime();

  let status = "Pending";
  let message = "";

  // BLOCK IF AMOUNT > 5000
  if (Number(amount) > 5000) {
    status = "Blocked";
    message =
      "No admin can approve amount greater than 5000";
  }

  db.run(
    `
    INSERT INTO forms
    (
      id,
      amount,
      plant,
      status,
      message,
      created_date,
      created_time,
      approved_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      id,
      amount,
      plant,
      status,
      message,
      date,
      time,
      null,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({
          success: false,
          error: err.message,
        });
      }

      res.json({
        success: true,
        message: "Form Submitted",
        form_id: this.lastID,
      });
    }
  );
});


// GET ALL FORMS
app.get("/api/forms", (req, res) => {
  db.all(
    `
    SELECT * FROM forms
    ORDER BY form_id DESC
    `,
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({
          success: false,
          error: err.message,
        });
      }

      res.json(rows);
    }
  );
});


// GET USER DATA
app.get("/api/forms/user/:id", (req, res) => {
  db.all(
    `
    SELECT * FROM forms
    WHERE id = ?
    ORDER BY form_id DESC
    `,
    [req.params.id],
    (err, rows) => {
      if (err) {
        return res.status(500).json({
          success: false,
          error: err.message,
        });
      }

      res.json(rows);
    }
  );
});


// UPDATE STATUS
app.put("/api/forms/:form_id", (req, res) => {
  const { status } = req.body;

  db.get(
    `
    SELECT * FROM forms
    WHERE form_id = ?
    `,
    [req.params.form_id],
    (err, row) => {
      if (err) {
        return res.status(500).json({
          success: false,
          error: err.message,
        });
      }

      if (!row) {
        return res.status(404).json({
          success: false,
          message: "Form not found",
        });
      }

      // BLOCK IF AMOUNT > 5000
      if (Number(row.amount) > 5000) {
        return res.json({
          success: false,
          message:
            "No admin can approve amount greater than 5000",
        });
      }

      const approvedAt = new Date().toLocaleString(
        "en-GB",
        {
          timeZone: "Asia/Kolkata",
        }
      );

      db.run(
        `
        UPDATE forms
        SET status = ?, approved_at = ?
        WHERE form_id = ?
        `,
        [status, approvedAt, req.params.form_id],
        (err) => {
          if (err) {
            return res.status(500).json({
              success: false,
              error: err.message,
            });
          }

          res.json({
            success: true,
            message: "Status Updated",
          });
        }
      );
    }
  );
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});