const elFormCreate = document.getElementById("form-create")
const elFormEdit= document.getElementById("form-edit")
const elListGroupTodo = document.getElementById("list-group-todo")
// const elMessageCreate = document.getElementById("message-create")
const elTime = document.getElementById("time")

const elFullDay= document.getElementById("full-day")
const elHour = document.getElementById("hour")
const elMinute = document.getElementById("minute")
const elSecond = document.getElementById("second")
const elModal = document.getElementById("modal")
const elOvarlay = document.getElementById("ovarlay")


let editItemId 

// check 

let todos = JSON.parse(localStorage.getItem("list")) ? JSON.parse(localStorage.getItem("list")) : [];

if(todos.length) showTodos()

function setTodos (){
    localStorage.setItem("list", JSON.stringify(todos))
}

// time 

function getTime(){
    const now = new Date()
    const day = now.getDate() < 10 ? "0" + now.getDate  : now.getDate()
    const month = now.getMonth() < 10 ? "0" + (now.getMonth() + 1) : now.getMonth()
    const year = now.getFullYear()

    const hour = now.getHours() < 10 ? "0" + now.getHours()  : now.getHours()
    const minute = now.getMinutes() < 10 ? "0" + now.getMinutes()  : now.getMinutes()
    const second = now.getSeconds() < 10 ? "0" + now.getSeconds()  : now.getSeconds()

    const months = ["January","February","March","Aprel","May","June","July","August","September","October","November","December"]

    const month_title = now.getMonth()
    elFullDay.textContent = `${day} ${months[month_title]}, ${year}`
    elHour.textContent = `${hour} :`
    elMinute.textContent = `${minute} :`
    elSecond.textContent = second
    return `${hour}:${minute}, ${day}.${month}.${year}`
}

setInterval(getTime, 1000)


function showTodos () {

    const todos = JSON.parse(localStorage.getItem("list"))
    elListGroupTodo.innerHTML = ""
    todos.forEach((item, i) => {
        elListGroupTodo.innerHTML += `
          <li onclick="(setCompleted(${i}))" class="list-group-item flex justify-between border-1 border-gray-200 p-1 rounded-[7px] hover:bg-gray-100 ${item.completed == true ? "opacity-30" : "" }">
      ${item.text}
      <div class="todo-icons">
        <span class="opacity-50 mr-2">${item.time}</span>
        <button onclick=(editTodo(${i})) class="btn shadow-none  bg-white border-white">✏️</button>
        <button onclick=(deleteTodo(${i})) class="btn btn-active  bg-white border-white">🗑</button>
      </div>
    </li>
        `
    })
}

function showMessage (where, message) {
    document.getElementById(`${where}`).textContent = message;

    setTimeout(() => {
        document.getElementById(`${where}`).textContent = ""
    }, 2500)
}

// get todos 
elFormCreate.addEventListener("submit", (e) => {
    e.preventDefault()

    const todoText = elFormCreate['input-create'].value.trim()
    elFormCreate.reset()
    if(todoText.length){
        todos.push({text:todoText, time:getTime(), completed:false})
        setTodos()
        showTodos()
    } else {
        showMessage("message-create", "Please, enter some todo...")
    }
})

// deleteTodo 

function deleteTodo(id){
    const deletedTodos = todos.filter((item, i) => {
        return i !== id
    })

    todos = deletedTodos
    setTodos()
    showTodos()
}

// setCompleted

function setCompleted(id){
    const completedTodos = todos.map((item, i) => {
        if(id == i){
            return{...item, completed: item.completed == true ? false : true}
        }else{
            return{...item}
        }
    })

    todos = completedTodos
    setTodos()
    showTodos()
}

elFormEdit.addEventListener("click", (e) => {
    e.preventDefault

    const todoText = elFormEdit['input-edit'].value.trim()
    elFormEdit.reset()
    if(todoText.length){
        todos.splice(editItemId, 1,{text:todoText, time:getTime(), completed:false})
        setTodos()
        showTodos()
        close()
    } else {
        showMessage("message-edit", "Please, enter some todo...")
    }
})

document.addEventListener("keydown" , (e) => {
    if(e.which == 27){
        close()
    }
})

function editTodo(id){
    open()
    editItemId = id
}

function open(){
    elModal.classList.remove("hidden")
    elOvarlay.classList.remove("hidden")
}
function close(){
    elModal.classList.add("hidden")
    elOvarlay.classList.add("hidden")
}