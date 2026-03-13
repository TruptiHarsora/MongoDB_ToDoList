require("dotenv").config();

module.exports = ({
    PORT:process.env.PORT || 1000,
    DB_URL:process.env.DB_URL,
    DB_NAME:process.env.DB_NAME,
    FRONTEND_ORIGIN:process.env.FRONTEND_ORIGIN || "http://localhost:5173"
})