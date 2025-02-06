// Write your code here
const MatchCard = props => {
  const {matchCardDetails} = props
  const {
    match_status,
    second_innings,
    first_innings,
    competing_team,
    competing_team_logo,
    result,
  } = matchCardDetails

  return (
    <li>
      <img src={competing_team_logo} alt={`competing team ${competing_team}`} />
      <p>{result}</p>
      <p>{first_innings}</p>
      <p>{second_innings}</p>
      <p>{match_status}</p>
    </li>
  )
}
export default MatchCard
