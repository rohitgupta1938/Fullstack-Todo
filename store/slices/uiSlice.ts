import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UiState {
  showTodoForm: boolean;
  notification: {
    message: string;
    type: 'success' | 'error' | 'info';
  } | null;
}

const initialState: UiState = {
  showTodoForm: false,
  notification: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTodoForm: (state) => {
      state.showTodoForm = !state.showTodoForm;
    },
    setShowTodoForm: (state, action: PayloadAction<boolean>) => {
      state.showTodoForm = action.payload;
    },
    setNotification: (
      state,
      action: PayloadAction<{
        message: string;
        type: 'success' | 'error' | 'info';
      } | null>
    ) => {
      state.notification = action.payload;
    },
  },
});

export const { toggleTodoForm, setShowTodoForm, setNotification } = uiSlice.actions;
export default uiSlice.reducer;
