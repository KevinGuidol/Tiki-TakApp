import { Route } from "react-router-dom"
import ModeHost from "./ModeHost.jsx"

export default function ModeIndRoutes() {
  return (
    <Route path="/Host">
        <Route index element={<ModeHost/>} />
    </Route>
    
  )
}
