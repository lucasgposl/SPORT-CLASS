import jwt from 'jsonwebtoken';

export const autenticarToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      mensagem: 'Token não informado.',
    });
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      mensagem: 'Token inválido.',
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.usuario = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      mensagem: 'Token inválido ou expirado.',
    });
  }
};

export const verificarOrganizador = (req, res, next) => {
  if (req.usuario.papel !== 'ORGANIZADOR') {
    return res.status(403).json({
      mensagem: 'Acesso permitido somente para organizadores.',
    });
  }

  next();
};