import type { Meta, StoryObj } from '@storybook/react'
import { themeDecorator } from '@/shared/config/storybook/themeDecorator'
import { Theme } from '@/app/providers/ThemeProvider'
import { LoginForm } from '@/features/AuthByUsername/ui/LoginForm/LoginForm'
import { storeDecorator } from '@/shared/config/storybook/storeDecorator'

const meta = {
    title: 'features/LoginForm',
    component: LoginForm,
    tags: ['autodocs'],
} satisfies Meta<typeof LoginForm>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
    args: {},
}

export const Dark: Story = {
    args: {},
    decorators: [themeDecorator(Theme.DARK)],
}

export const withError: Story = {
    args: {},
    decorators: [
        themeDecorator(Theme.DARK),
        storeDecorator({
            loginForm: {
                username: 'admin',
                password: '123',
                isLoading: false,
                error: 'Вы ввели неверный логин или пароль',
            },
        }),
    ],
}

export const isLoading: Story = {
    args: {},
    decorators: [
        themeDecorator(Theme.DARK),
        storeDecorator({
            loginForm: {
                username: 'admin',
                password: '123',
                isLoading: true,
            },
        }),
    ],
}
