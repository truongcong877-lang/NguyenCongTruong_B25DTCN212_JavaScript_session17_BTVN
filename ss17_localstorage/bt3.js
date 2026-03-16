const initialTodos = [
 {task:"Mua bánh chưng", done:true},
 {task:"Dọn nhà đón Tết", done:true},
 {task:"Gói bánh chưng", done:false},
 {task:"Trang trí nhà cửa bằng hoa mai, hoa đào", done:false},
 {task:"Mua phong bao lì xì", done:false},
 {task:"Chuẩn bị mâm ngũ quả", done:false}
];

const list = document.getElementById("todoList");
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");

let todos = JSON.parse(localStorage.getItem("myTodos")) || initialTodos;

localStorage.setItem("myTodos", JSON.stringify(todos));

const renderTodos = () => {
    list.innerHTML = "";

    todos.forEach((todo, index) => {
        const li = document.createElement("li");

        li.textContent = todo.task;

        if (todo.done){
            li.classList.add("done");
        };

        li.onclick = () => {
            todos[index].done = !todos[index].done;

            localStorage.setItem("myTodos", JSON.stringify(todos));

            renderTodos();
        };

        list.appendChild(li);
    });
};

const addTask = () => {
    const text = input.value.trim();

    if (text === "") {
        alert("Vui lòng nhập tên công việc");
        return;
    }

    const newTask = {
        task: text,
        done: false,
    };

    todos.unshift(newTask);

    localStorage.setItem("myTodos", JSON.stringify(todos));

    input.value = "";

    renderTodos();
};

addBtn.onclick = () => addTask();

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter"){
        addTask();
    };
});

renderTodos();