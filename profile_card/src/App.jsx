import './App.css'
import image from "./images/images.png"
function App() {
let name = 'Abhiraj k'
let description = 'I am a passionate software developer who enjoys building clean, responsive, and user-friendly web applications. I love turning complex problems into simple, efficient code using modern technologies.'

  return (
    <>
      <div className='card w-75 mx-auto' style={{padding:'10px',borderRadius:'30px',border: '2px solid #000000', backgroundColor:'grey',marginTop:'10px' }}>
        <img src={image} alt="devoloper" style={{width:'200px'}} className='card-image rounded-circle d-block mx-auto' />
        <h2 className='card-title text-center' style={{fontFamily:'sans-serif',textTransform:'uppercase',letterSpacing:'5px',marginTop:'20px',textDecoration:'underline'}}><b>{name}</b></h2>
        <p className='card-text text-right  text-light ' style={{fontFamily:'monospace', marginLeft:'150px', letterSpacing:'2px'}}><small>{description}</small></p>
        <img src="https://img.magnific.com/free-photo/top-view-unrecognizable-hacker-performing-cyberattack-night_1098-18706.jpg?semt=ais_hybrid&w=740&q=80" alt="devoloper" style={{width:'400px', height:'300px'}} className='card-image  d-block mx-auto' />
      </div>
    </>
  )
}

export default App
