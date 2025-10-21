import { use } from "react"
import Album1 from "./album1";


export default function Albums({postPromise}){

    const albums = use(postPromise);
    console.log(albums);
    return(
        <div className="card">
            <h2>All the albums are here: {albums.length} </h2>
            {
                albums.map(album =>  <Album1 album ={album} ></Album1>)
            }
            
        </div>
    )
}