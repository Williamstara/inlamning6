export default function AddStars({rating}) {
    const stars = [];

    for (let i = 0; i < rating; i++) {
        stars.push(<img key={i} src={"src/assets/star.png"} alt="star"
                        style={{width: 24, height: 24, objectFit: "contain"}}/>)
    }

    return <span>{stars}</span>
}