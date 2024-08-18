import { screen } from "@testing-library/dom"
import userEvent from "@testing-library/user-event";
import { componentRender } from "@/shared/lib/tests/componentRender/componentRender";
import { Counter } from "./Counter";
import { StateSchema } from "@/app/providers/StoreProvider";

describe("Counter", () => {
    const initialState = {
        counter: { value: 10 },
    } as StateSchema

    test("Test render", () => {
        componentRender(<Counter/>, {
            initialState
        })
        expect(screen.getByTestId("value-title")).toHaveTextContent("10");
    })

    test("Increment", async () => {
        componentRender(<Counter/>, {
            initialState
        })
        await userEvent.click(screen.getByTestId("increment-btn"))
        expect(screen.getByTestId("value-title")).toHaveTextContent("11");
    })

    test("Decrement", async () => {
        componentRender(<Counter/>, {
            initialState
        })
        await userEvent.click(screen.getByTestId("decrement-btn"))
        expect(screen.getByTestId("value-title")).toHaveTextContent("9");
    })
})
