const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Введите имя'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Введите email'],
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Некорректный email'],
    },
    password: {
      type: String,
      required: [true, 'Введите пароль'],
      minlength: [6, 'Пароль минимум 6 символов'],
      select: false,
    },
  },
  { timestamps: true }
);

// Хешируем пароль перед сохранением
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Сравнение паролей
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
