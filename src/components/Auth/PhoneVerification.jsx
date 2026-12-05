import { useState } from 'react'

const PhoneVerification = () => {
  const [code, setCode] = useState(['', '', '', ''])

  const handleChange = (index, value) => {
    if (/^\d*$/.test(value) && value.length <= 1) {
      const newCode = [...code]
      newCode[index] = value
      setCode(newCode)
      
      // Auto focus next input
      if (value && index < 3) {
        document.getElementById(`digit-${index + 1}`).focus()
      }
    }
  }

  return (
    <div className="phone-verification">
      <h1>DEXPLAY</h1>
      <p>– SPORTS CLUB –</p>
      <h2>Verify Phone</h2>
      <p>Enter the 4-digit code sent to your phone</p>
      
      <div className="code-input">
        {code.map((digit, index) => (
          <input
            key={index}
            id={`digit-${index}`}
            type="text"
            maxLength="1"
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
          />
        ))}
      </div>
      
      <button className="verify-btn">Verify & Continue</button>
      <p className="timer">Code will also fill automatically in 30 seconds...</p>
    </div>
  )
}

export default PhoneVerification