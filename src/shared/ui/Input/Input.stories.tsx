import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";
import { themeDecorator } from "@/shared/config/storybook/themeDecorator";
import { Theme } from "@/app/providers/ThemeProvider";

const meta = {
    title: "shared/Input",
    component: Input,
    tags: ["autodocs"],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        placeholder: "Type text",
        value: "Text",
    },
};

export const Dark: Story = {
    args: {
        placeholder: "Type text",
        value: "Text"
    },
    decorators: [themeDecorator(Theme.DARK)]
};