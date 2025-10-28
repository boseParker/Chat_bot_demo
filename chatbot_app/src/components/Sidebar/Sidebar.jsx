import React from 'react'
import './Sidebar.css'
const Sidebar = ({user,onLogout}) => {
    const history=["Search1","Search2","Search3"]
  return (
    <div className='sidebar'>
        <div className='profile'>
            <p>{user.name}</p>
            <button onClick={onLogout}>Logout</button>
        </div>
        <div className='history'>
            <h4>Search History</h4>
            <ul>
                {history.map((item,index)=>{
                    return <li key={index}>{item}</li>
                })}
            </ul>
        </div>

    </div>
  )
}

export default Sidebar