import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User';
import { AppError } from '../utils/AppError';

export class AuthService {
    private signToken(id: string): string {
        return jwt.sign(
            { userId: id },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '7d' }
        );
    }

    async signup(userData: Partial<IUser>): Promise<{ user: IUser; token: string }> {
        const { email, password, name } = userData;

        if (!email || !password || !name) {
            throw new AppError('All fields are required', 400);
        }

        if (password.length < 6) {
            throw new AppError('Password must be at least 6 characters', 400);
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            throw new AppError('Email already registered', 400);
        }

        const user = await User.create({ email, password, name });
        const token = this.signToken((user._id as unknown) as string);

        return { user, token };
    }

    async login(userData: Partial<IUser>): Promise<{ user: IUser; token: string }> {
        const { email, password } = userData;

        if (!email || !password) {
            throw new AppError('Email and password are required', 400);
        }

        const user = await User.findOne({ email });
        if (!user) {
            throw new AppError('Invalid credentials', 401);
        }

        const isMatch = await user.comparePassword(password as string);
        if (!isMatch) {
            throw new AppError('Invalid credentials', 401);
        }

        const token = this.signToken((user._id as unknown) as string);

        return { user, token };
    }

    async getUserById(id: string): Promise<IUser> {
        const user = await User.findById(id).select('-password');
        if (!user) {
            throw new AppError('User not found', 404);
        }
        return user;
    }
}

export const authService = new AuthService();
