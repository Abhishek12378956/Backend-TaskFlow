import Board, { IBoard } from '../models/Board';
import List from '../models/List';
import Card from '../models/Card';
import { AppError } from '../utils/AppError';

export class BoardService {
    async getAllBoards(userId: string): Promise<IBoard[]> {
        return Board.find({
            $or: [{ owner: userId }, { members: userId }],
        })
            .populate('owner', 'name email')
            .populate('members', 'name email')
            .sort({ updatedAt: -1 });
    }

    async getBoardById(boardId: string, userId: string): Promise<any> {
        const board = await Board.findById(boardId)
            .populate('owner', 'name email')
            .populate('members', 'name email');

        if (!board) {
            throw new AppError('Board not found', 404);
        }

        const hasAccess = board.owner._id.toString() === userId ||
            board.members.some((member: any) => member._id.toString() === userId);

        if (!hasAccess) {
            throw new AppError('Access denied', 403);
        }

        const lists = await List.find({ board: board._id }).sort({ position: 1 });
        const cards = await Card.find({ list: { $in: lists.map(l => l._id) } }).sort({ position: 1 });

        return {
            ...board.toObject(),
            lists: lists.map(list => ({
                ...list.toObject(),
                cards: cards.filter(card => card.list.toString() === list._id.toString()),
            })),
        };
    }

    async createBoard(userId: string, data: { title: string; description?: string }): Promise<IBoard> {
        if (!data.title) {
            throw new AppError('Title is required', 400);
        }

        const board = await Board.create({
            ...data,
            owner: userId,
            members: [],
        });

        await board.populate('owner', 'name email');
        return board;
    }

    async updateBoard(boardId: string, userId: string, data: { title?: string; description?: string }): Promise<IBoard> {
        const board = await Board.findById(boardId);

        if (!board) {
            throw new AppError('Board not found', 404);
        }

        if (board.owner.toString() !== userId) {
            throw new AppError('Only the owner can update the board', 403);
        }

        if (data.title) board.title = data.title;
        if (data.description !== undefined) board.description = data.description;

        await board.save();
        await board.populate('owner', 'name email');
        await board.populate('members', 'name email');

        return board;
    }

    async deleteBoard(boardId: string, userId: string): Promise<void> {
        const board = await Board.findById(boardId);

        if (!board) {
            throw new AppError('Board not found', 404);
        }

        if (board.owner.toString() !== userId) {
            throw new AppError('Only the owner can delete the board', 403);
        }

        const lists = await List.find({ board: board._id });
        await Card.deleteMany({ list: { $in: lists.map(l => l._id) } });
        await List.deleteMany({ board: board._id });
        await board.deleteOne();
    }

    async addMember(boardId: string, userId: string, memberId: string): Promise<IBoard> {
        const board = await Board.findById(boardId);

        if (!board) {
            throw new AppError('Board not found', 404);
        }

        if (board.owner.toString() !== userId) {
            throw new AppError('Only the owner can add members', 403);
        }

        if (board.members.includes(memberId as any)) {
            throw new AppError('User is already a member', 400);
        }

        board.members.push(memberId as any);
        await board.save();
        await board.populate('members', 'name email');

        return board;
    }

    async removeMember(boardId: string, userId: string, memberId: string): Promise<IBoard> {
        const board = await Board.findById(boardId);

        if (!board) {
            throw new AppError('Board not found', 404);
        }

        if (board.owner.toString() !== userId) {
            throw new AppError('Only the owner can remove members', 403);
        }

        board.members = board.members.filter(m => m.toString() !== memberId);
        await board.save();
        await board.populate('members', 'name email');

        return board;
    }
}

export const boardService = new BoardService();
