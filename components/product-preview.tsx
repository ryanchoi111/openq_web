import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  MailIcon,
} from "@/components/icons";

const requests = [
  {
    initials: "AM",
    color: "violet",
    name: "Alex Morgan",
    property: "241 West 21st St · Apt 4B",
    time: "4m",
    status: "New",
  },
  {
    initials: "JL",
    color: "green",
    name: "Jordan Lee",
    property: "88 Franklin St · Apt 7A",
    time: "18m",
    status: "Tour set",
  },
  {
    initials: "SK",
    color: "orange",
    name: "Sam Kim",
    property: "109 N 8th St · Apt 2C",
    time: "1h",
    status: "Applied",
  },
];

export function ProductPreview() {
  return (
    <div className="product-preview" aria-label="OpenQ product preview">
      <div className="preview-glow" />
      <div className="dashboard">
        <aside className="dashboard-sidebar">
          <div className="mini-brand">
            <span className="logo-mark small">
              <span />
            </span>
            <strong>OpenQ</strong>
          </div>
          <nav aria-label="Product preview navigation">
            <span className="active">
              <MailIcon /> Inquiries <b>8</b>
            </span>
            <span>
              <CalendarIcon /> Calendar
            </span>
            <span>
              <ClockIcon /> Tours
            </span>
            <span>
              <CheckIcon /> Applications
            </span>
          </nav>
          <div className="sidebar-profile">
            <span>RS</span>
            <div>
              <b>Riley Stone</b>
              <small>Agent</small>
            </div>
          </div>
        </aside>

        <div className="dashboard-main">
          <header>
            <div>
              <small>MONDAY, JUNE 15</small>
              <h3>Good morning, Riley</h3>
            </div>
            <button type="button" tabIndex={-1}>
              + Add property
            </button>
          </header>

          <div className="metric-row">
            <div>
              <small>NEW INQUIRIES</small>
              <strong>8</strong>
              <span className="up">+24%</span>
            </div>
            <div>
              <small>TOURS THIS WEEK</small>
              <strong>12</strong>
              <span>4 today</span>
            </div>
            <div>
              <small>APPLICATIONS</small>
              <strong>5</strong>
              <span>2 pending</span>
            </div>
          </div>

          <div className="dashboard-grid">
            <section className="inquiry-list">
              <div className="panel-title">
                <div>
                  <h4>Recent inquiries</h4>
                  <p>Organized automatically from your inbox</p>
                </div>
                <button type="button" tabIndex={-1}>
                  View all
                </button>
              </div>
              {requests.map((request) => (
                <div className="request-row" key={request.name}>
                  <span className={`avatar ${request.color}`}>
                    {request.initials}
                  </span>
                  <div className="request-person">
                    <b>{request.name}</b>
                    <small>{request.property}</small>
                  </div>
                  <span className={`request-status ${request.status.toLowerCase().replace(" ", "-")}`}>
                    {request.status}
                  </span>
                  <time>{request.time}</time>
                </div>
              ))}
            </section>

            <section className="day-panel">
              <div className="panel-title">
                <div>
                  <h4>Today</h4>
                  <p>4 scheduled tours</p>
                </div>
              </div>
              <div className="tour-item">
                <time>10:30</time>
                <span />
                <div>
                  <b>Alex Morgan</b>
                  <small>241 W 21st St</small>
                </div>
              </div>
              <div className="tour-item">
                <time>12:00</time>
                <span />
                <div>
                  <b>Maya Chen</b>
                  <small>88 Franklin St</small>
                </div>
              </div>
              <div className="tour-item muted">
                <time>2:30</time>
                <span />
                <div>
                  <b>Chris Park</b>
                  <small>109 N 8th St</small>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <div className="floating-card inbox-card">
        <span className="floating-icon">
          <MailIcon />
        </span>
        <div>
          <small>NEW INQUIRY</small>
          <b>Zillow lead captured</b>
          <span>Just now</span>
        </div>
        <CheckIcon className="floating-check" />
      </div>

      <div className="floating-card tour-card">
        <span className="calendar-date">
          <small>JUN</small>
          <b>18</b>
        </span>
        <div>
          <small>TOUR CONFIRMED</small>
          <b>241 West 21st St</b>
          <span>Wed · 10:30 AM</span>
        </div>
      </div>
    </div>
  );
}
