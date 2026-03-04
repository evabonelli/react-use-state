import {useState} from 'react';

export default function ControlledInput(props){
    const [firstname, setFirstName] = useState('');

    function aggiornaNome(event){
        console.log("Il dato è cambiato", event.target.value);
        setFirstName(event.target.value);
    }

    return <div className = "componente">
        <input value = {firstname} onChange = {aggiornaNome} placeholder='Input controllato'/>
    </div>
}