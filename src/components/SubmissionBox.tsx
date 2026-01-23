import { useState } from "react";
import "./SubmissionBox.css";

type SubmissionBoxProps = {
  taskList: { task: string; key: number; completed: boolean }[];
  toggleUpdate: any;
};

let count = 0;

const SubmissionBox = ({ taskList, toggleUpdate }: SubmissionBoxProps) => {
  let [currentTask, setTask] = useState("");

  return (
    <div className="submissionbox-body">
      <h1 className="submissionbox-header">Task Submission Box</h1>
      <form>
        <input
          className="submissionbox-input"
          value={currentTask}
          placeholder="Enter your task here"
          type="text"
          onChange={(e) => setTask(e.target.value)}
        ></input>
        <button
          className="submissionbox-submit"
          type="submit"
          onClick={(e) => {
            e.preventDefault();
            if (currentTask.length < 1) {
              alert("Error: invalid submission");
              return;
            }
            taskList.push({
              task: currentTask,
              // NOTE: Date.now() is a very primitive fix, ensure that in a real application you use a much more complex key value for each list item
              key: Date.now(),
              completed: false,
            });
            setTask("");
            count++;
            toggleUpdate(count);
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default SubmissionBox;
