const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Ошибка сервера';

  // Mongoose неверный ObjectId
  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Неверный ID';
  }

  // Mongoose дубликат ключа
  if (err.code === 11000) {
    statusCode = 400;
    message = 'Такая запись уже существует';
  }

  // Mongoose ошибка валидации
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  }

  res.status(statusCode).json({ error: message });
};

module.exports = errorHandler;
