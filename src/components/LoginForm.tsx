import { useState } from 'react'

export default function LoginForm() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [enviado, setEnviado] = useState(false)

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        setEnviado(true)
    }

    return (
        <div className="card">
            <h2>Iniciar Sesión</h2>
            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="correo@ejemplo.com"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setEnviado(false) }}
                    required
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={e => { setPassword(e.target.value); setEnviado(false) }}
                    required
                />
                <button type="submit">Ingresar</button>
            </form>

            {enviado && (
                <div className="resultado">
                    <p><strong>Email:</strong> {email}</p>
                    <p><strong>Contraseña:</strong> {password}</p>
                </div>
            )}
        </div>
    )
}