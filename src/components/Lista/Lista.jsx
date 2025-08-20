import { useState } from "react";

function ListaCompras() {
    const [itens, setItens] = useState([]);
    const [novoItem, setNovoItem] = useState("");
    const [novoPreco, setNovoPreco] = useState("");

    const adicionarItem = () => {
        if (novoItem.trim() === "" || novoPreco.trim() === "") return;

        setItens([
            ...itens,
            { nome: novoItem, preco: parseFloat(novoPreco) }
        ]);

        setNovoItem("");
        setNovoPreco("");
    };

    return (
        <div>
            <input
                type="text"
                value={novoItem}
                onChange={(e) => setNovoItem(e.target.value)}
                placeholder="Digite o nome do produto"
            />

            <input
                type="number"
                value={novoPreco}
                onChange={(e) => setNovoPreco(e.target.value)}
                placeholder="Preço do produto"
            />

            <button onClick={adicionarItem}>Adicionar</button>

            <ul className="Lista">
                {itens.map((item, index) => (
                    <li key={index}>
                        {item.nome} - R${item.preco.toFixed(2)}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ListaCompras;
