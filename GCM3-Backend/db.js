const sql = require("mssql");

const config = {
  user: "node_user",
    password: "12345",
    server: "DESKTOP-AT7UB85",
    database: "GCM3",
    options: {
      encrypt: true, 
      trustServerCertificate: true 
    }
};

module.exports = {
  sql, 
  config
};