import React, { useState, Fragment } from 'react';
import Swal from 'sweetalert2';
import clienteAxios from '../../config/axios';
import { withRouter } from 'react-router-dom';


function NuevoProducto(props) {

    //producto = state, gardarProducto = setstate
    const [producto, guardarProducto] = useState({
        nombre: '',
        precio: ''
    });

    // archivo = state, gardarArchivo = setstate
    const [archivo, guardarArchivo] = useState('');

    // almacena el nuevo producto en la base de datos
    const agregarProducto = async e => {
        e.preventDefault();

        // Crear un formdata
        const formData = new FormData();
        formData.append('nombre', producto.nombre);
        formData.append('precio', producto.precio);
        formData.append('imagen',archivo);

        try {
            const res = await clienteAxios.post('/productos', formData, {
                headers:{
                    'Content-Type' : 'multipart/form-data'
                }
            })

            if(res.status === 200){
                Swal.fire(
                    'Agregado Correctamente',
                    res.data.mensaje,
                    'success'
                )
            }

            // Redireccionar
            props.history.push('/productos')

        } catch (error) {
            Swal.fire({
                type:'error',
                title: 'Hubo un error',
                text: 'Vuelva a  intentarlo'
            })
        }
    }

    //leer los datos del formulario
    const leerInformacionProducto = e => {
        guardarProducto({
            ...producto,
            [e.target.name] : e.target.value
        })
    }

    // coloca la imagen en et state
    const leerArchivo = e => {
        guardarArchivo(e.target.files[0]);
    }

    return (
        <Fragment>
            <form
                onSubmit={agregarProducto}
            >
                <legend>Llena todos los campos</legend>

                <div className="campo">
                    <label>Nombre:</label>
                    <input 
                        type="text" 
                        placeholder="Nombre Producto" 
                        name="nombre"
                        onChange={leerInformacionProducto}
                    />
                </div>

                <div className="campo">
                    <label>Precio:</label>
                    <input 
                        type="number" 
                        name="precio" 
                        min="0.00" 
                        step="1" 
                        placeholder="Precio"
                        onChange={leerInformacionProducto}
                    />
                </div>

                <div className="campo">
                    <label>Imagen:</label>
                    <input 
                        type="file" 
                        name="imagen"
                        onChange={leerArchivo}
                    />
                </div>

                <div className="enviar">
                    <input type="submit" className="btn btn-azul" value="Agregar Producto" />
                </div>
            </form>
        </Fragment>
    )
}

export default withRouter(NuevoProducto);