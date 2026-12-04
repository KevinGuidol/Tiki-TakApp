import { useNavigate } from "react-router-dom";
import "./Lineup.css";

export default function Lineup() {
  const navigate = useNavigate()
  return (
    <>
      <h1>Lineup</h1>
      <button onClick={
        ()=> {navigate('/Ind/RulesAndPlayers')}
        }>Volver</button>
      <button onClick={
        ()=> {navigate('/Ind/Recap')}}>Siguiente</button>
    </>
  );
}
