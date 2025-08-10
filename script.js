let taskArray = [];
function updateTaskCounter(){
    const totalTask = document.getElementById('taskList').children.length;
    document.getElementById('taskCounter').innerText = 'Total Tasks: ' + totalTask; 
}



function addTask(){
    const newTask = document.getElementById('newTask').value;
   
    if( newTask.trim() === '' || newTask.length < 3){
    alert('tidak boleh kosong');
    return 
} else if (newTask.length > 10 ){
    alert('lebih dari 10 karakter!')
    return
}


    if(taskArray.includes(newTask.trim())){
        alert('task sudah ada!');
        return
    }

    taskArray.push(newTask);

    // buat element baru
    const newLi = document.createElement("li");
    newLi.textContent = newTask

    //DELETE
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = 'Hapus'
     deleteBtn.id = 'deleteBtn' ;
      //delete on click
    deleteBtn.onclick = function(){
        newLi.remove();
        updateTaskCounter();
    
        //mengapus array
        const index = taskArray.indexOf(newTask);
        taskArray.splice(index, 1) ;
    }
    //DONE
    const doneBtn =document.createElement("button");
    doneBtn.textContent = 'Done'
    doneBtn.id = 'doneBtn' ;
    doneBtn.onclick = function(){
        newLi.style.textDecoration = "line-through";
    }
    newLi.appendChild(doneBtn) ;


    //EDIT
    const editBtn =document.createElement("button");
    editBtn.textContent = 'Edit'
    editBtn.id = 'editBtn' ;
    editBtn.onclick = function(){
    ;
    }
    newLi.appendChild(editBtn) ;



   
    //tambah button ke li 
    newLi.appendChild(deleteBtn) ;

    // tambah li ke ul
    document.getElementById('taskList').appendChild(newLi) ;
     document.getElementById('newTask').value = '';

     updateTaskCounter()


}


newTask.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
   addTask()
}
});