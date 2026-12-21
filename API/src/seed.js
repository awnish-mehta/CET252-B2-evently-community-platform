
const db = require("./database")

const events = [
  ["Web Development Workshop", "Learn modern frontend development with React.", "2027-01-15", "10:00", 50],
  ["AI and Machine Learning Seminar", "Explore practical applications of artificial intelligence.", "2027-01-18", "11:00", 80],
  ["Startup Networking Event", "Connect with entrepreneurs and startup founders.", "2027-01-20", "14:00", 60],
  ["Cybersecurity Awareness Session", "Learn essential online safety and security practices.", "2027-01-22", "10:30", 70],
  ["Python Programming Bootcamp", "A beginner-friendly introduction to Python programming.", "2027-01-25", "09:00", 40],
  ["UI UX Design Workshop", "Learn wireframing, prototyping and user-centred design.", "2027-01-28", "11:00", 45],
  ["Digital Marketing Seminar", "Discover SEO, social media and digital marketing strategies.", "2027-02-01", "13:00", 90],
  ["Cloud Computing Conference", "Explore cloud platforms and modern infrastructure.", "2027-02-04", "10:00", 100],
  ["Hackathon 2027", "Build innovative software solutions in a team competition.", "2027-02-07", "09:00", 120],
  ["Database Management Workshop", "Learn relational database design and SQL fundamentals.", "2027-02-10", "10:00", 50],
  ["Mobile App Development Session", "Introduction to cross-platform mobile application development.", "2027-02-13", "11:00", 55],
  ["Open Source Contribution Day", "Collaborate on open-source software projects.", "2027-02-16", "09:30", 65],
  ["Tech Career Guidance", "Get advice on building a career in the technology industry.", "2027-02-19", "14:00", 75],
  ["Data Science Workshop", "Explore data analysis, visualisation and machine learning.", "2027-02-22", "10:00", 50],
  ["Agile Project Management", "Understand Scrum, Kanban and Agile project delivery.", "2027-02-25", "13:30", 60],
  ["Robotics and Innovation Expo", "Discover robotics projects and emerging technologies.", "2027-03-01", "10:00", 150],
  ["Game Development Workshop", "Learn the basics of designing and developing games.", "2027-03-04", "11:00", 40],
  ["Networking Fundamentals", "Understand computer networks and communication protocols.", "2027-03-07", "10:00", 50],
  ["Entrepreneurship and Innovation Talk", "Learn how to develop and validate business ideas.", "2027-03-10", "14:00", 85],
  ["Technology Project Showcase", "Students present their software and technology projects.", "2027-03-13", "12:00", 100]
]

db.get("SELECT COUNT(*) AS count FROM events", (err, row) => {
  if (err) {
    console.error(err.message)
    process.exit(1)
  }

  if (row.count > 0) {
    console.log("Events already exist. Skipping seed.")
    db.close()
    return
  }

  const stmt = db.prepare(`
    INSERT INTO events (name, description, eventDate, eventTime, capacity)
    VALUES (?, ?, ?, ?, ?)
  `)

  db.serialize(() => {
    events.forEach((event) => stmt.run(event))
    stmt.finalize(() => {
      console.log(`${events.length} sample events inserted successfully.`)
      db.close()
    })
  })
})
