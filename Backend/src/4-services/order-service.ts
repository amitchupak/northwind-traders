import { dal } from "../2-utils/dal";
import { OrderDetailsModel } from "../3-models/order-details-model";
import { OrderModel } from "../3-models/order-model";

class OrderService {

    public async getAllOrders(): Promise<OrderModel[]> {
        console.log("getting all orders...");
        const sql = "select * from orders";
        const orders = await dal.execute(sql) as OrderModel[];
        return orders;
    }

    public async getOrdersByYear(year: number): Promise<OrderModel[]> {
        console.log("getting orders for year " + year);
        const sql = "select * from orders where year(orderDate) = ?";
        const values = [year];
        const orders = await dal.execute(sql, values) as OrderModel[];
        return orders;
    }

    public async getAllOrderDetails(): Promise<OrderDetailsModel[]> {
        console.log("getting all order details...");
        const sql = "select * from `order-details`";
        const orderDetails = await dal.execute(sql) as OrderDetailsModel[];
        return orderDetails;
    }

}

export const orderService = new OrderService();
