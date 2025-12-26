const { User, Post } = require('../models');

// Create a user with posts
exports.createUserWithPosts = async (req, res) => {
  try {
    const { name, posts } = req.body;

    const user = await User.create(
      {
        name,
        Posts: posts
      },
      {
        include: [Post]
      }
    );

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user with all posts
exports.getUserWithPosts = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      include: Post
    });

    if (!user) {
      return res.status(404).send('User not found');
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};