
function StatelessComponent({name, description, image}){
    return(
        <div className="card">
            <img className='card-img' src={image} alt="profile picture"></img>
            <h2 className="card-title">{name}</h2>
            <p className='card-text'>{description}</p>
        </div>
    )

}

export default StatelessComponent