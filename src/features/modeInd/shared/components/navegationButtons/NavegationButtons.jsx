import './NavegationButtons.css'
import { useNavigate } from 'react-router-dom';

export default function NavegationButtons({ props }) {
  const navigate = useNavigate();
  const [cont1, nav1, cont2, nav2] = props;

  return (
    <section id='buttonsContainer'>
      <button id='prevButton' className="navigateButtons" onClick={
        ()=> {navigate(nav1)}}>{cont1}</button>
      <button id='sigButton' className="navigateButtons" onClick={
        ()=> {navigate(nav2)}}>{cont2}</button>
    </section>
  )
}
