import {Button} from "react-bootstrap";

export default function OrderButtons({setSort}) {
    return (
            <div className="d-flex justify-content-start gap-2 mt-2">
                <Button onClick={() => setSort("alpha")} variant="primary">Alfabetiskt ordning</Button>
                <Button onClick={() => setSort("rating")} variant="primary">Betygsordning</Button>
            </div>
    );
}