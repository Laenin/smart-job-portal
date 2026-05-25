const express = require('express')

const {
  applyJob,
  getApplications,
} = require('../controllers/applicationController')

const authMiddleware = require('../middleware/authMiddleware')

const router = express.Router()

router.post('/', authMiddleware, applyJob)

router.get('/', authMiddleware, getApplications)

module.exports = router