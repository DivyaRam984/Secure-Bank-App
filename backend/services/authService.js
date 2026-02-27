import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import * as userService from './userService.js';

const SALT_ROUNDS = 12;
const JWT_SECRET = process.env.JWT_SECRET || 'default-secret-change-me';
const JWT_OPTIONS = { expiresIn: '7d' };

export function hashPassword(plain) {
  return bcrypt.hash(plain, SALT_ROUNDS);
}

export function comparePassword(plain, hashed) {
  return bcrypt.compare(plain, hashed);
}

export function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, JWT_OPTIONS);
}

export async function register({ userName, email, phoneNumber, password }) {
  const hashed = await hashPassword(password);
  await userService.createUser({
    UName: userName,
    UEmail: email,
    PhoneNumber: phoneNumber,
    Password: hashed,
  });
}

export async function login({ userName, password }) {
  const user = await userService.findByUsername(userName);
  if (!user) return null;
  const ok = await comparePassword(password, user.Password);
  if (!ok) return null;
  return {
    UID: user.UID,
    UName: user.UName,
    UEmail: user.UEmail,
  };
}
