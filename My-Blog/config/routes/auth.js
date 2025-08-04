const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");

// GET Register
router.get("/register", (req, res) => {
  res.render("register");
});

// POST Register
router.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  await User.create({ username, password: hash });
  res.redirect("/login");
});

// GET Login
router.get("/login", (req, res) => {
  res.render("login");
});

// POST Login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.redirect("/login");

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.redirect("/login");

  req.session.user = user;
  res.redirect("/dashboard");
});

// Logout
router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

// GET Home
router.get("/", (req, res) => {
  res.render("home");
});

// GET Dashboard
router.get("/dashboard", async (req, res) => {
  if (!req.session.user) return res.redirect("/login");
  res.render("dashboard");
});

module.exports = router;