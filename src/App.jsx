import React, { useState } from 'react';
import {
    Plus,
    Search,
    Calendar,
    List,
    CheckCircle2,
    Clock,
    Folder,
    Trash2,
    Menu,
    X
} from 'lucide-react';
import { useTasks } from './context/TaskContext';
import styles from './styles/Layout.module.css';
import Dashboard from './views/Dashboard';
import CalendarView from './views/CalendarView';

function App() {
    const { filter, setFilter, categories, addCategory } = useTasks();
    const [activeView, setActiveView] = useState('list'); // 'list' | 'calendar'
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [newCatName, setNewCatName] = useState('');
    const [showAddCat, setShowAddCat] = useState(false);

    const handleAddCategory = (e) => {
        e.preventDefault();
        if (newCatName.trim()) {
            addCategory(newCatName.trim());
            setNewCatName('');
            setShowAddCat(false);
        }
    };

    return (
        <div className={styles.container}>
            {/* Mobile Toggle */}
            <button
                className={styles.mobileToggle}
                onClick={() => setSidebarOpen(!sidebarOpen)}
            >
                {sidebarOpen ? <X /> : <Menu />}
            </button>

            {/* Sidebar */}
            <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ''}`}>
                <div className={styles.brand}>
                    <h1>個人任務帳</h1>
                    <p>EST. 2026</p>
                </div>

                <nav className={styles.nav}>
                    <div className={styles.navSection}>
                        <h3>視圖</h3>
                        <button
                            className={activeView === 'list' ? styles.active : ''}
                            onClick={() => setActiveView('list')}
                        >
                            <List size={20} /> 任務列表
                        </button>
                        <button
                            className={activeView === 'calendar' ? styles.active : ''}
                            onClick={() => setActiveView('calendar')}
                        >
                            <Calendar size={20} /> 行事曆
                        </button>
                    </div>

                    <div className={styles.navSection}>
                        <h3>分類</h3>
                        <button
                            className={filter.category === '全部' ? styles.active : ''}
                            onClick={() => setFilter({ ...filter, category: '全部' })}
                        >
                            <Folder size={18} /> 全部任務
                        </button>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={filter.category === cat ? styles.active : ''}
                                onClick={() => setFilter({ ...filter, category: cat })}
                            >
                                <Folder size={18} /> {cat}
                            </button>
                        ))}

                        {showAddCat ? (
                            <form onSubmit={handleAddCategory} className={styles.addCatForm}>
                                <input
                                    autoFocus
                                    className="retro-input"
                                    value={newCatName}
                                    onChange={(e) => setNewCatName(e.target.value)}
                                    placeholder="新分類..."
                                />
                            </form>
                        ) : (
                            <button className={styles.addBtn} onClick={() => setShowAddCat(true)}>
                                <Plus size={18} /> 新增分類
                            </button>
                        )}
                    </div>
                </nav>

                <div className={styles.footer}>
                    <p>美式復古風格個人系統</p>
                </div>
            </aside>

            {/* Main Content */}
            <main className={styles.main}>
                <header className={styles.header}>
                    <div className={styles.searchBar}>
                        <Search size={20} />
                        <input
                            type="text"
                            placeholder="搜尋任務..."
                            value={filter.search}
                            onChange={(e) => setFilter({ ...filter, search: e.target.value })}
                        />
                    </div>
                </header>

                <div className={styles.content}>
                    {activeView === 'list' ? <Dashboard /> : <CalendarView />}
                </div>
            </main>
        </div>
    );
}

export default App;
