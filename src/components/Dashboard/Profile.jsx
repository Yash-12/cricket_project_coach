import { useState } from 'react';
import { Settings, Trophy, Calendar, Star, Edit3, Users, BookOpen, Award, MessageCircle } from 'lucide-react';

const Profile = () => {
  const achievements = [
    {
      id: 1,
      name: "Master Coach",
      description: "Trained 100+ students",
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217664/People%20Profile/57dbffd654e3580d51e60e451c5850f9_hhipp8.jpg?height=60&width=60",
      earned: true,
      date: "Jan 15, 2024",
    },
    {
      id: 2,
      name: "5-Star Mentor",
      description: "Maintained 5-star rating",
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217658/People%20Profile/images_veqgag.jpg?height=60&width=60",
      earned: true,
      date: "Dec 20, 2023",
    },
    {
      id: 3,
      name: "Champion Builder",
      description: "Students won 10 tournaments",
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217662/People%20Profile/pm0476_w0_dfthen.avif?height=60&width=60",
      earned: false,
      progress: 7,
      total: 10,
    },
    {
      id: 4,
      name: "Dedication Award",
      description: "1 year of consistent coaching",
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217764/People%20Profile/depositphotos_223166560-stock-photo-young-handsome-indian-man-against_zv9wum.webp?height=60&width=60",
      earned: true,
      date: "Nov 5, 2023",
    },
  ];

  const recentClasses = [
    {
      id: 1,
      title: "Football Fundamentals",
      date: "Today 6:00 PM",
      students: 18,
      rating: 4.9,
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752131766/dexciss%20site/dexplay/optimal/400/football_x400/pexels-yogendras31-3361471_x400_y1b45n.jpg?height=48&width=48",
    },
    {
      id: 2,
      title: "Advanced Tennis",
      date: "Yesterday 5:00 PM",
      students: 12,
      rating: 4.8,
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752131753/dexciss%20site/dexplay/optimal/400/tennis_x400/pexels-tomfisk-3452545_x400_awwfnf.jpg?height=48&width=48",
    },
    {
      id: 3,
      title: "Basketball Skills",
      date: "Dec 8, 2024",
      students: 22,
      rating: 4.7,
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752131780/dexciss%20site/dexplay/optimal/400/basketball_x400/pexels-kaip-2234254_x400_vcxrx4.jpg?height=48&width=48",
    },
  ];

  const stats = [
    { label: "Students", value: "156", icon: Users, change: "+24 this month" },
    { label: "Classes", value: "48", icon: BookOpen, change: "+8 this month" },
    { label: "Rating", value: "4.9", icon: Star, change: "Top 5%" },
    { label: "Experience", value: "5+ yrs", icon: Trophy, change: "Expert level" },
  ];

  const reviews = [
    {
      id: 1,
      student: "Alex Johnson",
      avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217764/People%20Profile/depositphotos_223166560-stock-photo-young-handsome-indian-man-against_zv9wum.webp?height=40&width=40",
      rating: 5,
      comment: "Amazing coach! Really helped improve my football skills. Highly recommend!",
      date: "2 days ago",
      class: "Football Fundamentals",
    },
    {
      id: 2,
      student: "Sarah Wilson",
      avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217768/People%20Profile/0bdbc7e1f21b705d25b7f81873810086_wurlmo.jpg?height=40&width=40",
      rating: 5,
      comment: "Patient and knowledgeable. Great teaching style for beginners.",
      date: "1 week ago",
      class: "Tennis Basics",
    },
    {
      id: 3,
      student: "Mike Chen",
      avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217658/People%20Profile/images_veqgag.jpg?height=40&width=40",
      rating: 4,
      comment: "Excellent training sessions. Learned a lot about basketball techniques.",
      date: "2 weeks ago",
      class: "Basketball Skills",
    },
  ];

  const coach = {
    name: "Martinez",
    sport: "Football",
    experience: "5+",
    bio: "Passionate football coach with over 5 years of experience training athletes of all levels. Specialized in developing fundamental skills and building team spirit. Committed to helping every student reach their full potential."
  };

  return (
    <div style={{
      backgroundColor: 'white',
      minHeight: '100vh',
      paddingBottom: '80px',
      maxWidth: '100vw',
      overflowX: 'hidden'
    }}>
      {/* Header - Sticky for mobile */}
      <div style={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        padding: '16px',
        backgroundColor: 'white',
        borderBottom: '1px solid #f3f4f6',
        boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: '100%'
        }}>
          <h1 style={{
            fontSize: '1.25rem',
            fontWeight: 'bold',
            color: '#111827',
            margin: 0,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}>Coach Profile</h1>
          <button style={{
            backgroundColor: 'transparent',
            border: 'none',
            borderRadius: '9999px',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Settings style={{ width: '16px', height: '16px', color: '#4b5563' }} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        padding: '16px',
        maxWidth: '100%',
        boxSizing: 'border-box'
      }}>
        {/* Profile Card */}
        <div style={{
          border: '1px solid #e5e7eb',
          borderRadius: '0.5rem',
          padding: '16px',
          marginBottom: '16px',
          width: '100%',
          boxSizing: 'border-box'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px',
            marginBottom: '16px',
            width: '100%'
          }}>
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '9999px',
                backgroundColor: '#f3f4f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}>
                <img
                  src="https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217764/People%20Profile/depositphotos_223166560-stock-photo-young-handsome-indian-man-against_zv9wum.webp?height=80&width=80"
                  alt="Profile"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>
              <button style={{
                position: 'absolute',
                bottom: '-4px',
                right: '-4px',
                width: '24px',
                height: '24px',
                borderRadius: '9999px',
                backgroundColor: 'black',
                color: 'white',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Edit3 style={{ width: '12px', height: '12px' }} />
              </button>
            </div>
            <div style={{ 
              flex: 1,
              minWidth: 0 // This prevents flex items from overflowing
            }}>
              <h2 style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: '4px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}>Coach {coach?.name || "Martinez"}</h2>
              <p style={{
                fontSize: '0.875rem',
                color: '#4b5563',
                marginBottom: '8px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}>
                {coach?.sport || "Football"} Coach • {coach?.experience || "5+"} years experience
              </p>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                flexWrap: 'wrap'
              }}>
                <Star style={{ width: '12px', height: '12px', color: '#f59e0b', fill: 'currentColor' }} />
                <span style={{
                  fontSize: '0.875rem',
                  fontWeight: 'semibold',
                  color: '#111827'
                }}>4.9 Rating</span>
                <span style={{
                  backgroundColor: '#D7EE34',
                  color: 'black',
                  border: '1px solid #bfdbfe',
                  fontSize: '0.75rem',
                  padding: '2px 6px',
                  borderRadius: '0.25rem',
                  marginLeft: '4px',
                  whiteSpace: 'nowrap'
                }}>Verified</span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div style={{ marginBottom: '16px' }}>
            <h3 style={{
              fontWeight: 'semibold',
              color: '#111827',
              marginBottom: '4px',
              fontSize: '0.875rem'
            }}>About</h3>
            <p style={{
              fontSize: '0.875rem',
              color: '#4b5563',
              lineHeight: '1.5',
              wordBreak: 'break-word'
            }}>
              {coach?.bio ||
                "Passionate football coach with over 5 years of experience training athletes of all levels. Specialized in developing fundamental skills and building team spirit. Committed to helping every student reach their full potential."}
            </p>
          </div>

          {/* Stats Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '8px',
            width: '100%'
          }}>
            {stats.map((stat, index) => (
              <div key={index} style={{
                textAlign: 'center',
                padding: '12px',
                backgroundColor: '#f9fafb',
                borderRadius: '0.75rem',
                minWidth: 0 // Prevents overflow
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '4px'
                }}>
                  <stat.icon style={{ width: '16px', height: '16px', color: '#4b5563' }} />
                </div>
                <div style={{
                  fontSize: '1.125rem',
                  fontWeight: 'bold',
                  color: '#111827',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>{stat.value}</div>
                <div style={{
                  fontSize: '0.75rem',
                  color: '#4b5563',
                  marginBottom: '2px',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>{stat.label}</div>
                <div style={{
                  fontSize: '0.75rem',
                  color: '#D7EE34',
                  fontWeight: 'medium',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>{stat.change}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div style={{ marginBottom: '16px', width: '100%' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
            width: '100%'
          }}>
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: 'bold',
              color: '#111827',
              margin: 0
            }}>Achievements</h3>
            <button style={{
              backgroundColor: 'transparent',
              border: 'none',
              color: '#4b5563',
              fontSize: '0.875rem',
              whiteSpace: 'nowrap'
            }}>
              View All
            </button>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '8px',
            width: '100%'
          }}>
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                style={{
                  minWidth: 0 // Prevents overflow
                }}
              >
                <div
                  style={{
                    padding: '12px',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: '0.5rem',
                    border: '1px solid',
                    backgroundColor: achievement.earned ? 'rgba(215, 238, 52, 0.6)' : '#f9fafb',
                    borderColor: achievement.earned ? '#fde047' : '#e5e7eb',
                    height: '100%',
                    boxSizing: 'border-box'
                  }}
                >
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '0.5rem',
                    overflow: 'hidden',
                    margin: '0 auto 8px',
                  }}>
                    <img
                      src={achievement.image || "/placeholder.svg"}
                      alt={achievement.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: !achievement.earned ? 'grayscale(100%)' : 'none'
                      }}
                    />
                  </div>
                  <div style={{
                    fontWeight: 'bold',
                    fontSize: '0.75rem',
                    marginBottom: '4px',
                    color: achievement.earned ? '#111827' : '#6b7280',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    {achievement.name}
                  </div>
                  <div style={{
                    fontSize: '0.75rem',
                    color: achievement.earned ? '#4b5563' : '#9ca3af',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    {achievement.description}
                  </div>
                  {achievement.earned && (
                    <div style={{
                      fontSize: '0.75rem',
                      color: '#b45309',
                      fontWeight: 'medium',
                      marginTop: '4px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>{achievement.date}</div>
                  )}
                  {!achievement.earned && achievement.progress && (
                    <div style={{ marginTop: '4px' }}>
                      <div style={{
                        width: '100%',
                        backgroundColor: '#e5e7eb',
                        borderRadius: '9999px',
                        height: '4px'
                      }}>
                        <div
                          style={{
                            backgroundColor: '#9ca3af',
                            height: '4px',
                            borderRadius: '9999px',
                            width: `${(achievement.progress / achievement.total) * 100}%`
                          }}
                        />
                      </div>
                      <div style={{
                        fontSize: '0.75rem',
                        color: '#6b7280',
                        marginTop: '2px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        {achievement.progress}/{achievement.total}
                      </div>
                    </div>
                  )}
                  {achievement.earned && <Award style={{
                    position: 'absolute',
                    top: '4px',
                    right: '4px',
                    width: '12px',
                    height: '12px',
                    color: 'black'
                  }} />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Classes */}
        <div style={{ marginBottom: '16px', width: '100%' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
            width: '100%'
          }}>
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: 'bold',
              color: '#111827',
              margin: 0
            }}>Recent Classes</h3>
            <button style={{
              backgroundColor: 'transparent',
              border: 'none',
              color: '#4b5563',
              fontSize: '0.875rem',
              display: 'flex',
              alignItems: 'center',
              whiteSpace: 'nowrap'
            }}>
              <Calendar style={{ width: '12px', height: '12px', marginRight: '4px' }} />
              View All
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
            {recentClasses.map((classItem) => (
              <div key={classItem.id} style={{
                border: '1px solid #e5e7eb',
                borderRadius: '0.5rem',
                padding: '12px',
                width: '100%',
                boxSizing: 'border-box'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    minWidth: 0,
                    flex: 1
                  }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '0.5rem',
                      overflow: 'hidden',
                      flexShrink: 0
                    }}>
                      <img
                        src={classItem.image || "/placeholder.svg"}
                        alt={classItem.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                      />
                    </div>
                    <div style={{
                      minWidth: 0,
                      flex: 1
                    }}>
                      <div style={{
                        fontWeight: 'semibold',
                        color: '#111827',
                        fontSize: '0.875rem',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>{classItem.title}</div>
                      <div style={{
                        fontSize: '0.75rem',
                        color: '#4b5563',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>{classItem.date}</div>
                      <div style={{
                        fontSize: '0.75rem',
                        color: '#6b7280',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>{classItem.students} students</div>
                    </div>
                  </div>
                  <div style={{ 
                    textAlign: 'right',
                    flexShrink: 0,
                    marginLeft: '8px'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '2px',
                      marginBottom: '2px',
                      justifyContent: 'flex-end'
                    }}>
                      <Star style={{
                        width: '12px',
                        height: '12px',
                        color: '#f59e0b',
                        fill: 'currentColor'
                      }} />
                      <span style={{
                        fontWeight: 'bold',
                        color: '#111827',
                        fontSize: '0.875rem'
                      }}>{classItem.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Student Reviews */}
        <div style={{ marginBottom: '16px', width: '100%' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
            width: '100%'
          }}>
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: 'bold',
              color: '#111827',
              margin: 0
            }}>Student Reviews</h3>
            <button style={{
              backgroundColor: 'transparent',
              border: 'none',
              color: '#4b5563',
              fontSize: '0.875rem',
              whiteSpace: 'nowrap'
            }}>
              View All
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
            {reviews.map((review) => (
              <div key={review.id} style={{ width: '100%' }}>
                <div style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  padding: '12px',
                  width: '100%',
                  boxSizing: 'border-box'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '8px',
                    width: '100%'
                  }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '9999px',
                      overflow: 'hidden',
                      flexShrink: 0
                    }}>
                      <img
                        src={review.avatar || "/placeholder.svg"}
                        alt={review.student}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                      />
                    </div>
                    <div style={{ 
                      flex: 1,
                      minWidth: 0
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        marginBottom: '4px',
                        flexWrap: 'wrap',
                        gap: '4px'
                      }}>
                        <div style={{
                          minWidth: 0
                        }}>
                          <div style={{
                            fontWeight: 'semibold',
                            color: '#111827',
                            fontSize: '0.875rem',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}>{review.student}</div>
                          <div style={{
                            fontSize: '0.75rem',
                            color: '#6b7280',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}>
                            {review.class} • {review.date}
                          </div>
                        </div>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '2px',
                          flexShrink: 0
                        }}>
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              style={{
                                width: '12px',
                                height: '12px',
                                color: i < review.rating ? '#f59e0b' : '#d1d5db',
                                fill: i < review.rating ? 'currentColor' : 'none'
                              }}
                            />
                          ))}
                        </div>
                      </div>
                      <p style={{
                        fontSize: '0.75rem',
                        color: '#4b5563',
                        wordBreak: 'break-word'
                      }}>{review.comment}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons - Fixed at bottom on mobile */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'white',
        borderTop: '1px solid #e5e7eb',
        padding: '12px',
        boxShadow: '0 -4px 6px -1px rgba(0, 0, 0, 0.1)',
        zIndex: 10,
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <div style={{
          display: 'flex',
          gap: '8px',
          maxWidth: '448px',
          margin: '0 auto',
          width: 'calc(100% - 32px)'
        }}>
          <button style={{
            flex: 1,
            height: '48px',
            backgroundColor: '#D7EE34',
            color: 'black',
            borderRadius: '0.5rem',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 12px',
            whiteSpace: 'nowrap',
            fontSize: '0.875rem'
          }}>
            <MessageCircle style={{ width: '20px', height: '20px', marginRight: '8px', flexShrink: 0 }} />
            <span style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>Message All</span>
          </button>
          <button style={{
            flex: 1,
            height: '48px',
            backgroundColor: 'transparent',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 12px',
            whiteSpace: 'nowrap',
            fontSize: '0.875rem'
          }}>
            <Settings style={{ width: '20px', height: '20px', marginRight: '8px', flexShrink: 0 }} />
            <span style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;