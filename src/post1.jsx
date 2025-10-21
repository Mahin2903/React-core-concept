

export default function Post1({post}) {
    return(
        <div className="card">
        <h2>{post.title} </h2>
        <p>{post.body} </p>
        </div>
    )
}