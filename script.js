const btnAdd = document.querySelector("#add");
const TaskMain = document.getElementById("TaskMain")

let tasks = getFromStorage();

addTask()


function addTask(){
    const today = new Date();
    TaskMain.innerHTML = "";
    // Extract the day, month, and year
    const day = String(today.getDate()).padStart(2, '0'); // Ensures 2-digit format
    const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const year = today.getFullYear();
    let i = 0;
    // Combine them in the desired format
    const formattedDate = `${day}/${month}/${year}`;
    for(let task of tasks){
        TaskMain.innerHTML+= `  <div class="task" style="width: 100%; height: 90px; background-color: ${task.isDone? "greenyellow":"white"}; display: flex; border-bottom: 1px solid black;">

                        <div style="width:65%; height: 100%; padding: 5px;" >
                            <h3 style="margin-top: 15px;">${task.title}</h3>
                            <p style="margin-top: 5px;"><span class="material-symbols-outlined">calendar_month</span>${formattedDate}</p>
                        </div>

                        <div style="width:35%; height: 100%; display: flex; justify-content: space-around; align-items: center; ;">

                            <div>
                                <button onclick="deleteTask(${i})" style="background-color: brown;">
                                    <span class="material-symbols-outlined">
                                        delete
                                    </span>
                                </button>
                            </div>

                            <div><button onclick="taskDone(${i})"; style="background-color: ${task.isDone? "red":"green"};">
                                    ${task.isDone? '<span class="material-symbols-outlined"> cancel </span>': '<span class="material-symbols-outlined"> check </span>'}
                                </button>
                            </div>
                            <div>
                                <button onclick="updateTask(${i})" style="background-color: chocolate;">
                                        <span class="material-symbols-outlined">
                                            contract_edit
                                        </span>
                                </button>
                            </div>


                        </div>

                    </div>`



    i++;


    }

}







// c'est pour ajouter des taches: 
btnAdd.addEventListener("click", ()=>{
    
    let tache = window.prompt("what's the name of the task? ")

    if (tache!=null){
        const today = new Date();

    // Extract the day, month, and year
    const day = String(today.getDate()).padStart(2, '0'); // Ensures 2-digit format
    const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const year = today.getFullYear();

    // Combine them in the desired format
    const formattedDate = `${day}/${month}/${year}`;
    let TaskObj = {
        title: tache,
        date: formattedDate,
        isDone: false,
    }
    tasks.push(TaskObj)
    addToStorage()
    addTask();
    }

})

// la partie pour supprimer des taches:


function deleteTask(index){ 
    let confirm = window.confirm(`Are you sure you wanna delete the task:  ${tasks[index].title}`)
    if(confirm){
        tasks.splice(index,1)
        addToStorage()
        addTask()
    }  
}

// la parite d'update: 

function updateTask(index){
    let newTitle = window.prompt("Enter the new title of this task: ")
    if (newTitle!=null){
        tasks[index].title = newTitle;
        addToStorage()
        addTask()
    }
    
}

// task submitted:

function taskDone(index){
    tasks[index].isDone = !tasks[index].isDone;
    addToStorage()

    addTask()
}



// add to local storage: 
function addToStorage(){
    localStorage.setItem("tasks" ,JSON.stringify(tasks));
}

// get from storage:
function getFromStorage(){
    if (JSON.parse(localStorage.getItem("tasks")) == null){
        return []
    }else{
        return JSON.parse(localStorage.getItem("tasks"))
    }
    
    
}