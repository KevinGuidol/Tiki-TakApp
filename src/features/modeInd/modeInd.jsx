import { useNavigate } from "react-router-dom";
import "./modeInd.css";

export default function modeInd() {
  const navigate = useNavigate();
  return (
    <>
      <h1>Home Individual</h1>
      <button id="createMatchButton" className="navigateButtons" onClick={
          () => {navigate("/Ind/RulesAndPlayers")}}>Crear Partido</button>
    </>
  );
}
