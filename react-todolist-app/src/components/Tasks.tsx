import { useState } from "react";
import ListItem from "./ListItem";
import "./Tasks.css";

type TasksProps = {
  taskList: { task: string; key: number; completed: boolean }[];
  displayUpdate: number;
};

const Task = ({ taskList }: TasksProps) => {
  const [tasks, setTasks] = useState(taskList);

  return (
    <div>
      <h1 className="tasks-header">Tasks</h1>
      <h3 className="tasks-tip">Tip: click on a task to mark it as done</h3>
      <ol>
        {taskList.map((currentTask, index) => (
          <li key={currentTask.key}>
            <span>
              <ListItem item={currentTask}></ListItem>
              <button
                onClick={() => {
                  setTasks(taskList.splice(index, 1));
                }}
              >
                Remove
              </button>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Task;
