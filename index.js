const inputBox = document.getElementById("inputbox");
const submit = document.getElementById("submit");
const container = document.getElementById("container");
let CurentTasks = JSON.parse(localStorage.getItem("Tasks")) || [];
const error = document.getElementById("error");
submit.addEventListener("click", function (e) {
  e.preventDefault();
  const inputValue = inputBox.value.trim();
  if (inputValue === "") {
    error.innerHTML = "write something in the input";
    return;
  }
  const task={
    text:inputValue,
    completed:false
  };
  // alert(inputBox.value.trim())
  saveInformation(task);
  handleCreateElement(task);
  error.innerHTML = "";
  inputBox.value = "";
  complete();
});
//for show complete and uncomplete
function complete() {
  const againCurentTasks = JSON.parse(localStorage.getItem("Tasks")) || [];
  const totalLength = againCurentTasks.length;

  document.getElementById("total").innerHTML = totalLength;
  const checkboxes = document.querySelectorAll(
    '#container input[type="checkbox"]'
  );
  let completedCount = 0;

  checkboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      completedCount++;
    }
  });

  document.getElementById("complete").innerText = completedCount;
}
//for creating html elements
function handleCreateElement(task) {
  const li = document.createElement("li");
  const div = document.createElement("div");
  const div2=document.createElement('div')
  const checkbox = document.createElement("input");
  const span = document.createElement("span");
  const editBtn=document.createElement('button');
  const DeleteBtn = document.createElement("button");
  //for li
  li.classList.add("flex", "justify-between", "gap-4", "py-2");
  //for div
  div.classList.add("flex", "justify-between", "p-4", "gap-3");
  div2.classList.add(
    'flex',
    'gap-2',
    'mx-1'
  )
  //for checkbox
  //for checkbox
  checkbox.type = "checkbox";
  checkbox.classList.add("w-8");
  checkbox.checked = task.completed;
  if (task.completed) {
    span.classList.add("line-through");
  }
  checkbox.addEventListener("change", function () {
    task.completed = checkbox.checked;
    if (checkbox.checked) {
      span.classList.add("line-through");
    } else {
      span.classList.remove("line-through");
    }
    handleUpdate()
    complete()
    greateJob()
  });
  //for span
  span.classList.add("lg:text-2xl");
  span.innerHTML = task.text;
  //for editBtn
  editBtn.innerHTML='Edit';
    editBtn.classList.add("bg-blue-400", "text-amber-400", "p-4", "rounded-lg");
    editBtn.addEventListener('click',function(){
      // let editTask=CurentTasks.find((task)=>task.text)
      // console.log(editTask.text);
      
      let newEdit=prompt(`edit the task: ${task.text}`)
        //  newEdit=newEdit.trim()
         if(newEdit && newEdit.trim()!==""){
          task.text=newEdit.trim();
          span.innerHTML=task.text;
          handleUpdate()
         }
      
    })

  //for DeleteBtn
  DeleteBtn.innerHTML = "Delete";
  DeleteBtn.classList.add("bg-red-400", "text-amber-400", "p-4", "rounded-lg");
  //for deletting task
  DeleteBtn.addEventListener("click", () => {
    CurentTasks = CurentTasks.filter((t) => t?.text !== task.text);
    handleUpdate();
    localStorage.setItem("Tasks", JSON.stringify(CurentTasks));
    li.remove();
    complete()
  });
  //for appending
  container.appendChild(li);
  li.appendChild(div);
  li.appendChild(div2)
  div.appendChild(checkbox);
  div.appendChild(span);
  div2.appendChild(editBtn);
  div2.appendChild(DeleteBtn)
  // li.appendChild(DeleteBtn);
}
//for save information in localstorge
function saveInformation(task) {
//   const task = {
//     text: inputValue,
//     completed: false,
//   };
  CurentTasks.push(task);
  localStorage.setItem("Tasks", JSON.stringify(CurentTasks));
//   greateJob()
}
function handleUpdate() {
  localStorage.setItem("Tasks", JSON.stringify(CurentTasks));
}
function loadTask() {
  CurentTasks.forEach((inputValue) => handleCreateElement(inputValue));
}
function greateJob(){
 const totalTask=CurentTasks.length;
 const completeTask=CurentTasks.filter(task=>task.completed===true).length;
 if(totalTask >0 && totalTask=== completeTask){
    alert('You are doing Greate JOb')
 }
}
window.addEventListener("DOMContentLoaded", () => {
  loadTask();
  complete();
  //   greateJob()
});
//done
