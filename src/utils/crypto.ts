
import bcrypt from 'bcrypt';

/**
 * High-entropy password hashing. 
 * Migration path to Argon2id is documented for the next infra cycle.
 */
export const hashPassword = async (password: string) => {
  const saltRounds = 12; // Increased complexity for modern hardware respect
  return await bcrypt.hash(password, saltRounds);
};

export const verifyPassword = async (password: string, hash: string) => {
  return await bcrypt.compare(password, hash);
};
