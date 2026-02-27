import * as authService from '../services/authService.js';

export async function register(req, res, next) {
  try {
    const { userName, email, phoneNumber, password } = req.body;
    if (!userName || !email || !phoneNumber || !password) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    await authService.register({ userName, email, phoneNumber, password });
    return res.status(201).json({ message: 'Register Successful' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Username or email already exists' });
    }
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { userName, password } = req.body;
    if (!userName || !password) {
      return res.status(400).json({ message: 'User Name and Password are required' });
    }
    const user = await authService.login({ userName, password });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = authService.signToken({
      UID: user.UID,
      UName: user.UName,
    });
    res.cookie('AuthToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return res.status(200).json({ message: 'Login successful' });
  } catch (err) {
    next(err);
  }
}
