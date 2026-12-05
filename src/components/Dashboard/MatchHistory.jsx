const MatchHistory = () => {
  const matches = [
    {
      id: 1,
      sport: 'Football',
      name: 'Football Training Match',
      students: ['Alex', 'Sarah', 'Mike'],
      location: 'Victory Park',
      date: 'Dec 5, 2024',
      highlights: [
        'Alex scored 2 goals',
        'Great team coordination',
        'Improved defense'
      ]
    },
    {
      id: 2,
      sport: 'Tennis',
      name: 'Tennis Tournament',
      students: ['Emma'],
      location: 'Elix Club',
      date: 'Dec 1, 2024',
      highlights: [
        'Reached finals',
        'Excellent serve improvement',
        'Mental toughness shown'
      ]
    }
  ]

  return (
    <div className="dashboard match-history">
      <h2>Matches</h2>
      <p>Organize matches and track student progress</p>
      
      <div className="search-bar">
        <input type="text" placeholder="Search matches, sports, locations..." />
      </div>
      
      <div className="match-tabs">
        <button>Quick Matches</button>
        <button>My Matches</button>
        <button className="active">History</button>
      </div>
      
      {matches.map(match => (
        <div key={match.id} className="match-card">
          <h3>{match.name}</h3>
          <p>Students: {match.students.join(', ')}</p>
          <p>{match.location} - {match.date}</p>
          
          <div className="highlights">
            <h4>Key Highlights:</h4>
            <ul>
              {match.highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  )
}

export default MatchHistory