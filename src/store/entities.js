import {combineReducers}  from '@reduxjs/toolkit'

import bugsReducer from './bugs'
import projectsReducer from './projects'
import authReducer from './auth'

export default combineReducers({
    bugs: bugsReducer,
    projects: projectsReducer,
    auth: authReducer
})