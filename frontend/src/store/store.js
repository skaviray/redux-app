import logger from './middleware/logger'
import reducer from './reducer'
import {configureStore} from '@reduxjs/toolkit'
import toast from './middleware/error'
import api from './middleware/api'

const state = []

const store = configureStore({
    reducer,
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware().concat(logger("console"),api, toast )
    }
})

export default store
