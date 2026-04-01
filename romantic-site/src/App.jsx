import React, { useState } from "react";
import bg from "./assets/bg.jpg";
import bg2 from "./assets/bg2.jpg";

function App() {
  const [yesClicked, setYesClicked] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const moveNoButton = () => {
    const randomX = Math.floor(Math.random() * 300) - 150;
    const randomY = Math.floor(Math.random() * 300) - 150;

    setNoPosition({
      x: randomX,
      y: randomY,
    });
  };

  // 🔥 Detect cursor near button
  const handleMouseMove = (e) => {
    const button = document.getElementById("no-btn");
    if (!button) return;

    const rect = button.getBoundingClientRect();

    const distanceX = Math.abs(e.clientX - (rect.left + rect.width / 2));
    const distanceY = Math.abs(e.clientY - (rect.top + rect.height / 2));

    // If cursor comes close → move button
    if (distanceX < 100 && distanceY < 60) {
      moveNoButton();
    }
  };

  const styles = {
    main: {
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${
        yesClicked ? bg2 : bg
      })`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      transition: "all 0.8s ease",
      fontFamily: "Arial, sans-serif",
    },

    card: {
      background: "rgba(255, 255, 255, 0.15)",
      backdropFilter: "blur(20px)",
      borderRadius: "24px",
      padding: "50px 40px",
      textAlign: "center",
      boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
      border: "1px solid rgba(255,255,255,0.2)",
      width: "380px",
      color: "white",
      position: "relative",
    },

    title: {
      fontSize: "32px",
      fontWeight: "600",
      marginBottom: "10px",
    },

    text: {
      marginBottom: "30px",
      fontSize: "18px",
      opacity: 0.9,
    },

    yesBtn: {
      padding: "12px 26px",
      background: "linear-gradient(135deg, #34d058, #28a745)",
      color: "white",
      border: "none",
      borderRadius: "999px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "500",
      boxShadow: "0 5px 15px rgba(40,167,69,0.4)",
    },

    noBtn: {
      padding: "12px 26px",
      background: "linear-gradient(135deg, #ff4d6d, #dc3545)",
      color: "white",
      border: "none",
      borderRadius: "999px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "500",
      boxShadow: "0 5px 15px rgba(220,53,69,0.4)",
      position: "absolute",
      bottom: "20px",
      right: "20px",
      transform: `translate(${noPosition.x}px, ${noPosition.y}px)`,
      transition: "transform 0.15s ease",
    },
  };

  return (
    <div style={styles.main} onMouseMove={handleMouseMove}>
      <div style={styles.card}>
        {!yesClicked ? (
          <>
            <h1 style={styles.title}>Hey Bangalan ji ❤️</h1>
            <p style={styles.text}>Can I make a website for you?</p>

            <button
              style={styles.yesBtn}
              onClick={() => setYesClicked(true)}
            >
              Yes ❤️
            </button>

            <button
              id="no-btn"
              style={styles.noBtn}
            >
              No 😜
            </button>
          </>
        ) : (
          <>
            <h1 style={styles.title}>Yayyy!!! ❤️🥰</h1>
            <p style={styles.text}>
              Lets have sexxxx 💖
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default App;