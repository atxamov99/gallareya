const express = require('express');
const router = express.Router();
const {
  getGalleryItems,
  getCategories,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} = require('../controllers/galleryController');

router.route('/').get(getGalleryItems).post(createGalleryItem);
router.route('/categories').get(getCategories);
router.route('/:id').put(updateGalleryItem).delete(deleteGalleryItem);

module.exports = router;
