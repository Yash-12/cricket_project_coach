const MyMatches = () => {
  const matches = [
    {
      id: 1,
      name: 'Football Training Match',
      date: 'Tomorrow 6:00 PM',
      location: 'Victory Sports Complex',
      students: ['Alex', 'Sarah', 'Mike', 'Emma'],
      vip: 'Team Alpha'
    },
    {
      id: 2,
      name: 'Basketball Scrimmage',
      date: 'Friday 7:00 PM',
      location: 'Sports Center',
      students: ['John', 'Lisa', 'Tom'],
      vip: 'Downtown Academy'
    }
  ]

  return (
    <div className="dashboard my-matches">
      <h2>Matches</h2>
      <p>Organize matches and track student progress</p>
      
      <div className="search-bar">
        <input type="text" placeholder="Search matches, sports, locations..." />
      </div>
      
      <div className="match-tabs">
        <button>Quick Matches</button>
        <button className="active">My Matches</button>
        <button>History</button>
      </div>
      
      {matches.map(match => (
        <div key={match.id} className="match-card">
          <h3>{match.name}</h3>
          <div className="match-details">
            <input type="checkbox" checked={match.id === 1} readOnly />
            <span>{match.date}</span>
          </div>
          <div className="match-details">
            <input type="checkbox" checked={match.id === 1} readOnly />
            <span>{match.location}</span>
          </div>
          <p><strong>My Students:</strong> {match.students.join(', ')}</p>
          <p><strong>VIP:</strong> {match.vip}</p>
          <button className="training-btn">Training Match</button>
        </div>
      ))}
    </div>
  )
}

export default MyMatches