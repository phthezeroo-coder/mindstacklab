// ==== MENU DE ABAS ====
const menuTiles = document.querySelectorAll('.menu-tile');
const sections = document.querySelectorAll('.section');
menuTiles.forEach(tile=>{
  tile.addEventListener('click', ()=>{
    sections.forEach(s=>s.classList.remove('active'));
    document.getElementById(tile.dataset.section).classList.add('active');
  });
});

// ==== LISTA DE TAREFAS ====
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const addBtn = document.getElementById("add-btn");
const emptyState = document.getElementById("empty-state");
let todos = JSON.parse(localStorage.getItem("todos")||"[]");
function renderTodos(){
  todoList.innerHTML = "";
  if(todos.length === 0) { emptyState.hidden = false; return; } else { emptyState.hidden = true; }
  todos.forEach((todo, i) => {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.done ? " done" : "");
    li.innerHTML = `<input type="checkbox" ${todo.done ? "checked" : ""}><label>${todo.text}</label> <div class="todo-actions"><button class="icon-btn" onclick="removeTodo(${i})">✕</button></div>`;
    li.querySelector("input").onchange = () => toggle(i);
    todoList.appendChild(li);
  });
}
function toggle(i){ todos[i].done = !todos[i].done; localStorage.setItem("todos", JSON.stringify(todos)); renderTodos(); }
function removeTodo(i){ todos.splice(i,1); localStorage.setItem("todos", JSON.stringify(todos)); renderTodos(); }
addBtn.addEventListener("click", ()=>{
  if(todoInput.value.trim() === "") return;
  todos.push({text:todoInput.value,done:false});
  localStorage.setItem("todos",JSON.stringify(todos));
  todoInput.value = "";
  renderTodos();
});
todoInput.addEventListener("keypress", e=>{ if(e.key==="Enter"){ addBtn.click(); } });
renderTodos();
