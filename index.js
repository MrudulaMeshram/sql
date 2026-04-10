const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require('express');
const app = express();
const path = require("path");

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware (good practice)
app.use(express.urlencoded({ extended: true }));

// MySQL connection
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password: '940488Mru@22'
});

// Faker function (not used yet, but fine)
let getRandomUser = () => {
  return {
    id: faker.string.uuid(),
    username: faker.internet.username(),
    email: faker.internet.email(),
    password: faker.internet.password(),
  };
};

// Route
app.get("/", (req, res) => {
  let q = `SELECT COUNT(*) AS count FROM user`;

  connection.query(q, (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Database error");
    }

    res.render("home", { count: result[0].count });
  });
});

// Server
app.listen(8080, () => {
  console.log("Server is running on port 8080");
});