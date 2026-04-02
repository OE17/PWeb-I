const jwt = require('jsonwebtoken');
const { User } = require('../models');

/**
 * GET /v1/user/:id
 * Returns user by id (without password).
 */
const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id, {
      attributes: ['id', 'firstname', 'surname', 'email'],
    });

    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }

    return res.status(200).json(user);
  } catch (error) {
    return next(error);
  }
};

/**
 * POST /v1/user
 * Creates a new user.
 */
const createUser = async (req, res, next) => {
  try {
    const { firstname, surname, email, password, confirmPassword } = req.body;

    // Validate required fields
    if (!firstname || !surname || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: 'Todos os campos são obrigatórios.' });
    }

    // Validate password confirmation
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'As senhas não coincidem.' });
    }

    // Check if email already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'Email já cadastrado.' });
    }

    const user = await User.create({ firstname, surname, email, password });

    return res.status(201).json({
      id: user.id,
      firstname: user.firstname,
      surname: user.surname,
      email: user.email,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * PUT /v1/user/:id
 * Updates a user (requires JWT).
 */
const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { firstname, surname, email } = req.body;

    if (!firstname && !surname && !email) {
      return res.status(400).json({ message: 'Nenhum dado para atualizar.' });
    }

    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }

    // Check for email uniqueness if changing email
    if (email && email !== user.email) {
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ message: 'Email já cadastrado.' });
      }
    }

    await user.update({
      firstname: firstname || user.firstname,
      surname: surname || user.surname,
      email: email || user.email,
    });

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

/**
 * DELETE /v1/user/:id
 * Deletes a user (requires JWT).
 */
const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }

    await user.destroy();

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

/**
 * POST /v1/user/token
 * Generates a JWT token for authenticated users.
 */
const generateToken = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email e senha são obrigatórios.' });
    }

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(400).json({ message: 'Credenciais inválidas.' });
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Credenciais inválidas.' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );

    return res.status(200).json({ token });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  generateToken,
};
