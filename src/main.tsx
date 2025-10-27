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
import { Toaster } from 'react-hot-toast';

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
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: '#333',
                  color: '#fff',
                },
              }}
            />
          </Suspense>
        </BrowserRouter>
      </RelayEnvironmentProvider>
    </Provider>
  </StrictMode>
);
