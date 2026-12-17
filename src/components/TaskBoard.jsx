
import TaskList from "./TaskList";

function TaskBoard({ tasks, onToggleTask, onDeleteTask, onEditTask }) {
    return (
        <section>
            <h2>My Tasks</h2>

            <TaskList
                tasks={tasks}
                onToggleTask={onToggleTask}
                onDeleteTask={onDeleteTask}
                onEditTask={onEditTask}
            />
        </section>
    );
}

export default TaskBoard;
