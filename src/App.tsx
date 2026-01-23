import "./App.css";
import SubmissionBox from "./components/SubmissionBox";
import Tasks from "./components/Tasks";
import { useState } from "react";

const tasks: { task: string; key: number; completed: boolean }[] = [];

function App() {
  const [update, setUpdate] = useState(0);

  return (
    <>
      <SubmissionBox taskList={tasks} toggleUpdate={setUpdate}></SubmissionBox>
      <Tasks taskList={tasks} displayUpdate={update}></Tasks>
    </>
  );
}

export default App;
