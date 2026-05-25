import AppProviders from './context/AppProviders'
import AppRouter from './router/AppRouter'
import './App.css'

function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  )
}

export default App
