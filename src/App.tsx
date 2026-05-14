import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'
import GestionProducto from './components/GestionProducto'
import './App.css'

function App() {
  return (
      <div className="app">
        <h1>RemiSoft</h1>
        <LoginForm />
        <RegisterForm />
        <GestionProducto />
      </div>
  )
}

export default App