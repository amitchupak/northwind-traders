import express from "express";
import { describe, it, beforeEach } from "mocha";
import { expect } from "chai";
import supertest from "supertest";
import sinon from "sinon";
import { employeeService } from "../src/4-services/employee-service";
import { StatusCode } from "../src/3-models/enums";
import { employeeController } from "../src/5-controllers/employee-controller";

describe("EmployeeController", () => {

    let app: express.Express;

    beforeEach(() => {
        app = express();
        app.use(express.json());
        app.use(employeeController.router);
    });

    afterEach(() => {
        sinon.restore();
    });

    // =============================
    // GET ALL
    // =============================
    it("should return all employees", async () => {

        const fakeEmployees = [
            { _id: "1", firstName: "John" },
            { _id: "2", firstName: "Jane" }
        ];

        sinon.stub(employeeService, "getAllEmployees").resolves(fakeEmployees as any);

        const response = await supertest(app).get("/api/employees");

        expect(response.status).to.equal(200);
        expect(response.body).to.deep.equal(fakeEmployees);
    });

    // =============================
    // GET ONE
    // =============================
    it("should return one employee by id", async () => {

        const fakeEmployee = { _id: "1", firstName: "John" };

        sinon.stub(employeeService, "getOneEmployee").resolves(fakeEmployee as any);

        const response = await supertest(app).get("/api/employees/1");

        expect(response.status).to.equal(200);
        expect(response.body).to.deep.equal(fakeEmployee);
    });

    // =============================
    // POST
    // =============================
    it("should create a new employee", async () => {

        const newEmployee = { firstName: "John" };
        const createdEmployee = { _id: "123", firstName: "John" };

        sinon.stub(employeeService, "addEmployee").resolves(createdEmployee as any);

        const response = await supertest(app)
            .post("/api/employees")
            .send(newEmployee);

        expect(response.status).to.equal(StatusCode.Created);
        expect(response.body).to.deep.equal(createdEmployee);
    });

    // =============================
    // PUT
    // =============================
    it("should update an employee", async () => {

        const updatedEmployee = { _id: "1", firstName: "Updated" };

        sinon.stub(employeeService, "updateEmployee").resolves(updatedEmployee as any);

        const response = await supertest(app)
            .put("/api/employees/1")
            .send({ firstName: "Updated" });

        expect(response.status).to.equal(200);
        expect(response.body).to.deep.equal(updatedEmployee);
    });

    // =============================
    // DELETE
    // =============================
    it("should delete an employee", async () => {

        sinon.stub(employeeService, "deleteEmployee").resolves();

        const response = await supertest(app)
            .delete("/api/employees/1");

        expect(response.status).to.equal(StatusCode.NoContent);
    });

    // =============================
    // GET SOME
    // =============================
    it("should return some employees", async () => {

        const someEmployees = [
            { _id: "1", firstName: "John" }
        ];

        sinon.stub(employeeService, "getSomeEmployees").resolves(someEmployees as any);

        const response = await supertest(app)
            .get("/api/some-employees");

        expect(response.status).to.equal(200);
        expect(response.body).to.deep.equal(someEmployees);
    });
});