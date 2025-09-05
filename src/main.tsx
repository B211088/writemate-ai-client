import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Provider } from 'react-redux'
import { store } from './app/store.tsx'
import { RouterProvider } from 'react-router-dom'
import { router } from './app/routes/index.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
     <Provider store={store}>
        <RouterProvider  router={router}/>
     </Provider>
  </StrictMode>,
)
