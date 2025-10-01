
const EjemploContador = () => {
    let contador = 1;

    const aumentar = () => {
    contador = contador +1;
    console.log("clickeamos el boton", contador);
    }

    return (
        <div>
            <p>Contador: {contador}</p>
            <button onclick={aumentar}>+</button>
        </div>
    )
}

export default EjemploContador