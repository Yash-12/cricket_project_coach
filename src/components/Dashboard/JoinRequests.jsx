import { useState } from "react";
import { motion } from "framer-motion";

const JoinRequests = () => {
  const [requests, setRequests] = useState([
    {
      id: 1,
      player: {
        name: "Alex Johnson",
        avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217764/People%20Profile/depositphotos_223166560-stock-photo-young-handsome-indian-man-against_zv9wum.webp?height=60&width=60",
        age: 24,
        skillLevel: "Intermediate",
        rating: 4.6,
        matchesPlayed: 45,
      },
      class: {
        title: "Football Fundamentals",
        sport: "Football",
        image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752131701/dexciss%20site/dexplay/optimal/100/football_x100/pexels-pixabay-46798_x100_poqqj8.jpg?height=40&width=40",
      },
      requestTime: "2 hours ago",
      message:
        "Hi Coach! I'm really excited to join your football training. I've been playing for 3 years and looking to improve my skills.",
      status: "pending",
    },
    {
      id: 2,
      player: {
        name: "Sarah Wilson",
        avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217768/People%20Profile/0bdbc7e1f21b705d25b7f81873810086_wurlmo.jpg?height=60&width=60",
        age: 19,
        skillLevel: "Beginner",
        rating: 4.2,
        matchesPlayed: 12,
      },
      class: {
        title: "Tennis Basics",
        sport: "Tennis",
        image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752131723/dexciss%20site/dexplay/optimal/100/tennis_x100/pexels-jim-de-ramos-395808-1277397_x100_f0r2x0.jpg?height=40&width=40",
      },
      requestTime: "4 hours ago",
      message: "I'm new to tennis but very motivated to learn. Would love to be part of your beginner class!",
      status: "pending",
    },
    {
      id: 3,
      player: {
        name: "Mike Chen",
        avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217658/People%20Profile/images_veqgag.jpg?height=60&width=60",
        age: 28,
        skillLevel: "Advanced",
        rating: 4.8,
        matchesPlayed: 89,
      },
      class: {
        title: "Basketball Skills",
        sport: "Basketball",
        image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752131711/dexciss%20site/dexplay/optimal/100/basketball_x100/pexels-markusspiske-1752757_x100_b3tzgh.jpg?height=40&width=40",
      },
      requestTime: "6 hours ago",
      message: "Looking forward to training with you. I have tournament experience and want to refine my techniques.",
      status: "pending",
    },
  ]);

  const recentActions = [
    {
      id: 1,
      action: "approved",
      player: "Emma Davis",
      class: "Football Fundamentals",
      time: "1 day ago",
      avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217768/People%20Profile/0bdbc7e1f21b705d25b7f81873810086_wurlmo.jpg?height=40&width=40",
    },
    {
      id: 2,
      action: "rejected",
      player: "John Smith",
      class: "Advanced Tennis",
      time: "2 days ago",
      avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217764/People%20Profile/depositphotos_223166560-stock-photo-young-handsome-indian-man-against_zv9wum.webp?height=40&width=40",
    },
    {
      id: 3,
      action: "approved",
      player: "Lisa Brown",
      class: "Basketball Skills",
      time: "3 days ago",
      avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217771/People%20Profile/images_1_myv2ze.jpg?height=40&width=40",
    },
  ];

  const handleApprove = (requestId) => {
    setRequests((prev) => prev.map((req) => (req.id === requestId ? { ...req, status: "approved" } : req)));
  };

  const handleReject = (requestId) => {
    setRequests((prev) => prev.map((req) => (req.id === requestId ? { ...req, status: "rejected" } : req)));
  };

  return (
    <div style={{ backgroundColor: "white", minHeight: "100vh", padding: "0 16px", maxWidth: "100vw", overflowX: "hidden" }}>
      <div style={{ padding: "24px 0", borderBottom: "1px solid #e5e7eb", maxWidth: "100%" }}>
        <div style={{ marginBottom: "24px" }}>
          <h1 style={{ fontSize: "clamp(20px, 5vw, 24px)", fontWeight: "bold", color: "#111827", marginBottom: "8px" }}>Join Requests</h1>
          <p style={{ color: "#4b5563", fontSize: "clamp(12px, 3vw, 14px)" }}>Review and manage student applications</p>
        </div>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", 
          gap: "12px",
          overflowX: "auto",
          paddingBottom: "8px"
        }}>
          <div style={{ 
            padding: "12px", 
            textAlign: "center", 
            border: "1px solid #f3f4f6", 
            borderRadius: "8px", 
            backgroundColor: "#D7EE34",
            minWidth: "120px"
          }}>
            <div style={{ fontSize: "clamp(18px, 5vw, 24px)", fontWeight: "bold", color: "#111827", marginBottom: "4px" }}>
              {requests.filter((r) => r.status === "pending").length}
            </div>
            <div style={{ fontSize: "clamp(12px, 3vw, 14px)", color: "#4b5563" }}>Pending</div>
          </div>
          <div style={{ 
            padding: "12px", 
            textAlign: "center", 
            border: "1px solid #f3f4f6", 
            borderRadius: "8px", 
            backgroundColor: "#D7EE34",
            minWidth: "120px"
          }}>
            <div style={{ fontSize: "clamp(18px, 5vw, 24px)", fontWeight: "bold", color: "#16a34a", marginBottom: "4px" }}>24</div>
            <div style={{ fontSize: "clamp(12px, 3vw, 14px)", color: "#4b5563" }}>Approved</div>
          </div>
          <div style={{ 
            padding: "12px", 
            textAlign: "center", 
            border: "1px solid #f3f4f6", 
            borderRadius: "8px", 
            backgroundColor: "#D7EE34",
            minWidth: "120px"
          }}>
            <div style={{ fontSize: "clamp(18px, 5vw, 24px)", fontWeight: "bold", color: "#dc2626", marginBottom: "4px" }}>8</div>
            <div style={{ fontSize: "clamp(12px, 3vw, 14px)", color: "#4b5563" }}>Rejected</div>
          </div>
        </div>
      </div>

      <div style={{ padding: "24px 0", maxWidth: "100%" }}>
        <div style={{ marginBottom: "24px" }}>
          <h2 style={{ fontSize: "clamp(18px, 5vw, 20px)", fontWeight: "bold", color: "#111827", marginBottom: "8px" }}>Pending Requests</h2>
          <p style={{ color: "#4b5563", fontSize: "clamp(12px, 3vw, 14px)" }}>New applications waiting for your review</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {requests.filter((request) => request.status === "pending").map((request, index) => (
            <motion.div
              key={request.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              style={{ maxWidth: "100%" }}
            >
              <div style={{ 
                border: "1px solid #e5e7eb", 
                borderRadius: "8px", 
                transition: "all 0.3s", 
                padding: "12px",
                overflow: "hidden"
              }}>
                <div style={{ padding: "12px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                      <div style={{ 
                        width: "56px", 
                        height: "56px", 
                        borderRadius: "50%", 
                        overflow: "hidden",
                        flexShrink: 0
                      }}>
                        <img 
                          src={request.player.avatar} 
                          alt={request.player.name} 
                          style={{ objectFit: "cover", width: "100%", height: "100%" }} 
                        />
                      </div>
                      <div style={{ flex: 1, minWidth: "200px" }}>
                        <h3 style={{ fontSize: "clamp(16px, 4vw, 18px)", fontWeight: "bold", color: "#111827" }}>
                          {request.player.name}
                        </h3>
                        <div style={{ 
                          display: "flex", 
                          flexWrap: "wrap", 
                          alignItems: "center", 
                          gap: "6px", 
                          fontSize: "clamp(12px, 3vw, 14px)", 
                          color: "#4b5563" 
                        }}>
                          <span>Age {request.player.age}</span>
                          <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
                            <span style={{ color: "#f59e0b" }}>★</span>
                            <span>{request.player.rating}</span>
                          </div>
                          <span>{request.player.matchesPlayed} matches</span>
                        </div>
                      </div>
                      <div style={{ 
                        marginLeft: "auto",
                        textAlign: "right",
                        flexShrink: 0
                      }}>
                        <span
                          style={{
                            display: "inline-block",
                            padding: "4px 8px",
                            borderRadius: "6px",
                            fontSize: "clamp(12px, 3vw, 14px)",
                            marginBottom: "6px",
                            backgroundColor:
                              request.player.skillLevel === "Beginner"
                                ? "#f0fdf4"
                                : request.player.skillLevel === "Intermediate"
                                ? "#fef9c3"
                                : "#fee2e2",
                            color:
                              request.player.skillLevel === "Beginner"
                                ? "#166534"
                                : request.player.skillLevel === "Intermediate"
                                ? "#854d0e"
                                : "#991b1b",
                            border:
                              request.player.skillLevel === "Beginner"
                                ? "1px solid #bbf7d0"
                                : request.player.skillLevel === "Intermediate"
                                ? "1px solid #fef08a"
                                : "1px solid #fecaca",
                          }}
                        >
                          {request.player.skillLevel}
                        </span>
                        <div style={{ 
                          fontSize: "clamp(11px, 3vw, 12px)", 
                          color: "#6b7280", 
                          display: "flex", 
                          alignItems: "center", 
                          gap: "4px",
                          justifyContent: "flex-end"
                        }}>
                          <span style={{ width: "12px", height: "12px" }}>⏱</span>
                          {request.requestTime}
                        </div>
                      </div>
                    </div>

                    <div style={{ 
                      display: "flex", 
                      alignItems: "center", 
                      gap: "10px", 
                      marginBottom: "12px", 
                      padding: "10px", 
                      backgroundColor: "#f9fafb", 
                      borderRadius: "10px" 
                    }}>
                      <div style={{ 
                        width: "36px", 
                        height: "36px", 
                        borderRadius: "6px", 
                        overflow: "hidden",
                        flexShrink: 0
                      }}>
                        <img 
                          src={request.class.image} 
                          alt={request.class.sport} 
                          style={{ objectFit: "cover", width: "100%", height: "100%" }} 
                        />
                      </div>
                      <div style={{ overflow: "hidden" }}>
                        <div style={{ 
                          fontWeight: "600", 
                          color: "#111827",
                          fontSize: "clamp(13px, 3vw, 14px)",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis"
                        }}>
                          Wants to join:
                        </div>
                        <div style={{ 
                          fontSize: "clamp(12px, 3vw, 14px)", 
                          color: "#4b5563",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis"
                        }}>
                          {request.class.title}
                        </div>
                      </div>
                    </div>

                    <div style={{ marginBottom: "16px" }}>
                      <div style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "6px", 
                        marginBottom: "6px" 
                      }}>
                        <span style={{ width: "14px", height: "14px", color: "#6b7280" }}>💬</span>
                        <span style={{ 
                          fontSize: "clamp(13px, 3vw, 14px)", 
                          fontWeight: "600", 
                          color: "#374151" 
                        }}>
                          Message from player:
                        </span>
                      </div>
                      <p style={{ 
                        color: "#4b5563", 
                        backgroundColor: "#f9fafb", 
                        padding: "12px", 
                        borderRadius: "10px", 
                        fontStyle: "italic",
                        fontSize: "clamp(13px, 3vw, 14px)",
                        lineHeight: "1.4"
                      }}>
                        "{request.message}"
                      </p>
                    </div>

                    <div style={{ 
                      display: "flex", 
                      flexDirection: "row", 
                      gap: "8px",
                      alignItems: "center"
                    }}>
                      <motion.div 
                        whileHover={{ scale: 1.02 }} 
                        whileTap={{ scale: 0.98 }} 
                        style={{ flex: 1, minWidth: "120px" }}
                      >
                        <button
                          onClick={() => handleApprove(request.id)}
                          style={{
                            width: "100%",
                            height: "42px",
                            backgroundColor: "#D7EE34",
                            color: "black",
                            borderRadius: "10px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: "500",
                            fontSize: "clamp(13px, 3vw, 14px)"
                          }}
                        >
                          <span style={{ width: "18px", height: "18px", marginRight: "6px" }}>✓</span>
                          Approve
                        </button>
                      </motion.div>
                      <motion.div 
                        whileHover={{ scale: 1.02 }} 
                        whileTap={{ scale: 0.98 }} 
                        style={{ flex: 1, minWidth: "120px" }}
                      >
                        <button
                          onClick={() => handleReject(request.id)}
                          style={{
                            width: "100%",
                            height: "42px",
                            backgroundColor: "transparent",
                            border: "1px solid #fecaca",
                            color: "#dc2626",
                            borderRadius: "10px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: "500",
                            fontSize: "clamp(13px, 3vw, 14px)"
                          }}
                        >
                          <span style={{ width: "18px", height: "18px", marginRight: "6px" }}>✕</span>
                          Reject
                        </button>
                      </motion.div>
                      <button
                        style={{
                          height: "42px",
                          width: "42px",
                          backgroundColor: "transparent",
                          border: "1px solid #e5e7eb",
                          borderRadius: "10px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0
                        }}
                      >
                        <span style={{ width: "18px", height: "18px", color: "#4b5563" }}>💬</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div style={{ padding: "24px 0", backgroundColor: "#f9fafb", maxWidth: "100%" }}>
        <div style={{ marginBottom: "24px" }}>
          <h2 style={{ fontSize: "clamp(18px, 5vw, 20px)", fontWeight: "bold", color: "#111827", marginBottom: "8px" }}>Recent Actions</h2>
          <p style={{ color: "#4b5563", fontSize: "clamp(12px, 3vw, 14px)" }}>Your recent decisions on join requests</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {recentActions.map((action, index) => (
            <motion.div 
              key={action.id} 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ delay: index * 0.1 }}
              style={{ maxWidth: "100%" }}
            >
              <div style={{ 
                padding: "14px", 
                border: "1px solid #D7EE34", 
                borderRadius: "8px",
                overflow: "hidden"
              }}>
                <div style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "space-between",
                  gap: "10px"
                }}>
                  <div style={{ 
                    display: "flex", 
                    alignItems: "center", 
                    gap: "10px",
                    overflow: "hidden"
                  }}>
                    <div style={{ 
                      width: "36px", 
                      height: "36px", 
                      borderRadius: "50%", 
                      overflow: "hidden",
                      flexShrink: 0
                    }}>
                      <img 
                        src={action.avatar} 
                        alt={action.player} 
                        style={{ objectFit: "cover", width: "100%", height: "100%" }} 
                      />
                    </div>
                    <div style={{ overflow: "hidden" }}>
                      <div style={{ 
                        fontSize: "clamp(13px, 3vw, 14px)", 
                        color: "#111827",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis"
                      }}>
                        <span style={{ fontWeight: "600" }}>{action.player}</span> was{" "}
                        <span style={{ 
                          fontWeight: "600", 
                          color: action.action === "approved" ? "#16a34a" : "#dc2626" 
                        }}>
                          {action.action}
                        </span>
                      </div>
                      <div style={{ 
                        fontSize: "clamp(11px, 3vw, 12px)", 
                        color: "#6b7280",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis"
                      }}>
                        {action.class} • {action.time}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      backgroundColor: action.action === "approved" ? "#22c55e" : "#ef4444",
                      flexShrink: 0
                    }}
                  ></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {requests.filter((r) => r.status === "pending").length === 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          style={{ 
            padding: "24px 12px", 
            textAlign: "center",
            maxWidth: "100%"
          }}
        >
          <div style={{ 
            padding: "24px", 
            border: "1px solid #e5e7eb", 
            borderRadius: "8px",
            maxWidth: "100%"
          }}>
            <div style={{ 
              width: "48px", 
              height: "48px", 
              color: "#9ca3af", 
              margin: "0 auto 12px auto",
              fontSize: "32px"
            }}>👤</div>
            <h3 style={{ 
              fontSize: "clamp(18px, 5vw, 20px)", 
              fontWeight: "bold", 
              color: "#111827", 
              marginBottom: "8px" 
            }}>
              No Pending Requests
            </h3>
            <p style={{ 
              color: "#6b7280",
              fontSize: "clamp(13px, 3vw, 14px)"
            }}>
              All caught up! New join requests will appear here.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default JoinRequests;