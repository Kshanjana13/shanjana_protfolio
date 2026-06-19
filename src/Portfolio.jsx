import { useState, useEffect } from "react";
import SkillSwapApp from "./SkillSwapApp";
import FoodApp from "./FoodApp";

const SHANJANA_IMG = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/2wBDAQoLCw4NDhwQEBw7KCIoOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozv/wAARCALHAZADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDxo0UUUAFFFFACUUUtABRSUUALRRRQAUUUUAJRS0UAFJRS0AJRRS0AJS0lFABRS0lABRRRQAUUUUAKKKKKACiiigBKWiigBKKKKACiiloAKDRRQAUUlLQAUUUUAFBpKWgAooooAKM0UUAFHekpaACjFFFACUtFJQAtJRRQAuKSiigApaKSgApaSloAKKKKACikooAKKKWgBKKKKAFpKWkoAWkopaACiiigAopKKAFpKWkoAWiikoAKKKKAClopKAFooooASloooAKKKKACiiigAopKWgBKWjNFABSUUUALSUtJQAtFJRQAUUtJQAUtJRQAUUtFACUUtFACUtJS0AJR0paSgAooooAKKKKACl70lFABRRRQAtJS0UAJRRRQAUUUtACUUtFACUUUUAL2pKWigApKWigBKWiigApKWigAoopKAFooooASlopKACloooASlpKWgBKWkooAWkoooAKKKKACiiigAooooAKU0UUAJRRRQAUUtJQAtJRRQAUUtJQAUUUtACUtJRQAUUtJQAtJRS0AFJS0lAAaKKKACl7UlFABS0UUAFFJS0AFFFJQAtJRRQAUUUUAFFFFABRS0lABRRRQAUtJRQAUUUUAFFFFABRRRQAUUUUALSUUUAFLRSUAFFFFABRRRQAUUUUAFFFFABS0lFABRRRQAUUUUALSUUUALSUUUALSUUtACUUUUAFLRSUALRSUUAFFFFABRRRQAtJS0lAC0lFFAC0lFFABRS0lABRRRQAUUUUAFFFFABRRRQAUUUtACUUUUAFFFFABRRRQAUUUUAFFFFABS0lFABRRRQAUtJRQAUUUUAFFFFABRRRQAtJRRQAtJRRQAtJRRQAUUUUAFFFFABRRS0AJRS0lABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUtJS0AJRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAC0lFFABS0lFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAB3ooooAKKKKACiiigAooooAKKKKACiiigBaSiigApaSigAooooAKKKKACiiigAooooAKKKKACiiigApaSigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKO9FABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUVLBbS3LbY1J9+woAiordtvDjSfflGTjAFbNnodrbvuEG8g/xc0WYXOMEMhxiNjnp8p5oaGVPvRuv1UivRXijhRPlAC/dAHSovNidSrjIbiqUJMnmR57SV2eo6Db3il4jskxwAK5S8sZ7KXy5lx6Hsan1KK9FFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUqqWYKoyScAUAWLGza8nCD7o5Y+1dJDFFAgSMLge1VrOBbK3Ea/6w8uferMIZ2ABFXCPVkt9C1HIEIAHzeoFaUd2IIc7vmNVvJWC2Eh5JqmZgxPNaWJ2LEtwZGJ3GowT61EoV+jYNSBdvDfnVrQTLMcjKOabfWcOoW5R1AJHBoUDbwaejDPXFQ0mrAnZnEX9jJYXBifkdQfUVVruNU09NRtSMfvF+6e9cXNC9vM0Ui4ZTgisNnY1I6KKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACr+l25eQzkfLH0+tUK37OHyrGJQOSN7fj/9amtXYCeLODnr61LAdpqEnFSWxBlGelb9DN7m1e5XT4uOvNY+CSTWtfShrSNQeBWQSc8UojkSL7VYjY9DzVdG7VMhAHNWQSnjoaFkycGmcEU04zQMthuQemO9Z2u6Qt3avewAebEMsB/EtWUlMeO4NXrdlJyAGXGCPUVlUjdXKi+h51RWpr2lnTb47R+5l+ZD/SsusiwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigB0aF5FQdWIFdE3yLjpjisbTE36hEMZAO4/hWu43P14q4fEKWwKDnJqe2OZOBVdWMkgRa1NOt2EvIzVt2WpMU29B91koq+1UQcdRXRNaK3UVA2mIy8rWcKqNXRkzHUg1OiqRg1bfSAg3KTVWSBozwa1U0zKUHHcGh44Y1GInB9acGPQk0scuXxVMhA/yp8/Ap9lLIhJCOU9QM0u2SRwshBTPTFbFtqs1mPLjVTGONpHWs5ztobU4KTMzWLRdR02SPgyIN8Zx3HauDr027a3e7UwKI1lXcFHQetef6vYPYXzoQdjHch9RWQ2ijRRRQIKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigDV0WP5ppsZCrgVdY7xnoTUOjrjTZTj70mP0qQjai59auApGnpNgDO5bsa6COBIhkCs3S8B39wDWrk4rnqSdzrpwVrijANPVQ3aowpJqdF4rM3E8nIIB6+tQPpRm+7gVdVUB5YCrEckS8bsmmpNESipGA/h92OA2DTZPD88Cb1+auqiKMRgc+lWngDQntVKtIh0EcTHp833mXkUNCC+Fz905J7V0HkHMsbcbhwar29mghZGGTnk1fPdkqCT0OXupXjuYwTjatTX1jFrNiUbAmHKN6Gqmp5OpzeiNtFT2NwUbbn6Vvy3icrl7xxdxbyWs7wSrtdDgioq7HxHpYvbY3sK/v4x84H8QrjqyTuUwooopiCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigDo9Pj8vQYn5zJKx/LApJANgNWI8roGnpx91m/M1VlJC4q4LQUjV0++SN13HAxg1vRTJKmVINcTBKI5gHGQa247hIYwySYHbms6kDalUaOhDhV96oz3twDhFwPWmadfG8JQfeFLfW86yZUcVjGNnqdDd1dCwLPKdzPxWnEBDDvY81iR3k0OAYifpVy2F1eyqXG1B2pyVgTOi05S6hyeTWk3EeDVS0URRgYqw75FYM2WxRuuCSB24rnn8TRw2klugBkLenQ1vXhCgsT05z6VwEwDXM0i9Cxrqox5tTkrS5UMJaS4d2PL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";

const NAV_LINKS = ["Home", "Projects", "Skills", "Contact"];

const SKILLS = [
  { name: "HTML", level: 90 },
  { name: "CSS", level: 80 },
  { name: "JavaScript", level: 70 },
  { name: "C Programming", level: 75 },
  { name: "Java", level: 67 },
  { name: "Data Structures", level: 60 },
];

function SkillBar({ name, level, visible }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <p style={{ margin: "0 0 6px", fontWeight: "500", color: "#333" }}>{name}</p>
      <div style={{ background: "#ddd", height: "10px", borderRadius: "5px", overflow: "hidden" }}>
        <div style={{
          height: "10px",
          background: "#00adb5",
          borderRadius: "5px",
          width: visible ? level + "%" : "0%",
          transition: "width 1.2s ease",
        }} />
      </div>
    </div>
  );
}

function ProjectCard({ title, desc, tech, onClick, linkLabel }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: "300px",
        padding: "25px",
        background: "white",
        borderRadius: "12px",
        boxShadow: hovered ? "0 15px 30px rgba(0,0,0,0.25)" : "0 8px 20px rgba(0,0,0,0.15)",
        transform: hovered ? "translateY(-10px)" : "none",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        cursor: "pointer",
        textAlign: "left",
      }}
    >
      <h3 style={{ marginBottom: "15px", color: "#007b83" }}>{title}</h3>
      <p style={{ marginBottom: "10px", color: "#555", lineHeight: "1.6" }}>{desc}</p>
      <p style={{ fontWeight: "bold", color: "#00adb5", marginBottom: "10px" }}>Technologies: {tech}</p>
      <span style={{ color: "#007b83", fontSize: "13px", textDecoration: "underline" }}>{linkLabel}</span>
    </div>
  );
}

export default function Portfolio() {
  const [activePage, setActivePage] = useState("Home");
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [openApp, setOpenApp] = useState(null);

  useEffect(() => {
    if (activePage === "Skills") setTimeout(() => setSkillsVisible(true), 150);
    else setSkillsVisible(false);
  }, [activePage]);

  if (openApp === "skillswap") {
    return (
      <div>
        <button
          onClick={() => setOpenApp(null)}
          style={{
            position: "fixed", top: 14, left: 14, zIndex: 1000,
            background: "#6d28d9", border: "none", color: "white",
            padding: "8px 18px", borderRadius: "6px", cursor: "pointer",
            fontSize: "14px", fontWeight: 600, boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
          }}
        >
          ← Back to Portfolio
        </button>
        <SkillSwapApp />
      </div>
    );
  }

  if (openApp === "foodapp") {
    return (
      <div>
        <button
          onClick={() => setOpenApp(null)}
          style={{
            position: "fixed", top: 14, left: 14, zIndex: 1000,
            background: "#ea580c", border: "none", color: "white",
            padding: "8px 18px", borderRadius: "6px", cursor: "pointer",
            fontSize: "14px", fontWeight: 600, boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
          }}
        >
          ← Back to Portfolio
        </button>
        <FoodApp />
      </div>
    );
  }

  const base = {
    fontFamily: "Arial, sans-serif",
    background: "#f4f4f4",
    minHeight: "100vh",
    color: "#333",
    lineHeight: "1.6",
  };

  return (
    <div style={base}>
      {/* HEADER */}
      <header style={{ background: "#111", color: "white", padding: "20px", textAlign: "center" }}>
        <h1 style={{ margin: "0 0 10px", fontSize: "24px", color: "white" }}>
          {activePage === "Home" ? "WELCOME TO MY PORTFOLIO" : "Shanjana"}
        </h1>
        <nav style={{ marginTop: "10px" }}>
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => setActivePage(link)}
              style={{
                background: "none", border: "none", color: activePage === link ? "#00adb5" : "white",
                margin: "0 15px", cursor: "pointer", fontWeight: "bold",
                fontSize: "15px", textDecoration: activePage === link ? "underline" : "none",
                transition: "color 0.3s",
              }}
            >
              {link}
            </button>
          ))}
        </nav>
      </header>

      {/* HOME */}
      {activePage === "Home" && (
        <div style={{ animation: "fadeIn 1s ease-in" }}>
          <section style={{
            minHeight: "65vh", display: "flex", justifyContent: "center", alignItems: "center",
            background: "linear-gradient(to right, #00acb5, #007a83)", color: "white", padding: "40px",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "40px", maxWidth: "1000px", width: "100%", flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: "260px" }}>
                <h2 style={{ fontSize: "32px", marginBottom: "15px", color: "white" }}>Hello, I'm k.Shanjana</h2>
                <h3 style={{ fontSize: "20px", fontWeight: 500, fontStyle: "italic", opacity: 0.9, marginBottom: "16px", color: "white" }}>Aspiring Web Developer</h3>
                <p style={{ fontSize: "18px", color: "white" }}>
                  I am a First Year Computer Science and Engineering student at KLH University (2025–2029),
                  passionate about Web Development and creating responsive and modern websites.
                </p>
              </div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <img
                  src={SHANJANA_IMG}
                  alt="Shanjana"
                  style={{ width: "250px", height: "250px", borderRadius: "50%", objectFit: "cover", objectPosition: "top", border: "5px solid white", boxShadow: "0 10px 25px rgba(0,0,0,0.3)" }}
                />
              </div>
            </div>
          </section>
          <section style={{ padding: "60px 20px", textAlign: "center", background: "white" }}>
            <h2 style={{ marginBottom: "20px" }}>About Me</h2>
            <p style={{ maxWidth: "700px", margin: "0 auto", fontSize: "16px", color: "#555" }}>
              I am a quick learner and a team player who enjoys working on collaborative projects and exploring innovative ideas.
              I enjoy learning new technologies and improving my development skills.
            </p>
          </section>
        </div>
      )}

      {/* PROJECTS */}
      {activePage === "Projects" && (
        <section style={{ padding: "60px 20px", textAlign: "center", background: "#f9f9f9", animation: "fadeIn 1s ease-in" }}>
          <h2 style={{ marginBottom: "40px", fontSize: "28px" }}>My Projects</h2>
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "30px" }}>
            <ProjectCard
              title="Portfolio Website"
              desc="A personal portfolio website built using HTML and CSS. Includes responsive design and Flexbox layout."
              tech="HTML, CSS"
              linkLabel="portfolio using HTML and CSS"
              onClick={() => setActivePage("Home")}
            />
            <ProjectCard
              title="SkillSwap"
              desc="A platform where students can list skills they can teach and skills they want to learn, then connect with each other to swap knowledge."
              tech="React, Context API, useReducer"
              linkLabel="open SkillSwap app"
              onClick={() => setOpenApp("skillswap")}
            />
            <ProjectCard
              title="Restaurant App"
              desc="A restaurant ordering app that displays a menu, lets users browse dishes, track orders live, and manage deliveries with an easy-to-use interface."
              tech="React, Context API, useReducer"
              linkLabel="open Restaurant app"
              onClick={() => setOpenApp("foodapp")}
            />
          </div>
        </section>
      )}

      {/* SKILLS */}
      {activePage === "Skills" && (
        <section style={{ padding: "60px 20px", animation: "fadeIn 1s ease-in" }}>
          <div style={{ width: "50%", minWidth: "300px", margin: "0 auto" }}>
            <h2 style={{ marginBottom: "30px" }}>Technical Skills</h2>
            {SKILLS.map((s) => (
              <SkillBar key={s.name} {...s} visible={skillsVisible} />
            ))}
          </div>
        </section>
      )}

      {/* CONTACT */}
      {activePage === "Contact" && (
        <section style={{ padding: "60px 20px", animation: "fadeIn 1s ease-in" }}>
          {submitted ? (
            <div style={{ textAlign: "center", padding: "60px" }}>
              <h2 style={{ color: "#00adb5" }}>✅ Message Sent!</h2>
              <p style={{ color: "#555", marginTop: "10px" }}>Thanks for reaching out. I'll get back to you soon!</p>
              <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}
                style={{ marginTop: "20px", background: "#00adb5", color: "white", border: "none", padding: "10px 24px", borderRadius: "5px", cursor: "pointer", fontSize: "15px" }}>
                Send Another
              </button>
            </div>
          ) : (
            <div style={{ width: "350px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "15px", background: "white", padding: "30px", borderRadius: "10px", boxShadow: "0 5px 15px rgba(0,0,0,0.2)" }}>
              <h2 style={{ textAlign: "center", marginBottom: "10px" }}>Contact Me</h2>
              <label style={{ fontWeight: "bold" }}>Name</label>
              <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc", fontSize: "14px" }} />
              <label style={{ fontWeight: "bold" }}>Email</label>
              <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc", fontSize: "14px" }} />
              <label style={{ fontWeight: "bold" }}>Message</label>
              <textarea rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc", fontSize: "14px", fontFamily: "Arial" }} />
              <button
                onClick={() => { if (form.name && form.email && form.message) setSubmitted(true); }}
                style={{ padding: "10px", border: "none", background: "#00adb5", color: "white", cursor: "pointer", fontSize: "16px", borderRadius: "5px" }}
              >
                Send Message
              </button>
            </div>
          )}
        </section>
      )}

      <footer style={{ background: "#111", color: "white", textAlign: "center", padding: "15px", marginTop: "40px" }}>
        <p>© 2026 Shanjana | All Rights Reserved</p>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        button:hover { opacity: 0.85; }
      `}</style>
    </div>
  );
}
