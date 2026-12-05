const SportsSelection = () => {
  const sports = [
    { name: 'Football', icon: '⚽' },
    { name: 'Basketball', icon: '🏀' },
    { name: 'Tennis', icon: '🎾' },
    { name: 'Cricket', icon: '🏏' },
    { name: 'Badminton', icon: '🏸' }
  ]

  return (
    <div className="sports-selection">
      <h1>DEXPLAY</h1>
      <p>- SPORTS CLUB -</p>
      <h2>Your Coaching Sport</h2>
      <p>Select your primary coaching expertise</p>
      
      <div className="sports-grid">
        {sports.map((sport, index) => (
          <div key={index} className="sport-card">
            <span className="sport-icon">{sport.icon}</span>
            <h3>{sport.name}</h3>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SportsSelection