import './NavBar.css'
import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import logo from '../../assets/Logo.png'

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

    const hideMenu = () => {setDropMenu(false)}

  return (
    <nav>
        <button onClick={handleMode} id='buttonChangeMode'>Cambiar Modo</button>
        <ul className={dropMenu? 'dropMenu visible' : 'dropMenu' }>
            <li><NavLink className={"navLi"} onClick={() => {hideMenu()}} to="/host">Modo Host</NavLink></li>
            <li><NavLink className={"navLi"} onClick={() => {hideMenu()}} to="/ind">Modo Individual</NavLink></li>
        </ul>
        <section id='logoContainer'>
        <NavLink className="logo" onClick={() => {hideMenu()}} to="/home">Tiki TakApp</NavLink>
        <img id='imgLogo' src={logo} alt="" />
        </section>
        <NavLink className="profile" onClick={() => {hideMenu()}} to="/profile">Perfil</NavLink>
      
    </nav>
  )
}
