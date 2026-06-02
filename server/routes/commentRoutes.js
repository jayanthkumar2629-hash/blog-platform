const express = require("express");
const router = express.Router();

const Comment = require("../models/Comment");
const Post = require("../models/Post");
const auth = require("../middleware/auth");

/* =========================
   ADD COMMENT
========================= */
router.post("/:postId", auth, async (req, res) => {
  try {
    const { text } = req.body;

    // check if post exists
    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const comment = new Comment({
      text,
      user: req.user.id,
      post: req.params.postId,
    });

    await comment.save();

    res.status(201).json({
      message: "Comment added",
      comment,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

/* =========================
   GET COMMENTS FOR POST
========================= */
router.get("/:postId", async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});
router.delete("/:commentId", auth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      });
    }

    if (comment.user.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Not allowed",
      });
    }

    await Comment.findByIdAndDelete(req.params.commentId);

    res.json({
      message: "Comment deleted successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
});

module.exports = router;