import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";

function Editar() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [empleado, setEmpleado] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [formData, setFormData] = useState({ nombre: '', correo: '' });

    useEffect(() => {
        fetch(`http://localhost:3001/empleados/${id}`)
            .then(respuesta => respuesta.json())
            .then((datosRespuesta) => {
                console.log(datosRespuesta);
                setEmpleado(datosRespuesta);
                setFormData({ nombre: datosRespuesta.nombre, correo: datosRespuesta.correo });
                setCargando(false);
            })
            .catch(error => {
                console.log(error);
                setCargando(false);
            });
    }, [id]);

    const cambioValor = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const enviarDatos = (e) => {
        e.preventDefault();
        fetch(`http://localhost:3001/update`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id: empleado.id,
                nombre: formData.nombre,
                correo: formData.correo
            })
        })
        .then(respuesta => respuesta.text())
        .then((datosRespuesta) => {
            console.log(datosRespuesta);
            navigate('/');
        })
        .catch(console.log);
    };

    if (cargando) {
        return <div>Cargando...</div>;
    }

    if (!empleado) {
        return <div>Empleado no encontrado</div>;
    }

    return (
        <div className="card">
            <div className="card-header">
                Editar Empleado
            </div>
            <div className="card-body">
                <div className="mb-3">
                    <label htmlFor="id" className="form-label">ID</label>
                    <input type="text" value={id} id="id" className="form-control" readOnly />
                </div>
                
                <form onSubmit={enviarDatos}>                    
                    <div className="form-group">
                        <label htmlFor="nombre">Nombre</label>
                        <input type="text" value={formData.nombre} name="nombre" onChange={cambioValor} id="nombre" className="form-control" placeholder="" aria-describedby="helpId" />
                        <small id="helpId" className="text-muted">Escribe el nombre del Empleado</small>
                    </div>
                    <div className="form-group">
                        <label htmlFor="correo">Correo</label>
                        <input type="text" value={formData.correo} name="correo" onChange={cambioValor} id="correo" className="form-control" placeholder="" aria-describedby="helpId" />
                        <small id="helpId" className="text-muted">Escribe el correo del Empleado</small>
                    </div>
                    <div className="btn-group" role="group" aria-label="">
                        <button type="submit" className="btn btn-success">Editar Empleado</button>
                        <Link to={"/"} type="button" className="btn btn-primary">Cancelar</Link>
                    </div>
                </form>
            </div>
            <div className="card-footer text-muted">
                Footer
            </div>
        </div>
    );
}

export default Editar;