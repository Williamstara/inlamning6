import {Button, Form} from "react-bootstrap";

export default function AddMovieForm({onAdd}) {
    function addMovie(e) {
        e.preventDefault();

        const formData = new FormData(e.target);
        const title = formData.get("title");
        const rating = formData.get("rating");

        if (!validInput(title)) {
            return alert("Du glömde fylla i en titel!")
        }
        if (!validInput(rating)) {
            return alert("Du glömde ge filmen en rating!")
        }

        const newMovie = {"title": title, "rating": rating}
        onAdd(newMovie);
        e.target.reset();
    }

    function validInput(subject) {
        if (subject === "") {
            return false;
        }
        return true;
    }

    return (
        <>
            <div className="text-start">
                <Form onSubmit={addMovie}>
                    <Form.Group className="mb-2" controlId="titel">
                        <Form.Label className="justify-content-start">Titel:</Form.Label>
                        <Form.Control name="title" type="text" placeholder="Titel här..."/>
                    </Form.Group>

                    <Form.Group className="mb-2" controlId="rating">
                        <Form.Label>Betyg:</Form.Label>
                        <Form.Select name="rating" defaultValue="">
                            <option value="">Välj betyg här...</option>
                            <option value={"1"}>1</option>
                            <option value={"2"}>2</option>
                            <option value={"3"}>3</option>
                            <option value={"4"}>4</option>
                            <option value={"5"}>5</option>
                        </Form.Select>
                    </Form.Group>
                    <Button type="submit" variant="success">
                        Spara film
                    </Button>
                </Form>
            </div>
        </>
    )
}