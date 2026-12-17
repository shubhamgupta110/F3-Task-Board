
import TaskList from "./TaskList";

function KanbanBoard({ tasks, onToggleTask, onDeleteTask, onEditTask }) {
    const activeTasks = tasks.filter(task => !task.completed);
    const completedTasks = tasks.filter(task => task.completed);

    return (
        <section>
            <h2>Kanban Board</h2>

            <div>
                <div>
                    <h3>Active Tasks</h3>
                    <TaskList
                        tasks={activeTasks}
                        onToggleTask={onToggleTask}
                        onDeleteTask={onDeleteTask}
                        onEditTask={onEditTask}
                    />
                </div>

                <div>
                    <h3>Completed Tasks</h3>
                    <TaskList
                        tasks={completedTasks}
                        onToggleTask={onToggleTask}
                        onDeleteTask={onDeleteTask}
                        onEditTask={onEditTask}
                    />
                </div>
            </div>
        </section>
    );
}

export default KanbanBoard;
