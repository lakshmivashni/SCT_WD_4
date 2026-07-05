const taskList=document.getElementById("taskList");

function addTask(){

const task=document.getElementById("taskInput").value;
const date=document.getElementById("taskDate").value;

if(task===""){
alert("Please enter a task");
return;
}

const li=document.createElement("li");

const text=document.createElement("p");
text.innerHTML="<strong>"+task+"</strong><br>"+date;

li.appendChild(text);

const btnDiv=document.createElement("div");
btnDiv.className="task-buttons";

const complete=document.createElement("button");
complete.innerHTML="Complete";

complete.onclick=function(){
li.classList.toggle("completed");
}

const edit=document.createElement("button");
edit.innerHTML="Edit";

edit.onclick=function(){

let newTask=prompt("Edit Task",task);

if(newTask){
text.innerHTML="<strong>"+newTask+"</strong><br>"+date;
}

}

const del=document.createElement("button");
del.innerHTML="Delete";

del.onclick=function(){
li.remove();
}

btnDiv.appendChild(complete);
btnDiv.appendChild(edit);
btnDiv.appendChild(del);

li.appendChild(btnDiv);

taskList.appendChild(li);

document.getElementById("taskInput").value="";
document.getElementById("taskDate").value="";
}