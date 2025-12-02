import List, { IList } from '../models/List';
import Card from '../models/Card';
import Board from '../models/Board';
import { AppError } from '../utils/AppError';

export class ListService {
    async getLists(boardId: string): Promise<IList[]> {
        return List.find({ board: boardId }).sort({ position: 1 });
    }

    async createList(userId: string, boardId: string, title: string): Promise<IList> {
        if (!title) {
            throw new AppError('Title is required', 400);
        }

        // Verify board access
        const board = await Board.findById(boardId);
        if (!board) {
            throw new AppError('Board not found', 404);
        }

        const hasAccess = board.owner.toString() === userId ||
            board.members.some((member: any) => member.toString() === userId);

        if (!hasAccess) {
            throw new AppError('Access denied', 403);
        }

        // Get the highest position
        const lastList = await List.findOne({ board: boardId }).sort({ position: -1 });
        const position = lastList ? lastList.position + 1 : 0;

        const list = await List.create({
            title,
            board: boardId,
            position,
        });

        return list;
    }

    async updateList(listId: string, data: { title?: string; position?: number }): Promise<IList> {
        const list = await List.findById(listId);

        if (!list) {
            throw new AppError('List not found', 404);
        }

        if (data.title) list.title = data.title;
        if (data.position !== undefined) list.position = data.position;

        await list.save();
        return list;
    }

    async deleteList(listId: string): Promise<void> {
        const list = await List.findById(listId);

        if (!list) {
            throw new AppError('List not found', 404);
        }

        // Delete all cards in the list
        await Card.deleteMany({ list: list._id });
        await list.deleteOne();
    }

    async reorderLists(lists: { id: string; position: number }[]): Promise<void> {
        const updatePromises = lists.map((item) =>
            List.findByIdAndUpdate(item.id, { position: item.position })
        );

        await Promise.all(updatePromises);
    }
}

export const listService = new ListService();
