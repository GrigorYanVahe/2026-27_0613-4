import express from "express"
import path from "path"
import bcrypt from "bcrypt"
import session from "express-session"
import passport from "passport"
import passportLocal from "passport-local"

let users = []

const app = express()

app.use(express.json())
app.use(express.urlencoded({
    extended: true
}))
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}))

app.use(passport.initialize())
app.use(passport.session())

passport.use(new passportLocal.Strategy({
    usernameField: "email"
}, async (email, password, done)=>{
        const user = users.find((user) => user.email === email)

        if(user === undefined){
            return done(null, null, {
                message: "Incorrect email"
            })
        }

        if(await bcrypt.compare(password, user.hashedPassword)){
            return done(null, user)
        }

        done(null, null, {
                message: "Incorrect password"
            })
}));

passport.serializeUser((user, done) =>{
    done(null, user.id)
})
passport.deserializeUser((id, done) =>{
    done(null, users.find((user) => user.id === id))
})

app.get("/login", checkNotAuthentication, (req, res) => {
    res.sendFile(path.resolve("views/login.html"))
})
app.get("/register", checkNotAuthentication, (req, res) => {
    res.sendFile(path.resolve("views/register.html"))
})
app.post("/register", async (req, res) => {
    const { name, email, password } = req.body
    const hashedPassword = await bcrypt.hash(password, 10)
    console.log(hashedPassword);
    
    if (users.find(user => user.email === email)) {
        res.send("User already exist")
    } else {
        users.push({
            name, email, hashedPassword,
            id: `${Date.now()}_${Math.random()}`
        })
        res.redirect("/login")
    }
})

app.post("/login", passport.authenticate("local", {
    successRedirect: "/", 
    failureRedirect: "/login"
}))

app.use(checkAuthentication);
app.get("/", (req, res) =>{
    res.sendFile(path.resolve("views/app.html"))
})

app.get("/logout", (req, res) =>{
    req.logOut((err) => {
    if (err) return next(err);
    res.redirect("/login");
  });
})

function checkAuthentication(req, res, next){
    if(req.isAuthenticated() === false){
        return res.redirect("/login")
    }
    next();
}
function checkNotAuthentication(req, res, next){
    if(req.isAuthenticated() === true){
        return res.redirect("/")
    }
    next();
}
app.listen(process.env.PORT)