import React, { createContext, useContext, useState, useEffect } from 'react';

const TaskContext = createContext();

export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('retro-tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [categories, setCategories] = useState(() => {
    const savedCats = localStorage.getItem('retro-categories');
    return savedCats ? JSON.parse(savedCats) : ['預設專案', '個人', '工作'];
  });

  const [filter, setFilter] = useState({
    category: '全部',
    status: '全部',
    search: ''
  });

  useEffect(() => {
    localStorage.setItem('retro-tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('retro-categories', JSON.stringify(categories));
  }, [categories]);

  const addTask = (task) => {
    const newTask = {
      id: Date.now().toString(),
      title: task.title,
      description: task.description || '',
      category: task.category || '預設專案',
      dueDate: task.dueDate || null,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks([newTask, ...tasks]);
  };

  const updateTask = (id, updates) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const addCategory = (name) => {
    if (!categories.includes(name)) {
      setCategories([...categories, name]);
    }
  };

  const deleteCategory = (name) => {
    setCategories(categories.filter(c => c !== name));
    // Reassign tasks to default category or handle accordingly
    setTasks(tasks.map(t => t.category === name ? { ...t, category: '預設專案' } : t));
  };

  const value = {
    tasks,
    categories,
    filter,
    setFilter,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    addCategory,
    deleteCategory
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
