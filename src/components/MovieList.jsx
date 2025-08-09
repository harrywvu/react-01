import MovieCard from "./MovieCard"

function MovieList(){

    const movies = [
        {title: "Spider-Man",
        year: "2002",
        description: "Peter Parker gets bitten by a radioactive spider, leading him to a life of heroics as Spider-Man.",
        url: 'https://m.media-amazon.com/images/M/MV5BZWM0OWVmNTEtNWVkOS00MzgyLTkyMzgtMmE2ZTZiNjY4MmFiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg'}
        ,
        {title: "Spider-Man 2",
        year: "2004",
        description: "Peter Parker juggles college, work, and heroics while facing a new enemy, Doctor Octopus.",
        url: 'https://m.media-amazon.com/images/M/MV5BNGQ0YTQyYTgtNWI2YS00NTE2LWJmNDItNTFlMTUwNmFlZTM0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg'}
        ,
        {title: "Spider-Man 3",
        year: "2007",
        description: "Peter Parker's life improves years after returning as Spider-Man, until his past catches up with him.",
        url: 'https://m.media-amazon.com/images/M/MV5BODE2NzNhMDctYjUzMC00Y2M5LWI2Y2EtODJkZTFjN2Y5ODlmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg'}
    ]

    return (

        <>
        <div className="mb-10">
            <h1 className="font-bold">Movie List</h1>
            <p>Learning React through Mini Projects 🕷️🕸️</p>
        </div>

        <div className="flex gap-10">
            {movies.map(sMovie => (
                <MovieCard
                    key={sMovie.title}  
                    movie={sMovie}
                />
            )) }
        </div>
        </>

    )

}

export default MovieList