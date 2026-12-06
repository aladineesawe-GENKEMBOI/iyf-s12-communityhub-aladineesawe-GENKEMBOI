const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createPost,
  getPosts,
  deletePost,
} = require("../controller/postController");

router.get("/", getPosts);
router.post("/", protect, createPost);
router.delete("/:id", protect, deletePost);

module.exports = router;