let tasks=[];
/*let tasks=[
  {
    id:1,
    emoji:'💧',
    name:'Drink 8 glasses of water',
    done:false
  },
   {
    id:2,
    emoji:'🧴',
    name:'Skincare routine',
    done:false
  },
   {
    id:3,
    emoji:'🏃‍♀️',
    name:'30 min workout',
    done:false
  },
   {
    id:4,
    emoji:'📖',
    name:'Read 10 pages',
    done:false
  },
   {
    id:5,
    emoji:'🧘‍♀️',
    name:'5 min meditation',
    done:false
  }
]*/

function renderTasks(){
 const taskList= document.getElementById("task-list");
 taskList.innerHTML="";

 for(let i=0;i<tasks.length;i++){
   const card=`
   <div class="task-item ${tasks[i].done?'done':''}" onclick="toggleTasks(${tasks[i].id})">
          <span class="task-emoji">${tasks[i].emoji}</span>
          <span class="task-name">${tasks[i].name}</span>
          <button class="delete-btn" onclick="deleteTask(${tasks[i].id})">🗑️</button>
          <div class="check-circle">
           ${tasks[i].done?'✔':''}</div>
        </div>
   `;
   taskList.innerHTML+=card;
 }
 let doneTasks=0;
 for(let i=0;i<tasks.length;i++){
  if(tasks[i].done==true){
    doneTasks++;
  }
 }
 const progressText=document.getElementById("progress-text");
 progressText.innerHTML=`${doneTasks}/${tasks.length} done✨`;

 const progressBar=document.getElementById("progress-bar");
 progressBar.style.width=(doneTasks/tasks.length)*100+"%";


}
renderTasks();

function toggleTasks(id){
  for(let i=0;i<tasks.length;i++){
    if(tasks[i].id==id){
    tasks[i].done=!tasks[i].done;
    console.log(tasks[i].done);
   }
   
  }
 
 renderTasks();
}


function deleteTask(id){
  event.stopPropagation();
 tasks=tasks.filter(function(task){
  return task.id!=id;
 })
 renderTasks();
}

function addTask(){
  let input=document.getElementById("new-task-input");
  let addtask=input.value;
  if(addtask===''){
    return;
  }
  const obj={
    id:tasks.length+1,
    emoji:"✨",
    name:addtask,
    done:false
  }
  tasks.push(obj);
  input.value="";
  renderTasks();
  
}