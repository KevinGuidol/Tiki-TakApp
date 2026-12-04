import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";


import  ModeHostRoutes  from "../features/modeHost/modeHost.routes.jsx";
import  ModeIndRoutes  from "../features/modeInd/modeInd.routes.jsx";
import  NavBar  from "../features/navBar/NavBar.jsx";
import  Profile  from "../features/authAndProfile/components/Profile.jsx"

function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar/>
        <section id="mainContent">
        <Routes>
          <Route index path="/home" element={<><h1>Home</h1></>} />
          <Route path="/profile" element={<Profile/>}/>
          {ModeIndRoutes()}
          {ModeHostRoutes()}
        </Routes>
        </section>
      </BrowserRouter>
    </>
  );
}

export default App;
