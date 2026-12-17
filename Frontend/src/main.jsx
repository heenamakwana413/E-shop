import { createContext, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

export const userContext = createContext();

const user = localStorage.getItem("fullName");
createRoot(document.getElementById('root')).render(
  <StrictMode>
<userContext.Provider value={user}>
    <App />
    </userContext.Provider>
  </StrictMode>,
)
