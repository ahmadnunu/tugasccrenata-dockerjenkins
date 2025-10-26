import React, { useState } from 'react';

// Ini adalah pengganti sintaks JSX
const h = React.createElement;

function App() {
  // State untuk menyimpan daftar 'todos'
  const [todos, setTodos] = useState([]);
  // State untuk menyimpan 'input' pengguna saat ini
  const [input, setInput] = useState('');

  // Fungsi untuk menambah 'todo' baru
  const addTodo = (e) => {
    e.preventDefault(); // Mencegah form refresh halaman
    if (input.trim() === '') return; // Jangan tambahkan jika kosong

    setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
    setInput(''); // Kosongkan input field
  };

  // Fungsi untuk menghapus 'todo'
  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return h('div', { className: 'app-container' },
    h('h1', null, 'My To-Do List'),
    
    // Form untuk input 'todo'
    h('form', { onSubmit: addTodo, className: 'todo-form' },
      h('input', {
        type: 'text',
        value: input,
        onChange: (e) => setInput(e.target.value),
        placeholder: 'Tambahkan tugas baru...'
      }),
      h('button', { type: 'submit' }, 'Tambah')
    ),

    // Daftar 'todos'
    h('ul', { className: 'todo-list' },
      todos.map(todo => 
        h('li', { key: todo.id, className: 'todo-item' },
          h('span', null, todo.text),
          h('button', { onClick: () => removeTodo(todo.id) }, 'Hapus')
        )
      )
    )
  );
}

export default App;