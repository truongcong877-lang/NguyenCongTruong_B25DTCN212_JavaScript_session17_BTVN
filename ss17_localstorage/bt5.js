const initialTodos = [
 {task:"Mua bánh chưng", done:true},
 {task:"Dọn nhà đón Tết", done:true},
 {task:"Gói bánh chưng", done:false},
 {task:"Trang trí nhà cửa", done:false}
];

const list = document.getElementById("todoList");
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");

let todos = JSON.parse(localStorage.getItem("myTodos")) || initialTodos;

localStorage.setItem("myTodos", JSON.stringify(todos));

const renderTodos = () => {

    list.innerHTML="";

    todos.forEach((todo,index)=>{

        const li=document.createElement("li");

        if(todo.done) li.classList.add("done");

        const text=document.createElement("span");
        text.textContent=todo.task;

        text.onclick=()=>{
            todos[index].done=!todos[index].done;
            localStorage.setItem("myTodos",JSON.stringify(todos));
            renderTodos();
        };

        const editBtn=document.createElement("button");
        editBtn.textContent="✏️";

        editBtn.onclick=(e)=>{

            e.stopPropagation();

            const editInput=document.createElement("input");
            editInput.type="text";
            editInput.value=todo.task;

            li.replaceChild(editInput,text);

            editInput.focus();
            editInput.select();

            editInput.addEventListener("keydown",(event)=>{

                if(event.key==="Enter"){

                    const newText=editInput.value.trim();

                    if(newText===""){
                        alert("Tên công việc không được rỗng");
                        return;
                    }

                    todos[index].task=newText;

                    localStorage.setItem("myTodos",JSON.stringify(todos));

                    renderTodos();
                }

                // hủy khi Esc
                if(event.key==="Escape"){
                    renderTodos();
                }

            });

        };

        const delBtn=document.createElement("button");
        delBtn.textContent="🗑️";

        delBtn.onclick=(e)=>{

            e.stopPropagation();

            const confirmDelete=confirm("Bạn có chắc muốn xóa công việc này?");

            if(confirmDelete){

                todos.splice(index,1);

                localStorage.setItem("myTodos",JSON.stringify(todos));

                renderTodos();
            }

        };

        li.appendChild(text);
        li.appendChild(editBtn);
        li.appendChild(delBtn);

        list.appendChild(li);

    });

};

const addTask = () => {

    const text=input.value.trim();

    if(text==="") return alert("Vui lòng nhập công việc");

    const newTask={
        task:text,
        done:false
    };

    todos.unshift(newTask);

    localStorage.setItem("myTodos",JSON.stringify(todos));

    input.value="";

    renderTodos();
};

addBtn.onclick=()=>addTask();

input.addEventListener("keypress",(e)=>{
    if(e.key==="Enter") addTask();
});

renderTodos();