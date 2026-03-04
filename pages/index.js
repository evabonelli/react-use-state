import BottoniTesto from "../components/BottoniTesto";
import ControlledInput from "../components/ControlledInput";
import ToDoList from "@/components/ToDoList";
import Form from "@/components/Form";

export default function Home() {
  return (
    <main style={{ padding: "40px" }}>
      <h1>Dizionario</h1>
      <BottoniTesto />
      <br />
      <ControlledInput />
      <br />
      <ToDoList />
      <br />
      <Form />
    </main>
  );
}