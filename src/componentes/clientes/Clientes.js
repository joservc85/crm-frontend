import React, { useEffect, useState, Fragment, useContext } from 'react';

// Importar cliente axios
import clienteAxios from '../../config/axios';
import Cliente from './Cliente';
import { Link, withRouter } from 'react-router-dom';
import Spinner from '../layout/Spinner';

// import el Context
import { CRMContext } from '../../context/CRMContext';

function Clientes(props) {

    // Trabjar con el state
    const [clientes, guardarCliente] = useState([]);

    // Utilizar valores del context
    const [auth, guardarAuth] = useContext(CRMContext)

    // Query a la API
    useEffect(() => {
        
        if (auth.token !== '') {

            const consultarAPI = async () => {

                try {
                    const clientesConsulta = await clienteAxios.get('/clientes', {
                        headers: {
                            Authorization: `Bearer ${auth.token}`
                        }
                    });

                    // Guardamos los datos en el estado
                    guardarCliente(clientesConsulta.data);

                } catch (error) {
                    // Validación de seguridad y comparación estricta (===)
                    if (error.response && error.response.status === 500) {
                        props.history.push('/iniciar-sesion');
                    }
                }
            }
            consultarAPI();

        } else {
            props.history.push('/iniciar-sesion');
        }

    }, [clientes]);

    // Si el state esta como fase
    if (!auth.auth) {
        props.history.push('/iniciar-sesion');
    }

    if (!clientes.length) return <Spinner />

    return (
        <Fragment>
            <h2>Clientes</h2>

            <Link to="/clientes/nuevo" className="btn btn-verde nvo-cliente">
                <i className="fas fa-plus-circle"></i>
                Nuevo Cliente
            </Link>

            <ul className='listado-clientes'>
                {clientes?.map(cliente => (
                    <Cliente
                        key={cliente._id}
                        cliente={cliente}
                    />
                ))}
            </ul>

        </Fragment>
    )
}

export default withRouter(Clientes);