const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MySQL 연결 설정
const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_ROOT_USER || "root",
  password: process.env.DB_ROOT_PASSWORD || "1234",
  database: process.env.DB_NAME || "todolist",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

let pool;

// 데이터베이스 연결 풀 생성
const connectDB = async () => {
  try {
    pool = mysql.createPool(dbConfig);

    // 연결 테스트
    const connection = await pool.getConnection();
    console.log("MySQL 연결 성공");
    connection.release();
  } catch (error) {
    console.error("MySQL 연결 실패:", error);
    setTimeout(connectDB, 5000); // 5초 후 재시도
  }
};

connectDB();

// 모든 Todo 조회
app.get("/api/todo", async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM todos ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (error) {
    console.error("Todo 조회 오류:", error);
    res.status(500).json({ error: "Todo 조회 실패" });
  }
});

// Todo 생성
app.post("/api/todo", async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) {
      return res.status(400).json({ error: "제목은 필수입니다" });
    }

    const [result] = await pool.execute(
      "INSERT INTO todos (title, description, completed) VALUES (?, ?, ?)",
      [title, description || "", false]
    );

    const [newTodo] = await pool.execute("SELECT * FROM todos WHERE id = ?", [
      result.insertId,
    ]);

    res.status(201).json(newTodo[0]);
  } catch (error) {
    console.error("Todo 생성 오류:", error);
    res.status(500).json({ error: "Todo 생성 실패" });
  }
});

// Todo 업데이트
app.put("/api/todo/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;
    console.log(id);
    await pool.execute(
      "UPDATE todos SET title = ?, description = ?, completed = ? WHERE id = ?",
      [title, description || "", completed || false, id]
    );

    const [updatedTodo] = await pool.execute(
      "SELECT * FROM todos WHERE id = ?",
      [id]
    );

    if (updatedTodo.length === 0) {
      return res.status(404).json({ error: "Todo를 찾을 수 없습니다" });
    }

    res.json(updatedTodo[0]);
  } catch (error) {
    console.error("Todo 업데이트 오류:", error);
    res.status(500).json({ error: "Todo 업데이트 실패" });
  }
});

// Todo 삭제
app.delete("/api/todo/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.execute("DELETE FROM todo WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Todo를 찾을 수 없습니다" });
    }

    res.json({ message: "Todo 삭제 성공" });
  } catch (error) {
    console.error("Todo 삭제 오류:", error);
    res.status(500).json({ error: "Todo 삭제 실패" });
  }
});

// 헬스 체크
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`서버가 포트 ${PORT}에서 실행 중입니다`);
});
