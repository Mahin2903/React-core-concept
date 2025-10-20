import Batsman from './batsman';
import './App.css'

function App() {
  
  function handleClick(){
    alert('I am clicked');
  }
  const handleClick3 = () =>{
    alert('clicked 3')
  }

  return (
    <>
      <Batsman></Batsman>
      <h3>Vite + React</h3>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick3}>Click Me</button>
      
    </>
  )
}

export default App
