const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const config = require('./config/config');
const errorHandler = require('./middleware/errorHandler');

connectDB();

const app = express();

app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());

// Роуты
app.use('/api/items', require('./routes/itemRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/todos', require('./routes/todoRoutes'));
app.use('/api/gallery', require('./routes/galleryRoutes'));

app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`Сервер запущен на http://localhost:${config.port}`);
});
