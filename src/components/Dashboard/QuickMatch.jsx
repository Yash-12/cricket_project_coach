import { useState } from "react";
import { motion } from "framer-motion";

const QuickMatch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [managedMatchId, setManagedMatchId] = useState(null);
  const [showManageSuccess, setShowManageSuccess] = useState(false);
  const [matchForm, setMatchForm] = useState({
    date: "",
    time: "",
    venue: "",
    notes: "",
    status: "scheduled"
  });
  const [activeTab, setActiveTab] = useState("quick-matches");

  // Original data - never modified
  const originalQuickMatches = [
    {
      id: 1,
      sport: "Football",
      title: "5v5 Football Match",
      location: "Victory Sports Complex",
      time: "Today 6:00 PM",
      players: "8/10",
      level: "Intermediate",
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752131703/dexciss%20site/dexplay/optimal/100/football_x100/pexels-yogendras31-1375148_x100_ijn8mr.jpg?height=60&width=60",
      organizer: {
        name: "Alex Johnson",
        avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217664/People%20Profile/57dbffd654e3580d51e60e451c5850f9_hhipp8.jpg?height=40&width=40",
      },
      description: "Looking for skilled players for a competitive match",
      status: "available",
      price: "₹200 per person",
    },
    {
      id: 2,
      sport: "Basketball",
      title: "3v3 Basketball",
      location: "Downtown Courts",
      time: "Tomorrow 7:30 PM",
      players: "4/6",
      level: "Beginner",
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752131709/dexciss%20site/dexplay/optimal/100/basketball_x100/pexels-img_1979-stevonka-379280-2116469_x100_zyvz1w.jpg?height=60&width=60",
      organizer: {
        name: "Sarah Wilson",
        avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217768/People%20Profile/0bdbc7e1f21b705d25b7f81873810086_wurlmo.jpg?height=40&width=40",
      },
      description: "Casual game for beginners to practice",
      status: "available",
      price: "₹150 per person",
    }
  ];

  const originalCoachMatches = [
    {
      id: 1,
      title: "Football Training Match",
      myStudents: ["Alex", "Sarah", "Mike", "Emma"],
      opponents: "Team Alpha",
      date: "Tomorrow 6:00 PM",
      venue: "Victory Sports Complex",
      type: "Training Match",
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752131693/dexciss%20site/dexplay/optimal/100/football_x100/pexels-rethaferguson-3621104_x100_zwfeed.jpg?height=60&width=60",
      status: "scheduled",
    },
    {
      id: 2,
      title: "Basketball Scrimmage",
      myStudents: ["John", "Lisa", "Tom"],
      opponents: "Downtown Academy",
      date: "Friday 7:00 PM",
      venue: "Sports Center",
      type: "Friendly Match",
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752131705/dexciss%20site/dexplay/optimal/100/basketball_x100/pexels-pixabay-71103_x100_uucopb.jpg?height=60&width=60",
      status: "confirmed",
    },
  ];

  const originalMatchHistory = [
    {
      id: 1,
      title: "Football Training Match",
      students: ["Alex", "Sarah", "Mike"],
      result: "Won 3-2",
      date: "Dec 5, 2024",
      venue: "Victory Park",
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752131693/dexciss%20site/dexplay/optimal/100/football_x100/pexels-rethaferguson-3621104_x100_zwfeed.jpg?height=60&width=60",
      highlights: [
        "Alex scored 2 goals",
        "Great team coordination",
        "Improved defense",
      ],
    },
    {
      id: 2,
      title: "Tennis Tournament",
      students: ["Emma"],
      result: "Runner-up",
      date: "Dec 1, 2024",
      venue: "Elite Club",
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752131705/dexciss%20site/dexplay/optimal/100/basketball_x100/pexels-pixabay-71103_x100_uucopb.jpg?height=60&width=60",
      highlights: [
        "Reached finals",
        "Excellent serve improvement",
        "Mental toughness shown",
      ],
    },
  ];

  const students = [
    {
      id: 1,
      name: "Alex Johnson",
      avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217664/People%20Profile/57dbffd654e3580d51e60e451c5850f9_hhipp8.jpg?height=40&width=40",
      sport: "Football",
    },
    {
      id: 2,
      name: "Sarah Wilson",
      avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217768/People%20Profile/0bdbc7e1f21b705d25b7f81873810086_wurlmo.jpg?height=40&width=40",
      sport: "Basketball",
    },
  ];

  // Search filter functions
  const filterMatches = (matches, query, tab) => {
    if (!query) return matches;
    
    const lowerQuery = query.toLowerCase();
    
    return matches.filter(match => {
      // Common fields
      if (match.title.toLowerCase().includes(lowerQuery)) return true;
      if (match.venue?.toLowerCase().includes(lowerQuery)) return true;
      
      // Tab-specific fields
      if (tab === "quick-matches") {
        return (
          match.sport.toLowerCase().includes(lowerQuery) ||
          match.location.toLowerCase().includes(lowerQuery) ||
          match.description.toLowerCase().includes(lowerQuery) ||
          match.organizer.name.toLowerCase().includes(lowerQuery)
        );
      }
      
      if (tab === "my-matches") {
        return (
          match.type.toLowerCase().includes(lowerQuery) ||
          match.opponents.toLowerCase().includes(lowerQuery) ||
          match.myStudents.some(s => s.toLowerCase().includes(lowerQuery))
        );
      }
      
      if (tab === "history") {
        return (
          match.result.toLowerCase().includes(lowerQuery) ||
          match.students.some(s => s.toLowerCase().includes(lowerQuery)) ||
          match.highlights.some(h => h.toLowerCase().includes(lowerQuery))
        );
      }
      
      return false;
    });
  };

  // Filtered data based on active tab and search query
  const quickMatches = filterMatches(originalQuickMatches, searchQuery, "quick-matches");
  const coachMatches = filterMatches(originalCoachMatches, searchQuery, "my-matches");
  const matchHistory = filterMatches(originalMatchHistory, searchQuery, "history");

  const handleRecommendClick = (matchId) => {
    setSelectedMatch(matchId);
    setSelectedStudents([]);
  };

  const toggleStudentSelection = (studentId) => {
    setSelectedStudents((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId)
        : [...prev, studentId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedStudents.length === students.length) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(students.map((student) => student.id));
    }
  };

  const handleSendRecommendation = () => {
    setSelectedMatch(null);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleManageClick = (matchId) => {
    setManagedMatchId(matchId);
    const match = originalCoachMatches.find(m => m.id === matchId);
    if (match) {
      setMatchForm({
        date: match.date.includes("Tomorrow") ? getFormattedDate(1) : 
              match.date.includes("Friday") ? getNextFriday() : 
              getFormattedDate(0),
        time: match.date.split(" ")[1] || "19:00",
        venue: match.venue,
        notes: "",
        status: match.status
      });
    }
  };

  const getFormattedDate = (daysToAdd) => {
    const date = new Date();
    date.setDate(date.getDate() + daysToAdd);
    return date.toISOString().split('T')[0];
  };

  const getNextFriday = () => {
    const date = new Date();
    date.setDate(date.getDate() + (5 - date.getDay() + 7) % 7);
    return date.toISOString().split('T')[0];
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setMatchForm(prev => ({ ...prev, [name]: value }));
  };

  const handleManageSubmit = () => {
    setManagedMatchId(null);
    setShowManageSuccess(true);
    setTimeout(() => setShowManageSuccess(false), 3000);
  };

  // Icon components
  const Users = () => <span>👥</span>;
  const Clock = () => <span>🕒</span>;
  const MapPin = () => <span>📍</span>;
  const MessageCircle = () => <span>💬</span>;
  const Filter = () => <span>🔍</span>;
  const SearchIcon = () => <span>🔍</span>;
  const Target = () => <span>🎯</span>;
  const Calendar = () => <span>📅</span>;
  const Check = () => <span>✓</span>;
  const Close = () => <span>×</span>;

  // Render match card for quick matches
  const renderQuickMatchCard = (match) => (
    <div style={{
      border: '1px solid #e5e7eb',
      borderRadius: '0.5rem',
      transition: 'box-shadow 0.2s',
      ':hover': {
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }
    }}>
      <div style={{
        padding: '12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        '@media (min-width: 640px)': {
          padding: '16px',
          gap: '16px',
          flexDirection: 'row'
        }
      }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '0.375rem',
          overflow: 'hidden',
          flexShrink: 0
        }}>
          <img
            src={match.image}
            alt={match.sport}
            style={{
              objectFit: 'cover',
              width: '100%',
              height: '100%'
            }}
          />
        </div>
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '8px'
          }}>
            <div>
              <h3 style={{
                fontSize: '1rem',
                fontWeight: 'bold',
                color: '#111827',
                '@media (min-width: 640px)': {
                  fontSize: '1.125rem'
                }
              }}>
                {match.title}
              </h3>
              <div style={{
                fontSize: '0.75rem',
                color: '#4b5563',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                marginTop: '4px',
                '@media (min-width: 640px)': {
                  fontSize: '0.875rem',
                  gap: '16px'
                }
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <MapPin />
                  {match.location}
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <Clock />
                  {match.time}
                </div>
              </div>
            </div>
            <span style={{
              backgroundColor: match.level === "Beginner" ? '#ecfccb' : 
                           match.level === "Intermediate" ? '#fef3c7' : '#fee2e2',
              color: match.level === "Beginner" ? '#365314' : 
                    match.level === "Intermediate" ? '#92400e' : '#991b1b',
              border: match.level === "Beginner" ? '1px solid #d9f99d' : 
                     match.level === "Intermediate" ? '1px solid #fcd34d' : '1px solid #fca5a5',
              padding: '4px 8px',
              borderRadius: '0.375rem',
              fontSize: '0.75rem',
              fontWeight: '500',
              whiteSpace: 'nowrap'
            }}>
              {match.level}
            </span>
          </div>
          <p style={{
            fontSize: '0.875rem',
            color: '#4b5563',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}>{match.description}</p>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '8px'
          }}>
            <div style={{
              display: 'flex',
              gap: '8px',
              flexWrap: 'wrap',
              '@media (min-width: 640px)': {
                gap: '16px'
              }
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Users />
                <span style={{
                  fontSize: '0.875rem',
                  color: '#4b5563'
                }}>
                  {match.players}
                </span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '9999px',
                  overflow: 'hidden'
                }}>
                  <img
                    src={match.organizer.avatar}
                    alt={match.organizer.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                </div>
                <span style={{
                  fontSize: '0.875rem',
                  color: '#4b5563'
                }}>
                  {match.organizer.name}
                </span>
              </div>
            </div>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              '@media (min-width: 640px)': {
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center'
              }
            }}>
              <div style={{
                backgroundColor: '#D7EE34',
                color: 'black',
                padding: '4px 12px',
                borderRadius: '9999px',
                fontSize: '0.875rem',
                fontWeight: '600',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                alignSelf: 'flex-start',
                '@media (min-width: 640px)': {
                  alignSelf: 'center'
                }
              }}>
                {match.price}
              </div>
              <button
                onClick={() => handleRecommendClick(match.id)}
                style={{
                  backgroundColor: 'black',
                  color: '#D7EE34',
                  padding: '8px 16px',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  ':hover': {
                    backgroundColor: '#1f2937'
                  },
                  width: '100%',
                  '@media (min-width: 640px)': {
                    width: 'auto'
                  }
                }}
              >
                Recommend to Students
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Render match card for coach matches
  const renderCoachMatchCard = (match) => (
    <div style={{
      border: '1px solid #e5e7eb',
      borderRadius: '0.5rem',
      transition: 'box-shadow 0.2s',
      ':hover': {
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }
    }}>
      <div style={{
        padding: '12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        '@media (min-width: 640px)': {
          padding: '16px',
          gap: '16px',
          flexDirection: 'row'
        }
      }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '0.375rem',
          overflow: 'hidden',
          flexShrink: 0
        }}>
          <img
            src={match.image}
            alt={match.title}
            style={{
              objectFit: 'cover',
              width: '100%',
              height: '100%'
            }}
          />
        </div>
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '8px'
          }}>
            <div>
              <h3 style={{
                fontSize: '1rem',
                fontWeight: 'bold',
                color: '#111827',
                '@media (min-width: 640px)': {
                  fontSize: '1.125rem'
                }
              }}>
                {match.title}
              </h3>
              <div style={{
                fontSize: '0.75rem',
                color: '#4b5563',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                marginTop: '4px',
                '@media (min-width: 640px)': {
                  fontSize: '0.875rem',
                  gap: '16px'
                }
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <Calendar />
                  {match.date}
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <MapPin />
                  {match.venue}
                </div>
              </div>
            </div>
            <span style={{
              backgroundColor: match.status === "scheduled" ? '#dbeafe' : '#dcfce7',
              color: match.status === "scheduled" ? '#1e40af' : '#166534',
              border: match.status === "scheduled" ? '1px solid #bfdbfe' : '1px solid #bbf7d0',
              padding: '4px 8px',
              borderRadius: '0.375rem',
              fontSize: '0.75rem',
              fontWeight: '500',
              whiteSpace: 'nowrap'
            }}>
              {match.status}
            </span>
          </div>
          <div style={{
            fontSize: '0.875rem',
            color: '#4b5563'
          }}>
            <strong>My Students:</strong> {match.myStudents.join(", ")}
          </div>
          <div style={{
            fontSize: '0.875rem',
            color: '#4b5563'
          }}>
            <strong>vs:</strong> {match.opponents}
          </div>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            '@media (min-width: 640px)': {
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center'
            }
          }}>
            <span style={{
              fontSize: '0.75rem',
              backgroundColor: '#D7EE34',
              padding: '4px 8px',
              borderRadius: '0.375rem',
              alignSelf: 'flex-start',
              '@media (min-width: 640px)': {
                alignSelf: 'center'
              }
            }}>
              {match.type}
            </span>
            <div style={{
              display: 'flex',
              gap: '8px',
              width: '100%',
              '@media (min-width: 640px)': {
                width: 'auto'
              }
            }}>
              <button style={{
                fontSize: '0.875rem',
                padding: '8px 12px',
                border: '1px solid #e5e7eb',
                backgroundColor: 'transparent',
                borderRadius: '0.375rem',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                width: '100%',
                justifyContent: 'center',
                '@media (min-width: 640px)': {
                  width: 'auto'
                }
              }}>
                <MessageCircle />
                <span style={{
                  display: 'none',
                  '@media (min-width: 640px)': {
                    display: 'inline'
                  }
                }}>Chat</span>
              </button>
              <button
                onClick={() => handleManageClick(match.id)}
                style={{
                  fontSize: '0.875rem',
                  padding: '8px 12px',
                  backgroundColor: 'black',
                  color: 'white',
                  borderRadius: '0.375rem',
                  fontWeight: '500',
                  ':hover': {
                    backgroundColor: '#D7EE34',
                    color: 'black'
                  },
                  width: '100%',
                  '@media (min-width: 640px)': {
                    width: 'auto'
                  }
                }}
              >
                Manage
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Render match card for history
  const renderHistoryMatchCard = (match) => (
    <div style={{
      border: '1px solid #e5e7eb',
      borderRadius: '0.5rem'
    }}>
      <div style={{
        padding: '12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        '@media (min-width: 640px)': {
          padding: '16px',
          gap: '16px',
          flexDirection: 'row'
        }
      }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '0.375rem',
          overflow: 'hidden',
          flexShrink: 0
        }}>
          <img
            src={match.image}
            alt={match.title}
            style={{
              objectFit: 'cover',
              width: '100%',
              height: '100%'
            }}
          />
        </div>
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            flexDirection: 'column',
            gap: '8px',
            '@media (min-width: 640px)': {
              flexDirection: 'row'
            }
          }}>
            <div>
              <h3 style={{
                fontWeight: 'bold',
                color: '#111827',
                fontSize: '1rem',
                '@media (min-width: 640px)': {
                  fontSize: '1.125rem'
                }
              }}>
                {match.title}
              </h3>
              <p style={{
                fontSize: '0.75rem',
                color: '#4b5563',
                marginTop: '4px',
                '@media (min-width: 640px)': {
                  fontSize: '0.875rem'
                }
              }}>
                Students: {match.students.join(", ")}
              </p>
              <p style={{
                fontSize: '0.75rem',
                color: '#6b7280',
                '@media (min-width: 640px)': {
                  fontSize: '0.875rem'
                }
              }}>
                {match.venue} • {match.date}
              </p>
            </div>
            <span style={{
              backgroundColor: match.result.includes("Won") ? '#dcfce7' : 
                           match.result.includes("Runner-up") ? '#fef3c7' : '#fee2e2',
              color: match.result.includes("Won") ? '#166534' : 
                    match.result.includes("Runner-up") ? '#92400e' : '#991b1b',
              border: match.result.includes("Won") ? '1px solid #bbf7d0' : 
                     match.result.includes("Runner-up") ? '1px solid #fde68a' : '1px solid #fca5a5',
              padding: '4px 8px',
              borderRadius: '0.375rem',
              fontSize: '0.75rem',
              fontWeight: '500',
              height: 'fit-content',
              alignSelf: 'flex-start',
              '@media (min-width: 640px)': {
                alignSelf: 'center'
              }
            }}>
              {match.result}
            </span>
          </div>
          <div style={{
            backgroundColor: '#f9fafb',
            padding: '12px',
            borderRadius: '0.75rem'
          }}>
            <div style={{
              fontSize: '0.875rem',
              fontWeight: '600',
              color: '#111827',
              marginBottom: '8px'
            }}>
              Key Highlights:
            </div>
            <ul style={{
              fontSize: '0.875rem',
              color: '#4b5563',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px'
            }}>
              {match.highlights.map((h, idx) => (
                <li key={idx} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px'
                }}>
                  <span style={{
                    width: '6px',
                    height: '6px',
                    backgroundColor: '#9ca3af',
                    borderRadius: '9999px',
                    marginTop: '6px',
                    flexShrink: 0
                  }}></span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  // Render empty state
  const renderEmptyState = (message, subMessage, showButton = false) => (
    <div style={{
      border: '1px solid #e5e7eb',
      padding: '32px',
      textAlign: 'center'
    }}>
      <div style={{
        width: '64px',
        height: '64px',
        color: '#9ca3af',
        margin: '0 auto 16px'
      }}>
        <Target />
      </div>
      <h3 style={{
        fontSize: '1.25rem',
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: '8px'
      }}>
        {message}
      </h3>
      <p style={{
        color: '#4b5563',
        marginBottom: '24px'
      }}>
        {subMessage}
      </p>
      {showButton && (
        <button style={{
          backgroundColor: 'black',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '0.375rem',
          fontWeight: '500',
          ':hover': {
            backgroundColor: '#1f2937'
          }
        }}>
          Create Match
        </button>
      )}
    </div>
  );

  return (
    <div style={{
      backgroundColor: 'white',
      minHeight: '100vh',
      maxWidth: '100vw',
      overflowX: 'hidden'
    }}>
      {/* Header */}
      <div style={{
        padding: '16px',
        borderBottom: '1px solid #f3f4f6',
        backgroundColor: 'white',
        '@media (min-width: 640px)': {
          padding: '24px'
        }
      }}>
        <h1 style={{
          fontSize: '1.25rem',
          fontWeight: 'bold',
          color: '#111827',
          marginBottom: '8px',
          '@media (min-width: 640px)': {
            fontSize: '1.5rem'
          }
        }}>Matches</h1>
        <p style={{
          color: '#4b5563',
          marginBottom: '16px',
          fontSize: '0.875rem',
          '@media (min-width: 640px)': {
            fontSize: '1rem'
          }
        }}>
          Organize matches and track student progress
        </p>

        {/* Search */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          '@media (min-width: 640px)': {
            flexDirection: 'row'
          }
        }}>
          <div style={{
            flex: 1,
            position: 'relative'
          }}>
            <div style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '20px',
              height: '20px',
              color: '#9ca3af'
            }}>
              <SearchIcon />
            </div>
            <input
              placeholder="Search matches..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                paddingLeft: '40px',
                height: '48px',
                border: '1px solid #e5e7eb',
                borderRadius: '0.375rem',
                width: '100%',
                outline: 'none',
                fontSize: '0.875rem'
              }}
            />
          </div>
          <button
            style={{
              height: '48px',
              width: '100%',
              border: '1px solid #e5e7eb',
              borderRadius: '0.375rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              '@media (min-width: 640px)': {
                width: 'auto',
                padding: '0 16px'
              }
            }}
          >
            <div style={{
              width: '20px',
              height: '20px',
              color: '#9ca3af'
            }}>
              <Filter />
            </div>
            <span style={{
              display: 'none',
              '@media (min-width: 640px)': {
                display: 'inline',
                marginLeft: '8px'
              }
            }}>Filters</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div>
        <div style={{
          padding: '12px',
          borderBottom: '1px solid #D7EE34',
          '@media (min-width: 640px)': {
            padding: '16px'
          }
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            backgroundColor: '#D7EE34',
            borderRadius: '0.75rem',
            padding: '4px'
          }}>
            <button
              onClick={() => setActiveTab("quick-matches")}
              style={{
                borderRadius: '0.5rem',
                backgroundColor: activeTab === "quick-matches" ? 'black' : 'transparent',
                color: activeTab === "quick-matches" ? 'white' : 'inherit',
                padding: '6px 12px',
                fontSize: '0.875rem',
                whiteSpace: 'nowrap'
              }}
            >
              Quick Matches
            </button>
            <button
              onClick={() => setActiveTab("my-matches")}
              style={{
                borderRadius: '0.5rem',
                backgroundColor: activeTab === "my-matches" ? 'black' : 'transparent',
                color: activeTab === "my-matches" ? 'white' : 'inherit',
                padding: '6px 12px',
                fontSize: '0.875rem',
                whiteSpace: 'nowrap'
              }}
            >
              My Matches
            </button>
            <button
              onClick={() => setActiveTab("history")}
              style={{
                borderRadius: '0.5rem',
                backgroundColor: activeTab === "history" ? 'black' : 'transparent',
                color: activeTab === "history" ? 'white' : 'inherit',
                padding: '6px 12px',
                fontSize: '0.875rem',
                whiteSpace: 'nowrap'
              }}
            >
              History
            </button>
          </div>
        </div>

        {/* QUICK MATCHES */}
        {activeTab === "quick-matches" && (
          <div style={{
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            '@media (min-width: 640px)': {
              padding: '24px'
            }
          }}>
            {quickMatches.length === 0 ? (
              renderEmptyState(
                searchQuery ? 'No matches found' : 'No quick matches available',
                searchQuery ? 'Try a different search term' : 'Check back later for new matches'
              )
            ) : (
              quickMatches.map((match, index) => (
                <motion.div
                  key={match.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {renderQuickMatchCard(match)}
                </motion.div>
              ))
            )}
          </div>
        )}

        {/* MY MATCHES */}
        {activeTab === "my-matches" && (
          <div style={{
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            '@media (min-width: 640px)': {
              padding: '24px'
            }
          }}>
            {coachMatches.length === 0 ? (
              renderEmptyState(
                searchQuery ? 'No matches found' : 'No Organized Matches',
                searchQuery ? 'Try a different search term' : 'Create matches for your students to participate in',
                !searchQuery
              )
            ) : (
              coachMatches.map((match, index) => (
                <motion.div
                  key={match.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {renderCoachMatchCard(match)}
                </motion.div>
              ))
            )}
          </div>
        )}

        {/* HISTORY */}
        {activeTab === "history" && (
          <div style={{
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            '@media (min-width: 640px)': {
              padding: '24px'
            }
          }}>
            {matchHistory.length === 0 ? (
              renderEmptyState(
                searchQuery ? 'No matches found' : 'No Match History',
                searchQuery ? 'Try a different search term' : 'Your match history will appear here'
              )
            ) : (
              matchHistory.map((match, index) => (
                <motion.div
                  key={match.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {renderHistoryMatchCard(match)}
                </motion.div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Student Selection Dialog */}
      {selectedMatch !== null && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50,
          padding: '16px',
          '@media (min-width: 640px)': {
            padding: '24px'
          }
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            width: '100%',
            maxWidth: '600px',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <div style={{
              padding: '16px',
              '@media (min-width: 640px)': {
                padding: '24px'
              }
            }}>
              <h2 style={{
                fontSize: '1.125rem',
                fontWeight: 'bold',
                color: '#111827',
                '@media (min-width: 640px)': {
                  fontSize: '1.25rem'
                }
              }}>Recommend Match to Students</h2>
              <p style={{
                color: '#6b7280',
                marginBottom: '16px',
                fontSize: '0.875rem'
              }}>
                Select students to recommend this match to
              </p>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <input
                    type="checkbox"
                    id="select-all"
                    checked={selectedStudents.length === students.length}
                    onChange={toggleSelectAll}
                    style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '0.25rem',
                      border: '1px solid #d1d5db'
                    }}
                  />
                  <label htmlFor="select-all" style={{
                    fontSize: '0.875rem',
                    fontWeight: '500'
                  }}>Select All</label>
                </div>
                <div style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  overflow: 'hidden'
                }}>
                  {students.map((student) => (
                    <div key={student.id} style={{
                      padding: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      borderBottom: '1px solid #e5e7eb',
                      ':last-child': {
                        borderBottom: 'none'
                      }
                    }}>
                      <input
                        type="checkbox"
                        id={`student-${student.id}`}
                        checked={selectedStudents.includes(student.id)}
                        onChange={() => toggleStudentSelection(student.id)}
                        style={{
                          marginRight: '12px',
                          width: '16px',
                          height: '16px',
                          borderRadius: '0.25rem',
                          border: '1px solid #d1d5db'
                        }}
                      />
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        flex: 1
                      }}>
                        <div style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '9999px',
                          overflow: 'hidden'
                        }}>
                          <img
                            src={student.avatar}
                            alt={student.name}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover'
                            }}
                          />
                        </div>
                        <div>
                          <p style={{
                            fontWeight: '500',
                            fontSize: '0.875rem',
                            '@media (min-width: 640px)': {
                              fontSize: '1rem'
                            }
                          }}>{student.name}</p>
                          <p style={{
                            fontSize: '0.75rem',
                            color: '#6b7280'
                          }}>{student.sport}</p>
                        </div>
                      </div>
                      {selectedStudents.includes(student.id) && (
                        <span style={{
                          color: '#10b981',
                          width: '20px',
                          height: '20px'
                        }}>
                          <Check />
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div style={{
              padding: '16px',
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '8px',
              borderTop: '1px solid #e5e7eb',
              '@media (min-width: 640px)': {
                padding: '24px'
              }
            }}>
              <button
                onClick={() => setSelectedMatch(null)}
                style={{
                  padding: '8px 16px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.375rem',
                  backgroundColor: 'transparent',
                  ':hover': {
                    backgroundColor: '#f3f4f6'
                  }
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSendRecommendation}
                disabled={selectedStudents.length === 0}
                style={{
                  padding: '8px 16px',
                  backgroundColor: selectedStudents.length === 0 ? '#9ca3af' : 'black',
                  color: '#D7EE34',
                  borderRadius: '0.375rem',
                  ':hover': {
                    backgroundColor: selectedStudents.length === 0 ? '#9ca3af' : '#1f2937'
                  }
                }}
              >
                Send Recommendation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Dialog */}
      {showSuccess && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50,
          padding: '16px',
          '@media (min-width: 640px)': {
            padding: '24px'
          }
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            width: '100%',
            maxWidth: '425px',
            padding: '16px',
            '@media (min-width: 640px)': {
              padding: '24px'
            }
          }}>
            <div style={{
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '48px',
              height: '48px',
              borderRadius: '9999px',
              backgroundColor: '#d1fae5'
            }}>
              <span style={{
                color: '#10b981',
                width: '24px',
                height: '24px'
              }}>
                <Check />
              </span>
            </div>
            <h2 style={{
              textAlign: 'center',
              marginTop: '12px',
              fontSize: '1.125rem',
              fontWeight: 'bold',
              color: '#111827',
              '@media (min-width: 640px)': {
                fontSize: '1.25rem'
              }
            }}>
              Recommendation Sent!
            </h2>
            <p style={{
              textAlign: 'center',
              color: '#6b7280',
              marginBottom: '16px',
              fontSize: '0.875rem',
              '@media (min-width: 640px)': {
                marginBottom: '24px'
              }
            }}>
              Your match recommendation has been successfully sent to {selectedStudents.length} students.
            </p>
            <div style={{
              display: 'flex',
              justifyContent: 'center'
            }}>
              <button
                onClick={() => setShowSuccess(false)}
                style={{
                  padding: '8px 16px',
                  backgroundColor: 'black',
                  color: '#D7EE34',
                  borderRadius: '0.375rem',
                  ':hover': {
                    backgroundColor: '#1f2937'
                  }
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manage Match Dialog */}
{managedMatchId !== null && (
  <div style={{
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1050, // Higher than navbar
    padding: '16px',
  }}>
    <div style={{
      backgroundColor: 'white',
      borderRadius: '0.5rem',
      width: '100%',
      maxWidth: '600px',
      padding: '16px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1rem',
      }}>
        <h2 style={{
          fontSize: '1.125rem',
          fontWeight: '600',
          color: '#1a1a1a',
          margin: 0,
        }}>
          Manage Match #{managedMatchId}
        </h2>
        <button 
          onClick={() => setManagedMatchId(null)}
          style={{
            background: 'transparent',
            border: 'none',
            fontSize: '1.5rem',
            cursor: 'pointer',
            color: '#6b7280',
            padding: '0.25rem',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          ×
        </button>
      </div>
      
      {/* Dialog Content */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '0.5rem', 
            fontWeight: '500',
            fontSize: '0.875rem',
          }}>
            Match Status
          </label>
          <select 
            value={matchForm.status}
            onChange={handleFormChange}
            name="status"
            style={{
              width: '100%',
              padding: '0.5rem',
              borderRadius: '0.375rem',
              border: '1px solid #d1d5db',
              fontSize: '0.875rem'
            }}
          >
            <option value="scheduled">Scheduled</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
            <option value="canceled">Canceled</option>
          </select>
        </div>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '0.5rem', 
            fontWeight: '500',
            fontSize: '0.875rem',
          }}>
            Date
          </label>
          <input 
            type="date"
            name="date"
            value={matchForm.date}
            onChange={handleFormChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              borderRadius: '0.375rem',
              border: '1px solid #d1d5db',
              fontSize: '0.875rem'
            }}
          />
        </div>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '0.5rem', 
            fontWeight: '500',
            fontSize: '0.875rem',
          }}>
            Time
          </label>
          <input 
            type="time"
            name="time"
            value={matchForm.time}
            onChange={handleFormChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              borderRadius: '0.375rem',
              border: '1px solid #d1d5db',
              fontSize: '0.875rem'
            }}
          />
        </div>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '0.5rem', 
            fontWeight: '500',
            fontSize: '0.875rem',
          }}>
            Venue
          </label>
          <input 
            type="text"
            name="venue"
            value={matchForm.venue}
            onChange={handleFormChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              borderRadius: '0.375rem',
              border: '1px solid #d1d5db',
              fontSize: '0.875rem'
            }}
          />
        </div>
        
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ 
            display: 'block', 
            marginBottom: '0.5rem', 
            fontWeight: '500',
            fontSize: '0.875rem',
          }}>
            Notes
          </label>
          <textarea 
            name="notes"
            value={matchForm.notes}
            onChange={handleFormChange}
            style={{
              width: '100%',
              padding: '0.5rem',
              borderRadius: '0.375rem',
              border: '1px solid #d1d5db',
              minHeight: '80px',
              fontSize: '0.875rem'
            }}
          />
        </div>
      </div>
      
      {/* Action Buttons */}
      <div style={{
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '0.75rem'
      }}>
        <button 
          onClick={() => setManagedMatchId(null)}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '0.375rem',
            border: '1px solid #d1d5db',
            background: 'white',
            cursor: 'pointer',
            fontSize: '0.875rem',
            fontWeight: '500',
          }}
        >
          Cancel
        </button>
        <button 
          onClick={handleManageSubmit}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '0.375rem',
            border: 'none',
            background: '#3b82f6',
            color: 'white',
            cursor: 'pointer',
            fontSize: '0.875rem',
            fontWeight: '500',
          }}
        >
          Save Changes
        </button>
      </div>
    </div>
  </div>
)}

      {/* Manage Success Dialog */}
      {showManageSuccess && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50,
          padding: '16px',
          '@media (min-width: 640px)': {
            padding: '24px'
          }
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            width: '100%',
            maxWidth: '425px',
            padding: '16px',
            '@media (min-width: 640px)': {
              padding: '24px'
            }
          }}>
            <div style={{
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '48px',
              height: '48px',
              borderRadius: '9999px',
              backgroundColor: '#d1fae5'
            }}>
              <span style={{
                color: '#10b981',
                width: '24px',
                height: '24px'
              }}>
                <Check />
              </span>
            </div>
            <h2 style={{
              textAlign: 'center',
              marginTop: '12px',
              fontSize: '1.125rem',
              fontWeight: 'bold',
              color: '#111827',
              '@media (min-width: 640px)': {
                fontSize: '1.25rem'
              }
            }}>
              Match Updated!
            </h2>
            <p style={{
              textAlign: 'center',
              color: '#6b7280',
              marginBottom: '16px',
              fontSize: '0.875rem',
              '@media (min-width: 640px)': {
                marginBottom: '24px'
              }
            }}>
              Your match details have been successfully updated.
            </p>
            <div style={{
              display: 'flex',
              justifyContent: 'center'
            }}>
              <button
                onClick={() => setShowManageSuccess(false)}
                style={{
                  padding: '8px 16px',
                  backgroundColor: 'black',
                  color: '#D7EE34',
                  borderRadius: '0.375rem',
                  ':hover': {
                    backgroundColor: '#1f2937'
                  }
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickMatch;