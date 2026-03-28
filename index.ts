import express from "express";

const app = express();


// health check endpoint
app.get("/", (req : any, res: any) => {
    res.send("health check");
})

app.get("/cpu", (req : any, res: any) => {
    for(let i = 0;i < 1e9;i++)
    {
        Math.random();
    }

    res.send("Hello ji");
});


app.listen(3000);