const Article = require('../models/Article');

const getArticles = async (req, res) => {
  try {
    const { category } = req.query;
    const query = category && category !== 'All' ? { category } : {};
    const articles = await Article.find(query).sort({ createdAt: -1 });
    res.json({ articles });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load articles.' });
  }
};

const getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: 'Article not found.' });
    }
    res.json({ article });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load article.' });
  }
};

module.exports = { getArticles, getArticleById };
