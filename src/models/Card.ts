import mongoose, { Document, Schema } from 'mongoose';

export interface IChecklistItem {
    text: string;
    completed: boolean;
}

export interface ICard extends Document {
    title: string;
    description?: string;
    list: mongoose.Types.ObjectId;
    position: number;
    labels: string[];
    dueDate?: Date;
    checklist: IChecklistItem[];
    createdAt: Date;
    updatedAt: Date;
}

const checklistItemSchema = new Schema<IChecklistItem>({
    text: {
        type: String,
        required: true,
    },
    completed: {
        type: Boolean,
        default: false,
    },
});

const cardSchema = new Schema<ICard>(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            trim: true,
        },
        list: {
            type: Schema.Types.ObjectId,
            ref: 'List',
            required: true,
        },
        position: {
            type: Number,
            required: true,
            default: 0,
        },
        labels: [{
            type: String,
            trim: true,
        }],
        dueDate: {
            type: Date,
        },
        checklist: [checklistItemSchema],
    },
    {
        timestamps: true,
    }
);

// Index for faster queries
cardSchema.index({ list: 1, position: 1 });

export default mongoose.model<ICard>('Card', cardSchema);
