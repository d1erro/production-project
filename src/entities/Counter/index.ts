import { counterReducer } from "./model/slice/counterSlice";
import { CounterSchema } from "./model/types/CounterSchema"
import { Counter } from "@/entities/Counter/ui/Counter";

export {
    Counter,
    counterReducer,
    CounterSchema
}