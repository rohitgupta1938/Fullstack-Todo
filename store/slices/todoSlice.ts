import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Todo } from '@/lib/types';

export interface TodoState {
  todos: Todo[];
  isLoading: boolean;
  error: string | null;
  filter: 'all' | 'completed' | 'pending';
  sort: 'newest' | 'oldest' | 'title';
}

const initialState: TodoState = {
  todos: [],
  isLoading: false,
  error: null,
  filter: 'all',
  sort: 'newest',
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setTodos: (state, action: PayloadAction<Todo[]>) => {
      state.todos = action.payload;
    },
    addTodo: (state, action: PayloadAction<Todo>) => {
      state.todos.unshift(action.payload);
    },
    updateTodo: (state, action: PayloadAction<Todo>) => {
      const index = state.todos.findIndex(t => t._id === action.payload._id);
      if (index !== -1) {
        state.todos[index] = action.payload;
      }
    },
    deleteTodo: (state, action: PayloadAction<string>) => {
      state.todos = state.todos.filter(t => t._id !== action.payload);
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setFilter: (state, action: PayloadAction<'all' | 'completed' | 'pending'>) => {
      state.filter = action.payload;
    },
    setSort: (state, action: PayloadAction<'newest' | 'oldest' | 'title'>) => {
      state.sort = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setTodos,
  addTodo,
  updateTodo,
  deleteTodo,
  setError,
  setFilter,
  setSort,
  clearError,
} = todoSlice.actions;

export default todoSlice.reducer;
