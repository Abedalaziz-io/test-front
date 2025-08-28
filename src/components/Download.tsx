import mockupPhone from "../assets/images/Mockup.png";
import AppleIcon from "../assets/icons/apple-white.png";
import GoogleplayIcon from "../assets/icons/googleplay-icon.svg";
import "../styles/Download.css";

export function Download() {
  return (
    <section id="download-section" className="download-section">
      <div className="download-container">
        <img id="mockup-phone" src={mockupPhone} alt="Mockup Phone" />

        <div className="download-card">
          <span className="small-text">Download Now!</span>
          <span className="title">Download our mobile application.</span>
          <span className="desc">
            Download our mobile app for IOS &amp; Android to manage your
            online money.
          </span>

          <div className="buttons">
            <a href="https://play.google.com/store/apps/details?id=com.kensoftware.playsonic" className="button google">
              <img src={GoogleplayIcon} alt="Google Play" className="icon" />
              <span>Get it on <br/>Google Play</span>
            </a>

            {/* App Store */}
            <a href="https://apps.apple.com/ca/app/playsonic/id6677030736" className="button apple">
              <img src={AppleIcon} alt="App Store" className="icon" />
              <span>Download from<br /> App Store</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
