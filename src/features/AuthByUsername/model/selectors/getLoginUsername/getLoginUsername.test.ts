import { StateSchema } from '@/app/providers/StoreProvider'
import { getLoginUsername } from './getLoginUsername'

describe('getLoginUsername.test', () => {
    test('should return username', () => {
        const state = {
            loginForm: {
                username: 'testUsername',
            },
        } as StateSchema
        expect(getLoginUsername(state as StateSchema)).toBe('testUsername')
    })

    test('should return with empty state', () => {
        const state = {} as StateSchema
        expect(getLoginUsername(state as StateSchema)).toBe('')
    })
})
