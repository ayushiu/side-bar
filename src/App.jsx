
import { useState } from 'react';
import './App.css'
import { sidebarData } from './component/sidebar.data';

function App() {
  const[isOpen, setIsOpen] = useState(true)
  const toggleSidebar = ()=>{
    setIsOpen(!isOpen)

  }

  return (
    <div className={`sidebar ${isOpen ? 'open':'closed'}`}>
      <div className='sidebar-header'>
        <button className='toggle-btn' onClick={toggleSidebar}>
          <div className={`arrow ${isOpen ? 'left':'right'}` }></div>
        </button>
        <div className='logo'>
          <h2>MY APP</h2>
        </div>
      </div>
      <nav className='nav-menu'>
        <ul>
          {sidebarData?.map((item,index)=>(
            <li key={index}>
              <a href={item.path}>
                {item.icon} {item.title}
              </a>
            </li>
          ))}
        </ul>

      </nav>
    </div>
  );
}
export default App
