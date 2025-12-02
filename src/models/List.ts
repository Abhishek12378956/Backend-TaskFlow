import mongoose, { Document, Schema } from 'mongoose';

export interface IList extends Document {
    title: string;
    board: mongoose.Types.ObjectId;
    position: number;
    createdAt: Date;
    updatedAt: Date;
}

const listSchema = new Schema<IList>(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        board: {
            type: Schema.Types.ObjectId,
            ref: 'Board',
            required: true,
        },
        position: {
            type: Number,
            required: true,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

// Index for faster queries
listSchema.index({ board: 1, position: 1 });

export default mongoose.model<IList>('List', listSchema);
