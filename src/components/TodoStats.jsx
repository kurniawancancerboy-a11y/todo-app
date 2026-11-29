function TodoStats({ todos }) {
  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const pending = total - completed;

  return (
    <div className="todo-stats">
      <div>
        <h3>{total}</h3>
        <p>Total Tugas</p>
      </div>

      <div>
        <h3>{completed}</h3>
        <p>Selesai</p>
      </div>

      <div>
        <h3>{pending}</h3>
        <p>Belum Selesai</p>
      </div>
    </div>
  );
}

export default TodoStats;