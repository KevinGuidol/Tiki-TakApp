import { useNavigate } from "react-router-dom";
import "./RulesAndPlayers.css";


export default function RulesAndPlayers() {
  const navigate = useNavigate();
  return (
    <>
      <h1>Rules And Players</h1>
      <button onClick={
        ()=> {navigate('/Ind')}}>Volver</button>
      <button onClick={
        ()=> {navigate('/Ind/Lineup')}}>Siguiente</button>
    </>
  );
}
