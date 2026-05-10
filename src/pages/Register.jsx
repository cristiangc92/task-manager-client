import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext"
import api from "../api/axios"
import styles from "./Register.module.css"

export default function Register() {
    const [form, setForm] = useState({ name: "", email: "", password: "" })
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false)
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError(null)
        setLoading(true)

        try {
            const { data } = await api.post("/auth/register", form)
            login(data.user, data.token)
            navigate("/tasks")
        } catch (error) {
            setError(error.response?.data?.error || "Error al registrase")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>Crear cuenta</h1>
                <form className={styles.form} onSubmit={handleSubmit}>
                    <input type="text"
                        name="name"
                        placeholder="Nombre"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />
                    <input type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                    <input type="password"
                        name="password"
                        placeholder="Contraseña"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />
                    {error && <p className={styles.error}>{error}</p>}
                    <button type="submit" disabled={loading}>
                        {loading ? "Cargando..." : "Registrarse"}
                    </button>
                </form>
                <p>¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link></p>
            </div>
        </div>
    )
}