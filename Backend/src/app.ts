import cors from "cors";
import expressFileUpload from "express-fileupload";
import expressRateLimit from "express-rate-limit";
import fs from "fs";
import helmet from "helmet";
import https, { ServerOptions } from "https";
import mongoose from "mongoose";
import path from "path";
import { fileSaver } from "uploaded-file-saver";
import { appConfig } from "./2-utils/app-config";
import { employeeController } from "./5-controllers/employee-controller";
import { productController } from "./5-controllers/product-controller";
import { userController } from "./5-controllers/user-controller";
import { errorMiddleware } from "./6-middleware/error-middleware";
import { securityMiddleware } from "./6-middleware/security-middleware";
import { supplierController } from "./5-controllers/supplier-controller";
import express, { Request, Express } from "express";
import { northwindMcpServer } from "./4-services/mcp-server";
import { sseHandlers } from "express-mcp-handler";

class App {

    public server!: Express;

    public async start(): Promise<void> {

        // Connect once to MongoDB:
        await mongoose.connect(appConfig.mongoConnectionString);

        // Create express server:
        this.server = express();

        // Prevent DoS attack: 
        this.server.use(expressRateLimit({
            windowMs: 1000, // Time window.
            limit: 20, // How many requests are permitted in this time window.
            skip: (request: Request) => request.path.startsWith("/api/products/images/") // When to skip the rate-limit.
        }));

        // Ping:
        this.server.use("/ping", errorMiddleware.ping);

        // Tell express that request.body is a JSON format: 
        this.server.use(express.json());

        // Enable CORS for any client: 
        this.server.use(cors());

        // Use helmet for prevent headers attack:
        this.server.use(helmet({
            crossOriginResourcePolicy: { policy: "same-site" } // Enable CORS on images.
        }));

        // Image config:
        this.server.use(expressFileUpload());
        const imageLocation = path.join(__dirname, "1-assets", "images");
        fileSaver.config(imageLocation); // Tell this library where to save uploaded images.

        // Prevent XSS attack: 
        this.server.use(securityMiddleware.preventXss);

        // MCP server: 
        const mcpServer = northwindMcpServer.createMcpServer(); // Create the MCP server.
        const factory = () => mcpServer as any; // Create factory function returning the server.
        const { getHandler, postHandler } = sseHandlers(factory, {}); // Create two routers for handling get and post.
        this.server.get("/sse", getHandler); // Register get handler for getting tool list.
        this.server.post("/messages", postHandler); // Register post handler for getting data from correct tool.

        // Connect controllers: 
        this.server.use(productController.router);
        this.server.use(userController.router);
        this.server.use(employeeController.router);
        this.server.use(supplierController.router);

        // Register error middleware:
        this.server.use(errorMiddleware.routeNotFound);
        this.server.use(errorMiddleware.catchAll);

        // Listen: 
        if (appConfig.isDevelopment) {
            this.server.listen(appConfig.port, () => console.log("Listening on http://localhost:" + appConfig.port));
        }
        else {
            const options: ServerOptions = {
                cert: fs.readFileSync(path.join(__dirname, "1-assets", "cert", "localhost_4000.crt")), // Public Key
                key: fs.readFileSync(path.join(__dirname, "1-assets", "cert", "localhost_4000-privateKey.key")), // Private Key
            };
            const httpsServer = https.createServer(options, this.server);
            httpsServer.listen(appConfig.port, () => console.log("Listening on https://localhost:" + appConfig.port));
        }

    }

}

export const app = new App();
app.start();

