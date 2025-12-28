export default function LandingPage() {
  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--bg)", color: "var(--text-color)" }}
    >
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              background:
                "linear-gradient(135deg, var(--accent), var(--accent-600))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 6px 18px rgba(185,28,28,0.18)",
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <path
                d="M12 2v10l3 3"
                stroke="white"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>HabitFlow</div>
            <div className="muted" style={{ fontSize: 12 }}>
              Health & Habit Tracker
            </div>
          </div>
        </div>
        <nav style={{ display: "flex", gap: "0.75rem" }}>
          <a className="btn btn-ghost" href="#features">
            Features
          </a>
          <a className="btn btn-ghost" href="#pricing">
            Pricing
          </a>
          <a className="btn btn-primary" href="#get-started">
            Get Started
          </a>
        </nav>
      </header>

      <main className="landing-hero">
        <section>
          <div style={{ maxWidth: 680 }}>
            <h1
              style={{
                fontSize: "2.6rem",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              Track habits. Improve health. Feel better.
            </h1>
            <p
              className="muted"
              style={{ marginTop: "0.8rem", fontSize: "1rem" }}
            >
              HabitFlow helps you build consistent healthy habits — sleep,
              water, exercise, and nutrition — with a simple daily routine,
              progress insights, and gentle reminders.
            </p>

            <div className="cta-row">
              <a
                id="get-started"
                className="btn btn-primary"
                href="#signup"
                style={{ padding: "0.75rem 1.15rem" }}
              >
                Start Free
              </a>
              <a className="btn btn-ghost" href="#learn">
                How it works
              </a>
            </div>

            <div className="feature-list" id="features">
              <div className="card">
                <h2 style={{ fontWeight: 700 }}>Daily Routine</h2>
                <p className="muted" style={{ marginTop: "0.5rem" }}>
                  Build a sequence of habits you can follow every day.
                </p>
              </div>
              <div className="card">
                <h2 style={{ fontWeight: 700 }}>Health Insights</h2>
                <p className="muted" style={{ marginTop: "0.5rem" }}>
                  Smart charts show progress and streaks over time.
                </p>
              </div>
              <div className="card">
                <h2 style={{ fontWeight: 700 }}>Reminders</h2>
                <p className="muted" style={{ marginTop: "0.5rem" }}>
                  Gentle nudges to keep you on track without overwhelm.
                </p>
              </div>
              <div className="card">
                <h2 style={{ fontWeight: 700 }}>Privacy-first</h2>
                <p className="muted" style={{ marginTop: "0.5rem" }}>
                  Your data stays with you — export anytime.
                </p>
              </div>
            </div>
          </div>
        </section>

        <aside>
          <div className="card" style={{ width: "100%", height: "100%" }}>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>Today</div>
                  <div className="muted" style={{ fontSize: 12 }}>
                    You completed 3 of 5 habits
                  </div>
                </div>
                <div
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    padding: "0.35rem 0.6rem",
                    borderRadius: 8,
                    fontSize: 13,
                  }}
                >
                  Streak: <strong style={{ marginLeft: 6 }}>4</strong>
                </div>
              </div>

              <div className="screenshot">
                <div style={{ textAlign: "center" }}>
                  <svg
                    width="90"
                    height="90"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M8 12l2 2 5-6"
                      stroke="var(--accent)"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="muted" style={{ marginTop: 12 }}>
                    Quick glance of your progress
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button className="btn btn-primary" style={{ flex: 1 }}>
                  Add Habit
                </button>
                <button className="btn btn-ghost" style={{ flex: 1 }}>
                  View Stats
                </button>
              </div>
            </div>
          </div>
        </aside>
      </main>

      <footer
        style={{
          maxWidth: 1100,
          margin: "2.25rem auto 4rem",
          padding: "0 1rem",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div className="muted">
            © {new Date().getFullYear()} HabitFlow — Built for your wellbeing
          </div>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <a className="muted" href="#privacy">
              Privacy
            </a>
            <a className="muted" href="#terms">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
