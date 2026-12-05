import { useState, useEffect } from "react";
import { Users, Calendar, Clock, MapPin, Star, Plus, Filter, Search, MoreHorizontal, X, Check } from "lucide-react";

const ClassesTraining = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [isCreateClassOpen, setIsCreateClassOpen] = useState(false);
  const [showCreateSuccess, setShowCreateSuccess] = useState(false);
  const [newClass, setNewClass] = useState({
    title: "",
    sport: "",
    level: "Beginner",
    schedule: "",
    time: "",
    location: "",
    maxStudents: 20,
    description: "",
    image: "",
  });
  const [managedClassId, setManagedClassId] = useState(null);
  const [showManageSuccess, setShowManageSuccess] = useState(false);
  const [classForm, setClassForm] = useState({
    title: "",
    schedule: "",
    time: "",
    location: "",
    maxStudents: 20,
    notes: ""
  });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const classes = [
    {
      id: 1,
      title: "Football Fundamentals",
      sport: "Football",
      level: "Beginner",
      schedule: "Mon, Wed, Fri",
      time: "6:00 PM - 7:30 PM",
      location: "Victory Sports Complex",
      enrolled: 18,
      maxStudents: 25,
      rating: 4.9,
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752131770/dexciss%20site/dexplay/optimal/400/football_x400/pexels-bohlemedia-1884576_x400_kwsrjq.jpg?height=200&width=300",
      students: [
        { name: "Alex", avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217764/People%20Profile/depositphotos_223166560-stock-photo-young-handsome-indian-man-against_zv9wum.webp?height=40&width=40" },
        { name: "Sarah", avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217768/People%20Profile/0bdbc7e1f21b705d25b7f81873810086_wurlmo.jpg?height=40&width=40" },
        { name: "Mike", avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217658/People%20Profile/images_veqgag.jpg?height=40&width=40" },
      ],
      status: "active",
      nextSession: "Today 6:00 PM",
    },
    {
      id: 2,
      title: "Advanced Tennis",
      sport: "Tennis",
      level: "Advanced",
      schedule: "Tue, Thu, Sat",
      time: "5:00 PM - 6:30 PM",
      location: "Elite Tennis Club",
      enrolled: 12,
      maxStudents: 16,
      rating: 4.8,
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752131755/dexciss%20site/dexplay/optimal/400/tennis_x400/pexels-athena-2961964_x400_imcjdu.jpg?height=200&width=300",
      students: [
        { name: "Emma", avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217662/People%20Profile/pm0476_w0_dfthen.avif?height=40&width=40" },
        { name: "John", avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217664/People%20Profile/57dbffd654e3580d51e60e451c5850f9_hhipp8.jpg?height=40&width=40" },
      ],
      status: "upcoming",
      nextSession: "Tomorrow 5:00 PM",
    },
    {
      id: 3,
      title: "Basketball Skills",
      sport: "Basketball",
      level: "Intermediate",
      schedule: "Sat, Sun",
      time: "4:00 PM - 5:30 PM",
      location: "Downtown Courts",
      enrolled: 22,
      maxStudents: 30,
      rating: 4.7,
      image: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752131786/dexciss%20site/dexplay/optimal/400/basketball_x400/pexels-justinianoadriano-1905009_x400_fuypwk.jpg?height=200&width=300",
      students: [
        { name: "David", avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217764/People%20Profile/depositphotos_223166560-stock-photo-young-handsome-indian-man-against_zv9wum.webp?height=40&width=40" },
        { name: "Lisa", avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217771/People%20Profile/images_1_myv2ze.jpg?height=40&width=40" },
        { name: "Tom", avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217658/People%20Profile/images_veqgag.jpg?height=40&width=40" },
        { name: "Anna", avatar: "https://res.cloudinary.com/de6u5kbiw/image/upload/v1752217664/People%20Profile/57dbffd654e3580d51e60e451c5850f9_hhipp8.jpg?height=40&width=40" },
      ],
      status: "completed",
      nextSession: "Friday 4:00 PM",
    },
  ];

  const filters = ["All", "Active", "Upcoming", "Completed"];

  const filteredClasses = classes.filter((classItem) => {
    const matchesFilter =
      selectedFilter === "All" ||
      classItem.status.toLowerCase() === selectedFilter.toLowerCase();
    const matchesSearch = classItem.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleCreateClass = () => {
    console.log("Creating new class:", newClass);
    setNewClass({
      title: "",
      sport: "",
      level: "Beginner",
      schedule: "",
      time: "",
      location: "",
      maxStudents: 20,
      description: "",
      image: "",
    });
    setIsCreateClassOpen(false);
    setShowCreateSuccess(true);
  };

  const handleManageClick = (classId) => {
    setManagedClassId(classId);
    const classItem = classes.find(c => c.id === classId);
    if (classItem) {
      setClassForm({
        title: classItem.title,
        schedule: classItem.schedule,
        time: classItem.time,
        location: classItem.location,
        maxStudents: classItem.maxStudents,
        notes: ""
      });
    }
  };

  const handleClassFormChange = (e) => {
    const { name, value } = e.target;
    setClassForm(prev => ({ ...prev, [name]: value }));
  };

  const handleClassFormSubmit = () => {
    setManagedClassId(null);
    setShowManageSuccess(true);
  };

  const managedClass = managedClassId ? classes.find(c => c.id === managedClassId) : null;

  return (
    <div style={{ backgroundColor: 'white', minHeight: '100vh', position: 'relative' }}>
      {/* Main Content */}
      <div style={{ padding: '0 1rem', paddingBottom: '1.5rem', backgroundColor: 'white', borderBottom: '1px solid #f3f4f6' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', marginBottom: '0.5rem' }}>My Classes</h1>
          <p style={{ color: '#4b5563' }}>Manage your training sessions and students</p>
        </div>

        <div style={{ 
          display: 'flex', 
          flexDirection: isMobile ? 'column' : 'row', 
          gap: '0.75rem', 
          marginBottom: '1.5rem' 
        }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search style={{ 
              position: 'absolute', 
              left: '0.75rem', 
              top: '50%', 
              transform: 'translateY(-50%)', 
              width: '1.25rem', 
              height: '1.25rem', 
              color: '#9ca3af' 
            }} />
            <input
              type="text"
              placeholder="Search classes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                paddingLeft: '2.5rem',
                height: '3rem',
                width: '100%',
                borderRadius: '0.375rem',
                border: '1px solid #e5e7eb',
                outline: 'none'
              }}
            />
          </div>
          {!isMobile && (
            <button
              style={{
                height: '3rem',
                width: '3rem',
                border: '1px solid #e5e7eb',
                backgroundColor: 'transparent',
                borderRadius: '0.375rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Filter style={{ width: '1.25rem', height: '1.25rem' }} />
            </button>
          )}
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '0.5rem', 
          overflowX: 'auto', 
          paddingBottom: '0.5rem',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          '&::-webkit-scrollbar': {
            display: 'none'
          }
        }}>
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              style={{
                flexShrink: 0,
                borderRadius: '0.75rem',
                padding: '0.5rem 1rem',
                border: '1px solid #e5e7eb',
                backgroundColor: selectedFilter === filter ? '#D7EE34' : 'white',
                color: selectedFilter === filter ? 'black' : 'inherit',
                borderColor: selectedFilter === filter ? 'black' : '#e5e7eb',
                fontWeight: '500',
                whiteSpace: 'nowrap'
              }}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div style={{ 
        padding: '1.5rem', 
        display: 'grid', 
        gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(350px, 1fr))',
        gap: '1.5rem'
      }}>
        {filteredClasses.map((classItem) => (
          <div
            key={classItem.id}
            style={{
              borderRadius: '0.5rem',
              overflow: 'hidden',
              border: '1px solid #e5e7eb',
              transition: 'all 0.3s',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              transform: 'scale(1)',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <div style={{ position: 'relative', height: '12rem' }}>
              <img
                src={classItem.image || "/placeholder.svg"}
                alt={classItem.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }} />
              <div style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                <span style={{
                  backgroundColor: classItem.status === 'active' ? '#10b981' : 
                                  classItem.status === 'upcoming' ? '#f59e0b' : '#ef4444',
                  color: 'white',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '0.25rem',
                  fontSize: '0.75rem',
                  fontWeight: '500',
                  textTransform: 'capitalize'
                }}>
                  {classItem.status}
                </span>
              </div>
              <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                <span style={{
                  backgroundColor: classItem.level === "Beginner" ? '#dcfce7' :
                                  classItem.level === "Intermediate" ? '#fef08a' : '#fee2e2',
                  color: classItem.level === "Beginner" ? '#166534' :
                        classItem.level === "Intermediate" ? '#854d0e' : '#991b1b',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '0.25rem',
                  fontSize: '0.75rem',
                  fontWeight: '500'
                }}>
                  {classItem.level}
                </span>
              </div>
              <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', right: '1rem' }}>
                <h3 style={{ 
                  fontSize: '1.25rem', 
                  fontWeight: 'bold', 
                  color: 'white', 
                  marginBottom: '0.5rem',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>
                  {classItem.title}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <div style={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    alignItems: 'center', 
                    gap: '1rem', 
                    color: 'rgba(255,255,255,0.9)', 
                    fontSize: '0.875rem' 
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Users style={{ width: '1rem', height: '1rem' }} />
                      <span>{classItem.enrolled}/{classItem.maxStudents}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Star style={{ width: '1rem', height: '1rem', fill: 'currentColor' }} />
                      <span>{classItem.rating}</span>
                    </div>
                  </div>
                  <div style={{ 
                    color: 'rgba(255,255,255,0.8)', 
                    fontSize: '0.75rem',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    {classItem.nextSession}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                <div style={{ 
                  display: 'flex', 
                  flexWrap: 'wrap', 
                  alignItems: 'center', 
                  gap: '1rem', 
                  fontSize: '0.875rem', 
                  color: '#4b5563' 
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Calendar style={{ width: '1rem', height: '1rem' }} />
                    <span>{classItem.schedule}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Clock style={{ width: '1rem', height: '1rem' }} />
                    <span>{classItem.time}</span>
                  </div>
                </div>
              </div>

              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                marginBottom: '1rem',
                overflow: 'hidden'
              }}>
                <MapPin style={{ 
                  width: '1rem', 
                  height: '1rem', 
                  color: '#6b7280',
                  flexShrink: 0
                }} />
                <span style={{ 
                  fontSize: '0.875rem', 
                  color: '#4b5563',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>
                  {classItem.location}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', marginLeft: '-0.5rem' }}>
                    {classItem.students.slice(0, 4).map((student, idx) => (
                      <div
                        key={idx}
                        style={{ 
                          width: '2rem', 
                          height: '2rem', 
                          borderRadius: '9999px', 
                          overflow: 'hidden', 
                          border: '2px solid white', 
                          marginLeft: '-0.5rem' 
                        }}
                      >
                        <img
                          src={student.avatar || "/placeholder.svg"}
                          alt={student.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                    ))}
                    {classItem.enrolled > 4 && (
                      <div style={{ 
                        width: '2rem', 
                        height: '2rem', 
                        borderRadius: '9999px', 
                        backgroundColor: '#e5e7eb', 
                        border: '2px solid white', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        marginLeft: '-0.5rem' 
                      }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: '600', color: '#4b5563' }}>
                          +{classItem.enrolled - 4}
                        </span>
                      </div>
                    )}
                  </div>
                  <span style={{ fontSize: '0.875rem', color: '#4b5563', marginLeft: '0.5rem' }}>
                    {classItem.enrolled} students
                  </span>
                </div>
                <button 
                  style={{
                    backgroundColor: 'black',
                    color: '#D7EE34',
                    borderRadius: '0.75rem',
                    padding: '0.5rem 1.5rem',
                    fontWeight: '500',
                    marginTop: '0.5rem',
                    width: '100%'
                  }}
                  onClick={() => handleManageClick(classItem.id)}
                >
                  Manage Class
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Action Button */}
      <div style={{ 
        position: 'fixed', 
        bottom: '6rem', 
        right: '1rem', 
        transform: 'scale(1)',
        zIndex: 40
      }}>
        <button
          style={{
            width: '3.5rem',
            height: '3.5rem',
            borderRadius: '9999px',
            backgroundColor: '#D7EE34',
            color: 'black',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            border: 'none',
            cursor: 'pointer'
          }}
          onClick={() => setIsCreateClassOpen(true)}
        >
          <Plus style={{ width: '1.5rem', height: '1.5rem' }} />
        </button>
      </div>

      {/* Create Class Dialog */}
      {isCreateClassOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000, // Higher z-index to ensure it appears above everything
          padding: isMobile ? '1rem' : '0'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            width: '100%',
            maxWidth: '42rem',
            maxHeight: '90vh',
            overflowY: 'auto',
            margin: isMobile ? 'auto' : '0'
          }}>
            <div style={{ 
              padding: '1.5rem',
              position: 'sticky',
              top: 0,
              backgroundColor: 'white',
              borderBottom: '1px solid #e5e7eb',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              zIndex: 10
            }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Create New Class</h2>
              <button 
                onClick={() => setIsCreateClassOpen(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                <X style={{ width: '1.25rem', height: '1.25rem' }} />
              </button>
            </div>
            
            <div style={{ padding: '0 1.5rem 1.5rem', display: 'grid', gap: '1rem' }}>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', 
                gap: '1rem' 
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Class Title</label>
                  <input
                    type="text"
                    placeholder="e.g., Football Fundamentals"
                    value={newClass.title}
                    onChange={(e) => setNewClass({...newClass, title: e.target.value})}
                    style={{
                      padding: '0.5rem',
                      borderRadius: '0.375rem',
                      border: '1px solid #e5e7eb',
                      outline: 'none'
                    }}
                  />
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Sport</label>
                  <input
                    type="text"
                    placeholder="e.g., Football, Tennis, Basketball"
                    value={newClass.sport}
                    onChange={(e) => setNewClass({...newClass, sport: e.target.value})}
                    style={{
                      padding: '0.5rem',
                      borderRadius: '0.375rem',
                      border: '1px solid #e5e7eb',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', 
                gap: '1rem' 
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Skill Level</label>
                  <select
                    value={newClass.level}
                    onChange={(e) => setNewClass({...newClass, level: e.target.value})}
                    style={{
                      padding: '0.5rem',
                      borderRadius: '0.375rem',
                      border: '1px solid #e5e7eb',
                      outline: 'none'
                    }}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Max Students</label>
                  <input
                    type="number"
                    min="1"
                    value={newClass.maxStudents}
                    onChange={(e) => setNewClass({...newClass, maxStudents: parseInt(e.target.value) || 0})}
                    style={{
                      padding: '0.5rem',
                      borderRadius: '0.375rem',
                      border: '1px solid #e5e7eb',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', 
                gap: '1rem' 
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Schedule</label>
                  <input
                    type="text"
                    placeholder="e.g., Mon, Wed, Fri"
                    value={newClass.schedule}
                    onChange={(e) => setNewClass({...newClass, schedule: e.target.value})}
                    style={{
                      padding: '0.5rem',
                      borderRadius: '0.375rem',
                      border: '1px solid #e5e7eb',
                      outline: 'none'
                    }}
                  />
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Time</label>
                  <input
                    type="text"
                    placeholder="e.g., 6:00 PM - 7:30 PM"
                    value={newClass.time}
                    onChange={(e) => setNewClass({...newClass, time: e.target.value})}
                    style={{
                      padding: '0.5rem',
                      borderRadius: '0.375rem',
                      border: '1px solid #e5e7eb',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Location</label>
                <input
                  type="text"
                  placeholder="e.g., Victory Sports Complex"
                  value={newClass.location}
                  onChange={(e) => setNewClass({...newClass, location: e.target.value})}
                  style={{
                    padding: '0.5rem',
                    borderRadius: '0.375rem',
                    border: '1px solid #e5e7eb',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Image URL (optional)</label>
                <input
                  type="text"
                  placeholder="https://example.com/image.jpg"
                  value={newClass.image}
                  onChange={(e) => setNewClass({...newClass, image: e.target.value})}
                  style={{
                    padding: '0.5rem',
                    borderRadius: '0.375rem',
                    border: '1px solid #e5e7eb',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Description</label>
                <textarea
                  placeholder="Describe your class..."
                  value={newClass.description}
                  onChange={(e) => setNewClass({...newClass, description: e.target.value})}
                  rows={4}
                  style={{
                    padding: '0.5rem',
                    borderRadius: '0.375rem',
                    border: '1px solid #e5e7eb',
                    outline: 'none'
                  }}
                />
              </div>
            </div>

            <div style={{ 
              display: 'flex', 
              justifyContent: 'flex-end', 
              gap: '0.5rem', 
              marginTop: '1rem', 
              padding: '1.5rem', 
              borderTop: '1px solid #e5e7eb',
              position: 'sticky',
              bottom: 0,
              backgroundColor: 'white',
              zIndex: 10
            }}>
              <button 
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '0.375rem',
                  border: '1px solid #e5e7eb',
                  backgroundColor: 'transparent',
                  fontWeight: '500'
                }}
                onClick={() => setIsCreateClassOpen(false)}
              >
                Cancel
              </button>
              <button 
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '0.75rem',
                  backgroundColor: '#D7EE34',
                  color: 'black',
                  fontWeight: '500'
                }}
                onClick={handleCreateClass}
              >
                Create Class
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Success Dialog */}
      {showCreateSuccess && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: isMobile ? '1rem' : '0'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            width: '100%',
            maxWidth: '24rem',
            padding: '1.5rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '3rem', width: '3rem', borderRadius: '9999px', backgroundColor: '#d1fae5', margin: '0 auto' }}>
              <Check style={{ height: '1.5rem', width: '1.5rem', color: '#059669' }} />
            </div>
            <h3 style={{ textAlign: 'center', marginTop: '0.75rem', fontSize: '1.125rem', fontWeight: '600' }}>Class Created!</h3>
            <p style={{ textAlign: 'center', color: '#6b7280', marginTop: '0.5rem' }}>
              Your new class has been successfully created.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
              <button 
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '0.375rem',
                  backgroundColor: 'black',
                  color: 'white',
                  fontWeight: '500'
                }}
                onClick={() => setShowCreateSuccess(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manage Class Dialog */}
      {managedClassId !== null && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: isMobile ? '1rem' : '0'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            width: '100%',
            maxWidth: '42rem',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <div style={{ 
              padding: '1.5rem',
              position: 'sticky',
              top: 0,
              backgroundColor: 'white',
              borderBottom: '1px solid #e5e7eb',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              zIndex: 10
            }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Manage Class</h2>
              <button 
                onClick={() => setManagedClassId(null)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                <X style={{ width: '1.25rem', height: '1.25rem' }} />
              </button>
            </div>
            
            <div style={{ padding: '0 1.5rem 1.5rem', display: 'grid', gap: '1rem' }}>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', 
                gap: '1rem' 
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Class Title</label>
                  <input
                    type="text"
                    name="title"
                    value={classForm.title}
                    onChange={handleClassFormChange}
                    style={{
                      padding: '0.5rem',
                      borderRadius: '0.375rem',
                      border: '1px solid #e5e7eb',
                      outline: 'none'
                    }}
                  />
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Max Students</label>
                  <input
                    type="number"
                    name="maxStudents"
                    min="1"
                    value={classForm.maxStudents}
                    onChange={handleClassFormChange}
                    style={{
                      padding: '0.5rem',
                      borderRadius: '0.375rem',
                      border: '1px solid #e5e7eb',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', 
                gap: '1rem' 
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Schedule</label>
                  <input
                    type="text"
                    name="schedule"
                    value={classForm.schedule}
                    onChange={handleClassFormChange}
                    style={{
                      padding: '0.5rem',
                      borderRadius: '0.375rem',
                      border: '1px solid #e5e7eb',
                      outline: 'none'
                    }}
                  />
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Time</label>
                  <input
                    type="text"
                    name="time"
                    value={classForm.time}
                    onChange={handleClassFormChange}
                    style={{
                      padding: '0.5rem',
                      borderRadius: '0.375rem',
                      border: '1px solid #e5e7eb',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Location</label>
                <input
                  type="text"
                  name="location"
                  value={classForm.location}
                  onChange={handleClassFormChange}
                  style={{
                    padding: '0.5rem',
                    borderRadius: '0.375rem',
                    border: '1px solid #e5e7eb',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Student List Section */}
              {managedClass && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Students</label>
                  <div style={{ border: '1px solid #e5e7eb', borderRadius: '0.5rem', padding: '1rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '1rem' }}>
                      {managedClass.students.map((student, index) => (
                        <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '9999px', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
                            <img
                              src={student.avatar || "/placeholder.svg"}
                              alt={student.name}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                          </div>
                          <span style={{ fontWeight: '500' }}>{student.name}</span>
                        </div>
                      ))}
                      {managedClass.enrolled > managedClass.students.length && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#6b7280' }}>
                          <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '9999px', backgroundColor: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ fontSize: '0.75rem' }}>+{managedClass.enrolled - managedClass.students.length}</span>
                          </div>
                          <span>more students</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: '500' }}>Notes</label>
                <textarea
                  name="notes"
                  value={classForm.notes}
                  onChange={handleClassFormChange}
                  rows={4}
                  placeholder="Add any updates or notes for students..."
                  style={{
                    padding: '0.5rem',
                    borderRadius: '0.375rem',
                    border: '1px solid #e5e7eb',
                    outline: 'none'
                  }}
                />
              </div>
            </div>

            <div style={{ 
              display: 'flex', 
              justifyContent: 'flex-end', 
              gap: '0.5rem', 
              marginTop: '1rem', 
              padding: '1.5rem', 
              borderTop: '1px solid #e5e7eb',
              position: 'sticky',
              bottom: 0,
              backgroundColor: 'white',
              zIndex: 10
            }}>
              <button 
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '0.375rem',
                  border: '1px solid #e5e7eb',
                  backgroundColor: 'transparent',
                  fontWeight: '500'
                }}
                onClick={() => setManagedClassId(null)}
              >
                Cancel
              </button>
              <button 
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '0.75rem',
                  backgroundColor: '#D7EE34',
                  color: 'black',
                  fontWeight: '500'
                }}
                onClick={handleClassFormSubmit}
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
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: isMobile ? '1rem' : '0'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            width: '100%',
            maxWidth: '24rem',
            padding: '1.5rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '3rem', width: '3rem', borderRadius: '9999px', backgroundColor: '#d1fae5', margin: '0 auto' }}>
              <Check style={{ height: '1.5rem', width: '1.5rem', color: '#059669' }} />
            </div>
            <h3 style={{ textAlign: 'center', marginTop: '0.75rem', fontSize: '1.125rem', fontWeight: '600' }}>Class Updated!</h3>
            <p style={{ textAlign: 'center', color: '#6b7280', marginTop: '0.5rem' }}>
              Your class details have been successfully updated.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
              <button 
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '0.375rem',
                  backgroundColor: 'black',
                  color: 'white',
                  fontWeight: '500'
                }}
                onClick={() => setShowManageSuccess(false)}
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

export default ClassesTraining;