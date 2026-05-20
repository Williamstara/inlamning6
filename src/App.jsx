import AddMovieForm from "./Components/AddMovieForm.jsx";
import {useContext} from "react";
import MovieObject from "./Components/MovieObject.jsx";
import {MovieContext} from "./Components/MovieContext.jsx";
import OrderButtons from "./Components/OrderButtons.jsx";
import {Header} from "./Components/Header.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import {Col, Container, Row} from "react-bootstrap";

function App() {
    const {movies, setMovies, sort, setSort} = useContext(MovieContext);

    function addMovie(movieObject) {
        const updatedMovies = [...movies, movieObject];
        setMovies(updatedMovies);
    }

    function deleteMovie(index) {
        const updatedMovies = movies.filter(function (movie, i) {
            return i !== index;
        });
        setMovies(updatedMovies);
    }

    const sortedMovies = [...movies].sort((a, b) => {
        if (sort === "alpha") return a.title.localeCompare(b.title);
        if (sort === "rating") return Number(b.rating) - Number(a.rating);
        return 0;
    });

    return (
        <>
            <section>
                <Container>
                    <Row className="justify-content-center">
                        <Col xs={12} md={6}>
                            <Header/>
                        </Col>
                    </Row>
                </Container>
            </section>

            <section>
                <Container>
                    <Row className="justify-content-center">
                        <Col xs={12} md={6}>
                            <AddMovieForm onAdd={addMovie}/>
                        </Col>
                    </Row>
                </Container>
            </section>

            <section>
                <Container>
                    <Row className="justify-content-center">
                        <Col xs={12} md={6}>
                            <ul className="mt-4">
                                {movies.length > 0 &&
                                    (
                                        <h3 className="text-start">Inlagda filmer</h3>
                                    )}
                                {sortedMovies.map(function (movie, index) {
                                    return (
                                        <MovieObject key={index} movieObject={movie} onDelete={function () {
                                            deleteMovie(index)
                                        }}/>
                                    )
                                })}
                            </ul>
                        </Col>
                    </Row>
                </Container>
                <Container>
                    <Row className="justify-content-center">
                        <Col xs={12} md={6} className="text-start">
                            {movies.length > 0 &&
                                (<OrderButtons setSort={setSort}/>
                                )}
                        </Col>
                    </Row>
                </Container>
            </section>
        </>
    )
}

export default App