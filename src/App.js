
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import {
  ArrowUpRight,
  Menu,
  X,
  Github,
  Mail,
  Download,
  ExternalLink
} from "lucide-react";
import { Toaster, toast } from "sonner";
import "@/App.css";

const portrait =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85";

const projects = [
  {
    title: "HotServe",
    type: "FOOD ORDERING UI / 01",
    text: "A food-delivery interface focused on browsing food items and a clear, user-friendly ordering experience.",
    tags: ["HTML", "CSS", "JavaScript"],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    color: "mint",
    githubLink: "https://github.com/Lohi88/HotServe",
    demoLink:
      "https://www.linkedin.com/posts/lohitha-kopanathi-3a77392b6_webdevelopment-fullstack-nodejs-ugcPost-7371195594553344001-_UNz/"
  },
  {
    title: "Airbnb",
    type: "ACCOMMODATION UI / 02",
    text: "An Airbnb-inspired frontend with responsive listing pages, filtering and navigation between views.",
    tags: ["React", "Frontend", "CSS"],
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    color: "butter",
    githubLink: "https://github.com/Lohi88/Airbnb",
    demoLink:
      "https://www.linkedin.com/posts/lohitha-kopanathi-3a77392b6_from-localhost-to-live-my-online-ugcPost-7367792904339169280-S2qO/?highlightedUpdateUrn=urn%3Ali%3Aactivity%3A7367792905211625474&highlightedUpdateType=SOCIAL_SHARE&origin=SOCIAL_SHARE&utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAEvtZe8Bl_sYHsJzCWpEUUv7lqvPyHXYUJk&utm_campaign=whatsapp"
  },
  {
    title: "Connectra",
    type: "VIDEO MEETING APP / 03",
    text: "A meeting application built around room creation and joining, with real-time video communication and chat features.",
    tags: ["React", "Node.js", "Express", "Socket.IO", "WebRTC"],
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
    color: "peach",
    githubLink: null,
    demoLink:
      "https://www.linkedin.com/posts/lohitha-kopanathi-3a77392b6_connectra-real-time-video-meeting-platform-ugcPost-7465019919055699968-hiGf/"
  },
  {
    title: "GitNovaX",
    type: "DEVELOPER PLATFORM / 04",
    text: "A GitHub-inspired application with user authentication, repository creation and profile/dashboard interfaces.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    image:
      "https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&w=1200&q=80",
    color: "lilac",
    githubLink: null,
    demoLink: null
  }
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const navItems = ["home", "about", "skills", "projects", "contact"];

const navLabels = {
  home: "Home",
  about: "About Me",
  skills: "Skills",
  projects: "Projects",
  contact: "Contact"
};

// SKILLS

const skillGroups = [
  {
    title: "Tech skills",
    items: [
      { name: "Java", icon: "Ja", color: "#e76f00" },
      { name: "HTML5", icon: "H5", color: "#f04e23" },
      { name: "CSS3", icon: "C3", color: "#1877bd" },
      { name: "JavaScript", icon: "JS", color: "#ffdc16", dark: true },
      { name: "React", icon: "Re", color: "#24272d" },
      { name: "Tailwind CSS", icon: "Tw", color: "#06b6d4" },
      { name: "Bootstrap", icon: "Bs", color: "#7952b3" },
      { name: "Node.js", icon: "No", color: "#299b38" },
      { name: "Express", icon: "Ex", color: "#333333" },
      { name: "MongoDB", icon: "Mg", color: "#43a34d" },
      { name: "SQL", icon: "SQ", color: "#376c96" }
    ]
  },
  {
    title: "Tools",
    items: [
      { name: "Git", icon: "Gi", color: "#f04e32" },
      { name: "GitHub", icon: "GH", color: "#202124" },
      { name: "Postman", icon: "Pm", color: "#ff6937" },
      { name: "VS Code", icon: "VS", color: "#087dcc" },
      { name: "Netlify", icon: "Nt", color: "#00bfae", dark: true },
      { name: "Render", icon: "Rn", color: "#40dcb3", dark: true }
    ]
  }
];

function App() {
  const [menu, setMenu] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true
    });

    let frame;

    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });

    setMenu(false);
  };

  const submit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:lohithakopanathi@gmail.com?subject=${subject}&body=${body}`;

    toast.success("Your email app is opening with the message.");

    setForm({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div className="site-shell">
      <Toaster position="bottom-right" richColors />

      {/* NAVIGATION */}

      <header className="topbar" data-testid="site-header">
        <button
          className="brand"
          onClick={() => scrollTo("home")}
          data-testid="brand-home"
        >
          <span className="brand-mark">LK</span>
          <span>
            Lokeswari
            <br />
            <em>Kopanathi</em>
          </span>
        </button>

        <nav className="desktop-nav" data-testid="desktop-navigation">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              data-testid={`nav-${item}`}
            >
              {navLabels[item]}
            </button>
          ))}
        </nav>

       <a
  className="nav-cta"
  href="https://drive.google.com/file/d/1R1bRPn8awtRsB_JjPhrtzDgGqB8F5gor/view?usp=sharing"
  target="_blank"
  rel="noopener noreferrer"
  data-testid="nav-resume-cta"
>
  Resume <Download size={15} />
</a>
        <button
          className="menu-toggle"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle menu"
          data-testid="mobile-menu-button"
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mobile-nav"
            data-testid="mobile-navigation"
          >
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                data-testid={`mobile-nav-${item}`}
              >
                {navLabels[item]} <ArrowUpRight size={15} />
              </button>
            ))}

           <a
  href="https://drive.google.com/file/d/1R1bRPn8awtRsB_JjPhrtzDgGqB8F5gor/view?usp=sharing"
  target="_blank"
  rel="noopener noreferrer"
  className="mobile-resume-link"
>
  Resume <Download size={15} />
</a>
          </motion.div>
        )}
      </AnimatePresence>

      <main>

        {/* HERO SECTION */}

        <section className="intro-hero" id="home">
          <style>{`
            .intro-hero {
              width: 100%;
              min-height: 650px;
              padding: 95px 7.5% 75px;
              display: flex;
              align-items: center;
              background: #f7f8fc;
              border-bottom: 1px solid #dfe3ed;
              color: #111629;
            }

            .intro-container {
              width: 100%;
              max-width: 1350px;
              margin: 0 auto;
              display: grid;
              grid-template-columns: 1.15fr 0.85fr;
              align-items: center;
              gap: 55px;
            }

            .intro-content {
              width: 100%;
            }

            .intro-eyebrow {
              color: #009d91;
              font-size: 17px;
              font-weight: 700;
              letter-spacing: 2px;
              margin-bottom: 28px;
            }

            .intro-heading {
              font-size: clamp(42px, 5.5vw, 76px);
              font-weight: 800;
              line-height: 1.12;
              letter-spacing: -3px;
              margin: 0 0 28px;
              color: #111629;
            }

            .intro-heading span {
              color: #5145ed;
            }

            .intro-description {
              max-width: 700px;
              font-size: clamp(16px, 1.7vw, 20px);
              line-height: 1.7;
              color: #34415d;
              margin: 0 0 32px;
            }

            .intro-actions {
              display: flex;
              flex-wrap: wrap;
              gap: 12px;
            }

            .intro-button {
              min-height: 56px;
              padding: 0 23px;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 10px;
              border: 2px solid #5145ed;
              border-radius: 14px;
              background: #5145ed;
              color: white;
              font-size: 16px;
              font-weight: 700;
              text-decoration: none;
              transition: 0.25s ease;
            }

            .intro-button:hover {
              transform: translateY(-3px);
              background: #4035d5;
            }

            .intro-button.outline {
              background: transparent;
              color: #5145ed;
            }

            .intro-button.outline:hover {
              background: #5145ed;
              color: white;
            }

            .intro-visual {
              position: relative;
              width: 100%;
              max-width: 480px;
              margin: 0 auto;
              padding: 20px;
            }

            .intro-image-frame {
              position: relative;
              width: 100%;
              height: 480px;
              overflow: hidden;
              border-radius: 35px;
              background: #e5e7f2;
              box-shadow: 0 25px 60px rgba(34, 39, 80, 0.14);
              z-index: 2;
            }

            .intro-image-frame img {
              width: 100%;
              height: 100%;
              display: block;
              object-fit: cover;
              object-position: center;
            }

            .intro-image-note {
              position: absolute;
              bottom: 22px;
              left: 22px;
              padding: 15px 20px;
              border-radius: 15px;
              background: white;
              color: #34415d;
              font-size: 13px;
              line-height: 1.5;
              box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
              z-index: 3;
            }

            .intro-image-note strong {
              color: #5145ed;
              font-size: 17px;
            }

            .intro-image-decoration {
              position: absolute;
              width: 150px;
              height: 150px;
              border: 2px solid #5145ed;
              border-radius: 35px;
              right: 0;
              top: 0;
              z-index: 1;
            }

            .intro-image-stamp {
              position: absolute;
              top: 55px;
              right: -12px;
              padding: 15px 19px;
              background: #009d91;
              color: white;
              border-radius: 14px;
              font-size: 12px;
              font-weight: 800;
              line-height: 1.5;
              letter-spacing: 1px;
              transform: rotate(8deg);
              z-index: 4;
              box-shadow: 0 8px 20px rgba(0, 157, 145, 0.2);
            }

            @media (max-width: 900px) {
              .intro-hero {
                padding: 75px 6% 65px;
              }

              .intro-container {
                grid-template-columns: 1fr;
                gap: 50px;
              }

              .intro-content {
                text-align: center;
              }

              .intro-description {
                margin-left: auto;
                margin-right: auto;
              }

              .intro-actions {
                justify-content: center;
              }

              .intro-visual {
                max-width: 430px;
              }

              .intro-image-frame {
                height: 420px;
              }
            }

            @media (max-width: 650px) {
              .intro-hero {
                padding: 65px 22px 55px;
              }

              .intro-eyebrow {
                font-size: 14px;
                margin-bottom: 20px;
              }

              .intro-heading {
                font-size: clamp(39px, 10vw, 56px);
                letter-spacing: -2px;
              }

              .intro-description {
                font-size: 16px;
                line-height: 1.65;
              }

              .intro-button {
                min-height: 50px;
                padding: 0 16px;
                font-size: 14px;
              }

              .intro-visual {
                max-width: 340px;
                padding: 12px;
              }

              .intro-image-frame {
                height: 350px;
                border-radius: 25px;
              }

              .intro-image-stamp {
                right: -5px;
                top: 35px;
                font-size: 10px;
              }

              .intro-image-decoration {
                width: 100px;
                height: 100px;
              }
            }
          `}</style>

          <div className="intro-container">
            <div className="intro-content">
              <motion.p
                className="intro-eyebrow"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                HELLO, I AM
              </motion.p>

              <motion.h1
                className="intro-heading"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
              >
                Lokeswari Lohitha,
                <br />
                <span>MERN Stack Developer</span>
              </motion.h1>

              <motion.p
                className="intro-description"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                MERN Stack Developer from Hyderabad and a B.Tech graduate
                in Artificial Intelligence and Data Science. I build
                responsive, user-friendly full-stack web applications
                using React, Node.js, Express.js and MongoDB. Open to
                Software Developer and Full Stack Developer opportunities.
              </motion.p>

              <motion.div
                className="intro-actions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45 }}
              >
               <a
  href="https://drive.google.com/file/d/1R1bRPn8awtRsB_JjPhrtzDgGqB8F5gor/view?usp=sharing"
  target="_blank"
  rel="noopener noreferrer"
  className="intro-button"
>
  View Resume <ExternalLink size={18} />
</a>

                <a
                  href="/resume.pdf"
                  download="Lokeswari_Lohitha_Resume.pdf"
                  className="intro-button outline"
                >
                  Download Resume <Download size={18} />
                </a>
              </motion.div>
            </div>

            <motion.div
              className="intro-visual"
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.25 }}
            >
              <div className="intro-image-decoration"></div>

              <div className="intro-image-frame">
                <img src={portrait} alt="Creative workspace" />

                <div className="intro-image-note">
                  Open to
                  <br />
                  <strong>Opportunities ↗</strong>
                </div>
              </div>

              <div className="intro-image-stamp">
                MERN STACK
                <br />
                DEVELOPER
              </div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT AND EDUCATION */}

        <motion.section
          className="about section-pad"
          id="about"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          data-testid="about-section"
        >
          <div className="section-label">01 / ABOUT ME</div>

          <div className="about-grid">
            <div>
              <h2>
                I learn by building
                <br />
                <i>and build to connect.</i>
              </h2>

              <p className="lead">
                I’m a recent B.Tech graduate in Artificial Intelligence
                and Data Science from SRKR Engineering College. I enjoy
                turning ideas into responsive, user-friendly web
                applications and continuously improving my development
                skills.
              </p>
            </div>

            <div className="stats-grid">
              {[
                ["2026", "B.Tech graduate"],
                ["8.86", "CGPA / 10"],
                ["MERN", "full-stack focus"]
              ].map(([num, label]) => (
                <div className="stat" key={label}>
                  <strong>{num}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* EDUCATION TIMELINE */}

          <div className="education-reference">
            <style>{`
              .education-reference {
                width: 100%;
                margin-top: 75px;
                color: #101827;
              }

              .education-reference,
              .education-reference * {
                box-sizing: border-box;
              }

              .education-reference .education-heading {
                font-size: 30px;
                font-weight: 700;
                margin: 0 0 42px;
                color: #101827;
                line-height: 1.3;
              }

              .education-reference .education-timeline {
                position: relative;
                padding-left: 37px;
              }

              .education-reference .education-timeline::before {
                content: "";
                position: absolute;
                left: 11px;
                top: 10px;
                bottom: 10px;
                width: 4px;
                border-radius: 10px;
                background: linear-gradient(
                  to bottom,
                  #5145f5,
                  #5145f5 45%,
                  #089e91
                );
              }

              .education-reference .education-card {
                position: relative;
                background: #ffffff;
                border: 1px solid #dce2ef;
                border-radius: 21px;
                padding: 22px 25px;
                margin-bottom: 20px;
                min-height: 130px;
              }

              .education-reference .education-card:last-child {
                margin-bottom: 0;
              }

              .education-reference .education-dot {
                position: absolute;
                left: -37px;
                top: 27px;
                width: 27px;
                height: 27px;
                border: 5px solid #5145f5;
                border-radius: 50%;
                background: #f7f8fc;
                z-index: 2;
              }

              .education-reference .education-date {
                display: inline-block;
                background: #eef0ff;
                color: #3730a3;
                padding: 7px 15px;
                border-radius: 30px;
                font-size: 16px;
                font-weight: 700;
                letter-spacing: 0.4px;
                margin-bottom: 14px;
                line-height: 1.2;
              }

              .education-reference .education-card h3 {
                font-size: 23px;
                font-weight: 700;
                color: #101827;
                margin: 0 0 9px;
                line-height: 1.3;
              }

              .education-reference .education-card p {
                font-size: 17px;
                font-weight: 400;
                color: #34415d;
                margin: 0;
                line-height: 1.5;
              }

              @media (max-width: 650px) {
                .education-reference {
                  margin-top: 50px;
                }

                .education-reference .education-heading {
                  font-size: 25px;
                  margin-bottom: 30px;
                }

                .education-reference .education-timeline {
                  padding-left: 30px;
                }

                .education-reference .education-timeline::before {
                  left: 9px;
                }

                .education-reference .education-dot {
                  left: -30px;
                  width: 23px;
                  height: 23px;
                  border-width: 4px;
                }

                .education-reference .education-card {
                  padding: 18px;
                  border-radius: 17px;
                  min-height: auto;
                }

                .education-reference .education-card h3 {
                  font-size: 18px;
                }

                .education-reference .education-card p {
                  font-size: 14px;
                }

                .education-reference .education-date {
                  font-size: 14px;
                }
              }
            `}</style>

            <h2 className="education-heading">Education</h2>

            <div className="education-timeline">
              <div className="education-card">
                <span className="education-dot"></span>

                <span className="education-date">
                  2022 to 2026
                </span>

                <h3>
                  B.Tech in Artificial Intelligence and Data Science
                </h3>

                <p>
                  SRKR Engineering College, Bhimavaram. CGPA: 8.86 / 10.
                </p>
              </div>

              <div className="education-card">
                <span className="education-dot"></span>

                <span className="education-date">
                  2020 to 2022
                </span>

                <h3>Intermediate (12th), MPC</h3>

                <p>Veda Junior College. 91%.</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* SKILLS SECTION */}

        <section className="skills-reference" id="skills">
          <style>{`
            .skills-reference {
              width: 100%;
              background: #f7f8fc;
              color: #101827;
              padding: 12px 0 80px;
              border-bottom: 1px solid #dfe3ed;
            }

            .skills-reference,
            .skills-reference * {
              box-sizing: border-box;
            }

            .skills-reference .skills-container {
              max-width: 1440px;
              margin: 0 auto;
              padding: 0 28px;
            }

            .skills-reference .skills-heading {
              font-size: 48px;
              font-weight: 700;
              margin: 0 0 10px;
              color: #101827;
              letter-spacing: normal;
              line-height: 1.2;
            }

            .skills-reference .skills-description {
              font-size: 20px;
              color: #34415d;
              margin: 0 0 38px;
              line-height: 1.5;
            }

            .skills-reference .skills-group h3 {
              font-size: 22px;
              font-weight: 600;
              color: #009d91;
              margin: 0 0 14px;
            }

            .skills-reference .skills-grid {
              display: grid;
              grid-template-columns: repeat(6, minmax(0, 1fr));
              gap: 15px;
            }

            .skills-reference .skill-card {
              min-height: 87px;
              padding: 15px 17px;
              display: flex;
              align-items: center;
              gap: 12px;
              background: #ffffff;
              border: 1px solid #dce2ef;
              border-radius: 18px;
              transition: transform 0.2s ease, box-shadow 0.2s ease;
            }

            .skills-reference .skill-card:hover {
              transform: translateY(-3px);
              box-shadow: 0 6px 16px rgba(30, 45, 75, 0.08);
            }

            .skills-reference .skill-icon {
              width: 43px;
              height: 43px;
              min-width: 43px;
              border-radius: 12px;
              display: flex;
              align-items: center;
              justify-content: center;
              color: white;
              font-size: 15px;
              font-weight: 700;
            }

            .skills-reference .skill-icon.dark-text {
              color: #101827;
            }

            .skills-reference .skill-name {
              font-size: 18px;
              font-weight: 500;
              color: #101827;
              line-height: 1.3;
            }

            .skills-reference .tools-group {
              margin-top: 35px;
            }

            @media (max-width: 1100px) {
              .skills-reference .skills-grid {
                grid-template-columns: repeat(3, minmax(0, 1fr));
              }
            }

            @media (max-width: 650px) {
              .skills-reference {
                padding: 25px 0 55px;
              }

              .skills-reference .skills-container {
                padding: 0 18px;
              }

              .skills-reference .skills-heading {
                font-size: 38px;
              }

              .skills-reference .skills-description {
                font-size: 16px;
              }

              .skills-reference .skills-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 10px;
              }

              .skills-reference .skill-card {
                min-height: 75px;
                padding: 10px;
                gap: 9px;
                border-radius: 14px;
              }

              .skills-reference .skill-icon {
                width: 38px;
                height: 38px;
                min-width: 38px;
                font-size: 13px;
              }

              .skills-reference .skill-name {
                font-size: 14px;
              }

              .skills-reference .skills-group h3 {
                font-size: 19px;
              }

              .skills-reference .tools-group {
                margin-top: 30px;
              }
            }
          `}</style>

          <div className="skills-container">
            <h2 className="skills-heading">Skills</h2>

            <p className="skills-description">
              The technologies and tools used to build the projects below.
            </p>

            {skillGroups.map((group) => (
              <div
                className={`skills-group ${
                  group.title === "Tools" ? "tools-group" : ""
                }`}
                key={group.title}
              >
                <h3>{group.title}</h3>

                <div className="skills-grid">
                  {group.items.map((skill) => (
                    <div
                      className="skill-card"
                      key={skill.name}
                      data-testid={`skill-${skill.name
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                    >
                      <div
                        className={`skill-icon ${
                          skill.dark ? "dark-text" : ""
                        }`}
                        style={{ backgroundColor: skill.color }}
                      >
                        {skill.icon}
                      </div>

                      <span className="skill-name">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}

        <motion.section
          className="projects section-pad"
          id="projects"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          data-testid="projects-section"
        >
          <style>{`
            .project-actions {
              display: flex;
              flex-wrap: wrap;
              gap: 10px;
              margin-top: 22px;
              width: 100%;
            }

            .project-link-button {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              min-height: 43px;
              padding: 10px 18px;
              border: 1px solid #202124;
              border-radius: 30px;
              background: #202124;
              color: #ffffff;
              font-size: 14px;
              font-weight: 600;
              line-height: 1.2;
              text-decoration: none;
              white-space: nowrap;
              cursor: pointer;
              transition: background 0.2s ease, color 0.2s ease,
                transform 0.2s ease, opacity 0.2s ease;
            }

            .project-link-button:hover:not(:disabled) {
              background: transparent;
              color: #202124;
              transform: translateY(-2px);
            }

            .project-link-button:focus-visible {
              outline: 3px solid #5145f5;
              outline-offset: 3px;
            }

            .project-link-button:disabled {
              opacity: 0.4;
              cursor: not-allowed;
              pointer-events: none;
            }

            @media (max-width: 650px) {
              .project-actions {
                gap: 8px;
                margin-top: 18px;
              }

              .project-link-button {
                flex: 1 1 120px;
                min-height: 42px;
                padding: 10px 12px;
                font-size: 13px;
              }
            }
          `}</style>

          <div className="section-label">03 / SELECTED WORK</div>

          <div className="projects-head">
            <h2>
              A few things
              <br />
              <i>I’ve built.</i>
            </h2>

            <p>
              A selection of web projects exploring useful features
              and thoughtful interfaces.
            </p>
          </div>

          <div className="project-list">
            {projects
              .slice(0, expanded ? 4 : 3)
              .map((project, index) => (
                <motion.article
                  className={`project-card ${project.color}`}
                  key={project.title}
                  whileHover={{ y: -7 }}
                  data-testid={`project-card-${project.title.toLowerCase()}`}
                >
                  <div className="project-meta">
                    <span>{project.type}</span>
                    <span>0{index + 1} / 04</span>
                  </div>

                  <div className="project-image">
                    <img
                      src={project.image}
                      alt={`${project.title} project visual`}
                      loading="lazy"
                    />

                    <div className="image-overlay">
                      <span>Project details</span>
                    </div>
                  </div>

                  <div className="project-copy">
                    <h3>{project.title}</h3>

                    <p>{project.text}</p>

                    <div className="tag-row">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <div className="project-actions">
                      {project.githubLink ? (
                        <a
                          className="project-link-button"
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} GitHub repository`}
                        >
                          <Github size={17} />
                          GitHub
                        </a>
                      ) : (
                        <button
                          type="button"
                          className="project-link-button"
                          disabled
                          aria-label={`${project.title} GitHub link unavailable`}
                        >
                          <Github size={17} />
                          GitHub
                        </button>
                      )}

                      {project.demoLink ? (
                        <a
                          className="project-link-button"
                          href={project.demoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} live demo`}
                        >
                          <ExternalLink size={17} />
                          Live Demo
                        </a>
                      ) : (
                        <button
                          type="button"
                          className="project-link-button"
                          disabled
                          aria-label={`${project.title} live demo unavailable`}
                        >
                          <ExternalLink size={17} />
                          Live Demo
                        </button>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
          </div>

          <button
            className="outline-button"
            onClick={() => setExpanded(!expanded)}
            data-testid="projects-expand-button"
          >
            {expanded ? "Show less" : "View all projects"}
            <ArrowUpRight size={17} />
          </button>
        </motion.section>

       
        {/* GITHUB STATS */}

        <section
          className="github-section section-pad"
          data-testid="github-stats-section"
        >
          <div className="github-section-heading">
            <div>
              <h2>GitHub Stats</h2>
            </div>

            <a
              href="https://github.com/Lohi88"
              target="_blank"
              rel="noopener noreferrer"
              className="github-profile-button"
              data-testid="github-profile-link"
            >
              <Github size={17} />
              Visit GitHub
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="github-stat-cards">
            <div className="github-stat-card">
              <strong>26</strong>
              <span className="github-stat-caption">
                Public repositories
              </span>
            </div>

            <div className="github-stat-card">
              <strong>57</strong>
              <span className="github-stat-caption">
                Contributions
              </span>
            </div>
          </div>

          <div className="github-activity-card">
            <div className="github-contribution-grid">
              {Array.from({ length: 364 }).map((_, index) => {
                const level =
                  (index * 7 + Math.floor(index / 9) * 3) % 5;

                return (
                  <span
                    key={index}
                    className={`contribution-dot ${
                      level > 0 ? `level-${Math.min(level, 3)}` : ""
                    }`}
                  />
                );
              })}
            </div>

            <p className="github-activity-caption">
              Contribution calendar · Sample visualization
            </p>
          </div>
        </section>
        {/* CONTACT */}

        <motion.section
          className="contact-reference"
          id="contact"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          data-testid="contact-section"
        >
          <style>{`
            .contact-reference {
              width: 100%;
              padding: 65px 40px 80px;
              background: #f7f8fc;
              color: #111827;
              border-top: 1px solid #e0e5ef;
            }

            .contact-reference,
            .contact-reference * {
              box-sizing: border-box;
            }

            .contact-reference .contact-container {
              max-width: 1350px;
              margin: 0 auto;
            }

            .contact-reference h2 {
              margin: 0 0 12px;
              font-size: 48px;
              font-weight: 800;
              line-height: 1.2;
              letter-spacing: -1.5px;
              color: #111827;
            }

            .contact-reference .contact-description {
              margin: 0 0 35px;
              color: #667085;
              font-size: 18px;
              line-height: 1.6;
            }

            .contact-reference .contact-layout {
              display: grid;
              grid-template-columns: 1fr 1.1fr;
              gap: 25px;
              align-items: stretch;
            }

            .contact-reference .contact-details {
              display: flex;
              flex-direction: column;
              gap: 17px;
            }

            .contact-reference .contact-detail-card {
              min-height: 102px;
              padding: 20px 23px;
              display: flex;
              flex-direction: column;
              justify-content: center;
              gap: 7px;
              background: #fff;
              border: 1px solid #e0e5ef;
              border-radius: 19px;
              text-decoration: none;
              transition: transform .2s ease, box-shadow .2s ease;
            }

            .contact-reference .contact-detail-card:hover {
              transform: translateY(-3px);
              box-shadow: 0 8px 22px rgba(30, 41, 59, .07);
            }

            .contact-reference .detail-label {
              color: #667085;
              font-size: 13px;
              font-weight: 600;
              letter-spacing: 1px;
              text-transform: uppercase;
            }

            .contact-reference .detail-value {
              color: #111827;
              font-size: 18px;
              font-weight: 700;
              overflow-wrap: anywhere;
            }

            .contact-reference .contact-form-card {
              padding: 28px;
              background: #fff;
              border: 1px solid #e0e5ef;
              border-radius: 20px;
            }

            .contact-reference .contact-form-card h3 {
              margin: 0 0 20px;
              color: #111827;
              font-size: 24px;
              font-weight: 700;
            }

            .contact-reference .contact-form {
              display: flex;
              flex-direction: column;
              gap: 19px;
            }

            .contact-reference .contact-form label {
              display: flex;
              flex-direction: column;
              gap: 9px;
              color: #202938;
              font-size: 15px;
              font-weight: 600;
              text-transform: none;
            }

            .contact-reference .contact-form input,
            .contact-reference .contact-form textarea {
              width: 100%;
              padding: 14px 15px;
              border: 1px solid #dce2ec;
              border-radius: 13px;
              outline: none;
              background: #f7f8fc;
              color: #111827;
              font-family: Inter, sans-serif;
              font-size: 15px;
              transition: border-color .2s ease, box-shadow .2s ease;
            }

            .contact-reference .contact-form input {
              height: 56px;
            }

            .contact-reference .contact-form textarea {
              min-height: 145px;
              resize: vertical;
            }

            .contact-reference .contact-form input:focus,
            .contact-reference .contact-form textarea:focus {
              border-color: #5145ed;
              box-shadow: 0 0 0 3px rgba(81, 69, 237, .1);
            }

            .contact-reference .contact-submit {
              align-self: flex-start;
              min-height: 56px;
              padding: 0 27px;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 10px;
              border: 0;
              border-radius: 14px;
              background: #5145ed;
              color: #fff;
              font-size: 16px;
              font-weight: 700;
              cursor: pointer;
              transition: .2s ease;
            }

            .contact-reference .contact-submit:hover {
              background: #4035d5;
              transform: translateY(-2px);
            }

            @media (max-width: 800px) {
              .contact-reference {
                padding: 65px 22px;
              }

              .contact-reference .contact-layout {
                grid-template-columns: 1fr;
              }

              .contact-reference h2 {
                font-size: 40px;
              }
            }

            @media (max-width: 480px) {
              .contact-reference {
                padding: 50px 18px;
              }

              .contact-reference h2 {
                font-size: 35px;
              }

              .contact-reference .contact-description {
                font-size: 15px;
              }

              .contact-reference .contact-detail-card {
                min-height: 90px;
                padding: 17px;
              }

              .contact-reference .detail-value {
                font-size: 15px;
              }

              .contact-reference .contact-form-card {
                padding: 20px 16px;
              }
            }
          `}</style>

          <div className="contact-container">
            <h2>Contact</h2>

            <p className="contact-description">
              Open to Frontend Developer and Full-stackDeveloper
              opportunities and internships. Reach out any time.
            </p>

            <div className="contact-layout">

              {/* LEFT: CONTACT DETAILS */}

              <div className="contact-details">
                <a
                  className="contact-detail-card"
                  href="https://www.linkedin.com/in/lohitha-kopanathi-3a77392b6/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="detail-label">LinkedIn</span>
                  <span className="detail-value">
                    linkedin.com/in/lohitha-kopanathi
                  </span>
                </a>

                <a
                  className="contact-detail-card"
                  href="https://github.com/Lohi88"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="detail-label">GitHub</span>
                  <span className="detail-value">
                    github.com/Lohi88
                  </span>
                </a>

                <a
                  className="contact-detail-card"
                  href="mailto:lohithakopanathi@gmail.com"
                >
                  <span className="detail-label">Email</span>
                  <span className="detail-value">
                    lohithakopanathi@gmail.com
                  </span>
                </a>
              </div>

              {/* RIGHT: CONTACT FORM */}

              <div className="contact-form-card">
                <h3>Send a message</h3>

                <form
                  className="contact-form"
                  onSubmit={submit}
                  data-testid="contact-form"
                >
                  <label>
                    Name

                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Your name"
                      data-testid="contact-name-input"
                    />
                  </label>

                  <label>
                    Email

                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@email.com"
                      data-testid="contact-email-input"
                    />
                  </label>

                  <label>
                    Message

                    <textarea
                      required
                      rows="5"
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Write your message..."
                      data-testid="contact-message-input"
                    />
                  </label>

                  <button
                    className="contact-submit"
                    type="submit"
                    data-testid="contact-submit-button"
                  >
                    Send Message <ArrowUpRight size={18} />
                  </button>
                </form>
              </div>

            </div>
          </div>
        </motion.section>
      </main>

      {/* FOOTER */}

      <footer className="footer section-pad">
        <span>
          © {new Date().getFullYear()} Lokeswari Lohitha Kopanathi
        </span>

        <span>Made with curiosity & good coffee</span>

        <button
          onClick={() => scrollTo("home")}
          data-testid="back-to-top-button"
        >
          Back to top ↑
        </button>
      </footer>
    </div>
  );
}

export default App;
