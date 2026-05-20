import AddStars from "./RatingStars.jsx";
import DeleteButton from "./DeleteButton";

export default function MovieObject({movieObject, onDelete}) {
    return (
        <li className="d-flex justify-content-between align-items-center bg-light mt-2 rounded-1">
            <div>
                {movieObject.title}
            </div>
            <div className="d-flex align-items-center gap-2">
                <AddStars rating={movieObject.rating}/>
                <DeleteButton onDelete={onDelete}/>
            </div>
        </li>
    )
}