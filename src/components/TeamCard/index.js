// Write your code here
import {Link} from 'react-router-dom'

const TeamCard = props => {
  const {team} = props
  const {id, name, teamImageUrl} = team
  return (
    <Link to={`/team-matches/${id}`}>
      <div>
        <img src={teamImageUrl} alt={name} />
        <p>{name}</p>
      </div>
    </Link>
  )
}
export default TeamCard
