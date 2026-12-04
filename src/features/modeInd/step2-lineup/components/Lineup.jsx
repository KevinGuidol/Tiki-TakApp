import { useNavigate } from "react-router-dom";
import "./Lineup.css";
import NavegationButtons from "../../shared/components/navegationButtons/NavegationButtons";

export default function Lineup() {
  const navigate = useNavigate();
  return (
    <>
      <h1>Lineup</h1>
      <NavegationButtons
        props={["Volver", "/Ind/RulesAndPlayers", "Siguiente", "/Ind/Recap"]}
      />
    </>
  );
}
