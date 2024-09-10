import { StoryFn } from "@storybook/react";
import { StateSchema, StoreProvider } from '@/app/providers/StoreProvider'

export const storeDecorator = (state?: Partial<StateSchema>) => (StoryComponent: StoryFn) => (
    <StoreProvider initialState={state as StateSchema}>
        <StoryComponent/>
    </StoreProvider>
)

