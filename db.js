const mysql = require("mysql2/promise");

const mySqlPool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "Sumeetms@123",
    database: "mess_management_system",
});

module.exports = mySqlPool;
 
