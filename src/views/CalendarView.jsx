import React, { useState } from 'react';
import {
    format,
    addMonths,
    subMonths,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    isSameMonth,
    isSameDay,
    addDays,
    parseISO
} from 'date-fns';
import { zhTW } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import styles from '../styles/CalendarView.module.css';

const CalendarView = () => {
    const { tasks } = useTasks();
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const renderHeader = () => {
        return (
            <div className={styles.header}>
                <div className={styles.monthCol}>
                    <h2>{format(currentMonth, 'yyyy年 MMMM', { locale: zhTW })}</h2>
                </div>
                <div className={styles.navCol}>
                    <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}>
                        <ChevronLeft />
                    </button>
                    <button onClick={() => setCurrentMonth(new Date())} className={styles.todayBtn}>
                        今天
                    </button>
                    <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}>
                        <ChevronRight />
                    </button>
                </div>
            </div>
        );
    };

    const renderDays = () => {
        const days = [];
        const dateFormat = 'eee';
        const startDate = startOfWeek(currentMonth);

        for (let i = 0; i < 7; i++) {
            days.push(
                <div className={styles.dayHeader} key={i}>
                    {format(addDays(startDate, i), dateFormat, { locale: zhTW })}
                </div>
            );
        }

        return <div className={styles.daysRow}>{days}</div>;
    };

    const renderCells = () => {
        const monthStart = startOfMonth(currentMonth);
        const monthEnd = endOfMonth(monthStart);
        const startDate = startOfWeek(monthStart);
        const endDate = endOfWeek(monthEnd);

        const rows = [];
        let days = [];
        let day = startDate;
        let formattedDate = '';

        while (day <= endDate) {
            for (let i = 0; i < 7; i++) {
                formattedDate = format(day, 'd');
                const cloneDay = day;

                // Find tasks for this day
                const dayTasks = tasks.filter(task => {
                    if (!task.dueDate) return false;
                    return isSameDay(parseISO(task.dueDate), cloneDay);
                });

                days.push(
                    <div
                        className={`${styles.cell} ${!isSameMonth(day, monthStart)
                                ? styles.disabled
                                : isSameDay(day, new Date()) ? styles.selected : ''
                            }`}
                        key={day}
                    >
                        <span className={styles.number}>{formattedDate}</span>
                        <div className={styles.taskDots}>
                            {dayTasks.map(task => (
                                <div
                                    key={task.id}
                                    className={`${styles.taskDot} ${task.completed ? styles.dotCompleted : ''}`}
                                    title={task.title}
                                >
                                    {task.title}
                                </div>
                            ))}
                        </div>
                    </div>
                );
                day = addDays(day, 1);
            }
            rows.push(
                <div className={styles.row} key={day}>
                    {days}
                </div>
            );
            days = [];
        }
        return <div className={styles.body}>{rows}</div>;
    };

    return (
        <div className={`${styles.calendar} retro-card`}>
            {renderHeader()}
            {renderDays()}
            {renderCells()}
        </div>
    );
};

export default CalendarView;
