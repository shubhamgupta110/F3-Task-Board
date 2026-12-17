function TaskCounters({ totalTasks, activeTasks, completedTasks }) {
    return (
        <div>
            <p>Total Tasks: {totalTasks}</p>
            <p>Active Tasks: {activeTasks}</p>
            <p>Completed Tasks: {completedTasks}</p>
        </div>
    );
}

export default TaskCounters;