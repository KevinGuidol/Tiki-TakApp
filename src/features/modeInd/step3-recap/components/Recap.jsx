import { useNavigate } from "react-router-dom";
import "./Recap.css";
import NavegationButtons from "../../shared/components/navegationButtons/NavegationButtons";

export default function Recap() {
  const navigate = useNavigate();
  return (
    <>
      <h1>Recap</h1>
      <NavegationButtons
        props={["Volver", "/Ind/Lineup", "Finalizar", "/Ind"]}
      />
    </>
  );
}
