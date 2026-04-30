/* ---------------- SELECT ELEMENTS ---------------- */

const columns = document.querySelectorAll(".task-column");
const addTaskBtn = document.querySelector("nav button");

const modal = document.querySelector("#taskModal");
const closeModalBtn = document.querySelector("#closeModal");
const createTaskBtn = document.querySelector("#createTask");

const titleInput = document.querySelector("#taskTitle");
const descInput = document.querySelector("#taskDesc");

let draggedTask = null;


/* ---------------- DRAG FUNCTION ---------------- */

function attachDragEvents(task){

    task.addEventListener("dragstart", () => {

        draggedTask = task;

        setTimeout(()=>{
            task.style.display="none";
        },0);

    });

    task.addEventListener("dragend", () => {

        task.style.display="block";
        draggedTask = null;

        updateCounts();

    });

}


/* ---------------- COLUMN DRAG EVENTS ---------------- */

columns.forEach(column=>{

    column.addEventListener("dragover",(e)=>{
        e.preventDefault();
    });

    column.addEventListener("dragenter",()=>{
        column.classList.add("hover");
    });

    column.addEventListener("dragleave",()=>{
        column.classList.remove("hover");
    });

    column.addEventListener("drop",()=>{

        column.appendChild(draggedTask);

        column.classList.remove("hover");

        updateCounts();

    });

});


/* ---------------- MODAL OPEN ---------------- */

addTaskBtn.addEventListener("click",()=>{
    modal.classList.add("show");
});


/* ---------------- MODAL CLOSE ---------------- */

closeModalBtn.addEventListener("click",()=>{
    modal.classList.remove("show");
});


/* ---------------- CREATE TASK ---------------- */

createTaskBtn.addEventListener("click",()=>{

    const title = titleInput.value.trim();
    const desc = descInput.value.trim();

    if(title==="") return;

    const task = document.createElement("div");

    task.classList.add("task");
    task.setAttribute("draggable","true");

    task.innerHTML = `
        <h3>${title}</h3>
        <p>${desc || "No description"}</p>
        <button class="delete">Delete</button>
    `;

    attachDragEvents(task);
    attachDeleteEvent(task);

    document.querySelector("#todo").appendChild(task);

    titleInput.value="";
    descInput.value="";

    modal.classList.remove("show");

    updateCounts();

});


/* ---------------- DELETE TASK ---------------- */

function attachDeleteEvent(task){

    const deleteBtn = task.querySelector(".delete");

    deleteBtn.addEventListener("click",()=>{

        task.remove();

        updateCounts();

    });

}


/* ---------------- UPDATE COLUMN COUNTS ---------------- */

function updateCounts(){

    columns.forEach(column=>{

        const count = column.querySelectorAll(".task").length;

        column.querySelector(".heading .right").textContent = count;

    });

}


/* ---------------- INITIALIZE EXISTING TASKS ---------------- */

document.querySelectorAll(".task").forEach(task=>{

    attachDragEvents(task);

    attachDeleteEvent(task);

});


updateCounts();