import { useState } from "react";

function ListaNomes(){
    const [Nomes, setNomes] = useState([]);
    const [NovoNome, setNovoNome] = useState("");

    const adcionarNome = () => {
        if (NovoNome.trim() === "") return;
        setNomes([...Nomes, NovoNome]);
        setNovoNome("");
    };

    return (
        <div>

        <input 
        type="text"
        value={NovoNome}
        onChange={(e) => setNovoNome(e.target.value)}
        placeholder= "Digite um nome"
        />
        <button onClick={adcionarNome}> Adcionar </button>

        <ul>
            {Nomes.map((nome, index) => (
                <li key={index}>{nome}</li>
            ))}
        </ul>

        </div>
    );
};

export default ListaNomes