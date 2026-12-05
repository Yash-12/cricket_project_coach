import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Icons (you'll need to install react-icons or use your preferred icon library)
import {
  FaUsers,
  FaCalendarAlt,
  FaBell,
  FaStar,
  FaClock,
  FaBullseye,
  FaBookOpen,
  FaUserCheck,
  FaPlus,
  FaTimes,
  FaCheck,
  FaChevronLeft,
} from "react-icons/fa";

const CoachHomeScreen = ({ coach }) => {
  // State and all the logic remains the same as in the Next.js version
  const [showCreateClass, setShowCreateClass] = useState(false);
  const [showManagePlayers, setShowManagePlayers] = useState(false);
  const [showQuickMatch, setShowQuickMatch] = useState(false);
  const [showAttendance, setShowAttendance] = useState(false);
  const [showAttendanceDetails, setShowAttendanceDetails] = useState(false);
  const [currentAttendanceClass, setCurrentAttendanceClass] = useState(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [playerForm, setPlayerForm] = useState({
    name: "",
    email: "",
    class: "",
  });
  const [newClassForm, setNewClassForm] = useState({
    title: "",
    sport: "football",
    level: "beginner",
    date: "",
    time: "",
    maxStudents: "",
    venue: "",
    description: "",
  });

  // Data arrays remain the same
  const stats = [
    {
      label: "Students",
      value: "48",
      icon: FaUsers,
      change: "+8",
      color: "text-blue-600",
    },
    {
      label: "Classes",
      value: "12",
      icon: FaBookOpen,
      change: "+3",
      color: "text-green-600",
    },
    {
      label: "Rating",
      value: "4.9",
      icon: FaStar,
      change: "+0.1",
      color: "text-yellow-600",
    },
    {
      label: "Hours",
      value: "156",
      icon: FaClock,
      change: "+24h",
      color: "text-purple-600",
    },
  ];

  const quickActions = [
    {
      id: "create-class",
      title: "Create New Class",
      description: "Start a new training session",
      icon: FaPlus,
      color: "bg-blue-500",
      image:
        "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752487080/dexciss%20site/dexplay/sports-tools_zsitnf.jpg?height=80&width=120",
    },
    {
      id: "manage-players",
      title: "Manage Players List",
      description: "View and organize your athletes",
      icon: FaUsers,
      color: "bg-green-500",
      image:
        "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752486731/dexciss%20site/dexplay/football-trainer-teaching-his-pupils_temsfd.jpg?height=80&width=120",
    },
    {
      id: "quick-match",
      title: "Quick Match Requests",
      description: "Review match opportunities",
      icon: FaBullseye,
      color: "bg-orange-500",
      image:
        "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752486782/dexciss%20site/dexplay/3974601_nf5lj7.jpg?height=80&width=120",
    },
    {
      id: "attendance",
      title: "Review Attendance",
      description: "Track student participation",
      icon: FaUserCheck,
      color: "bg-purple-500",
      image:
        "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752487072/dexciss%20site/dexplay/collage-customer-experience-concept_voi7pk.jpg?height=80&width=120",
    },
  ];

  const upcomingClasses = [
    {
      id: 1,
      title: "Football Fundamentals",
      time: "Today 6:00 PM",
      students: 15,
      maxStudents: 20,
      level: "Beginner",
      venue: "Victory Sports Complex",
      image:
        "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752060630/dexciss%20site/dexplay/pexels-pixabay-46798_hf7q6x.jpg?height=60&width=60",
    },
    {
      id: 2,
      title: "Advanced Tennis",
      time: "Tomorrow 5:00 PM",
      students: 8,
      maxStudents: 12,
      level: "Advanced",
      venue: "Elite Tennis Club",
      image:
        "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752060790/dexciss%20site/dexplay/pexels-pixabay-209977_h7ucwg.jpg?height=60&width=60",
    },
    {
      id: 3,
      title: "Basketball Skills",
      time: "Friday 7:30 PM",
      students: 12,
      maxStudents: 16,
      level: "Intermediate",
      venue: "Downtown Courts",
      image:
        "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752061048/dexciss%20site/dexplay/pexels-vladvictoria-2202685_tcjqfc.jpg?height=60&width=60",
    },
  ];

  const recentActivity = [
    {
      id: 1,
      type: "new_student",
      message: "Sarah Wilson joined Football Fundamentals",
      time: "2 hours ago",
      avatar:
        "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217768/People%20Profile/0bdbc7e1f21b705d25b7f81873810086_wurlmo.jpg?height=40&width=40",
    },
    {
      id: 2,
      type: "review",
      message: "Mike Chen left a 5-star review",
      time: "4 hours ago",
      avatar:
        "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217764/People%20Profile/depositphotos_223166560-stock-photo-young-handsome-indian-man-against_zv9wum.webp?height=40&width=40",
    },
    {
      id: 3,
      type: "achievement",
      message: "Your student Alex scored a hat-trick!",
      time: "6 hours ago",
      avatar:
        "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217664/People%20Profile/57dbffd654e3580d51e60e451c5850f9_hhipp8.jpg?height=40&width=40",
    },
  ];

  const matchRequests = [
    {
      id: 1,
      team: "City FC",
      date: "Tomorrow 4:00 PM",
      venue: "City Sports Park",
      level: "Intermediate",
    },
    {
      id: 2,
      team: "United Juniors",
      date: "Friday 5:30 PM",
      venue: "United Training Ground",
      level: "Advanced",
    },
  ];

  const attendanceDetails = [
    {
      classId: 1,
      students: [
        {
          id: 1,
          name: "John Doe",
          status: "present",
          avatar:
            "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217764/People%20Profile/depositphotos_223166560-stock-photo-young-handsome-indian-man-against_zv9wum.webp?height=40&width=40",
        },
        {
          id: 2,
          name: "Sarah Wilson",
          status: "present",
          avatar:
            "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217771/People%20Profile/images_1_myv2ze.jpg?height=40&width=40",
        },
        {
          id: 3,
          name: "Mike Chen",
          status: "absent",
          avatar:
            "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217768/People%20Profile/0bdbc7e1f21b705d25b7f81873810086_wurlmo.jpg?height=40&width=40",
        },
        {
          id: 4,
          name: "Alex Johnson",
          status: "present",
          avatar:
            "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217658/People%20Profile/images_veqgag.jpg?height=40&width=40",
        },
        {
          id: 5,
          name: "Emily Davis",
          status: "late",
          avatar:
            "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217662/People%20Profile/pm0476_w0_dfthen.avif?height=40&width=40",
        },
      ],
    },
    {
      classId: 2,
      students: [
        {
          id: 6,
          name: "David Miller",
          status: "present",
          avatar:
            "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217764/People%20Profile/depositphotos_223166560-stock-photo-young-handsome-indian-man-against_zv9wum.webp?height=40&width=40",
        },
        {
          id: 7,
          name: "Lisa Wong",
          status: "present",
          avatar:
            "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217662/People%20Profile/pm0476_w0_dfthen.avif?height=40&width=40",
        },
        {
          id: 8,
          name: "Ryan Park",
          status: "absent",
          avatar:
            "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217771/People%20Profile/images_1_myv2ze.jpg?height=40&width=40",
        },
      ],
    },
    {
      classId: 3,
      students: [
        {
          id: 9,
          name: "Emma Stone",
          status: "present",
          avatar:
            "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217664/People%20Profile/57dbffd654e3580d51e60e451c5850f9_hhipp8.jpg?height=40&width=40",
        },
        {
          id: 10,
          name: "Chris Evans",
          status: "present",
          avatar:
            "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217764/People%20Profile/depositphotos_223166560-stock-photo-young-handsome-indian-man-against_zv9wum.webp?height=40&width=40",
        },
        {
          id: 11,
          name: "Olivia Kim",
          status: "present",
          avatar:
            "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217658/People%20Profile/images_veqgag.jpg?height=40&width=40",
        },
        {
          id: 12,
          name: "Daniel Lee",
          status: "late",
          avatar:
            "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217771/People%20Profile/images_1_myv2ze.jpg?height=40&width=40",
        },
      ],
    },
  ];

  // All the handler functions remain the same
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const handleQuickAction = (actionId) => {
    if (actionId === "create-class") {
      setShowCreateClass(true);
    } else if (actionId === "manage-players") {
      setShowManagePlayers(true);
    } else if (actionId === "quick-match") {
      setShowQuickMatch(true);
    } else if (actionId === "attendance") {
      setShowAttendance(true);
    }
  };

  const handlePlayerFormSubmit = (e) => {
    e.preventDefault();
    setShowSuccessMessage("Player information saved successfully!");
    setShowManagePlayers(false);
    setPlayerForm({ name: "", email: "", class: "" });
    setTimeout(() => setShowSuccessMessage(""), 3000);
  };

  const handleMatchAction = (id, action) => {
    const request = matchRequests.find((req) => req.id === id);
    if (request) {
      setShowSuccessMessage(
        `Match request from ${request.team} has been ${
          action === "accept" ? "accepted" : "rejected"
        }`
      );
    }
    setShowQuickMatch(false);
    setTimeout(() => setShowSuccessMessage(""), 3000);
  };

  const handleAttendanceSubmit = () => {
    setShowSuccessMessage("Attendance records updated successfully!");
    setShowAttendance(false);
    setTimeout(() => setShowSuccessMessage(""), 3000);
  };

  const handleViewAttendanceDetails = (classId) => {
    const selectedClass = upcomingClasses.find((cls) => cls.id === classId);
    const details = attendanceDetails.find((detail) => detail.classId === classId);

    if (selectedClass && details) {
      setCurrentAttendanceClass({
        ...selectedClass,
        students: details.students,
      });
      setShowAttendanceDetails(true);
    }
  };

  const handleBackToAttendance = () => {
    setShowAttendanceDetails(false);
  };

  const handleCreateClassSubmit = (e) => {
    e.preventDefault();
    setShowCreateClass(false);
    setShowSuccessMessage("New class created successfully!");
    setTimeout(() => setShowSuccessMessage(""), 3000);
    setNewClassForm({
      title: "",
      sport: "football",
      level: "beginner",
      date: "",
      time: "",
      maxStudents: "",
      venue: "",
      description: "",
    });
  };

  // Custom Card component with inline styles
  const Card = ({ children, style, onClick }) => {
    return (
      <div
        style={{
          borderRadius: "12px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          border: "1px solid #e5e7eb",
          backgroundColor: "white",
          ...style,
        }}
        onClick={onClick}
      >
        {children}
      </div>
    );
  };

  // Custom Button component with inline styles
  const Button = ({ children, variant = "default", style, onClick }) => {
    const baseStyle = {
      padding: "0.5rem 1rem",
      borderRadius: "8px",
      fontWeight: "500",
      cursor: "pointer",
      border: "1px solid transparent",
      transition: "all 0.2s ease",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      ...style,
    };

    const variantStyles = {
      default: {
        backgroundColor: "#D7EE34",
        color: "black",
        borderColor: "#D7EE34",
      },
      outline: {
        backgroundColor: "transparent",
        color: "#374151",
        borderColor: "#D1D5DB",
      },
      ghost: {
        backgroundColor: "transparent",
        color: "#374151",
        borderColor: "transparent",
      },
    };

    return (
      <button
        style={{
          ...baseStyle,
          ...variantStyles[variant],
        }}
        onClick={onClick}
      >
        {children}
      </button>
    );
  };

  // Custom Badge component with inline styles
  const Badge = ({ children, variant = "default", style }) => {
    const baseStyle = {
      display: "inline-flex",
      alignItems: "center",
      padding: "0.25rem 0.75rem",
      borderRadius: "9999px",
      fontSize: "0.75rem",
      fontWeight: "500",
      lineHeight: "1.25rem",
      ...style,
    };

    const variantStyles = {
      default: {
        backgroundColor: "#D7EE34",
        color: "black",
      },
      secondary: {
        backgroundColor: "#E5E7EB",
        color: "#374151",
      },
      destructive: {
        backgroundColor: "#FEE2E2",
        color: "#B91C1C",
      },
    };

    return (
      <span style={{ ...baseStyle, ...variantStyles[variant] }}>
        {children}
      </span>
    );
  };

  return (
    <div style={{ backgroundColor: "white", minHeight: "100vh" }}>
      {/* Enhanced Header */}
      <div style={{
        padding: "24px",
        background: "linear-gradient(to right, #f9fafb, white)",
        borderBottom: "1px solid #f3f4f6",
      }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}
        >
          <div>
            <motion.h1
              style={{ fontSize: "24px", fontWeight: "bold", color: "#111827" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {getGreeting()}, Coach {coach?.name}!
            </motion.h1>
            <motion.p
              style={{ color: "#4b5563" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Ready to inspire your athletes?
            </motion.p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                style={{ borderRadius: "9999px", position: "relative" }}
                onClick={() => {}}
              >
                <FaBell style={{ width: "20px", height: "20px", color: "#4b5563" }} />
                <span style={{
                  position: "absolute",
                  top: "-4px",
                  right: "-4px",
                  width: "12px",
                  height: "12px",
                  backgroundColor: "#ef4444",
                  borderRadius: "9999px",
                  fontSize: "10px",
                }}></span>
              </Button>
            </motion.div>
            <motion.div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "9999px",
                background: "linear-gradient(to right, #3b82f6, #8b5cf6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <span style={{ fontSize: "14px", fontWeight: "600", color: "white" }}>
                {coach?.name?.charAt(0) || "C"}
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* Enhanced Stats */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "12px",
        }}>
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <Card style={{
                padding: "12px",
                textAlign: "center",
                border: "1px solid #e5e7eb",
                transition: "all 0.3s",
              }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "8px",
                  color: stat.color === "text-blue-600" ? "#2563eb" : 
                        stat.color === "text-green-600" ? "#16a34a" :
                        stat.color === "text-yellow-600" ? "#ca8a04" : "#9333ea",
                }}>
                  <stat.icon style={{ width: "20px", height: "20px" }} />
                </div>
                <div style={{ fontSize: "24px", fontWeight: "bold", color: "#111827" }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: "12px", color: "#D7EE34" }}>{stat.label}</div>
                <div style={{ fontSize: "12px", color: "black", fontWeight: "500" }}>
                  {stat.change}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ padding: "24px" }}>
        <div style={{ marginBottom: "24px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: "bold", color: "#111827", marginBottom: "8px" }}>
            Quick Actions
          </h2>
          <p style={{ color: "#4b5563" }}>Manage your coaching activities</p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "16px",
        }}>
          {quickActions.map((action, index) => (
            <motion.div
              key={action.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card
                style={{
                  padding: "16px",
                  borderColor: "#e5e7eb",
                  cursor: "pointer",
                }}
                onClick={() => handleQuickAction(action.id)}
              >
                <div style={{
                  position: "relative",
                  height: "80px",
                  borderRadius: "8px",
                  overflow: "hidden",
                  marginBottom: "16px",
                }}>
                  <img
                    src={action.image || "/placeholder.svg"}
                    alt={action.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <div style={{
                    position: "absolute",
                    inset: "0",
                    background: "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
                  }} />
                  <div
                    style={{
                      position: "absolute",
                      top: "8px",
                      right: "8px",
                      width: "32px",
                      height: "32px",
                      backgroundColor: action.color === "bg-blue-500" ? "#3b82f6" :
                                      action.color === "bg-green-500" ? "#22c55e" :
                                      action.color === "bg-orange-500" ? "#f97316" : "#a855f7",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <action.icon style={{ width: "16px", height: "16px", color: "white" }} />
                  </div>
                </div>
                <h3 style={{ fontWeight: "bold", color: "#111827", fontSize: "14px", marginBottom: "4px" }}>
                  {action.title}
                </h3>
                <p style={{ fontSize: "12px", color: "#D7EE34" }}>{action.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Upcoming Classes */}
      <div style={{ padding: "24px", backgroundColor: "#f9fafb" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: "bold", color: "#111827" }}>Upcoming Classes</h2>
          <Button variant="ghost" style={{ color: "#4b5563" }}>
            <FaCalendarAlt style={{ width: "16px", height: "16px", marginRight: "8px" }} />
            View All
          </Button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {upcomingClasses.map((classItem, index) => (
            <motion.div
              key={classItem.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card style={{
                padding: "16px",
                borderColor: "#e5e7eb",
              }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <div style={{ width: "80px", height: "44px", borderRadius: "8px", overflow: "hidden" }}>
                      <img
                        src={classItem.image || "/placeholder.svg"}
                        alt={classItem.title}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                    <div>
                      <div style={{ fontWeight: "600", color: "#111827" }}>
                        {classItem.title}
                      </div>
                      <div style={{ fontSize: "14px", color: "#6b7280", display: "flex", alignItems: "center", gap: "8px" }}>
                        <FaClock style={{ width: "12px", height: "12px" }} />
                        {classItem.time}
                      </div>
                      <div style={{ fontSize: "12px", color: "#9ca3af", display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
                        <FaUsers style={{ width: "12px", height: "12px" }} />
                        {classItem.students}/{classItem.maxStudents} students
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <Badge
                      style={{
                        marginBottom: "8px",
                        backgroundColor: classItem.level === "Beginner" ? "#dcfce7" :
                                        classItem.level === "Intermediate" ? "#fef9c3" : "#fee2e2",
                        color: classItem.level === "Beginner" ? "#166534" :
                              classItem.level === "Intermediate" ? "#854d0e" : "#991b1b",
                        borderColor: classItem.level === "Beginner" ? "#bbf7d0" :
                                    classItem.level === "Intermediate" ? "#fef08a" : "#fecaca",
                      }}
                    >
                      {classItem.level}
                    </Badge>
                    <div style={{ fontSize: "12px", color: "#6b7280" }}>
                      {classItem.venue}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div style={{ padding: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: "bold", color: "#111827" }}>Recent Activity</h2>
          <Button variant="ghost" style={{ color: "#4b5563" }}>
            View All
          </Button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {recentActivity.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card style={{ padding: "16px", borderColor: "#e5e7eb" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "9999px", overflow: "hidden" }}>
                    <img
                      src={activity.avatar || "/placeholder.svg"}
                      alt="Avatar"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div style={{ flex: "1" }}>
                    <p style={{ fontSize: "14px", color: "#111827" }}>{activity.message}</p>
                    <p style={{ fontSize: "12px", color: "#6b7280" }}>{activity.time}</p>
                  </div>
                  <div style={{ width: "8px", height: "8px", backgroundColor: "#3b82f6", borderRadius: "9999px" }}></div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Create Class Modal */}
      {showCreateClass && (
        <div style={{
          position: "fixed",
          inset: "0",
          backgroundColor: "rgba(0,0,0,0.9)",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          zIndex: "99",
        }}>
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 20 }}
            style={{
              backgroundColor: "white",
              width: "100%",
              borderTopLeftRadius: "32px",
              borderTopRightRadius: "32px",
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
              maxHeight: "90vh",
            }}
          >
            {/* Header with curved top */}
            <div style={{
              position: "sticky",
              top: "0",
              backgroundColor: "white",
              zIndex: "10",
              padding: "20px",
              borderBottom: "1px solid #e5e7eb",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTopLeftRadius: "32px",
              borderTopRightRadius: "32px",
            }}>
              <h3 style={{ fontSize: "20px", fontWeight: "bold", color: "#1f2937" }}>
                Create New Class
              </h3>
              <button
                onClick={() => setShowCreateClass(false)}
                style={{
                  padding: "8px",
                  borderRadius: "9999px",
                  backgroundColor: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <FaTimes style={{ width: "24px", height: "24px", color: "#6b7280" }} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div style={{ overflowY: "auto", maxHeight: "calc(90vh - 136px)" }}>
              <form
                onSubmit={handleCreateClassSubmit}
                style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "20px" }}
              >
                {/* Class Title */}
                <div>
                  <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "8px" }}>
                    Class Title
                  </label>
                  <input
                    type="text"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: "1px solid #d1d5db",
                      borderRadius: "12px",
                      outline: "none",
                    }}
                    value={newClassForm.title}
                    onChange={(e) =>
                      setNewClassForm({
                        ...newClassForm,
                        title: e.target.value,
                      })
                    }
                    required
                    placeholder="Advanced Basketball Techniques"
                  />
                </div>

                {/* Sport and Level */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "20px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "8px" }}>
                      Sport
                    </label>
                    <select
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        border: "1px solid #d1d5db",
                        borderRadius: "12px",
                        outline: "none",
                      }}
                      value={newClassForm.sport}
                      onChange={(e) =>
                        setNewClassForm({
                          ...newClassForm,
                          sport: e.target.value,
                        })
                      }
                      required
                    >
                      <option value="football">Football</option>
                      <option value="basketball">Basketball</option>
                      <option value="tennis">Tennis</option>
                      <option value="volleyball">Volleyball</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "8px" }}>
                      Level
                    </label>
                    <select
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        border: "1px solid #d1d5db",
                        borderRadius: "12px",
                        outline: "none",
                      }}
                      value={newClassForm.level}
                      onChange={(e) =>
                        setNewClassForm({
                          ...newClassForm,
                          level: e.target.value,
                        })
                      }
                      required
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                {/* Date and Time */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "20px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "8px" }}>
                      Date
                    </label>
                    <input
                      type="date"
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        border: "1px solid #d1d5db",
                        borderRadius: "12px",
                        outline: "none",
                      }}
                      value={newClassForm.date}
                      onChange={(e) =>
                        setNewClassForm({
                          ...newClassForm,
                          date: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "8px" }}>
                      Time
                    </label>
                    <input
                      type="time"
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        border: "1px solid #d1d5db",
                        borderRadius: "12px",
                        outline: "none",
                      }}
                      value={newClassForm.time}
                      onChange={(e) =>
                        setNewClassForm({
                          ...newClassForm,
                          time: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                {/* Max Students */}
                <div>
                  <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "8px" }}>
                    Max Students
                  </label>
                  <input
                    type="number"
                    min="1"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: "1px solid #d1d5db",
                      borderRadius: "12px",
                      outline: "none",
                    }}
                    value={newClassForm.maxStudents}
                    onChange={(e) =>
                      setNewClassForm({
                        ...newClassForm,
                        maxStudents: e.target.value,
                      })
                    }
                    required
                    placeholder="20"
                  />
                </div>

                {/* Venue */}
                <div>
                  <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "8px" }}>
                    Venue
                  </label>
                  <input
                    type="text"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: "1px solid #d1d5db",
                      borderRadius: "12px",
                      outline: "none",
                    }}
                    value={newClassForm.venue}
                    onChange={(e) =>
                      setNewClassForm({
                        ...newClassForm,
                        venue: e.target.value,
                      })
                    }
                    required
                    placeholder="Main Sports Hall"
                  />
                </div>

                {/* Description */}
                <div>
                  <label style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#374151", marginBottom: "8px" }}>
                    Description
                  </label>
                  <textarea
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: "1px solid #d1d5db",
                      borderRadius: "12px",
                      outline: "none",
                      minHeight: "100px",
                    }}
                    value={newClassForm.description}
                    onChange={(e) =>
                      setNewClassForm({
                        ...newClassForm,
                        description: e.target.value,
                      })
                    }
                    placeholder="Describe the class..."
                  />
                </div>
              </form>
            </div>

            {/* Footer with curved bottom */}
            <div style={{
              position: "sticky",
              bottom: "0",
              backgroundColor: "white",
              borderTop: "1px solid #e5e7eb",
              padding: "16px",
              borderBottomLeftRadius: "32px",
              borderBottomRightRadius: "32px",
            }}>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}>
                <Button
                  variant="outline"
                  style={{ borderRadius: "12px", padding: "12px 24px" }}
                  onClick={() => setShowCreateClass(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  style={{ borderRadius: "12px", padding: "12px 24px", backgroundColor: "#D7EE34", color: "black" }}
                  onClick={handleCreateClassSubmit}
                >
                  Create Class
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Manage Players Modal */}
      {showManagePlayers && (
        <div style={{
          position: "fixed",
          inset: "0",
          backgroundColor: "rgba(0,0,0,0.9)",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          zIndex: "99",
        }}>
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 25, stiffness: 120 }}
            style={{
              backgroundColor: "white",
              width: "100%",
              borderTopLeftRadius: "32px",
              borderTopRightRadius: "32px",
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
              maxHeight: "90vh",
            }}
          >
            {/* Header with curved top */}
            <div style={{
              position: "sticky",
              top: "0",
              backgroundColor: "white",
              zIndex: "10",
              padding: "20px",
              borderBottom: "1px solid #f3f4f6",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTopLeftRadius: "32px",
              borderTopRightRadius: "32px",
            }}>
              <h3 style={{ fontSize: "20px", fontWeight: "bold", color: "#111827" }}>
                Manage Players List
              </h3>
              <button
                onClick={() => setShowManagePlayers(false)}
                style={{
                  padding: "8px",
                  borderRadius: "9999px",
                  backgroundColor: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <FaTimes style={{ width: "24px", height: "24px", color: "#6b7280" }} />
              </button>
            </div>

            {/* Form Content */}
            <form
              onSubmit={handlePlayerFormSubmit}
              style={{ padding: "20px", overflowY: "auto", maxHeight: "calc(90vh - 136px)" }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {/* Player Name Field */}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                    Player Name
                  </label>
                  <input
                    type="text"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: "1px solid #e5e7eb",
                      borderRadius: "12px",
                      outline: "none",
                    }}
                    value={playerForm.name}
                    onChange={(e) =>
                      setPlayerForm({ ...playerForm, name: e.target.value })
                    }
                    required
                    placeholder="Enter player's full name"
                  />
                </div>

                {/* Email Field */}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                    Email
                  </label>
                  <input
                    type="email"
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: "1px solid #e5e7eb",
                      borderRadius: "12px",
                      outline: "none",
                    }}
                    value={playerForm.email}
                    onChange={(e) =>
                      setPlayerForm({ ...playerForm, email: e.target.value })
                    }
                    required
                    placeholder="player@example.com"
                  />
                </div>

                {/* Class Selector */}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                    Class
                  </label>
                  <select
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      border: "1px solid #e5e7eb",
                      borderRadius: "12px",
                      outline: "none",
                      appearance: "none",
                      backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiAjd2ZmIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBvbHlsaW5lIHBvaW50cz0iNiA5IDEyIDE1IDE4IDkiPjwvcG9seWxpbmU+PC9zdmc+')",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 1rem center",
                      backgroundSize: "1.25rem",
                    }}
                    value={playerForm.class}
                    onChange={(e) =>
                      setPlayerForm({ ...playerForm, class: e.target.value })
                    }
                    required
                  >
                    <option value="">Select a class</option>
                    {upcomingClasses.map((cls) => (
                      <option
                        key={cls.id}
                        value={cls.title}
                        style={{ color: "#111827" }}
                      >
                        {cls.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </form>

            {/* Footer with curved bottom */}
            <div style={{
              position: "sticky",
              bottom: "0",
              backgroundColor: "white",
              borderTop: "1px solid #f3f4f6",
              padding: "16px",
              borderBottomLeftRadius: "32px",
              borderBottomRightRadius: "32px",
            }}>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}>
                <button
                  type="button"
                  onClick={() => setShowManagePlayers(false)}
                  style={{
                    padding: "12px 24px",
                    fontSize: "14px",
                    fontWeight: "500",
                    color: "#374151",
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "12px",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  onClick={handlePlayerFormSubmit}
                  style={{
                    padding: "12px 24px",
                    fontSize: "14px",
                    fontWeight: "500",
                    color: "black",
                    backgroundColor: "#D7EE34",
                    borderRadius: "12px",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Save Player
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Quick Match Requests Modal */}
      {showQuickMatch && (
        <div style={{
          position: "fixed",
          inset: "0",
          backgroundColor: "rgba(0,0,0,0.9)",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          zIndex: "99",
        }}>
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 120 }}
            style={{
              backgroundColor: "white",
              width: "100%",
              borderTopLeftRadius: "32px",
              borderTopRightRadius: "32px",
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
              maxHeight: "90vh",
            }}
          >
            {/* Header with curved top */}
            <div style={{
              position: "sticky",
              top: "0",
              backgroundColor: "white",
              zIndex: "10",
              padding: "20px",
              borderBottom: "1px solid #f3f4f6",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTopLeftRadius: "32px",
              borderTopRightRadius: "32px",
            }}>
              <h3 style={{ fontSize: "20px", fontWeight: "bold", color: "#111827" }}>
                Match Requests
              </h3>
              <button
                onClick={() => setShowQuickMatch(false)}
                style={{
                  padding: "8px",
                  borderRadius: "9999px",
                  backgroundColor: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <FaTimes style={{ width: "24px", height: "24px", color: "#6b7280" }} />
              </button>
            </div>

            {/* Match Requests List */}
            <div style={{ padding: "20px", overflowY: "auto", maxHeight: "calc(90vh - 136px)" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {matchRequests.map((request) => (
                  <div
                    key={request.id}
                    style={{
                      padding: "16px",
                      border: "1px solid #e5e7eb",
                      borderRadius: "16px",
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                      {/* Team Info */}
                      <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "8px" }}>
                        <h4 style={{ fontWeight: "bold", fontSize: "16px", color: "#111827" }}>
                          {request.team}
                        </h4>
                        <div style={{ display: "flex", alignItems: "center", fontSize: "14px", color: "#4b5563" }}>
                          <FaCalendarAlt style={{ width: "16px", height: "16px", marginRight: "8px" }} />
                          <span>
                            {request.date} at {request.venue}
                          </span>
                        </div>
                        <span style={{
                          display: "inline-block",
                          padding: "4px 12px",
                          fontSize: "12px",
                          fontWeight: "500",
                          borderRadius: "9999px",
                          backgroundColor: "#D7EE34",
                          color: "#111827",
                        }}>
                          {request.level}
                        </span>
                      </div>

                      {/* Action Buttons */}
                      <div style={{ display: "flex", gap: "12px" }}>
                        <button
                          onClick={() => handleMatchAction(request.id, "reject")}
                          style={{
                            padding: "8px 16px",
                            fontSize: "14px",
                            fontWeight: "500",
                            color: "#ef4444",
                            backgroundColor: "white",
                            border: "1px solid #fee2e2",
                            borderRadius: "12px",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          <FaTimes style={{ width: "16px", height: "16px", marginRight: "8px" }} />
                          Reject
                        </button>
                        <button
                          onClick={() => handleMatchAction(request.id, "accept")}
                          style={{
                            padding: "8px 16px",
                            fontSize: "14px",
                            fontWeight: "500",
                            color: "white",
                            backgroundColor: "#111827",
                            borderRadius: "12px",
                            border: "none",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          <FaCheck style={{ width: "16px", height: "16px", marginRight: "8px" }} />
                          Accept
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer with curved bottom */}
            <div style={{
              position: "sticky",
              bottom: "0",
              backgroundColor: "white",
              borderTop: "1px solid #f3f4f6",
              padding: "16px",
              borderBottomLeftRadius: "32px",
              borderBottomRightRadius: "32px",
            }}>
              <button
                onClick={() => setShowQuickMatch(false)}
                style={{
                  width: "100%",
                  padding: "12px",
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "#374151",
                  backgroundColor: "#D7EE34",
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Review Attendance Modal */}
      {showAttendance && !showAttendanceDetails && (
        <div style={{
          position: "fixed",
          inset: "0",
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          zIndex: "99",
        }}>
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 25 }}
            style={{
              backgroundColor: "white",
              width: "100%",
              maxWidth: "448px",
              borderTopLeftRadius: "16px",
              borderTopRightRadius: "16px",
              boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)",
            }}
          >
            {/* Header */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "20px",
              borderBottom: "1px solid #e5e7eb",
            }}>
              <h3 style={{ fontSize: "20px", fontWeight: "bold", color: "#1f2937" }}>
                Review Attendance
              </h3>
              <button
                onClick={() => setShowAttendance(false)}
                style={{
                  padding: "6px",
                  borderRadius: "9999px",
                  backgroundColor: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <FaTimes style={{ width: "24px", height: "24px", color: "#6b7280" }} />
              </button>
            </div>

            {/* Content */}
            <div style={{ padding: "20px" }}>
              <h4 style={{ fontWeight: "500", color: "#4b5563", marginBottom: "12px" }}>
                Today's Classes
              </h4>
              <div style={{ maxHeight: "60vh", overflowY: "auto", paddingRight: "8px" }}>
                {upcomingClasses
                  .filter((cls) => cls.time.includes("Today"))
                  .map((cls) => (
                    <div
                      key={cls.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "16px",
                        backgroundColor: "rgba(215, 238, 52, 0.87)",
                        borderRadius: "12px",
                        marginBottom: "12px",
                      }}
                    >
                      <div style={{ flex: "1", minWidth: "0" }}>
                        <p style={{ fontWeight: "500", color: "#111827", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {cls.title}
                        </p>
                        <p style={{ fontSize: "14px", color: "#4b5563", marginTop: "4px" }}>
                          {cls.students}/{cls.maxStudents} attended
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        style={{
                          height: "36px",
                          padding: "0 12px",
                          whiteSpace: "nowrap",
                          borderColor: "#d1d5db",
                        }}
                        onClick={() => handleViewAttendanceDetails(cls.id)}
                      >
                        Details
                      </Button>
                    </div>
                  ))}
              </div>
            </div>

            {/* Footer */}
            <div style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "12px",
              padding: "20px",
              borderTop: "1px solid #e5e7eb",
            }}>
              <Button
                variant="outline"
                style={{
                  height: "44px",
                  padding: "0 24px",
                  color: "#374151",
                  borderColor: "#d1d5db",
                }}
                onClick={() => setShowAttendance(false)}
              >
                Cancel
              </Button>
              <Button
                style={{
                  height: "44px",
                  padding: "0 24px",
                  backgroundColor: "#D7EE34",
                  color: "black",
                }}
                onClick={handleAttendanceSubmit}
              >
                Save Changes
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Attendance Details Modal */}
      {showAttendanceDetails && currentAttendanceClass && (
        <div style={{
          position: "fixed",
          inset: "0",
          backgroundColor: "rgba(0,0,0,0.3)",
          backdropFilter: "blur(4px)",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          zIndex: "99",
        }}>
          {/* Overlay with click-to-close functionality */}
          <div
            style={{ position: "absolute", inset: "0" }}
            onClick={() => setShowAttendanceDetails(false)}
          />

          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{
              type: "spring",
              damping: 20,
              stiffness: 300,
            }}
            style={{
              position: "relative",
              backgroundColor: "white",
              width: "100%",
              maxWidth: "448px",
              borderTopLeftRadius: "32px",
              borderTopRightRadius: "32px",
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
              display: "flex",
              flexDirection: "column",
              border: "1px solid #f3f4f6",
              maxHeight: "90vh",
              height: "fit-content",
              minHeight: "60vh",
            }}
          >
            {/* Draggable handle (for mobile) */}
            <div style={{
              padding: "8px 0",
              display: "flex",
              justifyContent: "center",
              position: "sticky",
              top: "0",
              zIndex: "20",
              backgroundColor: "white",
              borderTopLeftRadius: "32px",
              borderTopRightRadius: "32px",
            }}>
              <div style={{
                width: "48px",
                height: "6px",
                backgroundColor: "#e5e7eb",
                borderRadius: "9999px",
              }} />
            </div>

            {/* Header */}
            <div style={{
              display: "flex",
              alignItems: "center",
              padding: "24px",
              paddingBottom: "16px",
              borderBottom: "1px solid #f3f4f6",
              position: "sticky",
              top: "0",
              backgroundColor: "white",
              zIndex: "10",
            }}>
              <button
                onClick={handleBackToAttendance}
                style={{
                  marginRight: "12px",
                  padding: "8px",
                  borderRadius: "9999px",
                  backgroundColor: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <FaChevronLeft style={{ width: "24px", height: "24px", color: "#4b5563" }} />
              </button>
              <h3 style={{
                fontSize: "24px",
                fontWeight: "bold",
                color: "#111827",
                flex: "1",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}>
                {currentAttendanceClass.title}
              </h3>
              <button
                onClick={() => setShowAttendanceDetails(false)}
                style={{
                  padding: "8px",
                  borderRadius: "9999px",
                  backgroundColor: "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <FaTimes style={{ width: "24px", height: "24px", color: "#4b5563" }} />
              </button>
            </div>

            {/* Class Info */}
            <div style={{ padding: "24px", paddingTop: "16px", borderBottom: "1px solid #f3f4f6" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <span style={{
                  fontSize: "16px",
                  color: "#4b5563",
                  display: "flex",
                  alignItems: "center",
                }}>
                  <FaClock style={{ width: "20px", height: "20px", marginRight: "8px", flexShrink: "0" }} />
                  <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {currentAttendanceClass.time}
                  </span>
                </span>
                <Badge
                  style={{
                    fontSize: "14px",
                    padding: "6px 12px",
                    fontWeight: "500",
                    backgroundColor: "#D7EE34",
                  }}
                >
                  {currentAttendanceClass.level}
                </Badge>
              </div>
              <div style={{
                fontSize: "16px",
                color: "#4b5563",
                display: "flex",
                alignItems: "center",
              }}>
                <FaUsers style={{ width: "20px", height: "20px", marginRight: "8px", flexShrink: "0" }} />
                {currentAttendanceClass.students.length} students
              </div>
            </div>

            {/* Student List */}
            <div style={{
              flex: "1",
              overflowY: "auto",
              padding: "24px 24px 16px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}>
              {currentAttendanceClass.students.map((student) => (
                <motion.div
                  key={student.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "16px",
                    border: "1px solid #e5e7eb",
                    borderRadius: "12px",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", minWidth: "0", flex: "1" }}>
                    <div style={{
                      position: "relative",
                      width: "44px",
                      height: "44px",
                      borderRadius: "9999px",
                      overflow: "hidden",
                      flexShrink: "0",
                      marginRight: "12px",
                      border: "2px solid #f3f4f6",
                    }}>
                      <img
                        src={student.avatar || "/placeholder-user.svg"}
                        alt={student.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <span style={{
                      fontWeight: "500",
                      color: "#111827",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}>
                      {student.name}
                    </span>
                  </div>
                  <Badge
                    style={{
                      fontSize: "14px",
                      padding: "6px 12px",
                      fontWeight: "500",
                      minWidth: "80px",
                      textAlign: "center",
                      textTransform: "capitalize",
                      backgroundColor: student.status === "present" ? "#D7EE34" :
                                      student.status === "late" ? "#e5e7eb" : "#fee2e2",
                      color: student.status === "present" ? "black" :
                            student.status === "late" ? "#374151" : "#b91c1c",
                    }}
                  >
                    {student.status === "present" ? (
                      <span>Present</span>
                    ) : student.status === "late" ? (
                      <span>Late</span>
                    ) : (
                      <span>Absent</span>
                    )}
                  </Badge>
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div style={{
              padding: "24px",
              borderTop: "1px solid #f3f4f6",
              position: "sticky",
              bottom: "0",
              backgroundColor: "white",
            }}>
              <Button
                variant="outline"
                style={{
                  width: "100%",
                  height: "56px",
                  color: "#374151",
                  borderColor: "#d1d5db",
                  backgroundColor: "#D7EE34",
                  fontSize: "16px",
                  fontWeight: "500",
                  borderRadius: "12px",
                }}
                onClick={() => setShowAttendanceDetails(false)}
              >
                Close
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Success Message Toast */}
      {showSuccessMessage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          style={{
            position: "fixed",
            bottom: "80px",
            right: "12px",
            backgroundColor: "#D7EE34",
            color: "black",
            padding: "8px 16px",
            borderRadius: "8px",
            boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)",
            display: "flex",
            alignItems: "center",
            marginBottom: "20px",
            marginLeft: "9px",
          }}
        >
          <FaCheck style={{ width: "20px", height: "20px", marginRight: "8px" }} />
          {showSuccessMessage}
        </motion.div>
      )}
    </div>
  );
};

export default CoachHomeScreen;