import './index.css'

const MatchCard = props => {
  const {matchCardDetails} = props
  const {
    matchStatus,
    competingTeam,
    competingTeamLogo,
    result,
  } = matchCardDetails
  return (
    <li className="match-card-item">
      <img
        className="match-card-image"
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
      />
      <p className="f-innings">{competingTeam}</p>
      <p className="result">{result}</p>
      <p
        className="match-status"
        style={matchStatus === 'Won' ? {color: '#18ed66'} : {color: '#e31a1a'}}
      >
        {matchStatus}
      </p>
    </li>
  )
}

export default MatchCard
