// 백엔드 CORS 설정 예시
// 이 파일은 참고용입니다. 실제 CORS 설정은 index.js에 이미 적용되어 있습니다.

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// CORS 설정 (개발 환경)
const corsOptions = {
  origin: function (origin, callback) {
    // 개발 환경에서는 모든 origin 허용
    if (process.env.NODE_ENV !== 'production') {
      return callback(null, true);
    }
    
    // 프로덕션 환경에서는 특정 origin만 허용
    const allowedOrigins = process.env.ALLOWED_ORIGINS 
      ? process.env.ALLOWED_ORIGINS.split(',') 
      : ['http://localhost:3000', 'http://localhost:5173'];
    
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('CORS 정책에 의해 허용되지 않은 origin입니다.'));
    }
  },
  credentials: true, // 쿠키/인증 정보 허용
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  exposedHeaders: ['Content-Type'],
  optionsSuccessStatus: 200,
  maxAge: 86400 // preflight 요청 캐시 시간 (24시간)
};

// CORS 미들웨어 적용
app.use(cors(corsOptions));

// OPTIONS 요청에 대한 명시적 처리 (preflight 요청)
app.options('*', cors(corsOptions));

// CORS 헤더를 명시적으로 추가하는 미들웨어
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', req.headers.origin || '*');
  res.header('Access-Control-Allow-Credentials', 'true');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS, PATCH');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  next();
});

app.use(express.json());

// CORS 에러 핸들링
app.use((err, req, res, next) => {
  if (err.message && err.message.includes('CORS')) {
    return res.status(403).json({ 
      error: 'CORS 오류',
      message: err.message,
      details: '백엔드 서버의 CORS 설정을 확인하세요.'
    });
  }
  next(err);
});

// 라우트 예시
app.get('/', (req, res) => {
  res.json({ 
    message: 'CORS가 활성화된 API 서버입니다.',
    cors: '활성화됨'
  });
});

app.listen(PORT, () => {
  console.log(`서버가 포트 ${PORT}에서 실행 중입니다.`);
  console.log(`CORS 설정: 활성화됨`);
});

module.exports = app;





