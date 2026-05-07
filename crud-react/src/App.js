import './App.css';
import Listar from "./Componentes/Listar.js";
import Crear from "./Componentes/Crear.js";
import Editar from "./Componentes/Editar.js";
import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import { Link } from "react-router-dom";

function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand navbar-light bg-light">
          <ul className="nav navbar-nav">
                  <Link className="nav-link" to={"/"}>Sistema<span className="sr-only"></span></Link>        
          </ul>
      </nav>
      <div className="container">      
      <br></br>      
      <Routes>
        <Route exact path="/" element={<Listar/>}></Route>
        <Route path="/crear" element={<Crear/>}></Route>
        <Route path="/editar/:id" element={<Editar/>}></Route>
      </Routes>    
    </div>
</Router>   
     
       
  );
}

export default App;
