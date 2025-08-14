'use client';

import { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import TodoList from '@/components/TodoList';
import AddTodoForm from '@/components/AddTodoForm';
import Layout from '@/components/Layout';

export default function Home() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/signin');
    }
  }, [user, router]);

  if (!user) {
    return null; // or a loading spinner
  }

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-4">Todo App</h1>
      <AddTodoForm />
      <TodoList />
    </Layout>
  );
}