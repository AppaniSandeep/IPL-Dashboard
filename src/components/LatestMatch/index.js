import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = latestMatchDetails

  return (
    <>
      <div className="latest-match-container">
        <div className="left-content-card">
          <p className="competing-team">{competingTeam}</p>
          <p>{date}</p>
          <p className="value">{venue}</p>
          <p className="value">{result}</p>
        </div>
        <img
          className="competing-logo"
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
        />
        <div className="right-content-card">
          <p className="right-side-tags">First Innings</p>
          <p className="value">{firstInnings}</p>
          <p className="right-side-tags">Second Innings</p>
          <p className="value">{secondInnings}</p>
          <p className="right-side-tags">Man Of The Match</p>
          <p className="value">{manOfTheMatch}</p>
          <p className="right-side-tags">Umpires</p>
          <p className="value">{umpires}</p>
        </div>
      </div>
      <div className="container-sm">
        <div className="top-content-card">
          <div className="sub-card">
            <p className="competing-team">{competingTeam}</p>
            <p>{date}</p>
            <p className="value">{venue}</p>
            <p className="value">{result}</p>
          </div>
          <img
            className="competing-logo-sm"
            src={competingTeamLogo}
            alt={`latest match ${competingTeam}`}
          />
        </div>
        <hr className="line" />
        <div className="bottom-content-card">
          <p className="right-side-tags">First Innings</p>
          <p className="value">{firstInnings}</p>
          <p className="right-side-tags">Second Innings</p>
          <p className="value">{secondInnings}</p>
          <p className="right-side-tags">Man Of The Match</p>
          <p className="value">{manOfTheMatch}</p>
          <p className="right-side-tags">Umpires</p>
          <p className="value">{umpires}</p>
        </div>
      </div>
    </>
  )
}
export default LatestMatch
