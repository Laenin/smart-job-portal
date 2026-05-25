const db = require('../database/database')

// CREATE JOB

const createJob = (req, res) => {
  if (req.user.role !== 'recruiter') {
    return res.status(403).json({
      message: 'Only recruiters can post jobs',
    })
  }

  const {
    title,
    company,
    location,
    skills,
    description,
  } = req.body

  const query = `
  INSERT INTO jobs(
    title,
    company,
    location,
    skills,
    description,
    recruiter_id
  )
  VALUES (?, ?, ?, ?, ?, ?)
  `

  db.run(
    query,
    [
      title,
      company,
      location,
      skills,
      description,
      req.user.id,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({
          message: 'Error creating job',
        })
      }

      res.json({
        message: 'Job created successfully',
      })
    }
  )
}

// GET JOBS

const getJobs = (req, res) => {
  const query = `SELECT * FROM jobs`

  db.all(query, [], (err, jobs) => {
    if (err) {
      return res.status(500).json({
        message: 'Error fetching jobs',
      })
    }

    res.json(jobs)
  })
}

module.exports = {
  createJob,
  getJobs,
}