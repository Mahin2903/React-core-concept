import { use } from "react";
import post1 from "./post1";
import Post1 from "./post1";



export default function Post({postPromise}){
    const posts = use(postPromise);
    console.log(posts);


    return(
        <div className="card">
            <h2>All post are here: {posts.length} </h2>
            {
                posts.map(post => <Post1 post={post} ></Post1>)
            }
        </div>
    )
}