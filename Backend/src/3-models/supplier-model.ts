import { Document, model, Schema, Types } from "mongoose";
import { CountryModel } from "./country-model";

// 1. Interface
export interface ISupplierModel extends Document {
    _id: Types.ObjectId;
    companyName: string;
    contactName: string;
    contactTitle: string;
    city: string;
    address: string;
    phone: string;
    fax: string;
    countryId: Types.ObjectId;
}

// 2. Schema
export const SupplierSchema = new Schema<ISupplierModel>({
    companyName: String,
    contactName: String,
    contactTitle: String,
    city: String,
    address: String,
    phone: String,
    fax: String,
    countryId: Types.ObjectId
}, {
    versionKey: false, // Don't add __v field to each document.
    toJSON: { virtuals: true }, // Create virtual fields when converting to JSON.
    id: false // Don't duplicate _id to id.
});

// Virtual field
SupplierSchema.virtual("country", {
    ref: CountryModel, // Which model we're connecting to.
    localField: "countryId", // Which field in our model.
    foreignField: "_id", // Which field in the other model.
    justOne: true // Each supplier has only one country.
});

// 3. Model
export const SupplierModel = model<ISupplierModel>("SupplierModel", SupplierSchema, "suppliers");
