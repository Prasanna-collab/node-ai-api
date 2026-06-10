const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("master", "sa", "Prasanna2@", {
  host: "localhost",
  port: 1433,
  dialect: "mssql",
  logging: console.log,
  dialectOptions: {
    options: {
      trustServerCertificate: true,
      encrypt: false,
    },
  },
});

module.exports = sequelize;
