const mongoose = require("mongoose");
const { DB_URL, DB_NAME } = require("./config");

async function connectDB() {
    try {
        const conn = await mongoose.connect(`${DB_URL}/${DB_NAME}`);
        console.log("Database Connection Sucessfully: ", conn.connection.host);
        return true;
    } catch (error) {
        console.log("Error connect DB: ", error.message);
        return false;
    }
}

module.exports = { connectDB };