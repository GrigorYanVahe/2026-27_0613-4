
import express from "express";
import path from "path";
import bcrypt from "bcrypt";
import session from "express-session";
import passport from "passport";
import passportLocal from "passport-local";

const app = express();
const PORT = process.env.PORT || 3000;

let users = [];

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.SESSION_SECRET || "my-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60,
        httpOnly: true
    }
}));

app.use(passport.initialize());
app.use(passport.session());

passport.use(new passportLocal.Strategy({
    usernameField: "email"
}, async (email, password, done) => {
    try {
        const user = users.find(user => user.email === email);

        if (!user) {
            return done(null, false, {
                message: "Incorrect email"
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.hashedPassword
        );

        if (!isPasswordCorrect) {
            return done(null, false, {
                message: "Incorrect password"
            });
        }

        return done(null, user);

    } catch (error) {
        return done(error);
    }
}));

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser((id, done) => {
    const user = users.find(user => user.id === id);
    done(null, user || false);
});

app.get("/login", checkNotAuthentication, (req, res) => {
    res.sendFile(path.resolve("views/login.html"));
});

app.get("/register", checkNotAuthentication, (req, res) => {
    res.sendFile(path.resolve("views/register.html"));
});

app.post("/register", async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).send("Fill in all fields");
        }

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            return res.send("User already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        users.push({
            id: `${Date.now()}_${Math.random()}`,
            name,
            email,
            hashedPassword
        });

        res.redirect("/login");

    } catch (error) {
        next(error);
    }
});

app.post("/login", passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login"
}));

app.use(checkAuthentication);

app.get("/", (req, res) => {
    res.sendFile(path.resolve("views/app.html"));
});

app.get("/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);

        req.session.destroy(() => {
            res.redirect("/login");
        });
    });
});

function checkAuthentication(req, res, next) {
    if (!req.isAuthenticated()) {
        return res.redirect("/login");
    }

    next();
}

function checkNotAuthentication(req, res, next) {
    if (req.isAuthenticated()) {
        return res.redirect("/");
    }

    next();
}

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).send("Internal Server Error");
});

app.listen(PORT, () => {
    console.log(`Server running: http://localhost:${PORT}`);
});
