import { useState } from "react";
import LikeUp from "../Assets/likeup.webp";
import LikeUn from "../Assets/like,jpg.jpg"; // Corrigido o nome do arquivo

function Like() {
    const [like, setLike] = useState(false); // Corrigido o nome da variável para seguir padrão
    const [numeroLikes, setNumeroLikes] = useState(50); // Nome da variável em camelCase

    const darLike = () => {
        if (like) {
            setNumeroLikes(numeroLikes - 1);
            setLike(false);
        } else {
            setNumeroLikes(numeroLikes + 1);
            setLike(true);
        }
    };

    return (
        <button className="like_btn" onClick={darLike}>
            <img src={like ? LikeUp : LikeUn} alt="Like" />
            <p>{numeroLikes}</p>
        </button>
    );
}

export default Like;
