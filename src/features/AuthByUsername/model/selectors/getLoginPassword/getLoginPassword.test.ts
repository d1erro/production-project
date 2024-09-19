import { StateSchema } from '@/app/providers/StoreProvider'
import { getLoginPassword } from './getLoginPassword'

describe('getLoginPassword.test', () => {
    test('should return password', () => {
        const state = {
            loginForm: {
                password: '123',
            },
        } as StateSchema
        expect(getLoginPassword(state as StateSchema)).toBe('123')
    })

    test('should return with empty state', () => {
        const state = {} as StateSchema
        expect(getLoginPassword(state as StateSchema)).toBe('')
    })
})
