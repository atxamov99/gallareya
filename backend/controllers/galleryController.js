const GalleryItem = require('../models/GalleryItem');

exports.getGalleryItems = async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = category && category !== 'all' ? { category } : {};
    const items = await GalleryItem.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) { next(err); }
};

exports.getCategories = async (req, res, next) => {
  try {
    const categories = await GalleryItem.distinct('category');
    res.json(categories);
  } catch (err) { next(err); }
};

exports.createGalleryItem = async (req, res, next) => {
  try {
    const item = await GalleryItem.create(req.body);
    res.status(201).json(item);
  } catch (err) { next(err); }
};

exports.updateGalleryItem = async (req, res, next) => {
  try {
    const item = await GalleryItem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ error: 'Не найдено' });
    res.json(item);
  } catch (err) { next(err); }
};

exports.deleteGalleryItem = async (req, res, next) => {
  try {
    const item = await GalleryItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Не найдено' });
    res.json({ success: true });
  } catch (err) { next(err); }
};
