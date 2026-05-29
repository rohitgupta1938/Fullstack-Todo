import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/store/store';
import {
  setTodos,
  addTodo,
  updateTodo,
  deleteTodo,
  setLoading,
  setError,
} from '@/store/slices/todoSlice';
import { apiClient } from '@/lib/api';
import { TODO_ENDPOINTS } from '@/lib/constants';
import { Todo } from '@/lib/types';

export function useTodos() {
  const dispatch = useDispatch<AppDispatch>();
  const todos = useSelector((state: RootState) => state.todos);

  const fetchTodos = async () => {
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const response = await apiClient.get<Todo[]>(TODO_ENDPOINTS.GET_ALL);
      if (!response.success || !response.data) {
        throw new Error(response.error || 'Failed to fetch todos');
      }
      dispatch(setTodos(response.data));
      return { success: true };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch todos';
      dispatch(setError(message));
      return { success: false, error: message };
    } finally {
      dispatch(setLoading(false));
    }
  };

  const createTodo = async (title: string, description?: string) => {
    dispatch(setError(null));
    try {
      const response = await apiClient.post<Todo>(TODO_ENDPOINTS.CREATE, {
        title,
        description,
      });
      if (!response.success || !response.data) {
        throw new Error(response.error || 'Failed to create todo');
      }
      dispatch(addTodo(response.data));
      return { success: true, data: response.data };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create todo';
      dispatch(setError(message));
      return { success: false, error: message };
    }
  };

  const editTodo = async (
    id: string,
    title?: string,
    description?: string,
    completed?: boolean
  ) => {
    dispatch(setError(null));
    try {
      const updates: Partial<Todo> = {};
      if (title !== undefined) updates.title = title;
      if (description !== undefined) updates.description = description;
      if (completed !== undefined) updates.completed = completed;

      const response = await apiClient.put<Todo>(
        TODO_ENDPOINTS.UPDATE(id),
        updates
      );
      if (!response.success || !response.data) {
        throw new Error(response.error || 'Failed to update todo');
      }
      dispatch(updateTodo(response.data));
      return { success: true, data: response.data };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update todo';
      dispatch(setError(message));
      return { success: false, error: message };
    }
  };

  const removeTodo = async (id: string) => {
    dispatch(setError(null));
    try {
      const response = await apiClient.delete(TODO_ENDPOINTS.DELETE(id));
      if (!response.success) {
        throw new Error(response.error || 'Failed to delete todo');
      }
      dispatch(deleteTodo(id));
      return { success: true };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete todo';
      dispatch(setError(message));
      return { success: false, error: message };
    }
  };

  const toggleTodoCompletion = async (id: string, currentCompleted: boolean) => {
    dispatch(setError(null));
    try {
      const response = await apiClient.patch<Todo>(
        TODO_ENDPOINTS.TOGGLE(id)
      );
      if (!response.success || !response.data) {
        throw new Error(response.error || 'Failed to toggle todo');
      }
      dispatch(updateTodo(response.data));
      return { success: true, data: response.data };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to toggle todo';
      dispatch(setError(message));
      return { success: false, error: message };
    }
  };

  return {
    ...todos,
    fetchTodos,
    createTodo,
    editTodo,
    removeTodo,
    toggleTodoCompletion,
  };
}
