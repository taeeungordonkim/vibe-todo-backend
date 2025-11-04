// 프론트엔드에서 백엔드 API를 호출하는 예시
// React, Vue, Vanilla JavaScript 등에서 사용할 수 있습니다.

const API_BASE_URL = 'http://localhost:5000';

// 1. 모든 할일 조회 (GET)
async function fetchTodos() {
  try {
    const response = await fetch(`${API_BASE_URL}/todos`, {
      method: 'GET',
      mode: 'cors', // CORS 모드 명시
      credentials: 'include', // 쿠키/인증 정보 포함
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP 오류! 상태: ${response.status}`);
    }

    const todos = await response.json();
    console.log('할일 목록:', todos);
    return todos;
  } catch (error) {
    if (error.message.includes('Failed to fetch') || error.message.includes('CORS')) {
      console.error('CORS 오류: 백엔드 서버의 CORS 설정을 확인하세요.');
      console.error('백엔드 서버가 http://localhost:5000에서 실행 중인지 확인하세요.');
    } else {
      console.error('할일 조회 실패:', error);
    }
    throw error;
  }
}

// 2. 새로운 할일 생성 (POST)
async function createTodo(title, description, priority, dueDate) {
  try {
    const response = await fetch(`${API_BASE_URL}/todos`, {
      method: 'POST',
      mode: 'cors', // CORS 모드 명시
      credentials: 'include', // 쿠키/인증 정보 포함
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title,
        description,
        priority,
        dueDate,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `HTTP 오류! 상태: ${response.status}`);
    }

    const todo = await response.json();
    console.log('생성된 할일:', todo);
    return todo;
  } catch (error) {
    if (error.message.includes('Failed to fetch') || error.message.includes('CORS')) {
      console.error('CORS 오류: 백엔드 서버의 CORS 설정을 확인하세요.');
      console.error('백엔드 서버가 http://localhost:5000에서 실행 중인지 확인하세요.');
    } else {
      console.error('할일 생성 실패:', error);
    }
    throw error;
  }
}

// 3. 할일 수정 (PUT)
async function updateTodo(id, updates) {
  try {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'PUT',
      mode: 'cors', // CORS 모드 명시
      credentials: 'include', // 쿠키/인증 정보 포함
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `HTTP 오류! 상태: ${response.status}`);
    }

    const todo = await response.json();
    console.log('수정된 할일:', todo);
    return todo;
  } catch (error) {
    if (error.message.includes('Failed to fetch') || error.message.includes('CORS')) {
      console.error('CORS 오류: 백엔드 서버의 CORS 설정을 확인하세요.');
      console.error('백엔드 서버가 http://localhost:5000에서 실행 중인지 확인하세요.');
    } else {
      console.error('할일 수정 실패:', error);
    }
    throw error;
  }
}

// 4. 할일 삭제 (DELETE)
async function deleteTodo(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'DELETE',
      mode: 'cors', // CORS 모드 명시
      credentials: 'include', // 쿠키/인증 정보 포함
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `HTTP 오류! 상태: ${response.status}`);
    }

    const result = await response.json();
    console.log('삭제 결과:', result);
    return result;
  } catch (error) {
    if (error.message.includes('Failed to fetch') || error.message.includes('CORS')) {
      console.error('CORS 오류: 백엔드 서버의 CORS 설정을 확인하세요.');
      console.error('백엔드 서버가 http://localhost:5000에서 실행 중인지 확인하세요.');
    } else {
      console.error('할일 삭제 실패:', error);
    }
    throw error;
  }
}

// 5. 특정 할일 조회 (GET)
async function fetchTodoById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'GET',
      mode: 'cors', // CORS 모드 명시
      credentials: 'include', // 쿠키/인증 정보 포함
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `HTTP 오류! 상태: ${response.status}`);
    }

    const todo = await response.json();
    console.log('할일:', todo);
    return todo;
  } catch (error) {
    if (error.message.includes('Failed to fetch') || error.message.includes('CORS')) {
      console.error('CORS 오류: 백엔드 서버의 CORS 설정을 확인하세요.');
      console.error('백엔드 서버가 http://localhost:5000에서 실행 중인지 확인하세요.');
    } else {
      console.error('할일 조회 실패:', error);
    }
    throw error;
  }
}

// 사용 예시
// fetchTodos();
// createTodo('새로운 할일', '할일 설명', 'high', '2024-12-31');
// updateTodo('todo_id', { completed: true });
// deleteTodo('todo_id');
// fetchTodoById('todo_id');





