const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const db = require('../database/database')

// REGISTER

const register = async (req, res) => {
  const {name, email, password, role} = req.body

  if (!name || !email || !password || !role) {
    return res.status(400).json({
      message: 'All fields required',
    })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const query = `
    INSERT INTO users(name, email, password, role)
    VALUES (?, ?, ?, ?)
  `

  db.run(
    query,
    [name, email, hashedPassword, role],
    function (err) {
      if (err) {
        return res.status(400).json({
          message: 'Email already exists',
        })
      }

      res.json({
        message: 'User registered successfully',
      })
    }
  )
}

// LOGIN

const login = (req, res) => {
  const {email, password} = req.body

  const query = `SELECT * FROM users WHERE email = ?`

  db.get(query, [email], async (err, user) => {
    if (!user) {
      return res.status(401).json({
        message: 'Invalid Credentials',
      })
    }

    const isPasswordMatch = await bcrypt.compare(
      password,
      user.password
    )

    if (!isPasswordMatch) {
      return res.status(401).json({
        message: 'Invalid Credentials',
      })
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1d',
      }
    )

    res.json({
      token,
      role: user.role,
      name: user.name,
    })
  })
}

module.exports = {
  register,
  login,
}