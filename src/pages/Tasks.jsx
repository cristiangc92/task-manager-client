import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom";
import api from "../api/axios"
import TaskCard from "../components/TaskCard"
import TaskForm from "../components/TaskForm"
import styles from "./Tasks.module.css"

export default function Tasks() {
    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [editingTask, setEditingTask] = useState(null)
    const [showForm, setShowForm] = useState(false)
    const [filters, setFilters] = useState({ status: "", priority: "" })
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const fetchTasks = async () => {
        try {
            const params = {}
            if (filters.status) params.status = filters.status
            if (filters.priority) params.priority = filters.priority

            const { data } = await api.get("/tasks", { params })
            setTasks(data)
        } catch (error) {
            setError("Error al cargar las tareas")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchTasks()
    }, [filters])

    const handleCreate = async (form) => {
        try {
            const { data } = await api.post("/tasks", form)
            setTasks([data, ...tasks])
            setShowForm(false)
        } catch (error) {
            setError("Error al crear la tarea")
        }
    }

    const handleUpdate = async (form) => {
        try {
            const { data } = await api.put(`/tasks/${editingTask.id}`, form)
            setTasks(tasks.map((t) => (t.id === data.id ? data : t)))
            setEditingTask(null)
        } catch (error) {
            setError("Error al actualizar la tarea")
        }
    }

    const handleDelete = async (id) => {
        try {
            await api.delete(`/tasks/${id}`)
            setTasks(tasks.filter((t) => t.id !== id))
        } catch (error) {
            setError("Error al eliminar la tarea")
        }
    }

    const handleLogout = () => {
        logout()
        navigate("/login")
    }

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value })
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1>Hola, {user.name} 👋</h1>
                <button onClick={handleLogout}>Cerrar sesión</button>
            </div>

            {/* Filtros */}
            <div className={styles.filters}>
                <select name="status" value={filters.status} onChange={handleFilterChange}>
                    <option value="">Todos los estados</option>
                    <option value="pending">Pendiente</option>
                    <option value="in_progress">En progreso</option>
                    <option value="done">Completada</option>
                </select>
                <select name="priority" value={filters.priority} onChange={handleFilterChange}>
                    <option value="">Todas las prioridades</option>
                    <option value="low">Baja</option>
                    <option value="medium">Media</option>
                    <option value="high">Alta</option>
                </select>
            </div>

            {/* Formulario crear */}
            <button className={styles.newButton} onClick={() => { setShowForm(!showForm), setEditingTask(null) }}>
                {showForm ? "Cancelar" : "Nueva tarea"}
            </button>

            {showForm && !editingTask && (
                <TaskForm onSubmit={handleCreate} buttonLabel="Crear tarea" />
            )}

            {/* Formulario editar */}
            {editingTask && (
                <div className={styles.editSection}>
                    <h2 className={styles.editTitle}>Editar tarea</h2>
                    <TaskForm
                        onSubmit={handleUpdate}
                        initialData={editingTask}
                        buttonLabel="Guardar cambios"
                    />
                    <button className={styles.cancelButton} onClick={() => setEditingTask(null)}>Cancelar</button>
                </div>
            )}

            {/* Lista de tareas */}
            {error && <p className={styles.error}>{error}</p>}
            {loading ? (
                <p className={styles.empty}>Cargando tareas...</p>
            ) : tasks.length === 0 ? (
                <p className={styles.empty}>No tenés tareas todavía. ¡Creá una!</p>
            ) : (
                <div className={styles.taskList}>
                    {tasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onDelete={handleDelete}
                        onEdit={(task) => { setEditingTask(task), setShowForm(false) }}
                    />
                    ))}
                </div>
            )}
        </div>
    )
}