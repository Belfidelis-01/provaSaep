import { BiLike, BiDislike } from "react-icons/bi";
import "./postbox.css"
import { useState } from "react";
import coracaop from "../assets/coracao.svg"
import coracaov from "../assets/CoracaoVermelho.svg"
import coment from "../assets/comentario.svg"

function PostBox(title, text){
    const [countLike, setCountLike] = useState(0);
    const [countComent, setCountComent] = useState(0);
    const [countComent, setenable] = useState(false);
    

    let meucoracao = coracaop;
    if(countLike >= 1){
        meucoracao = coracaov;
    }

    return(
        <div className="title">{title}
         <div className="corpo"> 
            <p>{text}</p>
            </div>
         <footer> 
            <p>  
           <button className="btnLike" onClick= {() => setCountLike(countLike + 1)}>
             <img src={meucoracao} />
             </button> 
           
            {countLike}
            <button className="btnLike"  onClick={() => {setenableComent(true)}}>
            
            //{() => setCountComent(countComent + 1)}>

             <img src={coment}/>
             </button>
            </p>
         </footer>
        </div>
    );
}
export default PostBox;