import { describe, it } from "mocha";
import { expect } from "chai";
import { calc } from "../src/2-utils/calc";

describe("Testing calc.ts", () => {

    it("should return correct average", () => {
        const avg = calc.avg([1, 2, 3, 4, 5.5]);
        expect(avg).to.be.equal(3.1);
    });

    it("should return a negative value", () => {
        const arr = [];
        for (let i = 1; i <= 10; i++) {
            arr.push(Math.random() * -100);
        }
        const avg = calc.avg(arr);
        expect(avg).to.be.lessThan(0);
    });

    it("should throw when sending empty array", () => {
        try {
            const avg = calc.avg([]);
            expect.fail();
        }
        catch (err: any) {
            expect(err).to.be.an("Error");
        }
    });

});
