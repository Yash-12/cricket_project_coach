import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, User, Target, Check, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const sports = [
  {
    id: "football",
    name: "Football",
    image: "/placeholder.svg?height=120&width=200",
    participants: "2.1M players",
  },
  {
    id: "basketball",
    name: "Basketball",
    image: "/placeholder.svg?height=120&width=200",
    participants: "1.8M players",
  },
  {
    id: "tennis",
    name: "Tennis",
    image: "/placeholder.svg?height=120&width=200",
    participants: "950K players",
  },
  {
    id: "cricket",
    name: "Cricket",
    image: "/placeholder.svg?height=120&width=200",
    participants: "1.2M players",
  },
  {
    id: "badminton",
    name: "Badminton",
    image: "/placeholder.svg?height=120&width=200",
    participants: "680K players",
  },
  {
    id: "volleyball",
    name: "Volleyball",
    image: "/placeholder.svg?height=120&width=200",
    participants: "520K players",
  },
]
const experienceLevels = [
  {
    id: "beginner",
    label: "0-2 Years",
    description: "Just starting my coaching journey"
  },
  {
    id: "intermediate",
    label: "2-5 Years",
    description: "Some experience under my belt"
  },
  {
    id: "experienced",
    label: "5-10 Years",
    description: "Seasoned coaching professional"
  },
  {
    id: "veteran",
    label: "10+ Years",
    description: "Extensive coaching experience"
  }
];

const SignupFlow = ({ onComplete }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    interests: [],
    experience: "",
    bio: ""
  });
  const [otpCode, setOtpCode] = useState(["", "", "", ""]);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSportToggle = (sportId) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(sportId)
        ? prev.interests.filter((id) => id !== sportId)
        : [...prev.interests, sportId],
    }));
  };

  const handleExperienceSelect = (level) => {
    setFormData((prev) => ({ ...prev, experience: level }));
  };

  const handleOtpSubmit = () => {
    setIsLoading(true);
    setTimeout(() => {
      setOtpCode(["1", "2", "3", "4"]);
      setShowSuccessDialog(true);
      setIsLoading(false);
    }, 2000);
  };

  const handleSuccessContinue = () => {
    setShowSuccessDialog(false);
    if (onComplete) onComplete(formData);
    navigate('/home');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isStep4Valid = () => {
    return otpCode.every(code => code !== '');
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "white",
      fontFamily: "'Inter', sans-serif",
      position: "relative"
    }}>
      {/* Success Dialog */}
      <AnimatePresence>
        {showSuccessDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1000,
              padding: "1rem"
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: -20 }}
              style={{
                backgroundColor: "white",
                borderRadius: "1rem",
                padding: "2rem",
                maxWidth: "400px",
                width: "100%",
                position: "relative"
              }}
            >
              <div style={{
                position: "absolute",
                top: "1rem",
                right: "1rem",
                cursor: "pointer"
              }}>
                <X onClick={handleSuccessContinue} />
              </div>
              
              <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "1rem"
              }}>
                <div style={{
                  width: "5rem",
                  height: "5rem",
                  backgroundColor: "#D7EE34",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1rem"
                }}>
                  <Check style={{ width: "2.5rem", height: "2.5rem", color: "black" }} />
                </div>
                
                <h2 style={{
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  color: "#111827"
                }}>
                  Phone Verified Successfully!
                </h2>
                
                <p style={{
                  color: "#6b7280",
                  marginBottom: "1.5rem"
                }}>
                  Your phone number has been successfully verified.
                </p>
                
                <button
                  onClick={handleSuccessContinue}
                  style={{
                    width: "100%",
                    padding: "1rem",
                    backgroundColor: "black",
                    color: "white",
                    fontWeight: "600",
                    borderRadius: "0.75rem",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "1rem"
                  }}
                >
                  Continue to Dashboard
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div style={{
        padding: "1rem 1.5rem",
        borderBottom: "1px solid #f3f4f6"
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{
              width: "2rem",
              height: "2rem",
              backgroundColor: "black",
              borderRadius: "0.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Target style={{ width: "1.25rem", height: "1.25rem", color: "white" }} />
            </div>
            <span style={{
              fontSize: "1.25rem",
              fontWeight: "bold",
              color: "black"
            }}>DexPlay</span>
          </div>
          <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>Step {step} of 4</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ padding: "1rem 1.5rem" }}>
        <div style={{
          width: "100%",
          backgroundColor: "#f3f4f6",
          borderRadius: "9999px",
          height: "0.5rem"
        }}>
          <motion.div
            style={{
              backgroundColor: "black",
              height: "0.5rem",
              borderRadius: "9999px"
            }}
            initial={{ width: "25%" }}
            animate={{ width: `${(step / 4) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div style={{ padding: "0 1.5rem", flex: 1 }}>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
            >
              {/* Step 1: Basic Info */}
              <div style={{ textAlign: "center", padding: "2rem 0" }}>
                <User style={{
                  width: "4rem",
                  height: "4rem",
                  color: "#9ca3af",
                  margin: "0 auto 1.5rem"
                }} />
                <h2 style={{
                  fontSize: "1.875rem",
                  fontWeight: "bold",
                  color: "#111827",
                  marginBottom: "1rem"
                }}>Welcome to DexPlay</h2>
                <p style={{
                  color: "#4b5563",
                  fontSize: "1.125rem"
                }}>Let's set up your profile</p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <div>
                  <label style={{
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "#374151",
                    marginBottom: "0.75rem",
                    display: "block",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em"
                  }}>
                    Full Name
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    style={{
                      width: "100%",
                      height: "3.5rem",
                      fontSize: "1.125rem",
                      border: "2px solid #e5e7eb",
                      borderRadius: "0.75rem",
                      padding: "0 1rem",
                      outline: "none"
                    }}
                  />
                </div>

                <div>
                  <label style={{
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "#374151",
                    marginBottom: "0.75rem",
                    display: "block",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em"
                  }}>
                    Age
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    placeholder="Your age"
                    style={{
                      width: "100%",
                      height: "3.5rem",
                      fontSize: "1.125rem",
                      border: "2px solid #e5e7eb",
                      borderRadius: "0.75rem",
                      padding: "0 1rem",
                      outline: "none"
                    }}
                  />
                </div>

                <div>
                  <label style={{
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "#374151",
                    marginBottom: "0.75rem",
                    display: "block",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em"
                  }}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    style={{
                      width: "100%",
                      height: "3.5rem",
                      fontSize: "1.125rem",
                      border: "2px solid #e5e7eb",
                      borderRadius: "0.75rem",
                      padding: "0 1rem",
                      outline: "none"
                    }}
                  />
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!formData.name || !formData.age || !formData.phone}
                style={{
                  width: "100%",
                  height: "3.5rem",
                  backgroundColor: "black",
                  color: "white",
                  fontWeight: 600,
                  borderRadius: "0.75rem",
                  fontSize: "1.125rem",
                  marginTop: "3rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  opacity: (!formData.name || !formData.age || !formData.phone) ? 0.7 : 1
                }}
              >
                Continue
                <ArrowRight style={{ width: "1.25rem", height: "1.25rem", marginLeft: "0.5rem" }} />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
            >
              {/* Step 2: Choose Sports */}
              <div style={{ textAlign: "center", padding: "2rem 0" }}>
                <Target style={{
                  width: "4rem",
                  height: "4rem",
                  color: "#9ca3af",
                  margin: "0 auto 1.5rem"
                }} />
                <h2 style={{
                  fontSize: "1.875rem",
                  fontWeight: "bold",
                  color: "#111827",
                  marginBottom: "1rem"
                }}>Choose Your Sports</h2>
                <p style={{
                  color: "#4b5563",
                  fontSize: "1.125rem"
                }}>Select the sports you're interested in</p>
              </div>

              <div style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "1rem"
              }}>
                {sports.map((sport) => (
                  <motion.div
                    key={sport.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div
                      onClick={() => handleSportToggle(sport.id)}
                      style={{
                        padding: 0,
                        cursor: "pointer",
                        transition: "all 0.2s",
                        border: formData.interests.includes(sport.id) ? "2px solid black" : "1px solid #e5e7eb",
                        borderRadius: "0.75rem",
                        boxShadow: formData.interests.includes(sport.id) ? "0 10px 15px -3px rgba(0, 0, 0, 0.1)" : "none",
                        backgroundColor: "white"
                      }}
                    >
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        padding: "1rem"
                      }}>
                        <div style={{
                          position: "relative",
                          width: "5rem",
                          height: "4rem",
                          borderRadius: "0.5rem",
                          overflow: "hidden",
                          marginRight: "1rem",
                          backgroundColor: "#e5e7eb"
                        }}>
                          <img
                            src={sport.image}
                            alt={sport.name}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover"
                            }}
                          />
                        </div>
                        <div style={{ flex: 1 }}>
                          <h3 style={{
                            fontWeight: "bold",
                            color: "#111827",
                            fontSize: "1.125rem"
                          }}>{sport.name}</h3>
                          <p style={{
                            color: "#6b7280",
                            fontSize: "0.875rem"
                          }}>{sport.participants}</p>
                        </div>
                        {formData.interests.includes(sport.id) && (
                          <Check style={{ width: "1.5rem", height: "1.5rem", color: "black" }} />
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <button
                onClick={() => setStep(3)}
                disabled={formData.interests.length === 0}
                style={{
                  width: "100%",
                  height: "3.5rem",
                  backgroundColor: "black",
                  color: "white",
                  fontWeight: 600,
                  borderRadius: "0.75rem",
                  fontSize: "1.125rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  opacity: formData.interests.length === 0 ? 0.7 : 1
                }}
              >
                Continue
                <ArrowRight style={{ width: "1.25rem", height: "1.25rem", marginLeft: "0.5rem" }} />
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              style={{ display: "flex", flexDirection: "column", gap: "2rem", paddingBottom: "2rem" }}
            >
              {/* Step 3: Experience Level */}
              <div style={{ textAlign: "center", padding: "2rem 0" }}>
                <div style={{
                  width: "4rem",
                  height: "4rem",
                  margin: "0 auto 1.5rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{
                    width: "100%",
                    height: "100%",
                    color: "#9ca3af"
                  }}>
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 12L10 16L8 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h2 style={{
                  fontSize: "1.875rem",
                  fontWeight: "bold",
                  color: "#111827",
                  marginBottom: "1rem"
                }}>Your Experience</h2>
                <p style={{
                  color: "#4b5563",
                  fontSize: "1.125rem"
                }}>
                  How long have you been coaching?
                </p>
              </div>

              <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem"
              }}>
                {experienceLevels.map((level) => (
                  <motion.div
                    key={level.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div
                      onClick={() => handleExperienceSelect(level.id)}
                      style={{
                        padding: "1rem",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        border: formData.experience === level.id ? "2px solid #D7EE34" : "1px solid #e5e7eb",
                        borderRadius: "0.75rem",
                        backgroundColor: formData.experience === level.id ? "#D7EE34" : "white",
                        boxShadow: formData.experience === level.id ? "0 10px 15px -3px rgba(0, 0, 0, 0.1)" : "none",
                        textAlign: "center"
                      }}
                    >
                      <div style={{
                        fontWeight: "bold",
                        fontSize: "1.125rem",
                        marginBottom: "0.5rem",
                        color: formData.experience === level.id ? "black" : "#111827"
                      }}>
                        {level.label}
                      </div>
                      <div style={{
                        fontSize: "0.875rem",
                        opacity: 0.8,
                        color: formData.experience === level.id ? "black" : "#6b7280"
                      }}>
                        {level.description}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div>
                <label style={{
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: "#374151",
                  marginBottom: "0.75rem",
                  display: "block",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em"
                }}>
                  About You (Optional)
                </label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                  placeholder="Tell us about your coaching philosophy and experience..."
                  rows={4}
                  style={{
                    width: "100%",
                    padding: "1rem",
                    border: "2px solid #e5e7eb",
                    borderRadius: "0.75rem",
                    outline: "none",
                    resize: "none"
                  }}
                />
              </div>

              <button
                onClick={() => setStep(4)}
                disabled={!formData.experience}
                style={{
                  width: "100%",
                  height: "3.5rem",
                  backgroundColor: "black",
                  color: "white",
                  fontWeight: 600,
                  borderRadius: "0.75rem",
                  fontSize: "1.125rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  opacity: !formData.experience ? 0.7 : 1,
                  marginTop: "3rem"
                }}
              >
                Continue
                <ArrowRight style={{ width: "1.25rem", height: "1.25rem", marginLeft: "0.5rem" }} />
              </button>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
            >
              {/* Step 4: Verify Phone */}
              <div style={{ textAlign: "center", padding: "2rem 0" }}>
                <div style={{
                  width: "4rem",
                  height: "4rem",
                  margin: "0 auto 1.5rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{
                    width: "100%",
                    height: "100%",
                    color: "#9ca3af"
                  }}>
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 12L10 16L8 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h2 style={{
                  fontSize: "1.875rem",
                  fontWeight: "bold",
                  color: "#111827",
                  marginBottom: "1rem"
                }}>Verify your phone</h2>
                <p style={{
                  color: "#4b5563",
                  fontSize: "1.125rem"
                }}>
                  We've sent a verification code to {formData.phone}
                </p>
              </div>

              <div style={{
                display: "flex",
                justifyContent: "center",
                gap: "1rem"
              }}>
                {[0, 1, 2, 3].map((index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength={1}
                    value={otpCode[index]}
                    onChange={(e) => {
                      const newOtpCode = [...otpCode];
                      newOtpCode[index] = e.target.value;
                      setOtpCode(newOtpCode);
                      
                      // Auto-focus to next input
                      if (e.target.value && index < 3) {
                        document.getElementById(`otp-${index + 1}`).focus();
                      }
                    }}
                    id={`otp-${index}`}
                    style={{
                      width: "4rem",
                      height: "4rem",
                      textAlign: "center",
                      fontSize: "1.5rem",
                      fontWeight: "bold",
                      border: `2px solid ${otpCode[index] ? "#D7EE34" : "#e5e7eb"}`,
                      borderRadius: "0.75rem",
                      outline: "none",
                      backgroundColor: otpCode[index] ? "rgba(215, 238, 52, 0.1)" : "white"
                    }}
                  />
                ))}
              </div>

              <button
                onClick={handleOtpSubmit}
                disabled={!isStep4Valid() || isLoading}
                style={{
                  width: "100%",
                  height: "3.5rem",
                  backgroundColor: "black",
                  color: "white",
                  fontWeight: 600,
                  borderRadius: "0.75rem",
                  fontSize: "1.125rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  opacity: (!isStep4Valid() || isLoading) ? 0.7 : 1
                }}
              >
                {isLoading ? (
                  <div style={{
                    width: "1.5rem",
                    height: "1.5rem",
                    border: "2px solid rgba(255,255,255,0.3)",
                    borderTop: "2px solid white",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite"
                  }} />
                ) : (
                  'Verify'
                )}
              </button>

              <p style={{
                textAlign: "center",
                fontSize: "0.875rem",
                color: "#6b7280"
              }}>
                Code will auto-fill in 2 seconds...
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SignupFlow;