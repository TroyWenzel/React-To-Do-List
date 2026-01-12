import React, { useState } from 'react';

function App() {
  // State for the list of todos
  // Each todo will be an object with: id, text, completed
  const [todos, setTodos] = useState([]);
  
  // State for the input field where user types new todos
  const [newTodo, setNewTodo] = useState('');

  // Calculate how many todos are NOT completed yet
  // This updates automatically when todos change
  const remainingCount = todos.filter(todo => !todo.completed).length;

  // Handle changes in the input field
  const handleInputChange = (event) => {
    // Update the newTodo state with what the user typed
    setNewTodo(event.target.value);
  };

  // Handle form submission (when user adds a new todo)
  const handleSubmit = (event) => {
    // Prevent the default form behavior (page refresh)
    event.preventDefault();
    
    // Don't add empty todos
    if (newTodo.trim() === '') return;
    
    // Create a new todo object
    const newTodoItem = {
      id: Date.now(), // Unique ID using current timestamp
      text: newTodo,
      completed: false // New todos start as not completed
    };
    
    // Add the new todo to the list
    // Spread operator (...) creates a new array with old todos + new todo
    setTodos([...todos, newTodoItem]);
    
    // Clear the input field
    setNewTodo('');
  };

  // Toggle a todo between completed and not completed
  const toggleTodo = (id) => {
    // Map through todos to find and update the clicked one
    const updatedTodos = todos.map(todo => {
      // If this is the todo we clicked on, toggle its completed status
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      // Return unchanged todos
      return todo;
    });
    
    // Update the todos state with the new array
    setTodos(updatedTodos);
  };

  // Delete a todo from the list
  const deleteTodo = (id) => {
    // Filter out the todo with the matching ID
    // Keep only todos that DON'T have this ID
    const filteredTodos = todos.filter(todo => todo.id !== id);
    
    // Update state with the filtered array
    setTodos(filteredTodos);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>My Todo List</h1>
      
      {/* Form for adding new todos */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          value={newTodo}
          onChange={handleInputChange}
          placeholder="What needs to be done?"
          style={styles.input}
        />
        <button type="submit" style={styles.addButton}>
          Add Todo
        </button>
      </form>
      
      {/* Display count of remaining todos */}
      <div style={styles.counter}>
        {remainingCount} of {todos.length} todo(s) remaining
      </div>
      
      {/* List of todos */}
      <ul style={styles.todoList}>
        {todos.length === 0 ? (
          // Show message when there are no todos
          <p style={styles.emptyMessage}>No todos yet. Add one above!</p>
        ) : (
          // Map through todos and display each one
          todos.map(todo => (
            <li key={todo.id} style={styles.todoItem}>
              {/* Todo text - click to toggle completion */}
              <span
                onClick={() => toggleTodo(todo.id)}
                style={{
                  ...styles.todoText,
                  // Strikethrough text if todo is completed
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  // Gray color if todo is completed
                  color: todo.completed ? '#666' : '#000'
                }}
              >
                {todo.text}
              </span>
              
              {/* Delete button */}
              <button
                onClick={() => deleteTodo(todo.id)}
                style={styles.deleteButton}
              >
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

// Basic inline styles to make the app look decent
const styles = {
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  },
  header: {
    color: '#333',
    textAlign: 'center',
    marginBottom: '30px'
  },
  form: {
    display: 'flex',
    marginBottom: '20px',
    gap: '10px'
  },
  input: {
    flex: 1,
    padding: '10px',
    fontSize: '16px',
    border: '2px solid #ddd',
    borderRadius: '4px'
  },
  addButton: {
    padding: '10px 20px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px'
  },
  counter: {
    marginBottom: '20px',
    color: '#666',
    fontSize: '14px'
  },
  todoList: {
    listStyle: 'none',
    padding: '0'
  },
  todoItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '15px',
    marginBottom: '10px',
    backgroundColor: '#f9f9f9',
    borderRadius: '4px',
    borderLeft: '4px solid #4CAF50'
  },
  todoText: {
    flex: 1,
    cursor: 'pointer',
    fontSize: '16px'
  },
  deleteButton: {
    padding: '5px 15px',
    backgroundColor: '#f44336',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginLeft: '10px'
  },
  emptyMessage: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
    padding: '20px'
  }
};

export default App;