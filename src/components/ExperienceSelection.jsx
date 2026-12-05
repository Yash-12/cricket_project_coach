const ExperienceSelection = () => {
  return (
    <div className="experience-selection">
      <h1>DEXPLAY</h1>
      <p>- SPORTS CLUB -</p>
      <h2>Your Experience</h2>
      <p>How long have you been coaching?</p>
      
      <div className="experience-options">
        <div className="experience-row">
          <div className="experience-card">
            <h3>1-2 Years</h3>
            <p>Getting started</p>
          </div>
          <div className="experience-card">
            <h3>3-5 Years</h3>
            <p>Experienced</p>
          </div>
        </div>
        
        <div className="experience-card full-width">
          <h3>5-10 Years</h3>
          <p>Senior coach</p>
        </div>
        
        <div className="experience-card full-width">
          <h3>10+ Years</h3>
          <p>Master coach</p>
        </div>
      </div>
      
      <div className="about-section">
        <h3>ABOUT YOU (OPTIONAL)</h3>
        <textarea placeholder="Tell us about your coaching philosophy and experience..." />
      </div>
      
      <button className="continue-btn">Continue</button>
    </div>
  )
}

export default ExperienceSelection