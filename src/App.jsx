
import { useState, useEffect } from "react";

import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskFilters from "./components/TaskFilters";
import TaskCounters from "./components/TaskCounters";
import TaskBoard from "./components/TaskBoard";
import KanbanBoard from "./components/KanbanBoard";

import "./App.css";

function App() {
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("tasks");
        return savedTasks ? JSON.parse(savedTasks) : [];
    });

    const [currentFilter, setCurrentFilter] = useState("all");
    const [currentView, setCurrentView] = useState("list");
    const [currentSort, setCurrentSort] = useState("default");
    const [lastAction, setLastAction] = useState(null);

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    function addTask(title) {
        const newTask = {
            id: Date.now(),
            title: title,
            completed: false,
        };

        setTasks(previousTasks => [...previousTasks, newTask]);
    }

    function toggleTask(id) {
        setTasks(previousTasks =>
            previousTasks.map(task =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    }

    function deleteTask(id) {
        const taskIndex = tasks.findIndex(task => task.id === id);

        if (taskIndex === -1) return;

        const deletedTask = tasks[taskIndex];

        setLastAction({
            type: "delete",
            task: deletedTask,
            index: taskIndex,
        });

        setTasks(previousTasks =>
            previousTasks.filter(task => task.id !== id)
        );
    }

    function editTask(id, newTitle) {
        const task = tasks.find(item => item.id === id);

        if (!task || task.title === newTitle) return;

        setLastAction({
            type: "edit",
            taskId: id,
            oldTitle: task.title,
        });

        setTasks(previousTasks =>
            previousTasks.map(task =>
                task.id === id
                    ? { ...task, title: newTitle }
                    : task
            )
        );
    }

    function undoLastAction() {
        if (!lastAction) return;

        if (lastAction.type === "delete") {
            setTasks(previousTasks => {
                const updatedTasks = [...previousTasks];
                updatedTasks.splice(lastAction.index, 0, lastAction.task);
                return updatedTasks;
            });
        } else if (lastAction.type === "edit") {
            setTasks(previousTasks =>
                previousTasks.map(task =>
                    task.id === lastAction.taskId
                        ? { ...task, title: lastAction.oldTitle }
                        : task
                )
            );
        }

        setLastAction(null);
    }

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "done") {
            return task.completed;
        }

        return true;
    });

    const sortedTasks = [...filteredTasks];

    if (currentSort === "az") {
        sortedTasks.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    } else if (currentSort === "za") {
        sortedTasks.sort((a, b) =>
            b.title.localeCompare(a.title)
        );
    }

    const totalTasks = tasks.length;
    const activeTasks = tasks.filter(task => !task.completed).length;
    const completedTasks = tasks.filter(task => task.completed).length;

    return (
        <div>
            <Header totalTasks={totalTasks} />

            <TaskCounters
                totalTasks={totalTasks}
                activeTasks={activeTasks}
                completedTasks={completedTasks}
            />

            <TaskForm onAddTask={addTask} />

            <TaskFilters
                currentFilter={currentFilter}
                onFilterChange={setCurrentFilter}
            />

            <div>
                <label htmlFor="sort-tasks">Sort Tasks: </label>

                <select
                    id="sort-tasks"
                    value={currentSort}
                    onChange={event => setCurrentSort(event.target.value)}
                >
                    <option value="default">Default</option>
                    <option value="az">A-Z</option>
                    <option value="za">Z-A</option>
                </select>
            </div>

            <div>
                <button
                    onClick={undoLastAction}
                    disabled={!lastAction}
                >
                    Undo Last Action
                </button>
            </div>

            <div>
                <button onClick={() => setCurrentView("list")}>
                    List View
                </button>

                <button onClick={() => setCurrentView("kanban")}>
                    Kanban View
                </button>
            </div>

            {currentView === "list" ? (
                <TaskBoard
                    tasks={sortedTasks}
                    onToggleTask={toggleTask}
                    onDeleteTask={deleteTask}
                    onEditTask={editTask}
                />
            ) : (
                <KanbanBoard
                    tasks={sortedTasks}
                    onToggleTask={toggleTask}
                    onDeleteTask={deleteTask}
                    onEditTask={editTask}
                />
            )}
        </div>
    );
}

export default App;
