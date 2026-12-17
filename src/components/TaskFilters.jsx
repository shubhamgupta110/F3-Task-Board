function TaskFilters({ currentFilter, onFilterChange }) {
    return (
        <div>
            <button
                onClick={() => onFilterChange("all")}
                disabled={currentFilter === "all"}
            >
                All
            </button>

            <button
                onClick={() => onFilterChange("active")}
                disabled={currentFilter === "active"}
            >
                Active
            </button>

            <button
                onClick={() => onFilterChange("done")}
                disabled={currentFilter === "done"}
            >
                Completed
            </button>
        </div>
    );
}

export default TaskFilters;