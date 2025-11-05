import mongoose, {Schema, Document, model, models, Types} from "mongoose";
import isEmail from 'validator/lib/isEmail';
import Event, {IEvent} from "@/models/event-model";

export interface IBooking extends Document {
    eventId: Schema.Types.ObjectId;
    email: string;
}

const BookingSchema = new Schema<IBooking>({
    eventId: {
        type: Schema.Types.ObjectId,
        ref: "Event",
        required: [true, "EventId required"],
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        lowercase: true,
        validate: {
            validator: (value: string) => {
                return isEmail(value);
            },
            message: "Please provide a valid email address"
        }
    }
})

BookingSchema.pre("save", async function (next) {
    const doc = this as IBooking;

    if (doc.isModified("eventId") || doc.isNew) {
        try {
            const event = await Event.findById(doc.eventId);

            if (!event) {
                const error = new Error("Event was not found");
                return next(error);
            }
        } catch (e) {
            return next(e as Error);
        }
    }

    next()
})

const Booking = models.Booking || model<IEvent>('Booking', BookingSchema);

export default Booking