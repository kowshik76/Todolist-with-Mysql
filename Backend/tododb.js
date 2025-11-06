const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const app = express();
require("dotenv").config();

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.log("error occured", err);
    return;
  }
  console.log("success");
});

app.use(cors());
app.use(bodyParser.json());
app.listen(3000, () => {
  console.log("server started");
});

app.get("/", (req, res) => {
  console.log("Root server");
  db.query(`select * from tododata`, (err, result) => {
    if (err) {
      console.log(err);
      return;
    }
    res.json(result);
  });
});

app.post("/additem", (req, res) => {
  console.log(req.body.text);
  db.query(
    `insert into tododata(Description) values ('${req.body.text}')`,
    (err) => {
      if (err) {
        console.log(err);
        return;
      }
      res.send("added succesfullly");
    }
  );
});
app.put("/update", (req, res) => {
  console.log(req.body);
  db.query(
    `update tododata set Description='${req.body.Description}' where ID=${req.body.ID}`,
    (err) => {
      if (err) {
        console.log(err);
        return;
      }
      res.send("updated succesfullly");
    }
  );
});
app.delete("/Delete", (req, res) => {
  console.log(req.body);
  db.query(`Delete from tododata where ID=${req.body.ID}`, (err) => {
    if (err) {
      console.log(err);
      return;
    }
    res.send("Deleted succesfullly");
  });
});
