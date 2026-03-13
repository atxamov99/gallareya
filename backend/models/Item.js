const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Введите название'],
      trim: true,
      maxlength: [100, 'Не более 100 символов'],
    },
    description: {
      type: String,
      required: [true, 'Введите описание'],
      trim: true,
      maxlength: [500, 'Не более 500 символов'],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Item', itemSchema);
