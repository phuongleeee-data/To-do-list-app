import { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
  return localStorage.getItem('user_session') !== null;
});

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      alert('Please enter a valid username and password.');
      return;
    }
    setIsLoggedIn(true);
    localStorage.setItem('user_session', username.trim());
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('user_session');
    setUsername('');
    password('');
    setTasks([]);
  };

  const handleTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask = {
      id: Date.now().toString(),
      title: newTaskTitle.trim(),
      completed: false, 
    };
    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
  };

  const handleToggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  if (!isLoggedIn) {
    return (
      <div className='todo-container login-box'>
        <header className='todo-header'>
          <h1>System Access</h1>
          <p className='todo-subtitle'>Authentication Required</p> 
        </header>

        <form className='login-form' onSubmit={handleLogin}>
          <input 
            type='text'
            placeholder='Username'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input 
            type='password'
            placeholder='Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type='submit'>Sign In</button>
        </form>
      </div>
    );
  }

  return (
    <div className='todo-container'>
      <header className='todo-header'>
        <div className='header-top'>
          <span>User: {username}</span>
          <button onClick={handleLogout} className='logout-btn'>Sign Out</button>
        </div>
        <h1>Task Pipeline</h1>
        <p className='todo-subtitle'>My To-do list</p>
      </header>
      
      <form className='todo-form' onSubmit={handleTask}>
        <input
          type='text'
          placeholder='Add a new task...'
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
        />
        <button type='submit'>Add Task</button>
      </form>

      <div className='todo-list'>
        {tasks.length === 0 ? (
          <div className='no-tasks-box'>
            <p className='no-tasks'>No active tasks in pipeline.</p>
            <p className='no-tasks-sub'>Your workspace is clear. Ready for new deployments! 🚀</p>
          </div>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`} onClick={() => handleToggleTask(task.id)}>
              <div className='task-title'>
                <div className={`custom-checkbox ${task.completed ? 'checked' : ''}`}>
                  {task.completed && '✓'}
                </div>
                <span>{task.title}</span>
              </div>
              <button className='delete-button' onClick={(e) => {
                e.stopPropagation();
                handleDeleteTask(task.id);
              }}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;