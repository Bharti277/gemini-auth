
'use client';

import { useState } from 'react';
import { useTodos } from '@/context/TodoContext';

const AddTodoForm = () => {
  const [text, setText] = useState('');
  const { addTodo } = useTodos();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      addTodo(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a new todo"
        className="w-full p-2 border rounded bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100"
      />
      <button type="submit" className="mt-2 w-full bg-blue-500 text-white p-2 rounded">
        Add Todo
      </button>
    </form>
  );
};

export default AddTodoForm;
