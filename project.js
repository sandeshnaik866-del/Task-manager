const input=document.getElementById("task-input");
const btn=document.getElementById("task-btn");
const ul=document.getElementById("task-list");

let tasks=[];

function addTask(){

    let text=input.value;

    if(text.trim() === ""){
       return;
    }

    tasks.push({
       text:text,
       completed:falsebut 
    });
    saveTasks();

    input.value="";

    renderTask();

}

function renderTask(){
    ul.innerHTML="";
    const message=document.createElement("p");
    if(tasks.length==0){
        message.textContent="No tasks added yet";
        ul.appendChild(message)
    }
    tasks.forEach(function(task,index){
        let li=document.createElement("li");
        const checkbox=document.createElement("input");
        checkbox.type="checkbox";
        checkbox.checked=task.completed;
        const span=document.createElement("span");
        span.textContent=task.text;
        if(task.completed){
            span.classList.add("completed");
        }
        const button=document.createElement("button");
        button.textContent="Delete";
        button.addEventListener("click",function(){
            tasks.splice(index,1);
            saveTasks();
            renderTask();
        })
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(button);
        ul.appendChild(li);
        checkbox.addEventListener("change",function(){
        task.completed=checkbox.checked;
        renderTask();
        saveTasks();
        });
    });
}
btn.addEventListener("click",addTask);

input.addEventListener("keypress",function(event){

    if(event.key === "Enter"){
        addTask();
    }

});
function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

let savedTasks=localStorage.getItem("tasks");
if(savedTasks){
    tasks=JSON.parse(savedTasks);
    renderTask();
}