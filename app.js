const express = require('express');
const cors = require('cors');
const todosRouter = require('./routes/todos');

const app = express();

// CORS 설정: 프론트(5173) 허용 및 프리플라이트/자격 증명 옵션 포함
const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173'
];
app.use(cors({
  origin(origin, callback) {
    if (!origin) return callback(null, true); // 비브라우저/헬스체크 등 허용
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(null, false);
  },
  credentials: true,
  methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.options('*', cors());
app.use(express.json());

// 요청 로깅 (간단)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// 프론트는 /api 경로로 호출
app.use('/api', todosRouter);

// 헬스 체크 (DB 상태 포함)
app.get('/health', (req, res) => {
  const state = require('mongoose').connection.readyState; // 0:disconnected 1:connected 2:connecting 3:disconnecting
  res.json({ ok: true, dbState: state });
});

// 404 처리
app.use((req, res) => res.status(404).json({ error: 'Not Found' }));

// 에러 처리
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

module.exports = app;


