import reducer from './reducer'
import {configureStore} from '@reduxjs/toolkit'
const state = []

const store = configureStore({reducer})

export default store
