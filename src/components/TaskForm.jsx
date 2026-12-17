function TaskForm({ onAddTask }) {
    function handleSubmit(event) {
        event.preventDefault();

        const taskTitle = event.target.elements.task.value.trim();

        if (taskTitle === "") {
            return;
        }

        onAddTask(taskTitle);
        event.target.reset();
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="task"
                placeholder="Enter a new task"
            />

            <button type="submit">Add Task</button>
        </form>
    );
}

export default TaskForm;