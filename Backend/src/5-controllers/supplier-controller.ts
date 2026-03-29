import express, { Request, Response, Router } from "express";
import { supplierService } from "../4-services/supplier-service";
import { SupplierModel } from "../3-models/supplier-model";
import { StatusCode } from "../3-models/enums";

class SupplierController {

    // Create router - a part of express only for registering routes:
    public router: Router = express.Router();

    // Register routes: 
    public constructor() {
        this.router.get("/api/suppliers", this.getAllSuppliers);
        this.router.get("/api/suppliers/:_id", this.getOneSupplier);
        this.router.post("/api/suppliers", this.addSupplier);
        this.router.put("/api/suppliers/:_id", this.updateSupplier);
        this.router.delete("/api/suppliers/:_id", this.deleteSupplier);
    }

    // Get all suppliers: 
    private async getAllSuppliers(request: Request, response: Response) {
        const suppliers = await supplierService.getAllSuppliers();
        response.json(suppliers);
    }

    // Get one supplier:
    private async getOneSupplier(request: Request, response: Response) {
        const _id = request.params._id.toString();
        const supplier = await supplierService.getOneSupplier(_id);
        response.json(supplier);
    }

    // Add supplier:
    private async addSupplier(request: Request, response: Response) {
        const supplier = new SupplierModel(request.body);
        const dbSupplier = await supplierService.addSupplier(supplier);
        response.status(StatusCode.Created).json(dbSupplier);
    }

    // Update supplier:
    private async updateSupplier(request: Request, response: Response) {
        request.body._id = request.params._id;
        const supplier = new SupplierModel(request.body);
        const dbSupplier = await supplierService.updateSupplier(supplier);
        response.json(dbSupplier);
    }

    // Delete supplier:
    private async deleteSupplier(request: Request, response: Response) {
        const _id = request.params._id.toString();
        await supplierService.deleteSupplier(_id);
        response.sendStatus(StatusCode.NoContent);
    }
}

export const supplierController = new SupplierController();
