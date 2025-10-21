import Batsman from './batsman';
import './App.css'
import Users from './user';
import { Suspense } from 'react';
import Post from './post';
import Albums from './albums';
// const fetchUser = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json())
// const fetchPost = fetch('https://jsonplaceholder.typicode.com/posts').then(res => res.json())

// const fetchPost = async() =>{
//   const res = await fetch('https://jsonplaceholder.typicode.com/posts') ;
//   return res.json();
// }

const fetchAlbum = async() =>{
  const res = await fetch('https://jsonplaceholder.typicode.com/albums');
  return res.json();
}


function App() {

  // const postPromise = fetchPost();
  const postPromise = fetchAlbum();
  
  function handleClick(){
    alert('I am clicked');
  }
  const handleClick3 = () =>{
    alert('clicked 3')
  }

  return (
    <>
      
      {/* <Batsman></Batsman> */}
      <h3>Vite + React</h3>

      {/* <Suspense fallback={<h4>Posts are coming..</h4>}>
      <Post postPromise = {postPromise} >

      </Post>
      </Suspense> */}
      
      <Suspense fallback={<h4>albums are loading.......</h4> } >
        <Albums postPromise={postPromise}></Albums>
      </Suspense>
      
      {/* <Suspense fallback={<h3>Loading...</h3>}>
        <Users fetchUser = {fetchUser}></Users>
      </Suspense> */}

      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick3}>Click Me</button>
      
    </>
  )
}

export default App;
