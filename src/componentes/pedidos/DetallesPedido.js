import React from 'react';
import Swal from 'sweetalert2';
import clienteAxios from '../../config/axios';

function DetallesPedido({ pedido }) {

    const eliminarPedido = id => {
        Swal.fire({
            title: "¿Estas seguro?",
            text: "Un pedido eliminado no se puede recuperar",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Si, Eliminar",
            cancelButtonText: 'No, Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
                // Eliminar en la rest api
                clienteAxios.delete(`/pedidos/${id}`)
                    .then(res => {
                        if (res.status === 200) {
                            Swal.fire(
                                "Eliminado",
                                res.data.mensaje,
                                "success"
                            )
                        }
                    })
            };
        });
    }

    const { _id, cliente } = pedido;

    return (
        <li className="pedido">
            <div className="info-pedido">
                <p className="id">ID: 0192019201291201</p>
                <p className="nombre">Cliente: {cliente.nombre} {cliente.apellido}</p>

                <div className="articulos-pedido">
                    <p className="productos">Artículos Pedido: </p>
                    <ul className="resumen">
                        {pedido.pedido.map(articulos => (
                            <li key={articulos.producto?._id || articulos._id}>
                                <div className="texto-producto">
                                    <p className="nombre">{articulos.producto?.nombre || 'Producto eliminado'}</p>
                                    <p className="precio">Precio: ${articulos.producto?.precio || 0}</p>
                                    <p className="cantidad">Cantidad: {articulos.cantidad}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <p className="total">Total: ${pedido.total} </p>
            </div>
            <div className="acciones">

                <button 
                    type="button" 
                    className="btn btn-rojo btn-eliminar"
                    onClick={() => eliminarPedido(_id)}    
                >
                    <i className="fas fa-times"></i>
                    Eliminar Pedido
                </button>
            </div>
        </li>
    )
}

export default DetallesPedido;