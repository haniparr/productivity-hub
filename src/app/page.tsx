import Image from "next/image";
import Container from "./components/layout/Container";
import Header from "./components/layout/Header";
import ToDoList from "./components/ui/ToDoList";

export default function Home() {
  return (
    <div className="p-2">
      <Header />
      <div className="py-10">
        <ToDoList />
      </div>
    </div>
  );
}
