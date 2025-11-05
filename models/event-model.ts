import mongoose, { Schema, Document, model, models } from "mongoose";
import {slugify} from "@/lib/utils";
import dateFormat from "dateformat";

export interface IEvent extends Document {
    title: string;
    slug: string;
    description: string;
    overview: string;
    image: string;
    venue: string;
    location: string;
    date: string;
    time: string;
    mode: string;
    audience: string;
    agenda: string[];
    organizer: string;
    tags: string[];
}

const EventSchema = new Schema<IEvent>(
    {
        title: {
            type: String,
            required: true,
            maxlength: [100, "Max 100 characters allowed"],
        },

        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
            trim: true,
            maxlength: [1000, "Max 1000 characters allowed"],
        },

        overview: {
            type: String,
            required: true,
            maxlength: [500, "Max 500 characters allowed"],
        },

        image: {
            type: String,
            required: true,
            trim: true,
        },

        venue: {
            type: String,
            required: true
        },

        location: {
            type: String,
            required: true
        },

        date: {
            type: String,
            required: true
        },

        time: {
            type: String,
            required: true
        },

        mode: {
            type: String,
            required: true
        },

        audience: {
            type: String,
            required: true
        },

        agenda: {
            type: [String],
            required: true
        },

        organizer: {
            type: String,
            required: true
        },

        tags: {
            type: [String],
            required: true
        },
    },
    {
        timestamps: true
    }
);


EventSchema.pre('save', (next) => {
    const doc = this as unknown as IEvent;

    if (doc.isModified("title")) {
        doc.slug = slugify(doc.title)
    }

    if (doc.isModified("date")) {
        doc.date = dateFormat(doc.date, "isoDate")
    }

    if (doc.isModified("time")) {
        doc.time = dateFormat(doc.time, "shortTime")
    }

    next();
})

const Event = models.Event || model<IEvent>('Event', EventSchema);

export default Event
