const mongoose = require('mongoose');

const galleryItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Введите название'],
      trim: true,
      maxlength: 100,
    },
    imageUrl: {
      type: String,
      required: [true, 'Введите URL изображения'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    category: {
      type: String,
      trim: true,
      default: 'Без категории',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('GalleryItem', galleryItemSchema);
