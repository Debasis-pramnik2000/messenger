import{
  BrowserRouter,
  Routes,
  Route
}from "react-router-dom";
import Login from "./Components/Login";
import Register from "./Components/Register";


function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/messenger/Login" element={<Login/>}></Route>
        <Route path="/messenger/Register" element={<Register/>}>
        </Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
} 

export default App;

