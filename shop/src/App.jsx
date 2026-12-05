import './App.css'
import ButtonWithAlert from './components/button'
import UsersComponent from './components/users_component'

function App() {

  return (
    <>
    <ButtonWithAlert action="Prompting" func={()=>{
      const name = prompt("What is your name")
      alert(name)
    }}></ButtonWithAlert>
    <h2>Custom function</h2>
    <ButtonWithAlert action="Calculate" func={()=>alert("It is working")}></ButtonWithAlert>


    <UsersComponent></UsersComponent>
    </>
  )
}

export default App
