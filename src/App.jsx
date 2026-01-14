import React, { useState } from 'react';

export default function App() {
  const [input, setInput] = useState('');
  const [todos, setTodos] = useState([]);

  const handleTodo = (e) => {
    setInput(e.target.value);
    console.log(input);
  }
  const addTodo = () => {
    if (input === '') return;
    const newTodo = {
      id: Date.now(),
      text: input,
    }
    setTodos([...todos, newTodo]);
    setInput('');
  }
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  }
  return (
    <div className="min-h-screen flex items-center justify-center font-['Segoe_UI',sans-serif] bg-gradient-to-br from-[#0f0f0f] to-[#1e4620]">
      <div className="w-full max-w-[460px] bg-white rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
        <h1 className="text-[28px] text-[#333] font-semibold mb-4">To-Do List</h1>
        <div className="flex gap-3 mt-2">
          <input
            value={input}
            onChange={handleTodo}
            type="text"
            placeholder="Add your task"
            className="flex-1 px-5 py-3 text-base border-2 border-gray-400 rounded-full focus:outline-none focus:border-green-500 transition"
          />
          <button onClick={addTodo} className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full text-base transition">
            ADD
          </button>
        </div>
        <ul className="mt-6 space-y-2">
          {todos.map((todo) => (
            <li key={todo.id} className="flex justify-between items-center bg-gray-100 px-4 py-3 rounded-lg text-lg hover:bg-gray-200 transition">
              <span>{todo.text}</span>
              <button onClick={() => handleDelete(todo.id)} className="bg-red-500 hover:bg-red-700 text-white px-5 py-2 rounded-full text-sm transition">
                Delete
              </button>
            </li>
          ))}
        </ul>
        <div>
          Total : {todos.length} {todos.length === 1 ? 'task' : 'tasks' }
        </div>
      </div>
    </div>
  );
}
