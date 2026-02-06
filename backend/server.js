const express = require('express');
const mongoose = require('mongoose');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const session = require('express-session');
const cors = require('cors');
const User = require('./models/User');

const app = express();

// 1. Database Connection (Ensure MongoDB is running!)
mongoose.connect('mongodb://127.0.0.1:27017/prodigyAuthDB');

// 2. Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Allow React (port 3000) to talk to this Server (port 5000)
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true 
}));

// 3. Session Setup
app.use(session({
    secret: "ProdigySecretKey123",
    resave: false,
    saveUninitialized: false
}));

// 4. Passport Configuration
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// --- ROUTES ---

// Login
app.post('/login', passport.authenticate('local'), (req, res) => {
    res.json({ success: true, user: req.user });
});

// Register
app.post('/register', async (req, res) => {
    try {
        const newUser = new User({ username: req.body.username });
        await User.register(newUser, req.body.password);
        passport.authenticate('local')(req, res, () => {
            res.json({ success: true, user: req.user });
        });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Logout
app.get('/logout', (req, res) => {
    req.logout((err) => {
        if (err) return res.json({ success: false });
        res.json({ success: true });
    });
});

// Get Current User (Session check)
app.get('/user', (req, res) => {
    if (req.isAuthenticated()) {
        res.json({ user: req.user });
    } else {
        res.json({ user: null });
    }
});

app.listen(5000, () => console.log("Backend Server running on port 5000"));