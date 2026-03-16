const initialTodos = [
 {task:"Mua bánh chưng", done:true},
 {task:"Dọn nhà đón Tết", done:true},
 {task:"Gói bánh chưng", done:false},
 {task:"Trang trí nhà cửa", done:false}
];

const list = document.getElementById("todoList");
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearAllBtn");
const stats = document.getElementById("stats");

let todos = JSON.parse(localStorage.getItem("myTodos")) || initialTodos;

localStorage.setItem("myTodos", JSON.stringify(todos));



const updateStats = () => {

    const total = todos.length;

    const done = todos.filter(t => t.done).length;

    const percent = total === 0 ? 0 : Math.round(done/total * 100);

    stats.textContent =
    `Tổng công việc: ${total} | Đã hoàn thành: ${done} (${percent}%)`;

};



const renderTodos = () => {

    list.innerHTML = "";

    if(todos.length === 0){

        list.innerHTML = "<li>Chưa có công việc nào...</li>";
        updateStats();
        return;
    }

    todos.forEach((todo,index)=>{

        const li = document.createElement("li");

        if(todo.done) li.classList.add("done");

        const text = document.createElement("span");
        text.textContent = todo.task;


        text.onclick = () => {

            todos[index].done = !todos[index].done;

            localStorage.setItem("myTodos", JSON.stringify(todos));

            renderTodos();
        };



        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️";

        editBtn.onclick = (e) => {

            e.stopPropagation();

            const editInput = document.createElement("input");
            editInput.value = todo.task;

            li.replaceChild(editInput,text);

            editInput.focus();
            editInput.select();

            editInput.addEventListener("keydown",(event)=>{

                if(event.key === "Enter"){

                    const newText = editInput.value.trim();

                    if(newText === ""){
                        alert("Tên công việc không được rỗng");
                        return;
                    }

                    todos[index].task = newText;

                    localStorage.setItem("myTodos", JSON.stringify(todos));

                    renderTodos();
                }

                if(event.key === "Escape"){
                    renderTodos();
                }

            });

        };



        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️";

        deleteBtn.onclick = (e) => {

            e.stopPropagation();

            if(confirm("Bạn có chắc muốn xóa công việc này?")){

                todos.splice(index,1);

                localStorage.setItem("myTodos", JSON.stringify(todos));

                renderTodos();
            }

        };



        li.appendChild(text);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        list.appendChild(li);

    });

    updateStats();
};



const addTask = () => {

    const text = input.value.trim();

    if(text === ""){
        alert("Vui lòng nhập công việc");
        return;
    }

    todos.unshift({
        task:text,
        done:false
    });

    localStorage.setItem("myTodos", JSON.stringify(todos));

    input.value = "";

    renderTodos();
};



addBtn.onclick = () => addTask();


input.addEventListener("keypress",(e)=>{
    if(e.key === "Enter") addTask();
});



clearBtn.onclick = () => {

    if(confirm("Bạn có chắc muốn xóa toàn bộ danh sách công việc?")){

        todos = [];

        localStorage.setItem("myTodos", JSON.stringify(todos));

        renderTodos();
    }

};


renderTodos();