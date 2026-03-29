import { Document, model, Schema, Types } from "mongoose";

// 1. Interface describing the model:
export interface IEmployeeModel extends Document {
    _id: Types.ObjectId; // Primary key
    firstName: string;
    lastName: string;
    title: string;
    birthDate: string;
    country: string;
    city: string;
    address: string;
}

// 2. Schema describing rules: 
export const EmployeeSchema = new Schema<IEmployeeModel>({
    firstName: {
        type: String,
        required: [true, "Missing firstName."],
        minLength: [2, "firstName too short."],
        maxLength: [50, "firstName too long."]
    },
    lastName: {
        type: String,
        required: [true, "Missing lastName."],
        minLength: [2, "lastName too short."],
        maxLength: [50, "lastName too long."]
    },
    title: String,
    birthDate: String,
    country: String,
    city: String,
    address: String
}, {
    versionKey: false // Don't add __v to each added document.
});

// 3. The actual model:
export const EmployeeModel = model<IEmployeeModel>("EmployeeModel", EmployeeSchema, "employees"); // model-name, schema, collection-name
