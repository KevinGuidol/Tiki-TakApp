import { useNavigate } from "react-router-dom";
import "./RulesAndPlayers.css";
import NavegationButtons from "../../shared/components/navegationButtons/NavegationButtons";


export default function RulesAndPlayers() {
  const navigate = useNavigate();
  return (
    <>
    <h1>RulesAndPlayers</h1>
    <NavegationButtons props={['Volver','/Ind', 'Siguiente', '/Ind/Lineup']}/>
    </>
  );
}
