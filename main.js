const elForm = document.querySelector (".js-todo-list");
const elCompletedBtn = document.querySelector (".js-true-btn")
const elNoCompletedBtn = document.querySelector(".js-no-completed-btn")
const elAllBtn = document.querySelector(".js-all-btn")

let todos = [];

function handleRenderTodos (arr){
    elForm.innerHTML = null;
    for(let todo of arr){
        let newLi = document.createElement("Li");
        let newP = document.createElement("P");
        newP.textContent = todo.title.toString()
        newLi.append(newP);
        elForm.append(newLi)
    }
};

async function getTodos() {
    try{
    let req = await fetch("https://jsonplaceholder.typicode.com/todos")
    let res  = await req.json();
    todos = res;
    handleRenderTodos(todos)   } 
    catch(err){
        console.log(err)
    }
};
 getTodos()

 elCompletedBtn.addEventListener("click", () => {
    let filtertrue = todos.filter  (todo => todo.completed == true)
    handleRenderTodos(filtertrue)
 }
 );
elNoCompletedBtn.addEventListener("click", () => {
    let filterfalse = todos.filter (todo =>todo.completed == false)
    handleRenderTodos(filterfalse)

});
elAllBtn.addEventListener("click" , getTodos)
