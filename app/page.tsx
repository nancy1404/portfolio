import Link from "next/link";

export default function Home() {
  return (
    <div className="layout-wrapper">
      {/* Background Editorial Guides (Fine lines in margins) */}
      <div className="layout-line layout-line-left"></div>
      <div className="layout-line layout-line-right"></div>

      <div className="container">
        {/* Minimal Navigation Bar */}
        <header className="navbar">
          <div className="nav-brand">
            Nancy Kwak
            <span className="brand-dot"></span>
          </div>
          <nav>
            <ul className="nav-links">
              <li>
                <a href="#about" className="nav-link">
                  About
                </a>
              </li>
              <li>
                <a href="#work" className="nav-link">
                  Work
                </a>
              </li>
              <li>
                <a href="#research" className="nav-link">
                  Research
                </a>
              </li>
              <li>
                <a href="#experience" className="nav-link">
                  Experience
                </a>
              </li>
              <li>
                <a href="#academic-foundation" className="nav-link">
                  Education
                </a>
              </li>
              <li>
                <a href="#notes" className="nav-link">
                  Notes
                </a>
              </li>
              <li>
                <a href="#contact" className="nav-link">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </header>

        <main>
          {/* Asymmetric Hero Section */}
          <section className="hero-layout">
            
            {/* Left Column: Identity, Bio & Academic Context */}
            <div className="hero-left">
              <div className="identity-badge">
                <h1 className="identity-name">Nancy Nakyung Kwak</h1>
                <p className="identity-title">Applied Statistics · Data Science · Research</p>
              </div>

              {/* Hero Academic Context */}
              <div className="hero-education">
                <span className="hero-section-label">EDUCATION</span>
                <h4 className="hero-edu-school">The University of Texas at Austin</h4>
                <p className="hero-edu-degree">B.S. Statistics & Data Science · Expected May 2027</p>
                <p className="hero-edu-details">
                  Economics Minor · Analytics & Business of Sports Minor<br />
                  Programming & Computation Certificate
                </p>
                <div className="hero-edu-link-wrapper">
                  <a href="#academic-foundation" className="hero-edu-link">
                    View coursework &darr;
                  </a>
                </div>
              </div>

              {/* Hero Currently Block */}
              <div className="hero-currently">
                <span className="hero-section-label">CURRENTLY</span>
                <div className="currently-details">
                  <p className="currently-text">
                    Building my research foundation through applied data projects, paper reading, and undergraduate research.
                  </p>
                  <p className="currently-text">
                    This fall, I’m joining Dr. Chen Yu’s Developing Intelligence Lab as a Computational Research Assistant.
                  </p>
                </div>
              </div>

              {/* Hero Contact Block */}
              <div className="hero-contact">
                <span className="hero-section-label">CONTACT</span>
                <div className="hero-contact-metadata">
                  <span className="hero-contact-item">
                    <a href="mailto:nancy.kwak@utexas.edu" className="hero-contact-email-link">
                      nancy.kwak@utexas.edu
                    </a>
                  </span>
                  <span className="hero-contact-separator">&middot;</span>
                  <span className="hero-contact-item">
                    <a href="tel:+15129710929" className="hero-contact-phone-link">
                      +1 (512) 971-0929
                    </a>
                  </span>
                </div>
              </div>
            </div>

            {/* Middle Spacer Column: Vertical Grid Line */}
            <div className="hero-mid"></div>

            {/* Right Column: Statement, SVG Signal Graphic, Secondary Label */}
            <div className="hero-right">
              <div className="statement-container">
                <h2 className="main-statement">
                  Before the outcome<br />
                  becomes obvious.
                </h2>



                {/* Abstract Early Signals SVG Graphic: Uncertainty -> Pattern -> Direction */}
                <div className="signal-graphic-container">
                  <svg
                    className="signal-svg"
                    viewBox="0 0 500 120"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Faint baseline guide */}
                    <line
                      x1="10"
                      y1="60"
                      x2="490"
                      y2="60"
                      stroke="var(--border-light)"
                      strokeWidth="0.75"
                      strokeDasharray="4 6"
                    />

                    {/* Left: Scattered data points representing raw uncertainty */}
                    <g className="uncertainty-group">
                      {/* Raw noisy observations on the left with added outliers for an unresolved feel */}
                      <circle cx="15" cy="35" r="1.25" className="signal-dot-scatter" />
                      <circle cx="20" cy="75" r="1.25" className="signal-dot-scatter" />
                      <circle cx="28" cy="20" r="1.25" className="signal-dot-scatter" />
                      <circle cx="35" cy="95" r="1.25" className="signal-dot-scatter" />
                      <circle cx="42" cy="50" r="1.25" className="signal-dot-scatter" />
                      <circle cx="50" cy="15" r="1.25" className="signal-dot-scatter" />
                      <circle cx="58" cy="85" r="1.25" className="signal-dot-scatter" />
                      <circle cx="65" cy="40" r="1.25" className="signal-dot-scatter" />
                      <circle cx="72" cy="105" r="1.25" className="signal-dot-scatter" />
                      <circle cx="80" cy="25" r="1.25" className="signal-dot-scatter" />
                      <circle cx="88" cy="75" r="1.25" className="signal-dot-scatter" />
                      <circle cx="95" cy="45" r="1.25" className="signal-dot-scatter" />
                      <circle cx="102" cy="95" r="1.25" className="signal-dot-scatter" />
                      <circle cx="110" cy="30" r="1.25" className="signal-dot-scatter" />
                      <circle cx="118" cy="80" r="1.25" className="signal-dot-scatter" />
                      <circle cx="125" cy="55" r="1.25" className="signal-dot-scatter" />
                      <circle cx="132" cy="18" r="1.25" className="signal-dot-scatter" />
                      <circle cx="140" cy="90" r="1.25" className="signal-dot-scatter" />
                      
                      {/* Emerging pattern dots transitioning from noise into structure */}
                      <circle cx="150" cy="32" r="1.75" className="signal-dot" />
                      <circle cx="175" cy="92" r="1.75" className="signal-dot" />
                      <circle cx="205" cy="50" r="1.75" className="signal-dot" />
                      <circle cx="235" cy="32" r="1.75" className="signal-dot" />
                      <circle cx="265" cy="88" r="1.75" className="signal-dot" />
                      <circle cx="295" cy="70" r="1.75" className="signal-dot" />
                      <circle cx="330" cy="55" r="1.75" className="signal-dot" />
                      <circle cx="360" cy="66" r="1.75" className="signal-dot" />
                    </g>

                    {/* Middle: Emerging Trend Pattern (dashed) */}
                    <path
                      d="M 120 60 C 145 10, 175 110, 205 50 C 235 5, 265 115, 295 70 C 320 35, 350 85, 380 65"
                      className="signal-line signal-line-dashed"
                    />

                    {/* Right: Resolved Trend Direction (solid line - high contrast) */}
                    <path
                      d="M 380 65 C 410 45, 440 60, 475 60"
                      className="signal-line signal-line-solid"
                    />

                    {/* Right: Usable Evidence points directly aligning along the solid path */}
                    <circle cx="400" cy="53" r="2.25" className="signal-dot-evidence" />
                    <circle cx="425" cy="55" r="2.25" className="signal-dot-evidence" />
                    <circle cx="450" cy="58" r="2.25" className="signal-dot-evidence" />

                    {/* Right: Restrained decision/endpoint marker in rust */}
                    <circle
                      cx="475"
                      cy="60"
                      r="4.5"
                      fill="var(--accent-rust)"
                      className="signal-dot-rust-inner"
                    />
                    <circle
                      cx="475"
                      cy="60"
                      r="11"
                      stroke="var(--accent-rust)"
                      strokeWidth="0.75"
                      className="signal-dot-rust-outer"
                    />
                  </svg>
                </div>

                <div className="secondary-labels">
                  Real world data. Uncertainty. Decisions.
                </div>

                <p className="hero-bio-right">
                  I’m interested in what the data can tell us early, what it cannot, and how we decide what to do next.
                </p>

              </div>
            </div>
          </section>

          {/* Section: How I Think */}
          <section id="about" className="how-i-think-section">
            <div className="think-grid">
              <div className="think-left">
                <div className="think-label">00 / HOW I THINK<span className="section-dot"></span></div>
                <div className="think-personal-note">
                  <div>I want to remain a lifelong student.</div>
                  <div style={{ marginTop: '0.45rem' }}>
                    Learning something new is still one of the most satisfying parts of how I work and live.
                  </div>
                </div>
              </div>
              <div className="think-content">
                <h2 className="think-title">A little more about how I think</h2>
                <div className="think-body">
                  <p className="think-lead">
                    I’m drawn to problems where the outcome is not obvious yet. Across the different domains I’ve explored, I keep coming back to similar questions: what signals matter early, what remains uncertain, and how those signals should influence the decisions that follow.
                  </p>
                  <p>
                    That interest is ultimately about people. Whether I’m looking at player development, equipment failure, or another real-world system, I care about what happens behind the numbers: timing, context, limitations, and the consequences of acting too early, too late, or with too much confidence.
                  </p>
                  <p>
                    I’m still exploring where I want to go deeper, and I want that direction to emerge from doing the work: reading closely, building carefully, and learning from people who know these problems well.
                  </p>
                </div>

              </div>
            </div>
          </section>




          {/* Section: Selected Work */}
          <section id="work" className="section-selected-work">
            
            {/* Section Introduction */}
            <div className="work-intro-grid">
              <div className="work-intro-num">01 / SELECTED WORK<span className="section-dot"></span></div>
              <div className="work-intro-content">
                <h2 className="work-section-title">Selected Work</h2>
                <p className="work-section-desc">
                  Four projects across space weather, energy, sports, and platform analytics. Different domains, similar questions about signals, uncertainty, and what the evidence can actually support.
                </p>
              </div>
            </div>

            {/* 50/50 Two-Column Row for Projects 1 & 2 */}
            <div className="projects-featured-row">
              {/* Left Column: Geomagnetic Storm Prediction */}
              <div className="featured-col">
                <span className="project-framing">Finding useful signals before severe space weather arrives</span>
                <h3 className="project-title">Geomagnetic Storm Prediction</h3>
                <div className="project-meta">Space Weather · Rare Event Prediction · AI4ALL Ignite</div>
                <div className="project-evidence-line"><span className="evidence-highlight">87,649</span> observations &middot; <span className="evidence-highlight">58</span> variables &middot; <span className="evidence-highlight">1.83%</span> storm prevalence</div>
                
                <div className="project-body">
                  <p>
                    Using 87,649 three-hour observations spanning 1995–2024, our six-person AI4ALL Ignite Technology & Engineering team merged four Hugging Face space-weather datasets by time bin into a unified 58-variable modeling dataset. We framed the task as three-hour-ahead rare-event classification and compared XGBoost, LSTM, and TCN models using chronological validation and rare-event metrics rather than accuracy alone.
                  </p>
                  <p>
                    The most interesting part was not simply choosing a “best” model. The three approaches surfaced different precision–recall tradeoffs, and with storm prevalence at only 1.83%, threshold choice, temporal bias, and the cost of false alarms versus missed events became part of the evaluation problem itself.
                  </p>
                </div>
                
                <div className="project-worked-on">
                  <span className="worked-on-label">What I worked on:</span>
                  <span className="worked-on-items">Data integration · temporal feature engineering · chronological validation · rare-event classification · threshold-aware evaluation · model comparison · Streamlit deployment</span>
                </div>

                {/* Compact Visual & Stacked Links side-by-side row */}
                <div className="project-bottom-row-layout">
                  <div className="project-bottom-visual">
                    <div className="analytical-motif space-weather-motif motif-accent">
                      <svg viewBox="0 0 320 130" fill="none" xmlns="http://www.w3.org/2000/svg" className="motif-svg-full">
                        <line x1="20" y1="80" x2="300" y2="80" stroke="var(--border-light)" strokeWidth="0.75" strokeDasharray="3 3" />
                        <line x1="20" y1="30" x2="300" y2="30" stroke="var(--border-light)" strokeWidth="0.5" />
                        <line x1="20" y1="115" x2="300" y2="115" stroke="var(--border-light)" strokeWidth="0.5" />
                        
                        {/* Storm threshold warning zone */}
                        <rect x="180" y="30" width="120" height="85" fill="rgba(184, 90, 62, 0.05)" />
                        <line x1="180" y1="15" x2="180" y2="115" stroke="var(--accent-rust)" strokeWidth="1.25" strokeDasharray="3 3" style={{ opacity: 0.8 }} />
                        
                        {/* Time-series index curve (Explicit Q points to prevent clipping) */}
                        <path d="M 20 75 Q 50 65 80 80 Q 110 95 140 75 Q 170 55 180 95 Q 190 120 205 75 Q 220 30 235 45 Q 250 60 270 45 L 300 48" stroke="var(--text-color)" strokeWidth="1.5" fill="none" />
                        
                        {/* Threshold alert dot */}
                        <circle cx="180" cy="95" r="3" fill="var(--accent-rust)" />
                        <circle cx="180" cy="95" r="6" stroke="var(--accent-rust)" strokeWidth="0.5" style={{ opacity: 0.45 }} />
                        
                        <text x="25" y="24" className="motif-text">index</text>
                        <text x="185" y="24" className="motif-text italic" fill="var(--accent-rust)">storm threshold</text>
                      </svg>
                    </div>
                  </div>

                  <div className="project-bottom-links">
                    <a href="https://geomagnetic-storm-predictor-j2aajm6exxcsez34zesctv.streamlit.app/" target="_blank" rel="noopener noreferrer" className="project-link-stacked">
                      Live Demo <span className="arrow">↗</span>
                    </a>
                    <a href="https://github.com/anothergrind/geomagnetic-storm-predictor" target="_blank" rel="noopener noreferrer" className="project-link-stacked">
                      GitHub <span className="arrow">↗</span>
                    </a>
                    <a href="https://canva.link/slide-geomagnetic-storm-predictor" target="_blank" rel="noopener noreferrer" className="project-link-stacked">
                      Presentation <span className="arrow">↗</span>
                    </a>
                    <a href="https://drive.google.com/file/d/1e_nvDoeFjl58OGkezPsYn69WPHeSp0Yo/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="project-link-stacked">
                      Poster <span className="arrow">↗</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Rod Pump Failure Analysis */}
              <div className="featured-col">
                <span className="project-framing">Predicting equipment failure from noisy operational data</span>
                <h3 className="project-title">Rod Pump Failure Analysis</h3>
                <div className="project-meta">ENERGY ANALYTICS · PREDICTIVE MAINTENANCE · CONOCOPHILLIPS</div>
                <div className="project-evidence-line"><span className="evidence-highlight">2,592</span> wells &middot; <span className="evidence-highlight">54</span> features &middot; <span className="evidence-highlight">2,381</span> wells after preprocessing</div>
                
                <div className="project-body">
                  <p>
                    As a student researcher on a ConocoPhillips-connected applied ML project through UT Austin’s Inventors Practicum, I worked with operational, mechanical, and fluid-related data from 2,592 rod-pump wells. Our pipeline addressed missingness, highly skewed variables, outliers, and class imbalance before comparing Random Forest, XGBoost, and ensemble approaches for failure prediction and related operational outcomes.
                  </p>
                  <p>
                    What made the project interesting was that model performance alone was not enough. We used domain-informed feature engineering, SMOTE for underrepresented failure types, and bootstrapping and Monte Carlo resampling to examine how stable the results were across different samples. The analysis also connected pressure, fluid movement, and mechanical stress to failure risk, making the modeling useful for thinking about predictive maintenance rather than classification in isolation.
                  </p>
                </div>
                
                <div className="project-worked-on">
                  <span className="worked-on-label">What I worked on:</span>
                  <span className="worked-on-items">Data cleaning · domain-informed feature engineering · class-imbalance handling · Random Forest / XGBoost · soft-voting ensembles · uncertainty analysis · technical writing</span>
                </div>

                {/* Compact Visual & Stacked Links side-by-side row */}
                <div className="project-bottom-row-layout">
                  <div className="project-bottom-visual">
                    <div className="analytical-motif industrial-motif motif-accent">
                      <svg viewBox="0 0 320 130" fill="none" xmlns="http://www.w3.org/2000/svg" className="motif-svg-full">
                        <line x1="20" y1="30" x2="300" y2="30" stroke="var(--border-light)" strokeWidth="0.5" />
                        <line x1="20" y1="115" x2="300" y2="115" stroke="var(--border-light)" strokeWidth="0.5" />
                        
                        <text x="20" y="36" className="motif-text bold">pressure</text>
                        <text x="20" y="69" className="motif-text bold">fluid</text>
                        <text x="20" y="102" className="motif-text bold">mechanical</text>
                        
                        <path d="M 75 32 C 110 32, 130 68, 155 68" stroke="var(--border-light)" strokeWidth="1.25" fill="none" strokeDasharray="2 2" />
                        <path d="M 55 65 H 155" stroke="var(--border-light)" strokeWidth="1.25" fill="none" strokeDasharray="2 2" />
                        <path d="M 90 98 C 120 98, 140 68, 155 68" stroke="var(--border-light)" strokeWidth="1.25" fill="none" strokeDasharray="2 2" />
                        
                        <line x1="164" y1="68" x2="290" y2="68" stroke="var(--text-color)" strokeWidth="1.5" />
                        
                        <circle cx="160" cy="68" r="4.5" stroke="var(--text-color)" strokeWidth="1.25" fill="var(--bg-color)" />
                        <text x="160" y="55" className="motif-text bold" textAnchor="middle">risk model</text>
                        
                        <line x1="230" y1="15" x2="230" y2="115" stroke="var(--accent-rust)" strokeWidth="1.25" strokeDasharray="3 3" style={{ opacity: 0.8 }} />
                        <text x="300" y="24" className="motif-text italic" fill="var(--accent-rust)" textAnchor="end">maintenance threshold</text>
                        
                        <circle cx="230" cy="68" r="3.5" fill="var(--accent-rust)" />
                        <circle cx="230" cy="68" r="7" stroke="var(--accent-rust)" strokeWidth="0.5" style={{ opacity: 0.45 }} />
                        
                        <text x="290" y="80" className="motif-text" textAnchor="end">decision</text>
                      </svg>
                    </div>
                  </div>

                  <div className="project-bottom-links">
                    <a href="https://github.com/nancy1404/rod-pump-failure" target="_blank" rel="noopener noreferrer" className="project-link-stacked">
                      GitHub <span className="arrow">↗</span>
                    </a>
                    <a href="https://drive.google.com/file/d/1EivGF8VocdXtv_kXd3fMGtbjUYxehliz/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="project-link-stacked">
                      Manuscript <span className="arrow">↗</span>
                    </a>
                    <a href="https://drive.google.com/file/d/1yN8eKwBaVIscRWjkQYD3rDldesF_yX7_/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="project-link-stacked">
                      Presentation <span className="arrow">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Work 03: NPB/KBO -> MLB Hitter Adjustment */}
            {/* 50/50 Two-Column Row for Projects 3 & 4 */}
            <div className="projects-featured-row">
              {/* Left Column: NPB/KBO → MLB Hitter Adjustment */}
              <div className="featured-col">
                <span className="project-framing">What changes when a hitter crosses leagues?</span>
                <h3 className="project-title">NPB/KBO → MLB Hitter Adjustment</h3>
                <div className="project-meta">SPORTS ANALYTICS · CROSS-LEAGUE COMPARISON · STATISTICAL MODELING</div>
                <div className="project-evidence-line"><span className="evidence-highlight">5</span> hitters &middot; <span className="evidence-highlight">4</span> transition stages &middot; mean Year 1 wOBA change: <span className="evidence-highlight">−0.085</span></div>
                
                <div className="project-body">
                  <p>
                    We combined posting-system records with NPB, KBO, and MLB season data, standardized player identities across sources, and reconstructed comparable offensive metrics for five hitters who had a final NPB/KBO season followed by at least three MLB seasons. Using wOBA as the primary outcome, we tracked each player from their final overseas season through MLB Years 1–3 and compared transition-stage patterns with age.
                  </p>
                  <p>
                    The strongest pattern was the initial transition: average wOBA fell from about 0.427 in the final NPB/KBO season to 0.342 in MLB Year 1, a decline of roughly 0.085. A simple stage model suggested continued decline across the four transition stages, while adding age explained little more. With only five hitters, though, the more important result was learning where the evidence stopped: the analysis is descriptive, not causal, and cannot fully separate league adjustment from injuries, player roles, park effects, or other context.
                  </p>
                </div>
                
                <div className="project-worked-on">
                  <span className="worked-on-label">What I worked on:</span>
                  <span className="worked-on-items">Multi-source data integration · name normalization · wOBA construction · longitudinal comparison · linear regression · small-sample interpretation</span>
                </div>

                {/* Compact Visual & Stacked Links side-by-side row */}
                <div className="project-bottom-row-layout">
                  <div className="project-bottom-visual">
                    <div className="analytical-motif baseball-motif motif-accent">
                      <svg viewBox="0 0 320 130" fill="none" xmlns="http://www.w3.org/2000/svg" className="motif-svg-full">
                        {/* Vertical axes */}
                        <line x1="90" y1="15" x2="90" y2="115" stroke="var(--border-light)" strokeWidth="0.75" />
                        <line x1="270" y1="15" x2="270" y2="115" stroke="var(--border-light)" strokeWidth="0.75" />

                        {/* Horizontal baseline guides */}
                        <line x1="90" y1="30" x2="270" y2="30" stroke="var(--border-light)" strokeWidth="0.5" strokeDasharray="2 2" />
                        <line x1="90" y1="115" x2="270" y2="115" stroke="var(--border-light)" strokeWidth="0.5" strokeDasharray="2 2" />

                        {/* Hitter 1-5 individual lines */}
                        <line x1="90" y1="42" x2="270" y2="95" stroke="var(--text-light)" strokeWidth="0.75" style={{ opacity: 0.4 }} />
                        <line x1="90" y1="30" x2="270" y2="78" stroke="var(--text-light)" strokeWidth="0.75" style={{ opacity: 0.4 }} />
                        <line x1="90" y1="20" x2="270" y2="70" stroke="var(--text-light)" strokeWidth="0.75" style={{ opacity: 0.4 }} />
                        <line x1="90" y1="50" x2="270" y2="102" stroke="var(--text-light)" strokeWidth="0.75" style={{ opacity: 0.4 }} />
                        <line x1="90" y1="60" x2="270" y2="58" stroke="var(--text-light)" strokeWidth="0.75" style={{ opacity: 0.4 }} />

                        {/* Mean change line (restrained rust) */}
                        <line x1="90" y1="35" x2="270" y2="85" stroke="var(--accent-rust)" strokeWidth="1.75" />
                        <circle cx="90" cy="35" r="3" fill="var(--accent-rust)" />
                        <circle cx="270" cy="85" r="3" fill="var(--accent-rust)" />

                        {/* Label markings */}
                        <text x="82" y="38" className="motif-text bold" fill="var(--accent-rust)" textAnchor="end">0.427</text>
                        <text x="278" y="88" className="motif-text bold" fill="var(--accent-rust)">0.342</text>
                        <text x="180" y="52" className="motif-text bold" fill="var(--accent-rust)" textAnchor="middle">mean: −0.085</text>

                        {/* Stage labels */}
                        <text x="85" y="125" className="motif-text" textAnchor="end">NPB/KBO Final</text>
                        <text x="275" y="125" className="motif-text">MLB Year 1</text>
                      </svg>
                    </div>
                  </div>

                  <div className="project-bottom-links">
                    <a href="https://github.com/nancy1404/SDS375_TermProject" target="_blank" rel="noopener noreferrer" className="project-link-stacked">
                      GitHub <span className="arrow">↗</span>
                    </a>
                    <a href="https://drive.google.com/file/d/1XXxKhwdBe8p85-pUNhO6lb5Xndx62DXV/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="project-link-stacked">
                      Report <span className="arrow">↗</span>
                    </a>
                    <a href="https://drive.google.com/file/d/1xZIt-93Vj77Nzd9iASYiERCVFjFNnyoD/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="project-link-stacked">
                      Presentation <span className="arrow">↗</span>
                    </a>
                    <a href="https://drive.google.com/file/d/1knWZaVEDQkZKskoMgZr58dP1hQjZyOgd/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="project-link-stacked">
                      Code Walkthrough <span className="arrow">↗</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: YouTube Virality Prediction */}
              <div className="featured-col">
                <span className="project-framing">What signals separate a viral video from the rest?</span>
                <h3 className="project-title">YouTube Virality Prediction</h3>
                <div className="project-meta">PLATFORM ANALYTICS · CLASSIFICATION · GOOGLE CHALLENGE</div>
                <div className="project-evidence-line"><span className="evidence-highlight">2.9M+</span> videos &middot; <span className="evidence-highlight">11</span> countries &middot; top-<span className="evidence-highlight">10%</span> virality target</div>
                
                <div className="project-body">
                  <p>
                    As part of a seven-person Break Through Tech AI Studio Google Challenge team, we combined approximately 2.9 million YouTube trending-video records across 11 countries into a global analysis pipeline. We cleaned and standardized country-level data, engineered engagement, temporal, categorical, and lightweight text features, and framed virality as a binary classification problem: whether a video fell in the top 10% of views.
                  </p>
                  <p>
                    We compared Logistic Regression, Random Forest, and XGBoost models and also examined how quickly videos reached Trending across markets. Engagement variables such as likes and comments carried most of the predictive signal, while country, category, timing, and lightweight text features added smaller amounts of context. That strong signal also became an important limitation: because the virality label itself was based on views, engagement-driven performance had to be interpreted as pattern detection rather than proof of a production-ready early-warning model.
                  </p>
                </div>
                
                <div className="project-worked-on">
                  <span className="worked-on-label">What I worked on:</span>
                  <span className="worked-on-items">Large-scale data integration · feature engineering · classification pipelines · Random Forest / XGBoost · cross-country analysis · feature importance · error analysis</span>
                </div>

                {/* Compact Visual & Stacked Links side-by-side row */}
                <div className="project-bottom-row-layout">
                  <div className="project-bottom-visual">
                    <div className="analytical-motif platform-motif motif-accent">
                      <svg viewBox="0 0 320 130" fill="none" xmlns="http://www.w3.org/2000/svg" className="motif-svg-full">
                        {/* Grid axes */}
                        <line x1="30" y1="15" x2="30" y2="115" stroke="var(--border-light)" strokeWidth="0.75" />
                        <line x1="30" y1="115" x2="290" y2="115" stroke="var(--border-light)" strokeWidth="0.75" />

                        {/* Highlighted viral region beyond threshold */}
                        <rect x="210" y="30" width="80" height="85" fill="rgba(184, 90, 62, 0.05)" />

                        {/* Long-tail curve */}
                        <path d="M 30 115 C 30 70, 40 35, 55 35 C 75 35, 110 85, 150 102 C 190 110, 240 113, 290 113" stroke="var(--text-color)" strokeWidth="1.5" fill="none" />

                        {/* Threshold warning vertical line */}
                        <line x1="210" y1="15" x2="210" y2="115" stroke="var(--accent-rust)" strokeWidth="1.25" strokeDasharray="3 3" style={{ opacity: 0.8 }} />
                        <text x="215" y="24" className="motif-text italic" fill="var(--accent-rust)">top 10% · viral</text>

                        {/* Axis Labels */}
                        <text x="25" y="22" className="motif-text" textAnchor="end">freq</text>
                        <text x="160" y="126" className="motif-text" textAnchor="middle">video views</text>
                      </svg>
                    </div>
                  </div>

                  <div className="project-bottom-links links-centered">
                    <a href="https://github.com/BrendaG04/Google1Dfinal" target="_blank" rel="noopener noreferrer" className="project-link-stacked">
                      GitHub <span className="arrow">↗</span>
                    </a>
                    <a href="https://drive.google.com/file/d/1JON_TVDny50Gti-M1vRlFRao5_iWViE4/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="project-link-stacked">
                      Presentation <span className="arrow">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Subsection: More Work Index */}
            <div className="more-work-subsection">
              <div className="more-work-intro">
                <h3 className="more-work-small-title">MORE WORK</h3>
                <h4 className="more-work-main-line">Other things I’ve built, analyzed, and experimented with.</h4>
                <p className="more-work-supporting">
                  A wider look at projects across statistical modeling, AI systems, web development, SQL, and software design.
                </p>
              </div>

              <div className="more-work-index-container">
                {/* Left Column */}
                <div className="more-work-col more-work-left">
                  
                  {/* Entry 01: EZLineup */}
                  <div className="more-work-entry">
                    <span className="entry-num">01</span>
                    <div className="entry-details">
                      <h5 className="entry-title">EZLineup</h5>
                      <p className="entry-desc">
                        NBA fantasy decision-support system combining lineup optimization, injury context, and evaluated AI-generated explanations.
                      </p>
                      <span className="entry-metadata">Agentic AI &middot; Optimization &middot; Evaluation</span>
                      <div className="entry-links">
                        <a href="https://github.com/Shi-web/EZLineupfinal" target="_blank" rel="noopener noreferrer" className="entry-link-item">
                          GitHub <span className="arrow">↗</span>
                        </a>
                        <a href="https://drive.google.com/file/d/1SMfjrIKteewErn5877w9cGKelIe0uZ0C/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="entry-link-item">
                          Presentation <span className="arrow">↗</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Entry 02: Predicting NBA Player Scoring */}
                  <div className="more-work-entry">
                    <span className="entry-num">02</span>
                    <div className="entry-details">
                      <h5 className="entry-title">Predicting NBA Player Scoring</h5>
                      <p className="entry-desc">
                        Statistical modeling project using NBA player performance data to compare linear-regression specifications and evaluate scoring predictions with validation and diagnostics.
                      </p>
                      <span className="entry-metadata">R &middot; Linear Regression &middot; Model Diagnostics</span>
                      <div className="entry-links">
                        <a href="https://drive.google.com/file/d/1DmESENgPmdTphhSwkdDu3ENRdBvJy2Bv/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="entry-link-item">
                          Written Report <span className="arrow">↗</span>
                        </a>
                        <a href="https://drive.google.com/file/d/1Z03414SZ6Ous3FNKlcf1OO-vo9XTrV9l/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="entry-link-item">
                          Code / R Markdown <span className="arrow">↗</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Entry 03: 2024 KBO Hitter Stats Explorer */}
                  <div className="more-work-entry">
                    <span className="entry-num">03</span>
                    <div className="entry-details">
                      <h5 className="entry-title">2024 KBO Hitter Stats Explorer</h5>
                      <p className="entry-desc">
                        Interactive R/Shiny application for exploring and comparing hitter performance across the 2024 KBO season.
                      </p>
                      <span className="entry-metadata">R &middot; Shiny &middot; Data Visualization</span>
                      <div className="entry-links">
                        <a href="https://github.com/nancy1404/kbo-baseball-stats-app" target="_blank" rel="noopener noreferrer" className="entry-link-item">
                          GitHub <span className="arrow">↗</span>
                        </a>
                        <a href="https://nancy1404.shinyapps.io/trial3/" target="_blank" rel="noopener noreferrer" className="entry-link-item">
                          Live App <span className="arrow">↗</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Entry 04: PawPal */}
                  <div className="more-work-entry">
                    <span className="entry-num">04</span>
                    <div className="entry-details">
                      <h5 className="entry-title">PawPal</h5>
                      <p className="entry-desc">
                        Applied AI pet-care planning system built around schedule generation, recurring tasks, conflict detection, and reliability-focused system behavior.
                      </p>
                      <span className="entry-metadata">Python &middot; AI Systems &middot; Reliability</span>
                      <div className="entry-links">
                        <a href="https://github.com/nancy1404/pawpal-applied-ai-system-final" target="_blank" rel="noopener noreferrer" className="entry-link-item">
                          GitHub <span className="arrow">↗</span>
                        </a>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Right Column */}
                <div className="more-work-col more-work-right">
                  
                  {/* Entry 05: School of Computing: Student Pathways */}
                  <div className="more-work-entry">
                    <span className="entry-num">05</span>
                    <div className="entry-details">
                      <h5 className="entry-title">School of Computing: Student Pathways</h5>
                      <p className="entry-desc">
                        Student-facing web experience designed to explain School of Computing pathways, programs, and opportunities through a responsive interactive interface.
                      </p>
                      <span className="entry-metadata">HTML &middot; CSS &middot; JavaScript</span>
                      <div className="entry-links">
                        <a href="https://github.com/nancy1404/school-of-computing-event-website" target="_blank" rel="noopener noreferrer" className="entry-link-item">
                          GitHub <span className="arrow">↗</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Entry 06: Job Application Tracker */}
                  <div className="more-work-entry">
                    <span className="entry-num">06</span>
                    <div className="entry-details">
                      <h5 className="entry-title">Job Application Tracker</h5>
                      <p className="entry-desc">
                        Full-stack personal workflow application for organizing applications, reminders, analytics, and AI-assisted job-search insights.
                      </p>
                      <span className="entry-metadata">Next.js &middot; PostgreSQL &middot; OpenAI API</span>
                      <div className="entry-links">
                        <a href="https://github.com/nancy1404/job-application-tracker" target="_blank" rel="noopener noreferrer" className="entry-link-item">
                          GitHub <span className="arrow">↗</span>
                        </a>
                        <a href="https://job-application-tracker-1olhamin2-nancy1405.vercel.app/auth/signin" target="_blank" rel="noopener noreferrer" className="entry-link-item">
                          Live Site <span className="arrow">↗</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Entry 07: CoffeeKing Yelp */}
                  <div className="more-work-entry">
                    <span className="entry-num">07</span>
                    <div className="entry-details">
                      <h5 className="entry-title">CoffeeKing Yelp</h5>
                      <p className="entry-desc">
                        SQL and ETL analysis of Yelp business and review data for coffee-market exploration and location-focused business insights.
                      </p>
                      <span className="entry-metadata">SQL &middot; SQLite &middot; ETL</span>
                      <div className="entry-links">
                        <a href="https://github.com/nancy1404/Coffeeking-Yelp" target="_blank" rel="noopener noreferrer" className="entry-link-item">
                          GitHub <span className="arrow">↗</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Entry 08: Sports Stats Tracker */}
                  <div className="more-work-entry">
                    <span className="entry-num">08</span>
                    <div className="entry-details">
                      <h5 className="entry-title">Sports Stats Tracker</h5>
                      <p className="entry-desc">
                        Python software-design project for processing and exploring baseball statistics using object-oriented programming and core algorithms.
                      </p>
                      <span className="entry-metadata">Python &middot; OOP &middot; Algorithms</span>
                      <div className="entry-links">
                        <a href="https://github.com/nancy1404/CS313E_TermProject" target="_blank" rel="noopener noreferrer" className="entry-link-item">
                          GitHub <span className="arrow">↗</span>
                        </a>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </section>

          {/* Section: Research & Current Interests */}
          <section id="research" className="section-research">
            
            {/* Section Introduction */}
            <div className="research-intro-grid">
              <div className="research-intro-num">02 / RESEARCH & CURRENT INTERESTS<span className="section-dot"></span></div>
              <div className="research-intro-content">
                <h2 className="research-section-title">What I’m exploring</h2>
                <p className="research-section-desc">
                  I’m interested in problems where the data is imperfect, the outcome is still unfolding, and the way we evaluate evidence can change the decision that follows.
                </p>
              </div>
            </div>

            {/* Research Directions Grid */}
            <div className="research-directions-list">
              <div className="direction-item">
                <span className="direction-num">01</span>
                <div className="direction-details">
                  <h3 className="direction-name">Applied Statistics & Decision Support</h3>
                  <p className="direction-question">How can statistical evidence help people make better decisions when the signal is incomplete or uncertain?</p>
                </div>
              </div>

              <div className="direction-item">
                <span className="direction-num">02</span>
                <div className="direction-details">
                  <h3 className="direction-name">Human-Centered & Responsible AI</h3>
                  <p className="direction-question">How should AI systems be evaluated when their outputs affect people, judgment, and decision-making?</p>
                </div>
              </div>

              <div className="direction-item">
                <span className="direction-num">03</span>
                <div className="direction-details">
                  <h3 className="direction-name">Sports & Player Development Analytics</h3>
                  <p className="direction-question">What can performance data reveal about development, adaptation, and important turning points before the outcome is obvious?</p>
                </div>
              </div>

              <div className="direction-item">
                <span className="direction-num">04</span>
                <div className="direction-details">
                  <h3 className="direction-name">Learning from Messy or Limited Data</h3>
                  <p className="direction-question">What can we responsibly infer when the data is noisy, rare, small, incomplete, or collected in imperfect real-world settings?</p>
                </div>
              </div>
            </div>



          </section>

          {/* Section: Experience */}
          <section id="experience" className="section-experience">
            
            {/* Section Introduction */}
            <div className="experience-intro-grid">
              <div className="experience-intro-num">03 / EXPERIENCE<span className="section-dot"></span></div>
              <div className="experience-intro-content">
                <h2 className="experience-section-title">Where I’ve worked and learned</h2>
                <p className="experience-section-desc">
                  A few environments that shaped how I work with data, collaborate with others, and communicate technical ideas.
                </p>
              </div>
            </div>

            {/* Group 1: Research & Technical */}
            <div className="experience-group">
              <div className="experience-group-header">
                <h3 className="experience-group-title">RESEARCH &amp; TECHNICAL<span className="group-dot"></span></h3>
                <p className="experience-group-subtitle">
                  Research, fellowships, and applied programs where I’ve worked with data, models, and technical collaborators.
                </p>
              </div>
              <div className="experience-grid-container">
                {/* Entry 1: Developing Intelligence Lab */}
                <div className="experience-entry">
                  <h3 className="experience-org">
                    <a href="https://www.la.utexas.edu/users/dil/" target="_blank" rel="noopener noreferrer" className="org-link">
                      Developing Intelligence Lab <span className="link-arrow">↗</span>
                    </a>
                  </h3>
                  <div className="experience-role-row">
                    <span className="experience-role-title">Computational Research Assistant</span>
                    <span className="experience-date">Fall 2026 &ndash; Present</span>
                  </div>
                  <p className="experience-prose">
                    Joining Dr. Chen Yu’s lab to support computational research on infant language and cognitive development. I’m especially interested in learning how developmental data is prepared, analyzed, and interpreted within an active research environment.
                  </p>
                </div>

                {/* Entry 2: Break Through Tech AI · Cornell Tech */}
                <div className="experience-entry">
                  <h3 className="experience-org">
                    <a href="https://www.breakthroughtech.org/programs/#ai-program" target="_blank" rel="noopener noreferrer" className="org-link">
                      Break Through Tech AI &middot; Cornell Tech <span className="link-arrow">↗</span>
                    </a>
                  </h3>
                  <div className="experience-role-row">
                    <span className="experience-role-title">ML/AI Fellow &middot; Agentic AI Specialization Participant</span>
                    <span className="experience-date">May 2025 &ndash; Apr 2026</span>
                  </div>
                  <p className="experience-prose">
                    Completed a year-long applied ML fellowship spanning machine learning foundations, collaborative industry projects, and responsible AI. Later advanced to the Agentic AI Specialization, where I worked on evaluating and building production-oriented AI agents.
                  </p>
                </div>

                {/* Entry 3: AI4ALL Ignite */}
                <div className="experience-entry">
                  <h3 className="experience-org">
                    <a href="https://ai-4-all.org/ai4all-ignite/" target="_blank" rel="noopener noreferrer" className="org-link">
                      AI4ALL Ignite <span className="link-arrow">↗</span>
                    </a>
                  </h3>
                  <div className="experience-role-row">
                    <span className="experience-role-title">Technology & Engineering Participant</span>
                    <span className="experience-date">May &ndash; Aug 2026</span>
                  </div>
                  <p className="experience-prose">
                    Completed a technical portfolio program centered on applied machine learning, responsible AI, and collaborative project development. Worked on a six-person geomagnetic-storm prediction team and presented the final project through a technical showcase and portfolio materials.
                  </p>
                </div>

                {/* Entry 4: UT CNS Inventors Practicum · ConocoPhillips */}
                <div className="experience-entry">
                  <h3 className="experience-org">
                    <a href="https://fri.cns.utexas.edu/energy-analytics" target="_blank" rel="noopener noreferrer" className="org-link">
                      UT CNS Inventors Practicum &middot; ConocoPhillips <span className="link-arrow">↗</span>
                    </a>
                  </h3>
                  <div className="experience-role-row">
                    <span className="experience-role-title">Student Researcher</span>
                    <span className="experience-date">Jan &ndash; May 2025</span>
                  </div>
                  <p className="experience-prose">
                    Worked on an industry-connected predictive-maintenance project using anonymized rod-pump well data. Contributed to modeling, evaluation, technical interpretation, and manuscript-style reporting while learning how applied ML decisions change in a real operational context.
                  </p>
                </div>
              </div>
            </div>

            {/* Group 2: Leadership & Community */}
            <div className="experience-group">
              <div className="experience-group-header">
                <h3 className="experience-group-title">LEADERSHIP &amp; COMMUNITY<span className="group-dot"></span></h3>
                <p className="experience-group-subtitle">
                  Roles that shaped how I organize, communicate, mentor, and work with people.
                </p>
              </div>
              <div className="experience-grid-container">
                {/* Entry 5: Natural Sciences Council */}
                <div className="experience-entry">
                  <h3 className="experience-org">
                    <a href="https://sites.utexas.edu/nsc/" target="_blank" rel="noopener noreferrer" className="org-link">
                      Natural Sciences Council <span className="link-arrow">↗</span>
                    </a>
                  </h3>
                  <div className="experience-role-row">
                    <span className="experience-role-title">School of Computing Rep / Student-Faculty Committee Member</span>
                    <span className="experience-date">Aug 2024 &ndash; Present</span>
                  </div>
                  <p className="experience-prose">
                    Represent the School of Computing student community in conversations around academic resources, curriculum, and student needs. My work has also included supporting technical programming and initiatives that connect students with faculty and academic opportunities.
                  </p>
                </div>

                {/* Entry 6: Undergraduate Korean Association */}
                <div className="experience-entry">
                  <h3 className="experience-org">
                    <a href="https://www.texasuka.org/" target="_blank" rel="noopener noreferrer" className="org-link">
                      Undergraduate Korean Association <span className="link-arrow">↗</span>
                    </a>
                  </h3>
                  <div className="experience-role-history">
                    <div className="role-history-item">
                      <span className="role-history-title">Professional Department Head</span>
                      <span className="role-history-date">Dec 2025 &ndash; May 2026</span>
                    </div>
                    <div className="role-history-item">
                      <span className="role-history-title">Professional Events Coordinator</span>
                      <span className="role-history-date">Jun 2025 &ndash; Nov 2025</span>
                    </div>
                    <div className="role-history-item">
                      <span className="role-history-title">Administrative Officer</span>
                      <span className="role-history-date">Sep 2024 &ndash; May 2025</span>
                    </div>
                  </div>
                  <p className="experience-prose">
                    Progressed through three roles supporting the organization’s professional programming and operations. As Department Head, I helped lead a five-person team focused on career, mentorship, and professional-development programming for members.
                  </p>
                </div>

                {/* Entry 7: Student Engineering Educating Kids (SEEK) */}
                <div className="experience-entry">
                  <h3 className="experience-org">
                    <a href="https://utseek.com/" target="_blank" rel="noopener noreferrer" className="org-link">
                      Student Engineering Educating Kids (SEEK) <span className="link-arrow">↗</span>
                    </a>
                  </h3>
                  <div className="experience-role-history">
                    <div className="role-history-item">
                      <span className="role-history-title">Program Officer</span>
                      <span className="role-history-date">Jan 2025 &ndash; May 2026</span>
                    </div>
                    <div className="role-history-item">
                      <span className="role-history-title">Mentor</span>
                      <span className="role-history-date">Aug 2024 &ndash; Dec 2024</span>
                    </div>
                  </div>
                  <p className="experience-prose">
                    Began as a mentor delivering hands-on STEM activities for elementary students, then moved into a program leadership role supporting site coordination and weekly programming. The experience taught me a lot about explaining technical ideas clearly to younger audiences.
                  </p>
                </div>

                {/* Entry 8: Women in STEM (WiSTEM) */}
                <div className="experience-entry">
                  <h3 className="experience-org">
                    <a href="https://womeninstem.utexas.edu/" target="_blank" rel="noopener noreferrer" className="org-link">
                      Women in STEM (WiSTEM) <span className="link-arrow">↗</span>
                    </a>
                  </h3>
                  <div className="experience-role-history">
                    <div className="role-history-item">
                      <span className="role-history-title">STEM Girl Day Coordinator</span>
                      <span className="role-history-date">Dec 2024 &ndash; Feb 2025, Dec 2025 &ndash; Feb 2026</span>
                    </div>
                    <div className="role-history-item">
                      <span className="role-history-title">STEM Outreach Ambassador</span>
                      <span className="role-history-date">Aug 2024 &ndash; Present</span>
                    </div>
                  </div>
                  <p className="experience-prose">
                    Support ongoing STEM outreach through WiSTEM and served in two paid seasonal coordinator terms for STEM Girl Day. My work has involved event preparation, outreach logistics, and helping create accessible STEM experiences for younger students.
                  </p>
                </div>
              </div>
            </div>
          </section>


          {/* Section: Academic Foundation */}
          <section id="academic-foundation" className="section-academic-foundation">
            
            {/* Section Introduction */}
            <div className="academic-intro-grid">
              <div className="academic-intro-num">04 / ACADEMIC FOUNDATION<span className="section-dot"></span></div>
              <div className="academic-intro-content">
                <h2 className="academic-section-title">How I’m building the foundation underneath the work.</h2>
                <p className="academic-section-desc">
                  My coursework brings together statistical theory, computation, economics, and applied analytics. I’m interested in how those foundations change both the questions I can ask and the evidence I can responsibly use to answer them.
                </p>
              </div>
            </div>

            {/* Loose 2-Column Editorial Learning Map */}
            <div className="academic-map-container">
              
              {/* Left Column */}
              <div className="academic-map-col academic-map-left">
                
                {/* Area 1: Statistics & Data Science */}
                <div className="academic-area">
                  <div className="area-header">
                    <div className="area-title-row">
                      <h3 className="area-title">
                        <a href="https://stat.utexas.edu/academics/undergraduate-major" target="_blank" rel="noopener noreferrer" className="program-link">
                          Statistics &amp; Data Science <span className="link-arrow">↗</span>
                        </a>
                      </h3>
                      <span className="area-credential">B.S.</span>
                    </div>
                    <p className="area-framing">The quantitative core.</p>
                  </div>
                  
                  <div className="course-list-container">
                    <div className="course-row">
                      <span className="course-name">Statistical Thinking</span>
                      <span className="course-code">SDS 315</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Probability &amp; Statistical Inference</span>
                      <span className="course-code">SDS 431</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Intermediate Statistical Methods</span>
                      <span className="course-code">SDS 334</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Introduction to Data Science</span>
                      <span className="course-code">SDS 313</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Data Visualization</span>
                      <span className="course-code">SDS 366</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Matrices &amp; Matrix Calculations</span>
                      <span className="course-code">M 340L</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Sequences, Series &amp; Multivariable Calculus</span>
                      <span className="course-code">M 408D</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Practical Machine Learning</span>
                      <span className="course-code">SDS 336</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Advanced Statistical Methods</span>
                      <span className="course-code">SDS 354</span>
                    </div>

                    <div className="upcoming-divider-label">THIS SPRING</div>
                    <div className="course-row upcoming-course">
                      <span className="course-name">Case Studies in Data Science</span>
                      <span className="course-code">SDS 357</span>
                    </div>
                    <div className="course-row upcoming-course">
                      <span className="course-name">Software for Data Science</span>
                      <span className="course-code">SDS 365</span>
                    </div>
                  </div>
                </div>

                {/* Area 3: Analytics & Business of Sports */}
                <div className="academic-area">
                  <div className="area-header">
                    <div className="area-title-row">
                      <h3 className="area-title">
                        <a href="https://www.mccombs.utexas.edu/centers-initiatives/business-of-sports-institute/students/undergraduate/" target="_blank" rel="noopener noreferrer" className="program-link">
                          Analytics &amp; Business of Sports <span className="link-arrow">↗</span>
                        </a>
                      </h3>
                      <span className="area-credential">Minor</span>
                    </div>
                    <p className="area-framing">Where quantitative questions meet one of my favorite application domains.</p>
                  </div>
                  
                  <div className="course-list-container">
                    <div className="course-row">
                      <span className="course-name">Sports Analytics</span>
                      <span className="course-code">SDS 375</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Financial Accounting</span>
                      <span className="course-code">ACC 311</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Managerial Accounting</span>
                      <span className="course-code">ACC 312</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Performance / Sports Analytics</span>
                      <span className="course-code">MAN 372T.6</span>
                    </div>

                    <div className="upcoming-divider-label">THIS SPRING</div>
                    <div className="course-row upcoming-course">
                      <span className="course-name">People Analytics</span>
                      <span className="course-code">MAN 372T.18</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column */}
              <div className="academic-map-col academic-map-right">
                
                {/* Area 2: Economics */}
                <div className="academic-area">
                  <div className="area-header">
                    <div className="area-title-row">
                      <h3 className="area-title">
                        <a href="https://liberalarts.utexas.edu/economics/undergraduate-program/degree-requirements/minoring-in-economics.html" target="_blank" rel="noopener noreferrer" className="program-link">
                          Economics <span className="link-arrow">↗</span>
                        </a>
                      </h3>
                      <span className="area-credential">Minor</span>
                    </div>
                    <p className="area-framing">Another lens on incentives, markets, and decisions.</p>
                  </div>
                  
                  <div className="course-list-container">
                    <div className="course-row">
                      <span className="course-name">Principles of Microeconomics</span>
                      <span className="course-code">ECO 304K</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Principles of Macroeconomics</span>
                      <span className="course-code">ECO 304L</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Economic Statistics</span>
                      <span className="course-code">ECO 329</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Microeconomic Theory</span>
                      <span className="course-code">ECO 420K</span>
                    </div>

                    <div className="upcoming-divider-label">THIS SPRING</div>
                    <div className="course-row upcoming-course">
                      <span className="course-name">Methods of Environmental Policy Analysis</span>
                      <span className="course-code">ECO 359N</span>
                    </div>
                  </div>
                </div>

                {/* Area 4: Programming & Computation */}
                <div className="academic-area">
                  <div className="area-header">
                    <div className="area-title-row">
                      <h3 className="area-title">
                        <a href="https://www.cs.utexas.edu/undergraduate/programming-and-computation-certificate" target="_blank" rel="noopener noreferrer" className="program-link">
                          Programming &amp; Computation <span className="link-arrow">↗</span>
                        </a>
                      </h3>
                      <span className="area-credential">Certificate</span>
                    </div>
                    <p className="area-framing">The computational tools behind the analysis.</p>
                  </div>
                  
                  <div className="course-list-container">
                    <div className="course-row">
                      <span className="course-name">Elements of Computers &amp; Programming</span>
                      <span className="course-code">CS 303E</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Elements of Software Design</span>
                      <span className="course-code">CS 313E</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Elements of Databases</span>
                      <span className="course-code">CS 327E</span>
                    </div>
                    <div className="course-row">
                      <span className="course-name">Elements of Scientific Computing</span>
                      <span className="course-code">CS 323E</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* Certificates, Training & Academic Recognition Area */}
            <div className="academic-extra-layout">
              <div className="academic-extra-content-flow">
                
                {/* Certificates & Training */}
                <div className="certificates-section">
                  <div className="extra-section-header">
                    <h3 className="extra-section-title">CERTIFICATES &amp; TRAINING</h3>
                    <p className="extra-section-desc">
                      Selected technical programs and specializations completed alongside my university coursework.
                    </p>
                  </div>

                  <div className="certificates-list">
                    {/* Cornell University */}
                    <div className="certificate-item">
                      <div className="cert-main">
                        <span className="cert-title">Machine Learning Foundations Certificate</span>
                        <a href="https://drive.google.com/file/d/1Vq7Jtc0PsCUJs6FdpRT842mDjIH-K_Fv/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="cert-link">
                          Credential <span className="arrow">↗</span>
                        </a>
                      </div>
                      <span className="cert-institution">Cornell University</span>
                    </div>

                    {/* Break Through Tech AI */}
                    <div className="certificate-item">
                      <div className="cert-main">
                        <span className="cert-title">Break Through Tech AI Program Certificate</span>
                        <a href="https://drive.google.com/file/d/1zSFXirfEwK_odYGeZ1rQdmXbF5dhwW2A/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="cert-link">
                          Credential <span className="arrow">↗</span>
                        </a>
                      </div>
                      <span className="cert-institution">Break Through Tech AI</span>
                    </div>

                    {/* CodePath */}
                    <div className="certificate-item codepath-group">
                      <span className="cert-institution">CodePath</span>
                      <div className="codepath-sub-list">
                        <div className="cert-sub-item">
                          <span className="cert-sub-title">Foundations of AI Engineering (AI110)</span>
                          <a href="https://drive.google.com/file/d/142FKm-BKJ5V605xczXwg2JBQdELKgQCD/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="cert-link">
                            Credential <span className="arrow">↗</span>
                          </a>
                        </div>
                        <div className="cert-sub-item">
                          <span className="cert-sub-title">Intermediate Technical Interview Prep (TIP102)</span>
                          <a href="https://drive.google.com/file/d/1Mx4daB6fI7rlUI569JzLcBNazlE-xO4E/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="cert-link">
                            Credential <span className="arrow">↗</span>
                          </a>
                        </div>
                        <div className="cert-sub-item">
                          <span className="cert-sub-title">Intro to Web Development (WEB101)</span>
                          <a href="https://drive.google.com/file/d/10RJEIUkkEYvIBYZdALDsyDh9GtK3TMKa/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="cert-link">
                            Credential <span className="arrow">↗</span>
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* University of Michigan */}
                    <div className="certificate-item">
                      <div className="cert-main">
                        <span className="cert-title">Sports Performance Analytics Specialization</span>
                        <a href="https://drive.google.com/file/d/1307PCr_j4521fauNNG87i1xnJTKQUJqM/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="cert-link">
                          Credential <span className="arrow">↗</span>
                        </a>
                      </div>
                      <span className="cert-institution">University of Michigan</span>
                    </div>

                    {/* University of California, Davis */}
                    <div className="certificate-item">
                      <div className="cert-main">
                        <span className="cert-title">Learn SQL Basics for Data Science Specialization</span>
                        <a href="https://drive.google.com/file/d/1ynkZ_Uy6lvGHqTXXShDxmD2ek4w3vq2u/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="cert-link">
                          Credential <span className="arrow">↗</span>
                        </a>
                      </div>
                      <span className="cert-institution">University of California, Davis</span>
                    </div>
                  </div>
                </div>

                {/* Academic Recognition */}
                <div className="academic-recognition-section">
                  <h3 className="extra-section-title">ACADEMIC RECOGNITION</h3>
                  <div className="recognition-content">
                    University Honors &middot; 2025 &middot; 2026
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* Section: Outside the Data */}
          <section className="section-outside-the-data">
            <div className="outside-grid-layout">
              
              <div className="outside-left-block">
                <span className="outside-label">OUTSIDE THE DATA</span>
              </div>

              <div className="outside-right-block">
                <p className="outside-intro">
                  A few things I keep coming back to outside of work:
                </p>
                <div className="outside-chips">
                  <span className="outside-chip">Baseball</span>
                  <span className="outside-chip">LEGO</span>
                  <span className="outside-chip">Drums</span>
                  <span className="outside-chip">Local Coffee Shops</span>
                  <span className="outside-chip">Spotify</span>
                  <span className="outside-chip">Web dramas</span>
                  <span className="outside-chip">STEM outreach</span>
                </div>
              </div>

            </div>
          </section>

          {/* Section: Notes & Reading */}
          <section id="notes" className="section-notes">
            
            {/* Section Introduction */}
            <div className="notes-intro-grid">
              <div className="notes-left-block">
                <div className="notes-intro-num">05 / NOTES & READING<span className="section-dot"></span></div>
                <div className="notes-learning-note">
                  “It always seems impossible until it’s done.”
                  <div className="notes-quote-attribution">
                    — Nelson Mandela
                  </div>
                </div>
              </div>
              <div className="notes-intro-content">
                <h2 className="notes-section-title">Things I’m thinking about</h2>
                <p className="notes-section-desc">
                  A place for papers, questions, and ideas I want to return to.
                </p>
                <div className="notes-empty-state">
                  <span className="empty-state-tag">SHELF INDEX</span>
                  <div className="empty-shelf-visual">
                    <div className="shelf-row">
                      <span className="shelf-label">01 / LOGS</span>
                      <div className="shelf-dots"></div>
                      <span className="shelf-status">[ Empty ]</span>
                    </div>
                    <div className="shelf-row">
                      <span className="shelf-label">02 / PAPERS</span>
                      <div className="shelf-dots"></div>
                      <span className="shelf-status">[ Empty ]</span>
                    </div>
                    <div className="shelf-row">
                      <span className="shelf-label">03 / IDEAS</span>
                      <div className="shelf-dots"></div>
                      <span className="shelf-status">[ Empty ]</span>
                    </div>
                  </div>
                  <p className="empty-shelf-note">
                    A log of papers, articles, questions, and statistical ideas will be added here over time as I continue my coursework and research.
                  </p>
                </div>
              </div>
            </div>

          </section>

          {/* Section: Contact */}
          <section id="contact" className="section-contact">
            
            <div className="contact-grid-layout">
              
              {/* Left Column: Numbered section label (matches page-wide system) */}
              <div className="contact-left-block">
                <span className="contact-intro-num">06 / CONTACT<span className="section-dot"></span></span>
              </div>

              {/* Right Column: Main Content Area containing the split */}
              <div className="contact-right-block">
                <div className="contact-content-split">
                  
                  {/* Left Side (65-70%): "Let's talk." heading and descriptions */}
                  <div className="contact-split-main">
                    <h2 className="contact-section-title">Let’s talk.</h2>
                    <div className="contact-desc-container">
                      <p className="contact-desc">
                        I’m always open to conversations around research, data, interesting projects, and collaborative ideas.
                      </p>
                      <p className="contact-desc">
                        If you think we should work on something, or just want to talk about a problem worth exploring, I’d be happy to hear from you!
                      </p>
                    </div>
                  </div>

                  {/* Right Side (30-35%): Compact details & social vertical stack */}
                  <div className="contact-split-sidebar">
                    
                    <div className="contact-sidebar-group">
                      <span className="sidebar-group-label">EMAIL</span>
                      <a href="mailto:nancy.kwak@utexas.edu" className="sidebar-group-value email-link-cta">
                        nancy.kwak@utexas.edu
                      </a>
                    </div>

                    <div className="contact-sidebar-group">
                      <span className="sidebar-group-label">LOCATION</span>
                      <span className="sidebar-group-value">Austin, TX</span>
                    </div>

                    <div className="contact-sidebar-group">
                      <span className="sidebar-group-label">PHONE</span>
                      <a href="tel:+15129710929" className="sidebar-group-value phone-link-cta">
                        +1 (512) 971-0929
                      </a>
                    </div>

                    <div className="contact-sidebar-group">
                      <span className="sidebar-group-label">PROFILES</span>
                      <div className="sidebar-social-links">
                        <a href="https://linkedin.com/in/nakyungnancy" target="_blank" rel="noopener noreferrer" className="contact-social-link">
                          LinkedIn <span className="arrow">↗</span>
                        </a>
                        <a href="https://github.com/nancy1404" target="_blank" rel="noopener noreferrer" className="contact-social-link">
                          GitHub <span className="arrow">↗</span>
                        </a>
                        {/* Temporarily hidden pending updated CV — restore by uncommenting
                        <a href="https://drive.google.com/file/d/1kA1GfosljcDiUZw-6GILCjSou7zcRMAa/view" target="_blank" rel="noopener noreferrer" className="contact-social-link cv-special">
                          View CV <span className="arrow">↗</span>
                        </a>
                        */}
                      </div>
                    </div>

                  </div>

                </div>
              </div>

            </div>

          </section>

          {/* Simple Restrained Footer */}
          <footer className="site-footer">
            <div className="footer-grid">
              <span className="footer-brand">Nancy Nakyung Kwak</span>
              <span className="footer-copy">© 2026 · All rights reserved</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
