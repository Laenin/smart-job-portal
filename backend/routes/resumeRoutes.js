const express = require('express')
const multer = require('multer')

const {
  uploadResume,
} = require('../controllers/resumeController')

const authMiddleware = require('../middleware/authMiddleware')

const router = express.Router()

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname)
  },
})

const upload = multer({storage})

router.post(
  '/',
  authMiddleware,
  upload.single('resume'),
  uploadResume
)

module.exports = router