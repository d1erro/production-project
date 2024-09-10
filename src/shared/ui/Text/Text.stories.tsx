import type { Meta, StoryObj } from '@storybook/react'
import { Text, TextTheme } from './Text'
import { themeDecorator } from '@/shared/config/storybook/themeDecorator'
import { Theme } from '@/app/providers/ThemeProvider'

const meta = {
    title: 'shared/Text',
    component: Text,
    tags: ['autodocs'],
} satisfies Meta<typeof Text>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
    args: {
        title: 'Title',
        text: 'Lorem ipsum',
    },
}

export const Error: Story = {
    args: {
        title: 'Title',
        text: 'Lorem ipsum',
        theme: TextTheme.ERROR,
    },
}

export const onlyTitle: Story = {
    args: {
        title: 'Title',
    },
}

export const onlyText: Story = {
    args: {
        text: 'Lorem ipsum',
    },
}

export const PrimaryDark: Story = {
    args: {
        title: 'Title',
        text: 'Lorem ipsum',
    },
    decorators: [themeDecorator(Theme.DARK)],
}

export const onlyTitleDark: Story = {
    args: {
        title: 'Title',
    },
    decorators: [themeDecorator(Theme.DARK)],
}

export const onlyTextDark: Story = {
    args: {
        text: 'Lorem ipsum',
    },
    decorators: [themeDecorator(Theme.DARK)],
}
