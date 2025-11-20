import User from '../model/usermodel.js'

export const createUser = async (req, res) => {
  const { name, age, email } = req.body

  if (!name || !age || !email ) {
    return res.status(400).json({ msg: 'Missing fields detected' })
  }

  try {
    const existingEmail = await User.findOne({ email })
    if (existingEmail) {
      return res.status(400).json({ msg: 'User already exists' })
    }

    const user = User({
      name,
      age,
      email
    })
    await user.save();
    return res.status(201).json(user)

  } catch (err) {
    console.log('Error in creating controller');
    return res.status(500).json({ msg: err.message})
  }
}

export const getAllUser = async (req, res) => {
  try {
    let allUsers = await User.find()
    return res.status(200).json(allUsers)
  } catch (error) {
    console.log('Error in getting all users controller');
    return res.status(500).json({ error: error.message })
  }
}

export const updateUser = async (req, res) => {
    const id = req.params.id
    try {
        let data = await User.findByIdAndUpdate(id, req.body, {new: true});
        res.status(200).json(data)
    } catch (err) {
        res.status(500).json(err.message)
    }
}

export const deleteUser = async (req, res) => {
  const { id } = req.params

  try {
    const user = await User.findById(id)
    if (!user) {
      return res.status(404).json({  msg: `This user doesn't exist` })
    }

    await User.findByIdAndDelete(id)
    return res.status(200).json({ msg: 'User deleted successfully' })
  } catch (error) {
    console.log('error in delete user');
    return res.status(500).json({error: error.message})
  }
}
