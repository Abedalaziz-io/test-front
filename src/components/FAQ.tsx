import "../styles/FAQ.css";

export function FAQ() {
  return (
    <>
      <h1 id="faq">FAQs</h1>
      <div className="toggle-container">
        <input type="radio" id="players" name="toggle" checked />
        <label htmlFor="players" className="toggle-option">
          For Players
        </label>

        <input type="radio" id="clubs" name="toggle" />
        <label htmlFor="clubs" className="toggle-option">
          For Clubs
        </label>

        <div className="toggle-slider"></div>
      </div>

      <div className="qa-section">
        <div className="qa">
          <p className="question">Q1: Is PlaySonic free?</p>
          <p className="answer">A: Yes. You only pay court rental fees.</p>
        </div>
        <div className="qa">
          <p className="question">Q2: How do I find a match?</p>
          <p className="answer">
            A: Browse games or create your own. You can create a game by booking
            a court and inviting your friends, or make it public for Padel
            players to join with our balanced matchups!
          </p>
        </div>
      </div>
    </>

    /*

// Remember to add this when the typescript files added to make it interactive/responsive
const questions = document.querySelectorAll(".qa");

questions.forEach(qa => {
  qa.addEventListener("click", () => {
    qa.classList.toggle("active");
  });
});

*/
  );
}
