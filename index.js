require('dotenv').config();
const http = require('http');
const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/todos';

async function start() {
  try {
    // 민감한 연결 문자열 전체를 로그에 남기지 않음
    const maskedInfo = MONGODB_URI.startsWith('mongodb+srv://') ? 'mongodb+srv://<credentials>@<cluster>/<db>' : 'mongodb://<host>:<port>/<db>';
    console.log(`Connecting to MongoDB: ${maskedInfo}`);
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB connected');
    http.createServer(app).listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Startup error:', err);
    process.exit(1);
  }
}

start();


