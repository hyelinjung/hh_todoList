const express = require('express');
const cors = require('cors');
const todoRoutes = require('./routes/todo');

const app = express();

// 미들웨어 설정
app.use(cors()); // CORS 허용 (프론트엔드와 통신을 위해)
app.use(express.json()); // JSON 파싱
app.use(express.urlencoded({ extended: true })); // URL 인코딩된 데이터 파싱

// 로깅 미들웨어 (개발용)
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// 라우트 설정
app.use('/api/todos', todoRoutes);

// 루트 경로
app.get('/', (req, res) => {
  res.json({
    message: 'Todo API 서버가 실행 중입니다.',
    endpoints: {
      'GET /api/todos': '모든 Todo 조회',
      'GET /api/todos/:id': '특정 Todo 조회',
      'POST /api/todos': 'Todo 생성',
      'PUT /api/todos/:id': 'Todo 수정',
      'DELETE /api/todos/:id': 'Todo 삭제',
    },
  });
});

// 404 핸들러
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: '요청한 경로를 찾을 수 없습니다.',
  });
});

// 에러 핸들러
app.use((err, req, res, next) => {
  console.error('에러 발생:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || '서버 내부 오류가 발생했습니다.',
  });
});

module.exports = app;

