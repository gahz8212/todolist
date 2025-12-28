# Todo List Application

React, Node.js, MySQL, Nginx, Docker를 사용한 Todo List 애플리케이션입니다.

## 기술 스택

- **Frontend**: React
- **Backend**: Node.js (Express)
- **Database**: MySQL (포트: 3307)
- **Web Server**: Nginx
- **Container**: Docker & Docker Compose

## 프로젝트 구조

```
.
├── backend/              # Node.js 백엔드
│   ├── database/
│   │   └── init.sql     # MySQL 초기화 스크립트
│   ├── server.js        # Express 서버
│   ├── package.json
│   └── Dockerfile
├── frontend/            # React 프론트엔드
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── Dockerfile
├── nginx/
│   └── nginx.conf       # Nginx 설정
├── docker-compose.yml   # Docker Compose 설정
└── README.md
```

## 시작하기

### 사전 요구사항

- Docker
- Docker Compose

### 실행 방법

1. 프로젝트 디렉토리로 이동:
```bash
cd todo-app
```

2. Docker Compose로 모든 서비스 실행:
```bash
docker-compose up -d
```

3. 브라우저에서 접속:
   - http://localhost (Nginx를 통한 접속)

또는

   - http://localhost:3000 (프론트엔드 직접 접속)
   - http://localhost:5000/api/todos (백엔드 API 직접 접속)

### 서비스 포트

- **Nginx**: 80
- **Frontend**: 3000
- **Backend**: 5000
- **MySQL**: 3307

### MySQL 연결 정보

- **Host**: localhost
- **Port**: 3307
- **User**: root
- **Password**: 1234
- **Database**: todolist

## API 엔드포인트

- `GET /api/todos` - 모든 Todo 조회
- `POST /api/todos` - Todo 생성
- `PUT /api/todos/:id` - Todo 업데이트
- `DELETE /api/todos/:id` - Todo 삭제
- `GET /health` - 헬스 체크

## 중지하기

```bash
docker-compose down
```

데이터를 유지하려면:
```bash
docker-compose down
```

데이터까지 삭제하려면:
```bash
docker-compose down -v
```


