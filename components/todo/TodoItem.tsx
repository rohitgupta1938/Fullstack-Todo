'use client';

import { Todo } from '@/lib/types';
import { useTodos } from '@/hooks/useTodos';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const { removeTodo, toggleTodoCompletion } = useTodos();

  const handleToggle = async () => {
    const result = await toggleTodoCompletion(todo._id, todo.completed);
    if (!result.success) {
      toast.error('Failed to toggle todo');
    }
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this todo?')) {
      const result = await removeTodo(todo._id);
      if (result.success) {
        toast.success('Todo deleted!');
      } else {
        toast.error('Failed to delete todo');
      }
    }
  };

  return (
    <Card className={todo.completed ? 'opacity-60' : ''}>
      <CardContent className="pt-6">
        <div className="flex items-start gap-4">
          <Checkbox
            checked={todo.completed}
            onCheckedChange={handleToggle}
            className="mt-1"
          />
          <div className="flex-1 min-w-0">
            <h3 className={`font-semibold ${todo.completed ? 'line-through text-muted-foreground' : ''}`}>
              {todo.title}
            </h3>
            {todo.description && (
              <p className={`text-sm mt-1 ${todo.completed ? 'text-muted-foreground' : 'text-gray-600 dark:text-gray-400'}`}>
                {todo.description}
              </p>
            )}
            <p className="text-xs text-muted-foreground mt-2">
              {new Date(todo.createdAt).toLocaleDateString()}
            </p>
          </div>
          {!todo.completed && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDelete}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
