import styles from "./page.module.css";
import TodoApp from "@/components/Todo/todo";

const TodoPage = () => {
  return (
    <div className={styles.todoCont}>
      <h1 className={styles.title}>MY TASKS</h1>
      <p className={styles.subtitle}>Organize your day and stay productive.</p>

      <TodoApp />
    </div>
  );
};

export default TodoPage;
