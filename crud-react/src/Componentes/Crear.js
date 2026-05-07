import React from 'react';
import { Link } from "react-router-dom";
class Crear extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            nombre: "",
            correo: "",
            errores:[]
        }
    }
    cambioValor = (e) => {
        const state = this.state;
        state[e.target.name] = e.target.value;
        this.setState(state);
    }
    enviarDatos = (e) => {
        e.preventDefault();
        console.log("Enviando datos...");
        const { nombre, correo } = this.state;        
        console.log(nombre, correo);
        var errores = [];
        if(!nombre)errores.push("error_nombre");
        if(!correo)errores.push("error_correo");
        this.setState({ errores:errores });
        if(errores.length>0) return false;
        if(errores.length === 0) {
            fetch("http://localhost:3001/create",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
            body:JSON.stringify({
                nombre:nombre,
                correo:correo
            })
        })
            .then(respuesta => respuesta.json())
            .then((datosRespuesta) => {
                console.log(datosRespuesta)
                this.setState({ datosCargados: true, empleados: datosRespuesta })
                window.location.href = "/";
            })
            .catch(console.log)
        }
    }
    render() {
        const { nombre, correo } = this.state;
        return (<div className="card">
            <div className="card-header">
                Empleados
            </div>
            <div className="card-body">
                <form onSubmit={this.enviarDatos}>
                    <div className="form-group">
                        <label htmlFor="nombre">Nombre</label>
                        <input type="text" value={nombre} name="nombre" onChange={this.cambioValor} id="nombre" className="form-control" placeholder="" aria-describedby="helpId" />
                        <small id="helpId" className="text-muted">Escribe el nombre del Empleado</small>
                    </div>
                    <div className="form-group">
                        <label htmlFor="correo">Correo</label>
                        <input type="text" value={correo} name="correo" onChange={this.cambioValor} id="correo" className="form-control" placeholder="" aria-describedby="helpId" />
                        <small id="helpId" className="text-muted">Escribe el correo del Empleado</small>
                    </div>
                    <div className="btn-group" role="group" aria-label="">
                        <button type="submit" className="btn btn-success">Agregar nuevo Empleado</button>
                        <Link to={"/"} type="button" className="btn btn-primary">Cancelar</Link>
                    </div>
                </form>
            </div>
            <div className="card-footer text-muted">
                
            </div>
        </div>);
    
    }
}

export default Crear;