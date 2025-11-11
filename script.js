let list_show = document.getElementById("list")

let input = document.getElementById("input")

let add_btn = document.getElementById("submit")

let wrong = document.getElementById("wrong-input")

function creating(task) {
    let element = document.createElement("div")
    element.classList.add("show-content")
    
    element.textContent = task
    list_show.appendChild(element)
    
    input.disabled = false
    
    
    // ..... creating cancel using X.
    let cross = document.createElement("button")
    cross.classList.add("cross")
    cross.textContent = "X"
    element.appendChild(cross)

    cross.addEventListener("click", (e) => {
        e.stopPropagation()
        list_show.removeChild(element)
        deltask(task)   
    })
    
    // ..... Creat Tik mark for cpmpleting the task.
    element.addEventListener("click", function () {
        element.classList.toggle("completed")
        taskboard()
    })

}

//,,,,,,,,,Tsk saving
function saveTask(task) {
    let savedTask = JSON.parse(localStorage.getItem("todo"))||[]
    savedTask.push(task)
    localStorage.setItem("todo",JSON.stringify(savedTask))
    taskboard()
    
}

//,,,,,,,,,,deltask
function deltask(tasktext) {
    let savedTask = JSON.parse(localStorage.getItem("todo")) || []
    let updateTask = savedTask.filter(t=>t!==tasktext)
    localStorage.setItem("todo",JSON.stringify(updateTask))
    taskboard()
}

//,,,,,,,,,,,load tasksf
function loadtask() {
    let savedTask = JSON.parse(localStorage.getItem("todo") )|| []
    savedTask.forEach(task => creating(task))
    taskboard()
}

window.addEventListener("load",loadtask)


add_btn.addEventListener('click', () => {
    // input.disabled = true
    
    let inputValue = input.value.trim()
    if (inputValue !== '') {
        creating(inputValue)
        saveTask(inputValue)
        
        input.value = ''
        wrong.textContent = ''

    }
    else {
        // input.disabled = true
        // input.disabled = false
        wrong.textContent = "Please enter a vlue."
    }
})


let clearall = document.getElementById("clearall")
clearall.addEventListener("click",()=>{
    localStorage.removeItem('todo')
    list_show.innerHTML = ""
})

function taskboard() {
    let total = JSON.parse(localStorage.getItem('todo')) || []
    let total_length = total.length
    
    let compleation = document.querySelectorAll(".completed").length
    let remain = total_length-compleation


    let all = document.getElementById('total').textContent = total_length
    let cpm = document.getElementById('compleation').textContent = compleation
    let panding = document.getElementById('remaining').textContent = remain
}


let refresh = document.getElementById("refresh")

refresh.addEventListener('click',function () {
    window.location.reload();
})