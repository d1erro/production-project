import { lazy } from 'react'

export const MainPageAsync = lazy(
    async () =>
        await new Promise((response) => {
            setTimeout(() => {
                // @ts-expect-error
                response(import('./MainPage'))
            }, 1500)
        })
)
