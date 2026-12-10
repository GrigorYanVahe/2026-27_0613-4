import express from "express"

let app = express()
app.use(express.static("public"))

app.get("/writerInfo", (req, res) =>{
    res.send({
        name: "Vahe",
        surname: "Grigoryan"
    })
})
app.get("/home", (req, res) => {
    res.redirect("/index.html")
})

app.listen(3001, "0.0.0.0")