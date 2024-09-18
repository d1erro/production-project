import { configureStore, ReducersMapObject } from '@reduxjs/toolkit'
import { StateSchema } from '@/app/providers/StoreProvider/config/StateSchema'
import { counterReducer } from "@/entities/Counter";
import { userReducer } from "@/entities/User";
import { useDispatch, useSelector, useStore } from 'react-redux'
import { createReducerManager } from '@/app/providers/StoreProvider/config/reducerManager'

export const createReduxStore = (
    initialState?: StateSchema,
    asyncReducers?: Partial<ReducersMapObject<StateSchema>>
) => {
    const rootReducers: ReducersMapObject<StateSchema> = {
        ...asyncReducers,
        counter: counterReducer,
        user: userReducer,
    }

    const reducerManager = createReducerManager(rootReducers)

    const store = configureStore<StateSchema>({
        reducer: reducerManager.reduce,
        devTools: __IS_DEV__,
        preloadedState: initialState
    })

    //@ts-ignore
    store.reducerManager = reducerManager;

    return store
}

export type AppStore = ReturnType<typeof createReduxStore>
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch']
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
export const useAppStore = useStore.withTypes<AppStore>()