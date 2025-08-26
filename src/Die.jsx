export default function Die(props){
    return(
        <button 
            className={props.isHeld ? "die is-held" : 'die'}
            onClick={props.hold}
        >
                {props.value}
        </button>
    )
}