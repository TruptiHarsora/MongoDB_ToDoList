const {app} = require("./app.js");
const {connectDB} = require("../config/DB.js");
const { PORT } = require("../config/config");

async function StartServer() {
    try {
        const res = await connectDB();
        if(res){
            app.listen(PORT, ()=>{
                console.log(`Server running on port: ${PORT}`);
            })
        }

    } catch (error) {
        console.log("error in Connection of DB ", error.message);
    }
}
StartServer();
