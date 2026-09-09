import { Link } from "react-router-dom";
import { brandName } from "../constants";

export default function Brand(){
    return(
        <Link to="/" className="text-lg font-bold">{brandName}</Link>
    )
}