import { BrowserRouter, Route, Routes } from "react-router-dom"
import Couverture from "./Pages/Couverture"
import { StrictMode } from "react"

function App() {

  return (
 <div>
  <h2 className="text-center mt-2 text-2xl font-bold">Our hometown book</h2>
   <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Couverture/>}></Route>
    </Routes>
    </BrowserRouter>
  </StrictMode>
 </div>
  )
}

export default App
