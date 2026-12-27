import { useState, useRef } from "react";
import { DeleteOffsetIcon, SendIcon } from "@thesvg/ui-react";

function App() {
  const [task, setTask] = useState([]);
  const inputRef = useRef();
  const namper = task.filter((item) => item.completed === false )
  const handleAdd = (e) => {
    const text = inputRef.current.value;
    const newitem = { completed: false, text };
    e.preventDefault()
    if (text === "") {
      console.error("not task");
    } else {
      setTask([...task, newitem]);
      inputRef.current.value = "";
    }
  };
  const handleItemDaone = (index) => {
    const newtask = [...task];
    newtask[index].completed = !newtask[index].completed;
    setTask(newtask);
  };
  const handleDelete = (index) => {
    const newtask = [...task];
    newtask.splice(index, 1)
    setTask(newtask)
  };
  
  return (
    <div className="App">
      <h1 className="headline">task manager</h1>
      <div className="container">
        <form className="add-item">
          <input type="text" ref={inputRef} placeholder="Add Task" />
          <button type="submit" onClick={handleAdd} className="BA">
           <span><SendIcon size={18}/></span>Add
          </button>
        </form>
        
        <ul className="list">
          {task.map(({ text, completed }, index) => {
            return (
              <li key={index}>
                <button className={completed ? "dara-done" : "Dara"} onClick={() => handleItemDaone(index)}></button>
                <span  className={completed ? "done" : ""}  onClick={() => handleItemDaone(index)}>{text}</span>
                <button onClick={() => handleDelete(index)} className="BD">
                  <DeleteOffsetIcon size={20} />
                </button>
              </li>
            );
          })}
        </ul>
      <span className="Baga3a">Tasks Remaining: {namper.length}</span>
      </div>
    </div>
  );
}

export default App;
