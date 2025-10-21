import './style.css'
export default function Reviews({ data }) {
    return (
        <div className="testimonials">
            <h2>Our Reviews</h2>
            <div className="testimonial-cards">
                {
                data.map(item => (
                    <div key={item.id} className="testimonial-card">
                        <img src={item.image} alt={item.name} />
                        <h3>{item.name}</h3>
                        <p>"{item.text}"</p>
                    </div>
                ))
                }
            </div>
        </div>
    )
}
