import { useState } from "react"

export default function ToDoList(props){

    const [tasks, setTasks] = useState([
        "fare la spesa" , "fare benzina", "andare in palestra"
    ])

    const [newTask, setNewTask] = useState("");

    function addTask(){
        const newTasks = [
             ...tasks,
            newTask
        ];


        setTasks(newTasks);
    }

    function updateNewTask(e){
        setNewTask(e.target.value);
    }

    return <div className = "componente">
        <h3>To Do:</h3>
        <ul>
            {tasks.map((task, i) =>
                <li key = {i}>{task}</li>
            )}
        </ul>
        <input name = "nuovo" value = {newTask} onChange = {updateNewTask} placeholder="Inserisci nuova ToDo" />
        <button onClick = {addTask}>Aggiungi Task</button>
    </div>
}