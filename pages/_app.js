import { useState, useEffect } from "react";
import "../styles/globals.css";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

// App wraps every page. The NavBar and Footer show on all pages.
export default function App({ Component, pageProps }) {
  // The list of deadlines is kept here, so every page can use it
  const [deadlines, setDeadlines] = useState([]);
  // The free hours the student has each week
  const [freeHours, setFreeHours] = useState(10);
  // This tells us when the saved data has finished loading
  const [loaded, setLoaded] = useState(false);
  // The theme can be "light" or "dark"
  const [theme, setTheme] = useState("light");

  // Load the saved data one time, when the app starts
  useEffect(() => {
    const savedDeadlines = localStorage.getItem("deadlines");
    const savedFreeHours = localStorage.getItem("freeHours");
    const savedTheme = localStorage.getItem("theme");
    if (savedDeadlines) {
      setDeadlines(JSON.parse(savedDeadlines));
    }
    if (savedFreeHours) {
      setFreeHours(Number(savedFreeHours));
    }
    if (savedTheme) {
      setTheme(savedTheme);
    }
    setLoaded(true);
  }, []);

  // Save the data every time it changes (only after loading is done)
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem("deadlines", JSON.stringify(deadlines));
    localStorage.setItem("freeHours", String(freeHours));
    localStorage.setItem("theme", theme);
  }, [deadlines, freeHours, theme, loaded]);

  // Put the theme name on the body, so the whole page changes color
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <>
      <NavBar theme={theme} setTheme={setTheme} />
      <main className="page">
        {/* We send the state to each page as props */}
        <Component
          {...pageProps}
          deadlines={deadlines}
          setDeadlines={setDeadlines}
          freeHours={freeHours}
          setFreeHours={setFreeHours}
        />
      </main>
      <Footer />
    </>
  );
}
