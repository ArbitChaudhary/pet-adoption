import bcrypt from "bcryptjs";

const SALT_ROUNDS = 12;

/** Hash a plain-text password with an automatically generated salt. */
export const hashPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, SALT_ROUNDS);
};

/** Return whether a plain-text password matches a stored password hash. */
export const comparePassword = async (
  password: string,
  hashedPassword: string,
): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};
