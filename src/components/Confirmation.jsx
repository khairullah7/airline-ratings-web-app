function Confirmation() {
    return (
      <main>
        <section className="confirmation-message">
          <h2>Thank you for submitting your review!</h2>
          <p>Your feedback has been recorded successfully.</p>
          <a href="/upload">
            <button className="submit-another">Submit Another Review</button>
          </a>
        </section>
      </main>
    );
  }
  
  export default Confirmation;
  