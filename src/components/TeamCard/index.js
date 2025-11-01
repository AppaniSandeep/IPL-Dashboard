import {Link} from 'react-router-dom'

import './index.css'

const TeamCard = props => {
  const {team} = props
  const {id, name, teamImageUrl} = team
  return (
    <li className="team-card-item">
      <Link to={`/team-matches/${id}`} className="link">
        <div className="team-card-container">
          <img className="image" src={teamImageUrl} alt={name} />
          <p className="name">{name}</p>
        </div>
      </Link>
    </li>
  )
}
export default TeamCard
