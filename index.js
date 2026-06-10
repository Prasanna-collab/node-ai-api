const express = require("express");
const sequelize = require("./src/config/db");
const { createUser } = require("./src/controllers/User");

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.post("/createUsers", createUser);

sequelize
  .authenticate()
  .then(() => {
    console.log("Connection has been established successfully.");

    return sequelize.sync({ force: false });
  })
  .then(() => {
    console.log("Database synchronized");
  })
  .catch((error) => {
    console.error("Unable to connect to the database:", error);
  });

app.listen(port, () => {
  console.log(`AI Learning App listening on port ${port}`);
});
