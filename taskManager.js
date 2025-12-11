//add a new task to the task list
function addTask(tasks,task){
    tasks.push(task);
    console.log(`${task} has been added.`);
}
//let testList = ['Water the plants','Take out the trash'];
// console.log(testList);
// addTask(testList, 'Feed the cat.');
// console.log(testList);

//logs all the tasks to the console.
function listTasks(tasks){
    tasks.forEach(item => {console.log(item)});
}

module.exports = {addTask, listTasks};