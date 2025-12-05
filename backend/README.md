# Todo Backend API

Express + PostgreSQL 기반 Todo API 서버

## 설치 방법

```bash
npm install
```

## 환경 변수 설정

`.env` 파일을 생성하고 다음 내용을 입력하세요:

```
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password_here
DB_NAME=todoapp

PORT=4000
NODE_ENV=development
```

## 실행 방법

```bash
# 개발 모드 (nodemon 사용)
npm run dev

# 프로덕션 모드
npm start
```

## API 엔드포인트

- GET `/api/todos` - 전체 Todo 조회
- GET `/api/todos/:id` - 특정 Todo 조회
- POST `/api/todos` - Todo 생성
- PUT `/api/todos/:id` - Todo 수정
- DELETE `/api/todos/:id` - Todo 삭제

