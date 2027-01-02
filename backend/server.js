require("dotenv").config();
const express = require ("express");
const db = require("./config/db");
const  cors= require("cors");

const githubRoutes = require("./routes/gitHubRoutes");

const app = express();
const myPort=process.env.PORT || 8080;


app.use(cors(
    {
        origin : process.env.FRONTEND_URL
        ? process.env.FRONTEND_URL.split(",").map((u) => u.trim())
        : "http://localhost:5173",
    }
));
app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({status : "OK"});
});

app.use("/api/github", githubRoutes);


app.listen(myPort, ()=>{
    console.log(`Server is listening to the port ${myPort}`);
})