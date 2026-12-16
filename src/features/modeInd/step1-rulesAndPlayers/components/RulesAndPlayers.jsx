import { useNavigate } from "react-router-dom";
import "./RulesAndPlayers.css";
import NavegationButtons from "../../shared/components/navegationButtons/NavegationButtons";
import { useState } from "react";
import datos from "./prueba.json";

export default function RulesAndPlayers() {
  const navigate = useNavigate();
  const [cantidadJugadores, setCantidadJugadores] = useState(5);
  const [resultCanchas, setResultCanchas] = useState([])

  const handleSelect = (e) => {
    const nuevoValor = e.target.value;
    setCantidadJugadores(nuevoValor);
    console.log("Seleccionaste: ", nuevoValor);
    console.log("Cantidad de jugadores totales: ", nuevoValor * 2);
  };
  const handleBuscaCanchas = (e) => {
    const text = e.target.value.toLowerCase()
    const filtered = datos.filter((cancha)=>{return cancha.toLocaleLowerCase().includes(text)});
    setResultCanchas(filtered)
    console.log(filtered);
  } 
  return (
    <>
      <h1>RulesAndPlayers</h1>
      <select
        id="cantidadJugadores"
        value={cantidadJugadores}
        onChange={handleSelect}
      >
        <option value="5">Futbol 5</option>
        <option value="6">Futbol 6</option>
        <option value="7">Futbol 7</option>
      </select>

      <div className="buscadorContainer">
        <label id="labelCancha" for="buscadorCancha">
          Buscá y seleccioná la cancha:
        </label>
        <input
          type="text"
          name="cancha"
          id="buscadorCancha"
          placeholder="Escribí el nombre de la cancha"
          autocomplete="off"
          onChange={handleBuscaCanchas}
        />
<ul id="listaCanchas">
  {resultCanchas?.map((cancha, index) => (
    <li key={index}>{cancha}</li>
  ))}
</ul>
      </div>
      

      <NavegationButtons
        props={["Volver", "/Ind", "Siguiente", "/Ind/Lineup"]}
      />
    </>
  );
}
