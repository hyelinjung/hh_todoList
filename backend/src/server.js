require('dotenv').config();
const app = require('./app');
const { pool } = require('./db');

const PORT = process.env.PORT || 4000;

// 서버 시작
const server = app.listen(PORT, () => {
  console.log(`
🚀 서버가 실행되었습니다!
📍 포트: ${PORT}
🌐 URL: http://localhost:${PORT}
📚 API 문서: http://localhost:${PORT}/
  `);
});

// 데이터베이스 연결 확인
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ 데이터베이스 연결 실패:', err.message);
    console.log('\n💡 다음 사항을 확인해주세요:');
    console.log('   1. PostgreSQL이 실행 중인지 확인');
    console.log('   2. .env 파일의 DB 설정이 올바른지 확인');
    console.log('   3. 데이터베이스 "todoapp"이 생성되어 있는지 확인');
  } else {
    console.log('✅ 데이터베이스 연결 성공:', res.rows[0].now);
  }
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM 신호를 받았습니다. 서버를 종료합니다...');
  server.close(() => {
    console.log('서버가 종료되었습니다.');
    pool.end(() => {
      console.log('데이터베이스 연결이 종료되었습니다.');
      process.exit(0);
    });
  });
});

process.on('SIGINT', () => {
  console.log('\nSIGINT 신호를 받았습니다. 서버를 종료합니다...');
  server.close(() => {
    console.log('서버가 종료되었습니다.');
    pool.end(() => {
      console.log('데이터베이스 연결이 종료되었습니다.');
      process.exit(0);
    });
  });
});

