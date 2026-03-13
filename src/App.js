
import './App.css';
import Header from './MyComponents/Header';
import Todos from './MyComponents/Todos';
import Footer from './MyComponents/Footer';
import React, {useState, useEffect} from 'react';
import AddTodo from './MyComponents/AddTodo';
import{
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom"
import About from './MyComponents/About';

function App() {
  
  let initTodo;
  if(localStorage.getItem("todos")===null){
    initTodo=[];
  }
  else{
    initTodo = JSON.parse(localStorage.getItem("todos"));
  }

  const onDelete=(todo)=>{
    console.log("Iam ondelete of todo", todo);
    
    setTodos(todos.filter((e)=>{
      return e!== todo;
    }));
    }

  const addTodo =(title, desc)=>{
    console.log("Iam adding this todo", title, desc)
    let sno;
    if(todos.length===0){
      sno=0;
    }
    else{
    sno= todos[todos.length-1].sno +1;
    }
    
    const myTodo ={
      sno: sno,
      title: title,
      desc: desc
    }
    setTodos([...todos, myTodo]);
    console.log(myTodo);
  }

  const [todos, setTodos]= useState(initTodo);

  useEffect(()=>{
      localStorage.setItem("todos", JSON.stringify(todos));
      },[todos])

  return(
    <>
    <Router>
    <Header title="My Todos List" searchBar={false}/>

    
     <Routes>
  <Route exact path="/" element={
    <>
      <AddTodo addTodo={addTodo}/>
      <Todos todos={todos} onDelete={onDelete}/>
    </>
  }/>

  <Route exact path="/about" element={<About/>}/>
</Routes>

    

    <Footer/>
    </Router>
    

    </>
  );
}

export default App;
