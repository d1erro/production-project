import { FC, lazy } from 'react'

export const AboutPageAsync = lazy<FC>(
    async () =>
        await new Promise((response) => {
            setTimeout(() => {
                response(import('./AboutPage'))
            }, 1500)
        })
)
