import express, { Request, Response, Router } from "express";
import { employeeService } from "../4-services/employee-service";
import { EmployeeModel } from "../3-models/employee-model";
import { StatusCode } from "../3-models/enums";

class EmployeeController {

    // Create router - a part of express only for registering routes:
    public router: Router = express.Router();

    // Register routes: 
    public constructor() {
        this.router.get("/api/employees", this.getAllEmployees);
        this.router.get("/api/employees/:_id", this.getOneEmployee);
        this.router.post("/api/employees", this.addEmployee);
        this.router.put("/api/employees/:_id", this.updateEmployee);
        this.router.delete("/api/employees/:_id", this.deleteEmployee);
        this.router.get("/api/some-employees", this.getSomeEmployees);
    }

    // Get all employees: 
    private async getAllEmployees(request: Request, response: Response) {
        const employees = await employeeService.getAllEmployees();
        response.json(employees);
    }

    // Get one employee:
    private async getOneEmployee(request: Request, response: Response) {
        const _id = request.params._id.toString();
        const employee = await employeeService.getOneEmployee(_id);
        response.json(employee);
    }

    // Add employee:
    private async addEmployee(request: Request, response: Response) {
        const employee = new EmployeeModel(request.body);
        const dbEmployee = await employeeService.addEmployee(employee);
        response.status(StatusCode.Created).json(dbEmployee);
    }

    // Update employee:
    private async updateEmployee(request: Request, response: Response) {
        request.body._id = request.params._id;
        const employee = new EmployeeModel(request.body);
        const dbEmployee = await employeeService.updateEmployee(employee);
        response.json(dbEmployee);
    }

    // Delete employee
    private async deleteEmployee(request: Request, response: Response) {
        const _id = request.params._id.toString();
        await employeeService.deleteEmployee(_id);
        response.sendStatus(StatusCode.NoContent);
    }

    // Get some employees: 
    private async getSomeEmployees(request: Request, response: Response) {
        const employees = await employeeService.getSomeEmployees();
        response.json(employees);
    }
}

export const employeeController = new EmployeeController();
