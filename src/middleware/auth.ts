
import jwt from 'jsonwebtoken';

const JWT_OPTIONS = {
  audience: process.env.JWT_AUDIENCE || 'bettapay-v1',
  issuer: process.env.JWT_ISSUER || 'bettapay-auth-server'
};

export const authMiddleware = (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).send('Unauthorized: Missing or malformed Bearer token');
  }
  
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!, JWT_OPTIONS);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).send('Unauthorized: Invalid token audience or expired session');
  }
};
