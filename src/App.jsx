import { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask = {
      id: Date.now().toString(),
      title: newTaskTitle,
      completed: false, 

    }
    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
  }
  const handleToggleTask = (id) => {
  setTasks(
    tasks.map((task) =>
      task.id === id ? {...task, completed: !task.completed} : task
    )
  );
};

const handleDeleteTask = (id) => {
  setTasks(tasks.filter((task) => task.id !== id));
};
return (
  <div className='todo-container'>
    <header className='todo-header'>
      <h1>Welcome to Your To-Do List</h1>
      <p className='todo-subtitle'>Get things done, one task at a time.</p>
    </header>

    <form className ='todo-form' onSubmit={handleTask}>
      <input
        type="text"
        placeholder='Add a new task...'
        value={newTaskTitle}
        onChange={(e) => setNewTaskTitle(e.target.value)}
        value={newTaskTitle}
      />
      <button type='submit'>Add Task</button>
      </form>

      <div className='task-list'>
        {tasks.length === 0 ? (
          <p className='no-tasks'>No tasks to display.</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className ={`task-item ${task.completed ? 'completed' : ''}`}>
              <div className='task-title' onClick={() => handleToggleTask(task.id)}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task.id)}
                />
                <span>{task.title}</span>
              </div>
              <button className='delete-button' onClick={() => handleDeleteTask(task.id)}>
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
