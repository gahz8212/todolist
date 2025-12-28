import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

// API URL 설정
// Nginx를 통해 접속할 때는 /api (Nginx가 프록시)
// 직접 접속할 때는 http://localhost:5000/api
const getApiUrl = () => {
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  // 브라우저에서 직접 접속하는 경우
  if (window.location.port === "3000") {
    return "http://localhost:5000/api";
  }
  // Nginx를 통해 접속하는 경우
  return "/api";
};

const API_URL = getApiUrl();

function App() {
  const [todos, setTodo] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTodo();
  }, []);

  const fetchTodo = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/todo`);
      setTodo(response.data);
    } catch (error) {
      console.error("Todo 조회 오류:", error);
      alert("Todo 목록을 불러오는데 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert("제목을 입력해주세요.");
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/todo`, {
        title: title.trim(),
        description: description.trim(),
      });
      setTodo([response.data, ...todos]);
      setTitle("");
      setDescription("");
    } catch (error) {
      console.error("Todo 추가 오류:", error);
      alert("Todo 추가에 실패했습니다.");
    }
  };

  const handleToggleComplete = async (id, currentStatus) => {
    try {
      const todo = todos.find((t) => t.id === id);
      const response = await axios.put(`${API_URL}/todo/${id}`, {
        title: todo.title,
        description: todo.description,
        completed: !currentStatus,
      });
      setTodo(todos.map((t) => (t.id === id ? response.data : t)));
    } catch (error) {
      console.error("Todo 업데이트 오류:", error);
      alert("Todo 업데이트에 실패했습니다.");
    }
  };

  const handleDeleteTodo = async (id) => {
    if (!window.confirm("정말 삭제하시겠습니까?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/todo/${id}`);
      setTodo(todos.filter((t) => t.id !== id));
    } catch (error) {
      console.error("Todo 삭제 오류:", error);
      alert("Todo 삭제에 실패했습니다.");
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1>📝 Todo List</h1>

        <form onSubmit={handleAddTodo} className="todo-form">
          <div className="form-group">
            <input
              type="text"
              placeholder="Todo 제목을 입력하세요..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input-title"
            />
          </div>
          <div className="form-group">
            <textarea
              placeholder="설명 (선택사항)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="input-description"
              rows="3"
            />
          </div>
          <button type="submit" className="btn-add">
            추가하기
          </button>
        </form>

        {loading && <div className="loading">로딩 중...</div>}

        <div className="todo-list">
          {todos.length === 0 && !loading ? (
            <div className="empty-state">등록된 Todo가 없습니다.</div>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className={`todo-item ${todo.completed ? "completed" : ""}`}
              >
                <div className="todo-content">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() =>
                      handleToggleComplete(todo.id, todo.completed)
                    }
                    className="todo-checkbox"
                  />
                  <div className="todo-text">
                    <h3>{todo.title}</h3>
                    {todo.description && <p>{todo.description}</p>}
                    <span className="todo-date">
                      {new Date(todo.created_at).toLocaleString("ko-KR")}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteTodo(todo.id)}
                  className="btn-delete"
                >
                  삭제
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
