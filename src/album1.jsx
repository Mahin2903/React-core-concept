
export default function Album1({album}){
    return(
        <div className="card">
            <p>{album.id}</p>
            <h2> {album.title} </h2>
        </div>
    )
}