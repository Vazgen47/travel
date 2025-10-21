import './AboutTeam.css'
export default function AboutTeam({ heading, team }) {
  return (
    <div className="about-team">
      <h3>{heading.title}</h3>
      <div className="team">
        {
            team.map((elem) => (
                <div key={elem.id} className="team-card">
                    <img src={elem.image} alt={elem.name} />
                    <h4>{elem.name}</h4>
                    <p>{elem.profession}</p>
                </div>
            ))
        }
      </div>
    </div>
  )
}