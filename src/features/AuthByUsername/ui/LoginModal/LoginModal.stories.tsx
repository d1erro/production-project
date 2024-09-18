import type { Meta, StoryObj } from '@storybook/react'

import { LoginModal } from './LoginModal'
import { Theme } from '@/app/providers/ThemeProvider'
import { themeDecorator } from '@/shared/config/storybook/themeDecorator'

const meta: Meta<typeof LoginModal> = {
    title: 'features/LoginModal',
    component: LoginModal,
}
export default meta

type Story = StoryObj<typeof LoginModal>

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
