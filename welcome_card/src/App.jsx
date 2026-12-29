import './App.css'
import image from "./images/reactt-light_1200x628.png"
import { useEffect } from 'react';

function App() {
   useEffect(() => {
    console.log('React app started');
  }, []);
let userName = 'Abhiraj'
  return (
    <div className='card w-50 mx-auto rounded-5' style={{marginTop:'150px'}}>
    <div className='card-header text-center bg-primary'>
      <h1  style={{
        fontFamily: 'Georgia, Cambria, "Times New Roman", Times, serif',
        fontWeight: 800,
        fontSize: '2.5rem',
        lineHeight: 1.2,
        letterSpacing: '-0.02em',
      }}>Welcome to React Learning, {userName}</h1>
    </div>
     <div className="d-flex justify-content-center gap-2 p-2">
        <img
          src={image}
          className="img-fluid rounded object-fit-cover"
          alt="react"
          style={{ width: '200px', height: '140px' }}
        />
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDOuoAxTrcEtd0GGKNJ_UYxo-dFDqCAPhkaUCQpOd499Lv_jUup3r3CJg&s=10"
          className="img-fluid rounded object-fit-cover"
          alt="code"
          style={{ width: '200px', height: '140px',marginLeft:'125px' }}
        />
    </div>
    <p className='text-center'><small>Master React to build fast, interactive, and reusable user interfaces for modern web applications.</small></p>
    </div>
  )
}

export default App
