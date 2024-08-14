import type { Meta, StoryObj } from "@storybook/react";
import MainPage from "./MainPage";
import { themeDecorator } from "@/shared/config/storybook/themeDecorator";
import { Theme } from "@/app/providers/ThemeProvider";
import { storeDecorator } from "@/shared/config/storybook/storeDecorator";

const meta = {
    title: "pages/MainPage",
    component: MainPage,
    tags: ["autodocs"],
} satisfies Meta<typeof MainPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Light: Story = {
    decorators: [storeDecorator]
};

export const Dark: Story = {
    decorators: [themeDecorator(Theme.DARK), storeDecorator]
};
