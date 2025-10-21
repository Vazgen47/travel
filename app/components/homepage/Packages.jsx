import "./Packages.css";

export default function Packages({ heading, data }) {

    return (
        <div className="Gallery">
            <h2 className="heading">{heading.title}</h2>

            <div className="container">
                {
                    data.map(elem => (
                        <div key={elem.id} className="item">
                            <span className="discount">{elem.discount}</span>
                            <img src={elem.image} alt={elem.title} />
                            <div className="content">
                                <p>{elem.title}</p>
                                <p>${elem.price}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}
