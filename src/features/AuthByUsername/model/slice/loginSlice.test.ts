import { loginReducer, LoginSchema } from '../../../AuthByUsername'
import { loginActions } from './loginSlice'

describe('loginSlice.test', () => {
    test('test set username', () => {
        const state = { username: 'test' } as LoginSchema
        expect(
            loginReducer(state, loginActions.setUsername('testUsername'))
        ).toEqual({ username: 'testUsername' })
    })

    test('test set password', () => {
        const state = { password: 'test' } as LoginSchema
        expect(
            loginReducer(state, loginActions.setPassword('testPassword'))
        ).toEqual({ password: 'testPassword' })
    })
})
