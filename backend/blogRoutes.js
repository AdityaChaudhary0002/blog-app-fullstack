const express = require('express');
const jwt = require('jsonwebtoken');
const Blog = require('./Blog'); // ✅ adjust path as needed
const User = require('./User');

const router = express.Router();

// ✅ Middleware to verify JWT
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided.' });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token.' });
    req.user = user;
    next();
  });
}

// ✅ Create blog (auth required)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required.' });
    }

    const blog = new Blog({
      title,
      content,
      author: req.user.userId,
    });

    await blog.save();
    res.status(201).json(blog);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// ✅ Get all blogs (public)
router.get('/', async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate('author', 'email')
      .sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// ✅ Get blog by ID (public)
router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate('author', 'email');
    if (!blog) return res.status(404).json({ message: 'Blog not found.' });
    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// ✅ Update blog (auth + author only)
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found.' });

    if (blog.author.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized.' });
    }

    const { title, content } = req.body;
    if (title) blog.title = title;
    if (content) blog.content = content;

    await blog.save();
    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// ✅ Delete blog (auth + author only)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found.' });

    if (blog.author.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized.' });
    }

    await blog.deleteOne();
    res.json({ message: 'Blog deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
