// Write your code here
const LatestMatch = props => {
  const {latestMatchDetails} = props
  const {
    umpires,
    result,
    man_of_the_match,
    date,
    venue,
    competing_team,
    competing_team_logo,
    first_innings,
    second_innings,
  } = latestMatchDetails

  return (
    <div>
      <div>
        <p>{competing_team}</p>
        <p>{date}</p>
        <p>{venue}</p>
        <p>{result}</p>
      </div>
      <div>
        <img src={competing_team_logo} alt={`latest match ${competing_team}`} />
      </div>
      <div>
        <p>First Innings</p>
        <p>{first_innings}</p>
        <p>Second Innings</p>
        <p>{second_innings}</p>
        <p>Man Of The Match</p>
        <p>{man_of_the_match}</p>
        <p>Umpires</p>
        <p>{umpires}</p>
      </div>
    </div>
  )
}
export default LatestMatch
