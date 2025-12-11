const fs = require('fs');

function saveTasks(filePath,tasks){
    fs.writeFileSync(filePath, JSON.stringify(tasks,null,2), 'utf-8');
    console.log(`Tasks have been saved.`);
}

function loadTasks(filePath){
    const printList = fs.readFileSync(filePath, 'utf-8');
    console.log(printList);
}

module.exports = {saveTasks,loadTasks};