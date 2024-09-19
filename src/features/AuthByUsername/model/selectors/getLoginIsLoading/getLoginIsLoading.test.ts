import { StateSchema } from '@/app/providers/StoreProvider'
import { getLoginIsLoading } from './getLoginIsLoading'

describe('getLoginIsLoading.test', () => {
    test('should return true', () => {
        const state = {
            loginForm: {
                isLoading: true,
            },
        } as StateSchema
        expect(getLoginIsLoading(state as StateSchema)).toBe(true)
    })

    test('should return false', () => {
        const state = {
            loginForm: {
                isLoading: false,
            },
        } as StateSchema
        expect(getLoginIsLoading(state as StateSchema)).toBe(false)
    })
})
