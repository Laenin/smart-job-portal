const db = require('../database/database')

// APPLY JOB

const applyJob = (req, res) => {
  const {job_id} = req.body

  const query = `
    INSERT INTO applications(user_id, job_id)
    VALUES (?, ?)
  `

  db.run(query, [req.user.id, job_id], function (err) {
    if (err) {
      return res.status(400).json({
        message: 'Already applied',
      })
    }

    res.json({
      message: 'Applied Successfully',
    })
  })
}

// GET APPLICATIONS

const getApplications = (req, res) => {
  const query = `
    SELECT applications.*, jobs.title, jobs.company
    FROM applications
    JOIN jobs
    ON applications.job_id = jobs.id
    WHERE applications.user_id = ?
  `

  db.all(query, [req.user.id], (err, applications) => {
    if (err) {
      return res.status(500).json({
        message: 'Error fetching applications',
      })
    }

    res.json(applications)
  })
}

module.exports = {
  applyJob,
  getApplications,
}