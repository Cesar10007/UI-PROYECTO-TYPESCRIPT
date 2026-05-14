import { useState } from 'react'

export default function RegisterForm() {
    const [nombre, setNombre] = useState('')
    const [email, setEmail] = useState('')
    const [pass, setPass] = useState('')
    const [enviado, setEnviado] = useState(false)

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault()
        setEnviado(true)
    }

    return (
        <div className="card">
            <h2>Registro</h2>
            <form onSubmit={handleRegister}>
                <input
                    placeholder="Nombre completo"
                    value={nombre}
                    onChange={e => { setNombre(e.target.value); setEnviado(false) }}
                    required
                />
                <input
                    type="email"
                    placeholder="correo@ejemplo.com"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setEnviado(false) }}
                    required
                />
                <input
                    type="password"
                    placeholder="Mínimo 8 caracteres"
                    value={pass}
                    onChange={e => { setPass(e.target.value); setEnviado(false) }}
                    required
                />
                <button type="submit">Crear cuenta</button>
            </form>

            {enviado && (
                <div className="resultado">
                    <p><strong>Nombre:</strong> {nombre}</p>
                    <p><strong>Email:</strong> {email}</p>
                    <p><strong>Contraseña:</strong> {pass}</p>
                </div>
            )}
        </div>
    )
}