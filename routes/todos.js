const express = require('express');
const Todo = require('../models/Todo');

const router = express.Router();

// 모든 할일 조회
router.get('/todos', async (req, res) => {
  try {
    const { completed, priority } = req.query;
    const filter = {};

    if (completed !== undefined) {
      filter.completed = completed === 'true';
    }

    if (priority) {
      filter.priority = priority;
    }

    const todos = await Todo.find(filter).sort({ createdAt: -1 });
    res.json(todos);
  } catch (error) {
    console.error('GET /todos error:', error);
    res.status(500).json({ error: error.message });
  }
});

// 특정 할일 조회
router.get('/todos/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ error: '할일을 찾을 수 없습니다.' });
    }
    res.json(todo);
  } catch (error) {
    console.error('GET /todos/:id error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ error: '유효하지 않은 ID입니다.' });
    }
    res.status(500).json({ error: error.message });
  }
});

// 새로운 할일 생성
router.post('/todos', async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ error: '할일 제목은 필수입니다.' });
    }

    const todo = new Todo({
      title,
      description,
      priority,
      dueDate
    });

    const savedTodo = await todo.save();
    res.status(201).json(savedTodo);
  } catch (error) {
    console.error('POST /todos error:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

// 할일 수정
router.put('/todos/:id', async (req, res) => {
  try {
    const { title, description, completed, priority, dueDate } = req.body;

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (completed !== undefined) updateData.completed = completed;
    if (priority !== undefined) updateData.priority = priority;
    if (dueDate !== undefined) updateData.dueDate = dueDate;

    updateData.updatedAt = Date.now();

    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!todo) {
      return res.status(404).json({ error: '할일을 찾을 수 없습니다.' });
    }

    res.json(todo);
  } catch (error) {
    console.error('PUT /todos/:id error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ error: '유효하지 않은 ID입니다.' });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
});

// 할일 삭제
router.delete('/todos/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) {
      return res.status(404).json({ error: '할일을 찾을 수 없습니다.' });
    }
    res.json({ message: '할일이 삭제되었습니다.', todo });
  } catch (error) {
    console.error('DELETE /todos/:id error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ error: '유효하지 않은 ID입니다.' });
    }
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;


