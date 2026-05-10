import styles from "./TaskCard.module.css"

export default function TaskCard({ task, onDelete, onEdit }) {
  const statusLabels = {
    pending: "Pendiente",
    in_progress: "En progreso",
    done: "Completada"
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>{task.title}</h3>
        <span className={`${styles.priority} ${styles[task.priority]}`}>
          {task.priority}
        </span>
      </div>
      {task.description && <p className={styles.description}>{task.description}</p>}
      <p className={styles.status}>Estado: {statusLabels[task.status]}</p>
      <div className={styles.actions}>
        <button className={styles.editButton} onClick={() => onEdit(task)}>Editar</button>
        <button className={styles.deleteButton} onClick={() => onDelete(task.id)}>Eliminar</button>
      </div>
    </div>
  )
}