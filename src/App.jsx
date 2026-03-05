import React from 'react'
import './App.css'
import Card from './Components/Card.jsx'
import Logout from './Components/Logout'
import Login from './Components/Login'
import Header from './Components/pages/Header'
import Footer from './Components/pages/footer'




function App() {

  const[isLoggedIn, setIsLoggedIn] = React.useState(true)


  return (
    <div>
      <Header/>
      <Card/>

      {/* {isLoggedIn ? <Login/> : <Logout/>} */}
      <Footer/>
    
              
    </div>
  )
 
}

export default App
