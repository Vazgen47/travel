import './FooterLabel.css';


export default function FooterLabel({data}) {
    return (
        <>
            <div className="info">{data.title}</div>
            <div className="credit">{data.credit}</div>
            <div className="social">
                {
                    data.social_links.map(elem => (
                        <a href={elem.url} key={elem.id} target='_blank'>
                            <img src={elem.image} alt={elem.url} />
                        </a>
                    ))
                }
            </div>
        </>
    )
}
