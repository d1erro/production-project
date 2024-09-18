import type { Meta, StoryObj } from '@storybook/react'
import { themeDecorator } from '@/shared/config/storybook/themeDecorator'
import { Theme } from '@/app/providers/ThemeProvider'
import { LoginModal } from '@/features/AuthByUsername'

const meta = {
    title: 'features/LoginModal',
    component: LoginModal,
    tags: ['autodocs'],
} satisfies Meta<typeof LoginModal>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
    args: {
        isOpen: true,
    },
    parameters: {
        chromatic: { delay: 5000 },
    },
}

export const Dark: Story = {
    args: {
        isOpen: true,
    },
    parameters: {
        chromatic: { delay: 5000 },
    },
    decorators: [themeDecorator(Theme.DARK)],
}
