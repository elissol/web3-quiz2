const userService = require('../services/user.service');

exports.createUser = async (req, res) => {
  const { nome, email } = req.body;
  if (!nome || !email) {
    return res.status(400).json({ error: 'Nome e email são obrigatórios.' });
  }
  try {
    const user = await userService.createUser(nome, email);
    return res.status(201).json(user);
  } catch (err) {
    if (err.message.includes('UNIQUE constraint failed')) {
      return res.status(400).json({ error: 'Email já cadastrado.' });
    }
    return res.status(500).json({ error: 'Erro ao criar usuário.' });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    return res.status(200).json(users);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao buscar usuários.' });
  }
};

exports.getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await userService.getUserById(id);
    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }
    return res.status(200).json(user);
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao buscar usuário.' });
  }
};

exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const { nome, status } = req.body;
  if (!nome || !status) {
    return res.status(400).json({ error: 'Nome e status são obrigatórios.' });
  }
  try {
    const user = await userService.getUserById(id);
    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }
    await userService.updateUser(id, nome, status);
    return res.status(200).json({ message: 'Usuário atualizado com sucesso.' });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao atualizar usuário.' });
  }
};

exports.deactivateUser = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await userService.getUserById(id);
    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }
    await userService.deactivateUser(id);
    return res.status(200).json({ message: 'Usuário desativado com sucesso.' });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao desativar usuário.' });
  }
};