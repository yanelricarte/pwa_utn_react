

import './Boton.css';

function Boton(props) {
    const estilosBoton = {
        backgroundColor: props.color,
    }
    return (
        <div>
            <button onClick={props.onClick} className='boton' style={estilosBoton}> {props.texto}</button>        
            </div>
    );
}
export default Boton;