function ButtonWithAlert({action, func}) {

    return (
        <button onClick={()=>func()}>{action}</button>
    )
}


export default ButtonWithAlert;