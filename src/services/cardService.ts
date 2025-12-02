import Card, { ICard } from '../models/Card';
import { AppError } from '../utils/AppError';

export class CardService {
    async getCards(listId: string): Promise<ICard[]> {
        return Card.find({ list: listId }).sort({ position: 1 });
    }

    async createCard(listId: string, title: string): Promise<ICard> {
        if (!title) {
            throw new AppError('Title is required', 400);
        }

        // Get the highest position
        const lastCard = await Card.findOne({ list: listId }).sort({ position: -1 });
        const position = lastCard ? lastCard.position + 1 : 0;

        const card = await Card.create({
            title,
            list: listId,
            position,
            labels: [],
            checklist: [],
        });

        return card;
    }

    async updateCard(cardId: string, data: Partial<ICard>): Promise<ICard> {
        const card = await Card.findById(cardId);

        if (!card) {
            throw new AppError('Card not found', 404);
        }

        if (data.title) card.title = data.title;
        if (data.description !== undefined) card.description = data.description;
        if (data.labels) card.labels = data.labels;
        if (data.dueDate !== undefined) card.dueDate = data.dueDate;
        if (data.checklist) card.checklist = data.checklist;

        await card.save();
        return card;
    }

    async deleteCard(cardId: string): Promise<void> {
        const card = await Card.findById(cardId);

        if (!card) {
            throw new AppError('Card not found', 404);
        }

        await card.deleteOne();
    }

    async moveCard(cardId: string, listId: string, position: number): Promise<ICard> {
        const card = await Card.findById(cardId);

        if (!card) {
            throw new AppError('Card not found', 404);
        }

        card.list = listId as any;
        card.position = position;

        await card.save();
        return card;
    }

    async reorderCards(cards: { id: string; position: number; listId?: string }[]): Promise<void> {
        const updatePromises = cards.map((item) =>
            Card.findByIdAndUpdate(item.id, {
                position: item.position,
                ...(item.listId && { list: item.listId })
            })
        );

        await Promise.all(updatePromises);
    }
}

export const cardService = new CardService();
