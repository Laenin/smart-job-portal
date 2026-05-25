require('dotenv').config()

const express = require('express')
const cors = require('cors')

require('./database/database')

const authRoutes = require('./routes/authRoutes')
const jobRoutes = require('./routes/jobRoutes')
const applicationRoutes = require('./routes/applicationRoutes')
const resumeRoutes = require('./routes/resumeRoutes')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/uploads', express.static('uploads'))

app.use('/api/auth', authRoutes)
app.use('/api/jobs', jobRoutes)
app.use('/api/applications', applicationRoutes)
app.use('/api/resume', resumeRoutes)

app.listen(process.env.PORT, () => {
  console.log(`Server Running On Port ${process.env.PORT}`)
})