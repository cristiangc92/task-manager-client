import { useState } from "react"
import styles from "./TaskForm.module.css"

export default function TaskForm({ onSubmit, initialData = {}, buttonLabel = "Crear tarea" }) {
    const [form, setForm] = useState({
        title: initialData.title || "",
        description: initialData.description || "",
        status: initialData.status || "pending",
        priority: initialData.priority || "medium"
    })

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        onSubmit(form)
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <input
                type="text"
                name="title"
                placeholder="Título"
                value={form.title}
                onChange={handleChange}
                required
            />
            <textarea
                name="description"
                placeholder="Descripción (opcional)"
                value={form.description}
                onChange={handleChange}
            />
            <select name="status" value={form.status} onChange={handleChange}>
                <option value="pending">Pendiente</option>
                <option value="in_progress">En progreso</option>
                <option value="done">Completada</option>
            </select>
            <select name="priority" value={form.priority} onChange={handleChange}>
                <option value="low">Baja</option>
                <option value="medium">Media</option>
                <option value="high">Alta</option>
            </select>
            <button className={styles.button} type="submit">{buttonLabel}</button>
        </form>
    )
}