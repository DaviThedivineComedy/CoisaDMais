import { useState } from "react";

function Contador(){
    const[Contador, setContador] = useState(0);
    
    return(
        <div>
            <h2>Contador: {Contador}</h2>
            <button onClick={() => setContador(contador + 1)}> Adcionar </button>
            <button onClick={() => setContador(contador - 1)}> remover </button>
            <button onClick={() => setContador(0)}> Zerar </button>
        </div>
    );
};

export default Contador