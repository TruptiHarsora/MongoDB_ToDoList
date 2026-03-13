const express = require("express");
const app = express();
const cors = require("cors");
const { FRONTEND_ORIGIN } = require("../config/config");
const todoRoutes = require("../routes/todo.routes.js");
app.use(cors({
    origin:FRONTEND_ORIGIN,
    credentials:true
}))
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use("/todos",todoRoutes)

app.get("/",(req, res)=>{
    res.json({
        sucess:true,
        message:"defalut page"
    })
});

module.exports = {app};
