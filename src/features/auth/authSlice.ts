import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { graphql } from 'react-relay';
import relayEnvironment from '../../lib/relay/environment';
import { commitMutationPromise } from '../../lib/relay/commitMutation';
import type { authSliceLoginMutation } from '../../__generated__/authSliceLoginMutation.graphql';

const AUTH_STORAGE_KEY = 'lawyer-app:auth';

const LOGIN_MUTATION = graphql`
  mutation authSliceLoginMutation($input: LoginInput!) {
    login(input: $input) {
      accessToken
      user {
        id
        email
        firstName
        lastName
        jobTitle
        avatarUrl
        role
        permissions
        roleDetails {
          name
          description
          permissions
        }
      }
    }
  }
`;

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: string;
  permissions: string[];
  firstName?: string;
  lastName?: string;
  jobTitle?: string;
  avatarUrl?: string;
};

export type AuthPayload = {
  accessToken: string;
  user: AuthUser;
};

type AuthState = {
  user: AuthUser | null;
  accessToken: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error?: string | null;
};

const loadPersistedAuth = (): { user: AuthUser | null; accessToken: string | null } => {
  if (typeof window === 'undefined') {
    return { user: null, accessToken: null };
  }

  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);

    if (!raw) {
      return { user: null, accessToken: null };
    }

    const parsed = JSON.parse(raw) as Partial<AuthPayload> | null;

    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !parsed.user ||
      typeof parsed.accessToken !== 'string'
    ) {
      return { user: null, accessToken: null };
    }

    return {
      user: parsed.user as AuthUser,
      accessToken: parsed.accessToken
    };
  } catch {
    return { user: null, accessToken: null };
  }
};

const persistAuthState = (payload: AuthPayload) => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Persistence failure should not block UI flow.
  }
};

const clearPersistedAuth = () => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // Ignore storage clearing failures.
  }
};

const emptyState: AuthState = {
  user: null,
  accessToken: null,
  status: 'idle',
  error: null
};

const buildInitialState = (): AuthState => {
  const persisted = loadPersistedAuth();

  if (persisted.user && persisted.accessToken) {
    return {
      ...emptyState,
      user: persisted.user,
      accessToken: persisted.accessToken,
      status: 'succeeded'
    };
  }

  return { ...emptyState };
};

const initialState: AuthState = buildInitialState();

const extractDisplayName = ({
  firstName,
  lastName,
  email
}: {
  firstName?: string | null;
  lastName?: string | null;
  email: string;
}) => {
  const parts = [firstName, lastName].filter(Boolean) as string[];
  if (parts.length > 0) {
    return parts.join(' ');
  }
  const [username] = email.split('@');
  return username || email;
};

type LoginMutationResponse = authSliceLoginMutation['response']['login'];

const buildAuthUser = (payload: NonNullable<LoginMutationResponse>['user']): AuthUser => {
  const permissionsFromRole = payload.roleDetails?.permissions ?? [];
  const userPermissions = payload.permissions ?? [];

  return {
    id: payload.id,
    email: payload.email,
    name: extractDisplayName(payload),
    role: payload.roleDetails?.name ?? payload.role,
    permissions: [...new Set([...userPermissions, ...permissionsFromRole])],
    firstName: payload.firstName ?? undefined,
    lastName: payload.lastName ?? undefined,
    jobTitle: payload.jobTitle ?? undefined,
    avatarUrl: payload.avatarUrl ?? undefined
  };
};

export const login = createAsyncThunk<
  AuthPayload,
  { email: string; password: string },
  { rejectValue: string }
>('auth/login', async ({ email, password }, { rejectWithValue }) => {
  try {
    const result = await commitMutationPromise<authSliceLoginMutation['response']>(
      relayEnvironment,
      {
        mutation: LOGIN_MUTATION,
        variables: { input: { email, password } }
      }
    );

    const loginPayload = result.login;

    if (!loginPayload?.accessToken || !loginPayload.user) {
      return rejectWithValue('Login payload is incomplete');
    }

    return {
      accessToken: loginPayload.accessToken,
      user: buildAuthUser(loginPayload.user)
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected authentication error';
    return rejectWithValue(message);
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: () => {
      clearPersistedAuth();
      return { ...emptyState };
    },
    resetAuthState: () => {
      clearPersistedAuth();
      return { ...emptyState };
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        persistAuthState(action.payload);
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Login failed';
        state.user = null;
        state.accessToken = null;
        clearPersistedAuth();
      });
  }
});

export const { logout, resetAuthState } = authSlice.actions;
export default authSlice.reducer;
