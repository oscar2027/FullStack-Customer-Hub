import React from 'react';
import { Link } from "react-router-dom";
import Api from "../servicios/api";
class Listar extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            datosCargados: false,
            empleados: []
        }
    }
    borrarRegistro = (id) => {
        console.log("Borrando registro con id " + id);
        fetch(Api + "delete/" + id, {
            method: 'DELETE'
        })
            .then(respuesta => respuesta.json())
            .then((datosRespuesta) => {
                console.log(datosRespuesta);
                this.cargarDatos();
            })
            .catch(console.log)
    }
    cargarDatos() {
        fetch(Api+"empleados")
            .then(respuesta => respuesta.json())
            .then((datosRespuesta) => {
                console.log(datosRespuesta)
                this.setState({ datosCargados: true, empleados: datosRespuesta })
            })
            .catch(console.log)
    }
    componentDidMount() {
        this.cargarDatos();
    }

    render() {
        const { datosCargados, empleados } = this.state;
        if (!datosCargados) {
            return (<div>Cargando...</div>);
        } else {
            return (
                <div className="card">
                    <div className="card-header">
                        <Link className="btn btn-success" to={"/crear"}>Agregar nuevo Empleado</Link>
                    </div>
                    <div className="card-body">
                        <h4 className="card-title">Lista de Empleados</h4>

                        <table className="table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombre</th>
                                    <th>Correo</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {empleados.map(
                                    (empleado) => (
                                        <tr key={empleado.id}>
                                            <td scope="row">{empleado.id}</td>
                                            <td>{empleado.nombre}</td>
                                            <td>{empleado.correo}</td>
                                            <td>
                                                <div className="btn-group" role="group" aria-label="">
                                                    <Link className="btn btn-warning" to={"/editar/" + empleado.id}>Editar</Link>
                                                    <button type="button" 
                                                    className="btn btn-danger" 
                                                    onClick={() => this.borrarRegistro(empleado.id)}>
                                                        Borrar
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                )}
                            </tbody>
                        </table>
                    </div>
                    <div className="card-footer text-muted">

                    </div>
                </div>
            )
        }
    }
}

export default Listar;