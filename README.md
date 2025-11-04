# Todo Backend

Todo 애플리케이션을 위한 백엔드 API 서버입니다.

## 기술 스택

- Node.js
- Express.js
- MongoDB (Mongoose)
- CORS (활성화됨)
- dotenv

## 설치 방법

1. 프로젝트 클론
```bash
git clone <repository-url>
cd todo-backend
```

2. 의존성 설치
```bash
npm install
```

3. 환경 변수 설정 (선택사항)
`.env` 파일을 생성하고 필요한 환경 변수를 설정하세요.

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todo
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

4. MongoDB 실행
MongoDB가 설치되어 있고 실행 중인지 확인하세요.

5. 서버 실행
```bash
# 개발 모드 (nodemon 사용)
npm run dev

# 프로덕션 모드
npm start
```

서버는 기본적으로 `http://localhost:5000`에서 실행됩니다.

## CORS 설정

**✅ CORS가 이미 활성화되어 있습니다.**

- 개발 환경: 모든 origin 허용
- 프로덕션 환경: `ALLOWED_ORIGINS` 환경변수로 허용된 origin만 허용
- 지원하는 메서드: GET, POST, PUT, DELETE, OPTIONS, PATCH
- Credentials 허용: 활성화됨

자세한 CORS 설정 예시는 `backend-cors-example.js` 파일을 참고하세요.

## API 엔드포인트

### 기본 엔드포인트
- `GET /` - API 상태 확인
- `GET /health` - 헬스 체크

### Todo 엔드포인트
- `GET /todos` - 모든 할일 조회
  - 쿼리 파라미터: `completed` (true/false), `priority` (low/medium/high)
  - 예: `GET /todos?completed=false&priority=high`
- `GET /todos/:id` - 특정 할일 조회
- `POST /todos` - 새로운 할일 생성
  - 요청 본문: `{ title, description?, priority?, dueDate? }`
  - `title`은 필수 필드
- `PUT /todos/:id` - 할일 수정
  - 요청 본문: `{ title?, description?, completed?, priority?, dueDate? }`
- `DELETE /todos/:id` - 할일 삭제

## 프론트엔드 연동

프론트엔드에서 API를 호출할 때는 `frontend-cors-example.js` 파일을 참고하세요.

**중요사항:**
- 모든 fetch 요청에 `mode: 'cors'` 추가
- `credentials: 'include'` 추가 (쿠키/인증 정보 포함 시)
- 에러 처리 강화

예시:
```javascript
const response = await fetch('http://localhost:5000/todos', {
  method: 'GET',
  mode: 'cors',
  credentials: 'include',
  headers: {
    'Content-Type': 'application/json',
  },
});
```

## 프로젝트 구조

```
todo-backend/
├── models/
│   └── Todo.js              # Todo 데이터 모델
├── index.js                 # 메인 애플리케이션 파일
├── backend-cors-example.js  # 백엔드 CORS 설정 예시
├── frontend-cors-example.js # 프론트엔드 CORS 사용 예시
├── package.json
└── README.md
```

## 문제 해결

### CORS 오류 발생 시

1. ✅ 백엔드 서버가 `localhost:5000`에서 실행 중인지 확인
2. ✅ 백엔드에 CORS 미들웨어가 추가되었는지 확인 (이미 설정됨)
3. ✅ 백엔드 서버를 재시작한 후 프론트엔드를 새로고침
4. ✅ 프론트엔드의 fetch 요청에 `mode: 'cors'`가 포함되어 있는지 확인

### MongoDB 연결 오류 발생 시

1. MongoDB가 설치되어 있고 실행 중인지 확인
2. `MONGODB_URI` 환경변수가 올바르게 설정되었는지 확인
3. MongoDB의 기본 포트(27017)가 방화벽에 의해 차단되지 않았는지 확인

## 개발

개발 중에는 `nodemon`을 사용하여 파일 변경 시 자동으로 서버를 재시작합니다.

```bash
npm run dev
```

## 라이선스

ISC


