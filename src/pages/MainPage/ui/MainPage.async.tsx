import { FC, lazy } from 'react'

export const MainPageAsync = lazy<FC>(
    async () =>
        await new Promise((response) => {
            setTimeout(() => {
                response(import('./MainPage'))
            }, 1500)
        })
)
