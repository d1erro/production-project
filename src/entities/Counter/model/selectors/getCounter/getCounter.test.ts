import { getCounter } from "./getCounter";
import { StateSchema } from "@/app/providers/StoreProvider";

describe("getCounter", () => {
    test("should return counter", () => {
        const state = {
            counter: { value: 10 },
        } as StateSchema
        expect(getCounter(state)).toEqual({ value: 10 })
    })
})