
import { useState } from "react";

function TaskList({ tasks, onToggleTask, onDeleteTask, onEditTask }) {
    const [editingTaskId, setEditingTaskId] = useState(null);
    const [editedTitle, setEditedTitle] = useState("");

    function handleEdit(task) {
        setEditingTaskId(task.id);
        setEditedTitle(task.title);
    }

    function handleSave(taskId) {
        const newTitle = editedTitle.trim();

        if (newTitle === "") {
            return;
        }

        onEditTask(taskId, newTitle);
        setEditingTaskId(null);
        setEditedTitle("");
    }

    function handleCancel() {
        setEditingTaskId(null);
        setEditedTitle("");
    }

    return (
        <div>
            {tasks.length === 0 ? (
                <p>No tasks found.</p>
            ) : (
                tasks.map((task) => (
                    <div key={task.id}>
                        {editingTaskId === task.id ? (
                            <>
                                <input
                                    type="text"
                                    value={editedTitle}
                                    onChange={(event) =>
                                        setEditedTitle(event.target.value)
                                    }
                                />

                                <button onClick={() => handleSave(task.id)}>
                                    Save
                                </button>

                                <button onClick={handleCancel}>
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <>
                                <span
                                    style={{
                                        textDecoration: task.completed
                                            ? "line-through"
                                            : "none",
                                    }}
                                >
                                    {task.title}
                                </span>

                                <button onClick={() => handleEdit(task)}>
                                    Edit
                                </button>

                                <button onClick={() => onToggleTask(task.id)}>
                                    {task.completed ? "Undo" : "Done"}
                                </button>

                                <button onClick={() => onDeleteTask(task.id)}>
                                    Delete
                                </button>
                            </>
                        )}
                    </div>
                ))
            )}
        </div>
    );
}

export default TaskList;
