import "../styles/Introduction.css";
import definitionImage from "../assets/images/introductionNew.jpg";

export function Introduction() {
  return (
    <>
      <div className="introduction">
        <h1 id="intro-sentence">
          {" "}
          Connecting Padel Players & Clubs <br />
          With Sonic Matchmaking{" "}
        </h1>

        <h2 id="slogan">
          <mark>
            {" "}
            Playsonic connects players and clubs with seamless booking{" "}
          </mark>
        </h2>
        <div className="intro-buttons">
          <a href="https://chat.whatsapp.com/DXlkLBvu5xK5toIvaQf2KH">
            <button className="join_btn">Join our community</button>
          </a>
          <a href="#download-section">
          <button className="demo_btn">Download Now!</button>
          </a>
        </div>
      </div>

      <div className="container">
        <img src={definitionImage} className="left-image" />
        <div className="right-text">

          <strong className="title-intro">What is Playsonic?</strong>
          <p className="description">
            Playsonic is the premier app for racket sport players and clubs
            worldwide. We make it easy to find courts, connect with fellow
            players, and fully enjoy your game.
          </p>
          <p className="sub-description">
            <em>
              It’s where players, clubs, and coaches unite to share the court,
              learn from one another, and celebrate the sport we’re passionate
              about. More than just an app, Playsonic is a vibrant community
              built around the love of playing.
            </em>
          </p>
        </div>
      </div>
    </>
  );
}
