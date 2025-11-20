import logger from './middleware/logger'
import reducer from './reducer'
import {configureStore} from '@reduxjs/toolkit'
import toast from './middleware/error'

const state = []

const store = configureStore({
    reducer,
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware().concat(logger("console"), toast)
    }
})

export default store
