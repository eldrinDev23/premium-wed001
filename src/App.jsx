import { useState, useEffect } from "react";
import weddingData from "./data/weddingData.js";
import InvitationCover from "./components/InvitationCover.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Countdown from "./components/Countdown.jsx";
import Couple from "./components/Couple.jsx";
import Story from "./components/Story.jsx";
import Events from "./components/Events.jsx";
import Rsvp from "./components/Rsvp.jsx";
import Wishes from "./components/Wishes.jsx";
import Footer from "./components/Footer.jsx";
import MusicPlayer from "./components/MusicPlayer.jsx";
import { triggerPartyPopper } from "./utils/confetti.js";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [musicRequested, setMusicRequested] = useState(false);
  const activeData = weddingData;

  useEffect(() => {
    document.title = weddingData.meta.title;
    const description = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (description) description.content = weddingData.meta.description;
    if (ogTitle) ogTitle.content = weddingData.meta.title;
    if (ogDescription) ogDescription.content = weddingData.meta.description;
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    if (!isOpen) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    const timer = setTimeout(() => {
      document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    }, 150);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [isOpen]);

  // Lock body scroll when cover is showing
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setMusicRequested(true);
    setTimeout(() => {
      triggerPartyPopper();
    }, 350);
  };

  return (
    <div className="app-shell" data-wedding-theme={activeData.theme}>
      {!isOpen && (
        <InvitationCover
          data={activeData}
          onOpen={handleOpenInvitation}
        />
      )}

      {/* Floating Background Music Player */}
      <MusicPlayer isAutoPlayRequested={musicRequested} />

      {isOpen && (
        <>
          <Header data={activeData} />
          <main>
            <Hero data={activeData} />
            <Countdown data={activeData} />
            <Couple data={activeData} />
            <Story data={activeData} />
            <Events data={activeData} />
            {/* <Rsvp data={activeData} />
            <Wishes data={activeData} /> */}
          </main>
          <Footer data={activeData} />
        </>
      )}
    </div>
  );
}

export default App;
