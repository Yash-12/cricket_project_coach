import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate

const SplashScreen = () => {
  const navigate = useNavigate(); // Initialize navigate function

  // Function to handle navigation to registration
  const handleComplete = () => {
    navigate('/register');
  };

  // Set up the automatic navigation after 30 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      handleComplete();
    }, 30000); // 30 seconds in milliseconds

    // Clean up the timer if the component unmounts
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        minHeight: "100vh",
        backgroundColor: "white",
        display: "flex",
        flexDirection: "column"
      }}
    >
      {/* Hero Image */}
      <div style={{
        flex: 1,
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, transparent, transparent, rgba(255,255,255,0.9))",
          zIndex: 10
        }} />
        <div style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/placeholder.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundColor: "#e5e7eb" // fallback
        }} />

        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          style={{
            position: "absolute",
            top: "4rem",
            left: "1.5rem",
            zIndex: 20
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{
              width: "2.5rem",
              height: "2.5rem",
              backgroundColor: "black",
              borderRadius: "0.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Play style={{ width: "1.5rem", height: "1.5rem", color: "white", fill: "white" }} />
            </div>
            <span style={{
              fontSize: "1.5rem",
              fontWeight: "bold",
              color: "black"
            }}>DexPlay</span>
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        style={{
          padding: "2rem 1.5rem 3rem 1.5rem",
          backgroundColor: "white",
          position: "relative",
          zIndex: 20
        }}
      >
        <h1 style={{
          fontSize: "2.25rem",
          fontWeight: "bold",
          color: "#111827",
          marginBottom: "1rem",
          lineHeight: "1.25"
        }}>Connect. Play. Excel.</h1>
        <p style={{
          fontSize: "1.125rem",
          color: "#4b5563",
          marginBottom: "2rem",
          lineHeight: "1.75"
        }}>
          Professional sports matchmaking platform for athletes and enthusiasts.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <button
            onClick={handleComplete}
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
              justifyContent: "center"
            }}
          >
            Get Started
            <ArrowRight style={{ width: "1.25rem", height: "1.25rem", marginLeft: "0.5rem" }} />
          </button>

          <button
            style={{
              width: "100%",
              height: "3.5rem",
              border: "2px solid #e5e7eb",
              color: "#374151",
              fontWeight: 600,
              borderRadius: "0.75rem",
              fontSize: "1.125rem",
              backgroundColor: "transparent"
            }}
          >
            Sign In
          </button>
        </div>

        {/* Progress indicator - shows 30 second countdown */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 30, ease: "linear" }}
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            height: "0.25rem",
            backgroundColor: "black"
          }}
        />
      </motion.div>
    </motion.div>
  );
};

export default SplashScreen;