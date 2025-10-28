import React, { useState } from 'react'
import ChatBox from './pages/ChatBox/ChatBox'
import Register from './pages/Register/Register'
import Login from './pages/Login/Login'
const App = () => {
  const [user,setUser]=useState(null)
  const [showRegister,setShowRegister]=useState(false)


  return (
    <div>
      {!user ? (
        showRegister ?(
          <Register onLogin={setUser} switchToLogin={()=>setShowRegister(false)}/>
        ):(
          <Login onLogin={setUser} switchToRegister={()=>setShowRegister(true)}/>
        )
        ): (
        <ChatBox user={user} onLogout={()=>setUser(null)}/>
      )}
     
    </div>
  )
}

export default App