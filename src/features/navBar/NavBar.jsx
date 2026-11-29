import './NavBar.css'
import { NavLink } from 'react-router-dom'
import { useState } from 'react'

export default function NavBar() {
    const [dropMenu, setDropMenu] = useState(false)

    const handleMode = () => {
        if(!dropMenu) {  
            setDropMenu(true)
            console.log("Mostrando DropMenu");
        }else {
            setDropMenu(false)
            console.log("Ocultando DropMenu");
            
        } 
    }

  return (
    <nav>
        <button onClick={handleMode} id='buttonChangeMode'>Cambiar Modo</button>
        <ul className={dropMenu? 'dropMenu visible' : 'dropMenu' }>
            <li><NavLink to="/host">Modo Host</NavLink></li>
            <li><NavLink to="/ind">Modo Individual</NavLink></li>
        </ul>
        <NavLink to="/home">Tiki TakApp</NavLink>
        <NavLink to="/profile">Perfil</NavLink>
      
    </nav>
  )
}
