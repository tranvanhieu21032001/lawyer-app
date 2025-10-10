import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type AuthUser = {
  id: string;
  name: string;
  role: 'Partner' | 'Associate' | 'Paralegal';
};

type AuthState = {
  user: AuthUser | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error?: string | null;
};

const initialState: AuthState = {
  user: null,
  status: 'idle',
  error: null
};

const createUserId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }

  return `user-${Math.random().toString(36).slice(2, 10)}`;
};

export const login = createAsyncThunk<
  AuthUser,
  { email: string; password: string },
  { rejectValue: string }
>('auth/login', async ({ email, password }, { rejectWithValue }) => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (password !== 'password123') {
    return rejectWithValue('The credentials you entered are incorrect');
  }

  return {
    id: createUserId(),
    name: email.split('@')[0] ?? 'Attorney',
    role: 'Partner'
  };
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: () => initialState,
    resetAuthState: () => initialState
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Login failed';
      });
  }
});

export const { logout, resetAuthState } = authSlice.actions;
export default authSlice.reducer;
