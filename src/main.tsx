import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { AuthProvider } from './contexts/AuthContext'
import { FamilyProvider } from './contexts/FamilyContext'
import { SessionProvider } from './contexts/SessionContext'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <FamilyProvider>
        <SessionProvider>
          <App />
        </SessionProvider>
      </FamilyProvider>
    </AuthProvider>
  </React.StrictMode>,
)
