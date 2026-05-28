import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import styles from '../styles/TaskModal.module.css';

const TaskModal = ({ isOpen, onClose, task }) => {
    const { addTask, updateTask, categories } = useTasks();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '預設專案',
        dueDate: ''
    });

    useEffect(() => {
        if (task) {
            setFormData({
                title: task.title,
                description: task.description,
                category: task.category,
                dueDate: task.dueDate || ''
            });
        } else {
            setFormData({
                title: '',
                description: '',
                category: '預設專案',
                dueDate: ''
            });
        }
    }, [task, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (task) {
            updateTask(task.id, formData);
        } else {
            addTask(formData);
        }
        onClose();
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={`${styles.modal} retro-card`} onClick={e => e.stopPropagation()}>
                <div className={styles.modalHeader}>
                    <h2>{task ? '編輯任務' : '建立新任務'}</h2>
                    <button onClick={onClose} className={styles.closeBtn}><X /></button>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.field}>
                        <label>任務名稱</label>
                        <input
                            required
                            className="retro-input"
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                            placeholder="要完成什麼事？"
                        />
                    </div>

                    <div className={styles.field}>
                        <label>描述</label>
                        <textarea
                            className="retro-input"
                            rows="3"
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            placeholder="備註資訊..."
                        />
                    </div>

                    <div className={styles.row}>
                        <div className={styles.field}>
                            <label>分類專案</label>
                            <select
                                className="retro-input"
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        <div className={styles.field}>
                            <label>截止日期</label>
                            <input
                                type="date"
                                className="retro-input"
                                value={formData.dueDate}
                                onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className={styles.actions}>
                        <button type="button" onClick={onClose} className="retro-btn-outline">取消</button>
                        <button type="submit" className="retro-btn-primary">儲存任務</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TaskModal;
