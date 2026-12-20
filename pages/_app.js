import { useState } from "react";
import "../styles/globals.css";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

// App wraps every page. The NavBar and Footer show on all pages.
export default function App({ Component, pageProps }) {
  // The list of deadlines is kept here, so every page can use it
  const [deadlines, setDeadlines] = useState([]);
  // The free hours the student has each week
  const [freeHours, setFreeHours] = useState(10);

  return (
    <>
      <NavBar />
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
