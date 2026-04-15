import mongoose, { Schema } from "mongoose";

export interface IUser {
    name: string;
    email: string;
    image: string;
    role?: string | null;
}

const schema = new Schema<IUser>(
    {
        name: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true,
            unique: true
        },
        image: {
            type: String,
            required: true
        },
        role: {
            type: String,
            required: false,
            default: null
        }
    },
    {
        timestamps: true
    }
);

const User = mongoose.models.User || mongoose.model<IUser>("User", schema);

export default User;

