class Calc {

    public avg(arr: number[]): number {
        
        if(!arr || arr.length === 0) {
            throw new Error("You must send a non-empty array.");
        }

        let sum = 0;
        for(const item of arr) {
            sum += item;
        }
        return sum / arr.length;
    }
}

export const calc = new Calc();
