import Post from "../models/Post.js";
import User from "../models/User.js";

// @desc Create new post
export const createPost = async (req, res) => {
  try {
    const newPost = new Post({
      user: req.user.id,
      text: req.body.text,
      image: req.file?.path || null, // Cloudinary URL after uploadMiddleware
    });

    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete post
export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.user.toString() !== req.user.id)
      return res.status(401).json({ message: "Not authorized" });

    await post.deleteOne();
    res.json({ message: "Post deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Like a post
export const likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    // Remove from dislikes if already disliked
    post.dislikes = post.dislikes.filter(
      (userId) => userId.toString() !== req.user.id
    );

    // Add to likes if not already liked
    if (!post.likes.includes(req.user.id)) {
      post.likes.push(req.user.id);
    }

    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Dislike a post
export const dislikePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    // Remove from likes if already liked
    post.likes = post.likes.filter(
      (userId) => userId.toString() !== req.user.id
    );

    // Add to dislikes if not already disliked
    if (!post.dislikes.includes(req.user.id)) {
      post.dislikes.push(req.user.id);
    }

    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Share a post
export const sharePost = async (req, res) => {
  try {
    const originalPost = await Post.findById(req.params.id);

    if (!originalPost) return res.status(404).json({ message: "Post not found" });

    const sharedPost = new Post({
      user: req.user.id,
      text: originalPost.text,
      image: originalPost.image,
      sharedFrom: originalPost._id,
    });

    const savedSharedPost = await sharedPost.save();
    res.status(201).json(savedSharedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
