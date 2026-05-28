import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { Plus, Trash2, CheckCircle, Circle, Edit2 } from 'lucide-react';
import styles from '../styles/Dashboard.module.css';
import TaskModal from '../components/TaskModal';

const Dashboard = () => {
    const { tasks, filter, toggleTask, deleteTask } = useTasks();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    const filteredTasks = tasks.filter(task => {
        const matchesCategory = filter.category === '全部' || task.category === filter.category;
        const matchesSearch = task.title.toLowerCase().includes(filter.search.toLowerCase()) ||
            task.description.toLowerCase().includes(filter.search.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const handleEdit = (task) => {
        setEditingTask(task);
        setIsModalOpen(true);
    };

    const openNewTask = () => {
        setEditingTask(null);
        setIsModalOpen(true);
    };

    return (
        <div className={styles.container}>
            <div className={styles.stats}>
                <div className="retro-card">
                    <h3>待辦事項</h3>
                    <p className={styles.statCount}>{filteredTasks.filter(t => !t.completed).length}</p>
                </div>
                <div className="retro-card">
                    <h3>已完成</h3>
                    <p className={styles.statCount}>{filteredTasks.filter(t => t.completed).length}</p>
                </div>
                <button className={`retro-btn-primary ${styles.addMainBtn}`} onClick={openNewTask}>
                    <Plus size={24} /> 新增任務
                </button>
            </div>

            <div className={styles.taskList}>
                {filteredTasks.length === 0 ? (
                    <div className={styles.emptyState}>
                        <p>尚未有任何任務，開始規劃吧！</p>
                    </div>
                ) : (
                    filteredTasks.map(task => (
                        <div key={task.id} className={`${styles.taskItem} ${task.completed ? styles.completed : ''} retro-card`}>
                            <button className={styles.toggleBtn} onClick={() => toggleTask(task.id)}>
                                {task.completed ? <CheckCircle className={styles.checked} /> : <Circle />}
                            </button>

                            <div className={styles.taskInfo}>
                                <h4>{task.title}</h4>
                                {task.description && <p>{task.description}</p>}
                                <div className={styles.meta}>
                                    <span className={styles.categoryTag}>{task.category}</span>
                                    {task.dueDate && <span className={styles.dueDate}>截止日: {task.dueDate}</span>}
                                </div>
                            </div>

                            <div className={styles.actions}>
                                <button onClick={() => handleEdit(task)}><Edit2 size={18} /></button>
                                <button onClick={() => deleteTask(task.id)} className={styles.deleteBtn}><Trash2 size={18} /></button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <TaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                task={editingTask}
            />
        </div>
    );
};

export default Dashboard;
