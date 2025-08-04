const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

router.post("/create", async (req, res) => {
  if (!req.session.user) return res.redirect("/login");
  await Post.create({
    title: req.body.title,
    content: req.body.content,
    author: req.session.user._id,
  });
  res.redirect("/dashboard");
});