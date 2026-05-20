export default function DeleteButton({onDelete}) {
    return (
        <span onClick={onDelete}>
           <img src="src/assets/delete.png" alt="Delete Icon" style={{width: 24, height: 24, objectFit: "contain"}}/>
       </span>
    )
}