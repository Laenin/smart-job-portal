const db = require('../database/database')

const uploadResume = (req, res) => {
  const query = `
    INSERT INTO resumes(user_id, file_path)
    VALUES (?, ?)
  `

  db.run(
    query,
    [req.user.id, req.file.path],
    function (err) {
      if (err) {
        return res.status(500).json({
          message: 'Upload Failed',
        })
      }

      res.json({
        message: 'Resume Uploaded',
      })
    }
  )
}

module.exports = {
  uploadResume,
}