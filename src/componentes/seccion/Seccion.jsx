
import './Seccion.css';
import hogwarts from '../../assets/hogwarts.jpg';
import Boton from '../boton/Boton';
import { Link } from 'react-router-dom';

function Seccion() {
    const handlerClicBoton = () => {
        alert('clic en el boton');
    }
    return (
        <section className="seccion">
            <h2> Información sobre Hogwarts </h2>
            <div>
                <p> La escuela de magia y hechiceria más fomosa </p>
            </div>
            <div className='contenedor-imagen'>
                <img src={hogwarts} alt="" />

                <Boton texto="Leer más" />
                <Boton color="pink" texto="Comprar" onClick= {handlerClicBoton} />
                <Link to="/personajes"> Personajes</Link>


            </div>
        </section>
    );
}
export default Seccion;