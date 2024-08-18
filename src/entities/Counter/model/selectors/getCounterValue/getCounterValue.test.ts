import { getCounterValue } from "./getCounterValue";
import { StateSchema } from "@/app/providers/StoreProvider";

describe("getCounterValue", () => {
    test("should return counter value", () => {
        const state = {
            counter: { value: 10 },
        } as StateSchema
        expect(getCounterValue(state)).toEqual(10)
    })
})