const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();



const { engine } = require("express-handlebars");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

// Setup Handlebars
app.engine(
  "hbs",
  engine({
    extname: ".hbs",
    defaultLayout: "main",
    layoutsDir: __dirname + "/views/layouts/",
    partialsDir: __dirname + "/views/partials/",
  })
);
app.set("view engine", "hbs");
app.set("views", "./views");

const userRouter = require("./route/userRouter.js");
const tutorRouter = require("./route/tutorRouter.js");
const messageRouter = require("./route/messageRouter.js");
const reviewsRouter = require("./route/reviewsRouter.js");
const loginRouter = require("./route/loginRouter.js");
const subjectRouter = require("./route/subjectRouter.js");
console.log('Loaded routers');

// Serve static files
app.use(express.static("public"));

// API routers
app.use("/api/users", userRouter);
app.use("/api/tutors", tutorRouter);
app.use("/api/messages", messageRouter);
app.use("/api/reviews", reviewsRouter);
app.use("/api/login", loginRouter);
app.use("/api/subjects", subjectRouter);
console.log('Routes registered');

// Redirect root to about.html
// app.get('/', (req, res) => {
//     res.redirect('/HomePage.html');
// });
app.get("/", (req, res) => {
  res.render("home", {
    title: "Home",
    pageCSS: "output.css",
    // No bodyClass, so it uses default bg-slate-900
  });
});
app.get("/signup", (req, res) => {
  res.render("signup", {
    title: "Sign Up",
    bodyClass: "bg-gray-50",
  });
});
app.get("/login", (req, res) => {
  res.render("login", {
    title: "Login",
    bodyClass: "bg-gray-50",
  });
});
app.get("/search", (req, res) => {
  res.render("search", {
    title: "Search Tutors",
    bodyClass: "bg-gray-50 text-slate-100",
    pageCSS: "search.css",
    pageJS: "search.js",
  });
});
app.get("/blog", (req, res) => {
  res.render("blog", {
    title: "Resources & Blog",
    bodyClass:
      "bg-gradient-to-br from-slate-100 via-gray-100 to-slate-100 min-h-screen",
    pageCSS: "BlogPage.css",
    pageJS: "resources-app.js",
  });
});
app.get("/realtime-tutoring", (req, res) => {
  res.render("realtime-tutoring", {
    title: "Realtime tutoring - Gator Aid",
    bodyClass: "bg-grayi-50",
    pageCSS: "nstant-help.css",
    pageJS: "realtime-tutoring.js",
  });
});
app.get("/interview-prep", (req, res) => {
  res.render("interview-prep", {
    title: "First Interview Prep Guide - Gator Aid Blog",
    bodyClass: "bg-gray-50",
  });
});
app.get("/linkedin-tips", (req, res) => {
  res.render("linkedin-tips", {
    title: "LinkedIn Profile Tips - Gator Aid Blog",
    bodyClass: "bg-gray-50",
  });
});
app.get("/tutor-profile", (req, res) => {
  res.render("tutor-profile", {
    title: "Tutor Profile",
    bodyClass: "bg-gray-50 min-h-screen",
    pageCSS: "tutor-profile.css",
    pageJS: "tutor-profile.js",
  });
});
app.get("/book-session", (req, res) => {
  res.render("book-session", {
    title: "Book Session",
    bodyClass: "bg-gray-50",
    pageJS: "booking.js",
  });
});
app.get("/student-messages", (req, res) => {
  res.render("student-messages", {
    title: "My Messages - Gator Aid",
    bodyClass: "bg-gray-50",
    pageCSS: "",
    pageJS: "student-messages.js",
  });
});
app.get("/gator-connect", (req, res) => {
  res.render("gator-connect", {
    title: "Gator Connect",
    bodyClass: "bg-gray-50 min-h-screen",
    pageCSS: "messages.css",
    pageJS: "sessions.js",
  });
});
app.get("/elavator-pitch", (req, res) => {
  res.render("elavator-pitch", {
    title: "Elevator Pitch Examples - Gator Aid Blog",
    bodyClass: "bg-gray-50",
  });
});
app.get("/about", (req, res) => {
  res.render("about", {
    title: "Our Team",
    bodyClass: "bg-gray text-slate-700",
    pageJS: "script.js",
  });
});
app.get("/faq", (req, res) => {
  res.render("faq", {
    title: "FAQ",
    bodyClass: "bg-gray-50",
  });
});
app.get("/tutor-dashboard", (req, res) => {
  res.render("tutor-dashboard", {
    title: "Tutor Dashboard",
    bodyClass: "bg-gray-50",
    pageCSS: "tutor-dashboard.css",
    pageJS: "tutor-dashboard.js",
  });
});
app.get("/student-dashboard", (req, res) => {
  res.render("student-dashboard", {
    title: "Student Dashboard",
    bodyClass: "bg-gray-50",
    pageCSS: "student-dashboard.css",
    pageJS: "student-dashboard.js",
  });
});
app.get("/tutor-signup", (req, res) => {
  res.render("tutor-signup", {
    title: "Become a Tutor",
    bodyClass: "bg-gray-50",
  });
});

//for the study groups
app.get("/study-groups", (req, res) => {
  res.render("study-groups", {
    title: "Study groups",
    bodyClass: "bg-gray-50",
  });
});

//study group questions page
app.get("/study-groups-search", (req, res) => {
  res.render("study-groups-search", {
    title: "search for Study groups",
    bodyClass: "bg-gray-50",
  });
});

// forthe qa page
app.get("/qa-board", (req, res) => {
  res.render("qa-board", {
    title: "Question Forum",
    bodyClass: "bg-gray-50",
  });
});

app.get("/qa-board-questions", (req, res) => {
  res.render("qa-board-questions", {
    title: "ask your Question",
    bodyClass: "bg-gray-50",
  });
});

// Profile setup (first time - after signup)
app.get("/tutor-profile-setup", (req, res) => {
  res.render("tutor-profile-edit", {
    title: "Setup Your Profile",
    bodyClass: "bg-gray-50",
    isNewProfile: true,
  });
});
app.get("/become-tutor", (req, res) => {
  res.render("become-tutor", {
    title: "Become a Tutor",
    bodyClass: "bg-gray-50",
  });
});

// Profile edit (existing tutors)
app.get("/tutor-profile-edit", (req, res) => {
  res.render("tutor-profile-edit", {
    title: "Edit Profile",
    bodyClass: "bg-gray-50",
    isNewProfile: false,
  });
});
app.get("/campusmap", (req, res) => {
  res.render("campusmap", {
    title: "SFSU Campus Map",
    bodyClass: "bg-gray-50 min-h-screen",
  });
});

app.get("/match-quiz", (req, res) => {
  res.render("match-quiz", {
    title: "match-quiz",
    bodyClass: "bg-gray-50 min-h-screen",
  });
});
app.get("/about-gator-aid", (req, res) => {
  res.render("about-gator-aid", {
    title: "About Gator Aid",
    bodyClass: "bg-gray-50",
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
