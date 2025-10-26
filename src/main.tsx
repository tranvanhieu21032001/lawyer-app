import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { RelayEnvironmentProvider } from 'react-relay';
import './index.css';
import App from './App.tsx';
import { store } from './app/store';
import relayEnvironment, { configureRelayEnvironment } from './lib/relay/environment';
import { logout } from './features/auth/authSlice';

configureRelayEnvironment({
  getAccessToken: () => store.getState().auth.accessToken,
  onUnauthorized: () => {
    store.dispatch(logout());
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <RelayEnvironmentProvider environment={relayEnvironment}>
        <BrowserRouter>
          <Suspense fallback={<div className="p-8 text-center text-slate-500">Loading…</div>}>
            <App />
          </Suspense>
        </BrowserRouter>
      </RelayEnvironmentProvider>
    </Provider>
  </StrictMode>
);
