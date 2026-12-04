import { useNavigate } from "react-router-dom";
import "./Recap.css";

export default function Recap() {
  const navigate = useNavigate()
  return (
    <>
      <h1>Recap</h1>
      <button onClick={
        ()=> {navigate('/Ind/Lineup')}}>Volver</button>
      <button onClick={
        ()=> {navigate('/Ind')}}>Finalizar</button>
    </>
  );
}
