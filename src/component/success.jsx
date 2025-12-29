import { Link } from "react-router-dom";

export default function Success(){

    return(
        <div className="container p-3 shadow text-center">

         <div className="alert alert-primary p-3 mt-4" role="alert">
          <h2>Your Room has been Booked</h2>
          <Link to="/">
          <button className="btn btn-dark rounded-pill my-2">Go to Home</button>
          </Link>

        </div>
        </div>
    )
}