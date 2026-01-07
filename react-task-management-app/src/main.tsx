import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.tsx'
import { Provider } from "react-redux";
import { store } from './app/store.tsx';
import { ToastContainer } from 'react-toastify';
import "./index.css";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
    <App />
    <ToastContainer
        position="top-center"
        autoClose={8000}
        hideProgressBar
        newestOnTop
        closeOnClick
        pauseOnHover
      />
    </Provider>
  </StrictMode>,
)
