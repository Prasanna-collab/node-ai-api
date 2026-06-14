const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 1433,
    dialect: "mssql",
    logging: console.log,
    dialectOptions: {
      options: {
        trustServerCertificate: true,
        encrypt: false,
      },
    },
  },
);

module.exports = sequelize;
