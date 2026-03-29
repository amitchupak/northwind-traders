import { ResourceNotFoundError, ValidationError } from "../3-models/errors";
import { ISupplierModel, SupplierModel } from "../3-models/supplier-model";

class SupplierService {

    public async getAllSuppliers(): Promise<ISupplierModel[]> {
        const suppliers = await SupplierModel.find().populate("country").exec();
        return suppliers;
    }

    public async getOneSupplier(_id: string): Promise<ISupplierModel> {
        const supplier = await SupplierModel.findById(_id).populate("country").exec();
        if (!supplier) throw new ResourceNotFoundError(_id);
        return supplier;
    }

    public async addSupplier(supplier: ISupplierModel): Promise<ISupplierModel> {
        const error = supplier.validateSync();
        if (error) throw new ValidationError(error.message);
        const dbSupplier = await supplier.save();
        return dbSupplier;
    }

    public async updateSupplier(supplier: ISupplierModel): Promise<ISupplierModel> {
        const error = supplier.validateSync();
        if (error) throw new ValidationError(error.message);
        const dbSupplier = await SupplierModel.findByIdAndUpdate(supplier._id, supplier, { returnOriginal: false }).exec();
        if (!dbSupplier) throw new ResourceNotFoundError(supplier._id.toString());
        return dbSupplier;
    }

    public async deleteSupplier(_id: string): Promise<void> {
        const dbSupplier = await SupplierModel.findByIdAndDelete(_id, { returnOriginal: false }).exec();
        if (!dbSupplier) throw new ResourceNotFoundError(_id.toString());
    }

}

export const supplierService = new SupplierService();
