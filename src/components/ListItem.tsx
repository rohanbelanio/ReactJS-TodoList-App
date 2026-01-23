import { useState } from "react";

type ListItemProps = {
  item: { task: string; key: number; completed: boolean };
};

const ListItem = ({ item }: ListItemProps) => {
  const [completed, setCompleted] = useState(false);

  return (
    <p
      style={{ textDecoration: completed ? "line-through" : "none" }}
      onClick={() => {
        item.completed = !item.completed;
        setCompleted(!completed);
      }}
    >
      {item.task}
    </p>
  );
};

export default ListItem;
