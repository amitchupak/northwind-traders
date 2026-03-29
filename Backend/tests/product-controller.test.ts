import { describe, it } from "mocha";
import { expect } from "chai";
import supertest from "supertest";
import { app } from "../src/app";
import { ProductModel } from "../src/3-models/product-model";
import path from "path";
import { StatusCode } from "../src/3-models/enums";

describe("Testing product-controller.ts", () => {

    let token: string;

    // Do once before all tests: 
    before(async () => {
        const credentials = { email: "bart@gmail.com", password: "123456" };
        const authResponse = await supertest(app.server).post("/api/login").send(credentials);
        token = authResponse.body;
    });

    it("should return product array", async () => {
        const response = await supertest(app.server).get("/api/products");
        const products = response.body as ProductModel[];
        expect(products.length).to.be.greaterThanOrEqual(1);
        for (const p of products) {
            expect(p).to.not.be.empty;
            expect(p).to.contain.keys("id", "name", "price", "stock", "imageUrl");
        }
    });

    it("should return a single product", async () => {
        const response = await supertest(app.server).get("/api/products/1");
        const product = response.body as ProductModel;
        expect(product).to.not.be.empty;
        expect(product).to.contain.keys("id", "name", "price", "stock", "imageUrl");
    });

    it("should add a new product without image", async () => {
        const product = { name: "Pizza", price: 100, stock: 100 };
        const response = await supertest(app.server).post("/api/products").auth(token, { type: "bearer" }).send(product);
        const dbProduct = response.body as ProductModel;
        expect(dbProduct).to.not.be.empty;
        expect(dbProduct).to.contain.keys("id", "name", "price", "stock", "imageUrl");
    });

    it("should add a new product with image", async () => {
        const imagePath = path.join(__dirname, "assets", "falafel.jpg");
        console.log(imagePath);
        const response = await supertest(app.server)
            .post("/api/products")
            .auth(token, { type: "bearer" })
            .field("name", "Falafel")
            .field("price", 50)
            .field("stock", 250)
            .attach("image", imagePath);
        const dbProduct = response.body as ProductModel;
        expect(dbProduct).to.not.be.empty;
        expect(dbProduct).to.contain.keys("id", "name", "price", "stock", "imageUrl");
    });

    it("should return 404 on route not found", async () => {
        const response = await supertest(app.server).get("/api/nothing-here");
        expect(response.status).to.be.equal(StatusCode.NotFound);
    });

    it("should return 404 on resource not found", async () => {
        const response = await supertest(app.server).get("/api/products/123456789");
        expect(response.status).to.be.equal(StatusCode.NotFound);
    });

});
