import { Route } from "react-router-dom"
import  RulesAndPlayers  from './step1-rulesAndPlayers/components/RulesAndPlayers.jsx'
import  Lineup  from './step2-lineup/components/Lineup.jsx'
import  Recap  from './step3-recap/components/Recap.jsx'
import ModeInd from './modeInd.jsx'

export default function ModeIndRoutes() {
  return (
    <Route path="/Ind">
      <Route index element={<ModeInd/>} />
      <Route path="rulesAndPlayers" element={<RulesAndPlayers/>} />
      <Route path="lineup" element={<Lineup/>} />
      <Route path="recap" element={<Recap/>} />
    </Route>
  )
}
