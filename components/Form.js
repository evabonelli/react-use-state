import { useState } from "react";

export default function Form(props){

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");

    const [newUser, setNewUser] = useState({
        firstName: "",
        lastName: "",
        email: ""
    });

    function updateUser(e) {
        const campo = e.target.name;
        const valore = e.target.value;

        const newData = { ...newUser};
        newData[campo] = valore;
        setNewUser(newData);

        console.log(`${campo} adesso vale ${valore}`);
    }

    function firstNameUpdate(e){
        setFirstName(e.target.value);
    }

    function lastNameUpdate(e){
        setLastName(e.target.value);
    }

    function emailUpdate(e){
        setEmail(e.target.value);
    }

    return <div className = "componente">
        <input name="firstName" value = {newUser.firstName} onChange={updateUser} placeholder="Nome" />
        <input name = "lastName" value = {newUser.lastName} onChange={updateUser} placeholder="Cognome"/>
        <input name = "email" value = {newUser.email} onChange={updateUser} placeholder="Email"/>
        
    </div>
}