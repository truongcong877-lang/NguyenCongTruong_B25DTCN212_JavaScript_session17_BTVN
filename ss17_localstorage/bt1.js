const todos = [
    { task: "Mua bánh chưng", done: false },
    { task: "Dọn nhà đón Tết", done: false },
    { task: "Gói bánh chưng", done: false },
    { task: "Trang trí nhà cửa", done: false }
];

const list = document.getElementById("todoList");

const renderTodos = (data) => {
    list.innerHTML = "";

    data.forEach(todo => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span>🌸 ${todo.task}</span>
            <span class="status">${todo.done ? "Đã làm" : "Chưa làm"}</span>
        `;

        list.appendChild(li);
    });
};

const saved = localStorage.getItem("myTodos");

if (!saved) {

    renderTodos(todos);

    localStorage.setItem("myTodos", JSON.stringify(todos));

} else {

    const data = JSON.parse(saved);
    renderTodos(data);

}