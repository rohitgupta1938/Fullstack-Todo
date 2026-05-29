'use client';

import { useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { useTodos } from '@/hooks/useTodos';
import { TodoForm } from '@/components/todo/TodoForm';
import { TodoList } from '@/components/todo/TodoList';
import { TodoFilters } from '@/components/todo/TodoFilters';
import { toast } from 'sonner';

export default function DashboardPage() {
  const { todos, filter, sort } = useSelector((state: RootState) => state.todos);
  const { fetchTodos, isLoading, error } = useTodos();

  useEffect(() => {
    fetchTodos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  // Filter todos based on completion status
  const filteredTodos = useMemo(() => {
    let result = todos;

    if (filter === 'completed') {
      result = result.filter(t => t.completed);
    } else if (filter === 'pending') {
      result = result.filter(t => !t.completed);
    }

    // Sort todos
    if (sort === 'oldest') {
      result = [...result].reverse();
    } else if (sort === 'title') {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [todos, filter, sort]);

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">My Todos</h1>
        <p className="text-muted-foreground">
          {filteredTodos.length} {filteredTodos.length === 1 ? 'todo' : 'todos'}
        </p>
      </div>

      <div className="space-y-6">
        <TodoForm />
        <TodoFilters />
        <TodoList todos={filteredTodos} isLoading={isLoading} />
      </div>
    </main>
  );
}
