import { Link } from "react-router-dom";


function NotFound(){

return(

<div className="text-center py-20">


<h1 className="text-8xl font-bold text-purple-500">
404
</h1>


<h2 className="text-3xl mt-5">
Page Not Found
</h2>


<p className="text-gray-300 mt-3">
The page you are looking for does not exist.
</p>


<Link to="/">

<button className="mt-8 bg-purple-600 px-8 py-3 rounded">
Go Home
</button>

</Link>


</div>

)

}

export default NotFound;