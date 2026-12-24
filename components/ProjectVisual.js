export default function ProjectVisual({ type = "retail" }) {
  return (
    <div className={`project-visual project-visual-${type}`}>
      <div className="mock-browser">
        <div className="mock-browser-top">
          <div className="mock-dots"><i /><i /><i /></div>
          <span>tokofile / product</span>
        </div>

        {type === "retail" && (
          <div className="mock-dashboard">
            <aside>
              <b>TOKOPRO</b>
              <span>Overview</span><span>Sales</span><span>Inventory</span><span>Reports</span>
            </aside>
            <main>
              <div className="mock-heading-row"><h4>Daily overview</h4><em>LIVE</em></div>
              <div className="mock-stats">
                <div><small>Revenue</small><strong>24.8M</strong></div>
                <div><small>Orders</small><strong>1,248</strong></div>
                <div><small>Margin</small><strong>31.4%</strong></div>
              </div>
              <div className="mock-chart"><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </main>
          </div>
        )}

        {type === "education" && (
          <div className="mock-education">
            <div className="exam-sidebar">
              <b>NEONUJI</b>
              <div className="exam-progress"><i /></div>
              <small>Question 18 / 40</small>
            </div>
            <div className="exam-card">
              <span>MATHEMATICS · QUESTION 18</span>
              <h4>Which expression is equivalent to the equation shown?</h4>
              <div className="answers"><i /><i /><i /><i /></div>
              <button>Next question →</button>
            </div>
          </div>
        )}

        {type === "automotive" && (
          <div className="mock-automotive">
            <div className="booking-hero">
              <span>SERVICE BOOKING</span>
              <h4>Your workshop,<br />without the wait.</h4>
              <button>Book service</button>
            </div>
            <div className="booking-phone">
              <div className="phone-notch" />
              <small>Today</small>
              <strong>09:30</strong>
              <p>General service</p>
              <i />
              <p>Technician assigned</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
