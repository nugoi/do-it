"use client";
import React, { useEffect, useState } from "react";
import styles from "./todo.module.css";

const TodoPage = () => {
  const [task, setTask] = useState("");
  const [tasksArray, setTasksArray] = useState([]);

  const onChange = (e) => {
    setTask(e.target.value);
    console.log(task);
  };

  const addTask = (id) => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      task: task,
      completed: false,
    };

    setTasksArray((prevTasks) => [...prevTasks, newTask]);
    setTask("");
  };

  const removeTask = (id) => {
    setTasksArray((prevTasks) => prevTasks.filter((t) => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasksArray((prevTasks) =>
      prevTasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t,
      ),
    );
  };

  useEffect(() => {
    if (localStorage.getItem("todoTasks") === null) return;

    const dataInStorage = JSON.parse(localStorage.getItem("todoTasks"));
    if (dataInStorage.length > 0) setTasksArray(dataInStorage);

  }, []);

  useEffect(() => {
    localStorage.setItem("todoTasks", JSON.stringify(tasksArray));
  }, [tasksArray]);

  // Enter-ის listener:
  const onKeyDown = (e) => {
    if (e.key === "Enter") addTask();
  };

  return (
    <div className={styles.todoCont}>
      <div className={styles.inputCont}>
        <input
          type="text"
          placeholder="write a new Task"
          onChange={onChange}
          value={task}
          onKeyDown={onKeyDown}
          className={styles.inputField}
        />
        <button onClick={addTask}>Add Task</button>
      </div>
      <ol className={styles.listCont}>
        <p className={styles.taskCont}>
          {tasksArray.filter((t) => !t.completed).lenght}tasks remaining
        </p>
        {tasksArray.map((t, index, array) => {
          return (
            <div key={t.id} className={styles.taskCont}>
              <li
                onClick={() => toggleTask(t.id)}
                className={t.completed ? styles.done : ""}
              >
                {t.task}
              </li>
              <button className={styles.rmBtn} onClick={() => removeTask(t.id)}>
                X
              </button>
            </div>
          );
        })}

        {tasksArray.length === 0 && <h3>{"No tasks:)"}</h3>}
      </ol>
    </div>
  );
};

export default TodoPage;
