import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { store } from '../store';

const generateId = () => Math.random().toString(36).substring(2, 9);

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;
    let user = store.users.find(u => u.email === email);
    if (user) {
      res.status(400).json({ message: 'User already exists' });
      return;
    }
    
    // In-memory dummy data
    user = { _id: generateId(), name, email, password };
    store.users.push(user);
    
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'your_jwt_secret_here', { expiresIn: '1d' });
    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const user = store.users.find(u => u.email === email);
    if (!user || user.password !== password) {
      res.status(400).json({ message: 'Invalid credentials' });
      return;
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'your_jwt_secret_here', { expiresIn: '1d' });
    res.status(200).json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
