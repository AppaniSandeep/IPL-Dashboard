// Write your code here
import {Component} from 'react'

import Loader from 'react-loader-spinner'

import MatchCard from '../MatchCard'

import LatestMatch from '../LatestMatch'

class TeamMatches extends Component {
  state = {teamMatchesData: {}, isLoading: true}

  componentDidMount() {
    this.getTeamMatchesData()
  }

  getTeamMatchesData = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    const updatedData = {
      latestMatchDetails: data.latest_match_details,
      recentMatches: data.recent_matches,
      teamBannerUrl: data.team_banner_url,
    }
    this.setState({teamMatchesData: updatedData, isLoading: false})
  }

  renderLatestAndRecentMatches = () => {
    const {teamMatchesData} = this.state

    const {teamBannerUrl, latestMatchDetails, recentMatches} = teamMatchesData

    return (
      <div>
        <img src={teamBannerUrl} alt="team banner" />
        <h1>Latest Matches</h1>
        <div>
          <LatestMatch
            latestMatchDetails={latestMatchDetails}
            key={latestMatchDetails.id}
          />
        </div>
        <div>
          <ul>
            {recentMatches.map(eachItem => (
              <MatchCard key={eachItem.id} matchCardDetails={eachItem} />
            ))}
          </ul>
        </div>
      </div>
    )
  }

  render() {
    const {isLoading} = this.state
    return (
      <div>
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          this.renderLatestAndRecentMatches()
        )}
      </div>
    )
  }
}
export default TeamMatches
