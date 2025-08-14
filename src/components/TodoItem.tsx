
'use client';

import { useTodos } from '@/context/TodoContext';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const TodoItem = ({ todo }: { todo: Todo }) => {
  const { toggleTodo, removeTodo } = useTodos();

  return (
    <li
      className={`flex items-center justify-between p-2 border-b ${todo.completed ? 'text-gray-500 line-through' : ''}`}
    >
      <span onClick={() => toggleTodo(todo.id)} className="cursor-pointer">
        {todo.text}
      </span>
      <button onClick={() => removeTodo(todo.id)} className="text-red-500">
        Remove
      </button>
    </li>
  );
};

export default TodoItem;
