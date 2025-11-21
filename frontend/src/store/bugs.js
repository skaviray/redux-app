import {createSlice, createSelector} from '@reduxjs/toolkit'
import * as apiActions from './api'
import moment  from 'moment';
let lastId = 0
const slice = createSlice({
    name: "bugs",
    initialState: {
        list: [],
        loading: false,
        lastFetch: null
    },
    reducers: {
        bugsRequested: (bugs, action) => {
            bugs.loading = true
        },
        bugsAdded: (bugs, action) => {
            bugs.list.push(action.payload)
            bugs.loading = false
        },
        bugsRequestFailed: (bugs, action) => {
            bugs.loading = false
        },
        bugsReceived: (bugs, action) => {
            bugs.list =  action.payload
            bugs.loading = false
            bugs.lastFetch = Date.now()
        },
        addBug: (bugs, action) =>{
            bugs.list.push({
                id: ++ lastId,
                description: action.payload.description,
                resolved: false
             })
        },
        resolveBug: (bugs, action) => {
            const index = bugs.list.findIndex(bug => bug.id === action.payload.id)
            bugs.list[index].resolved = true
        },
        deleteBug: (bugs, action) => {
            bugs.list = bugs.list.filter(bug => bug.id !== action.payload.id)
            return bugs
        },
        assignBug: (bugs, action) =>{
            let bug = bugs.list.find(bug => bug.id === action.payload.id)
            bug.assignee = action.payload.user_id
            bugs.list = { ...bugs, bug}
            // return bugs
        }
    
    }
})


export const getBugsOfCurrentUser = (userId) => createSelector(
    state => state.entities.bugs,
    // state => state.entities.auth,
    bugs => bugs.list.filter(bug => bug.assignee === userId)
)

export const loadBugs = () => (dispatch, getState) => {
    const {lastFetch, loading} = getState().entities.bugs
    if (loading) return 
    console.log(lastFetch)
    const diffInMinutes = moment().diff(moment(lastFetch),'minutes')
    if (diffInMinutes < 10) return
    dispatch(apiActions.apiCallBegan({
        url: "/bugs",
        method: "get",
        onStart: bugsRequested.type,
        onSuccess: bugsReceived.type,
        onError: bugsRequestFailed.type
    }))
}

export const addBugs = (payload) => (dispatch, getState) => {
    dispatch(apiActions.apiCallBegan({
        url: "/bugs",
        method: "post",
        data: payload,
        onStart: bugsRequested.type,
        onSuccess: bugsAdded.type,
        onError: bugsRequestFailed.type
    }))
}

export const {
    addBug,
    resolveBug, 
    deleteBug, 
    assignBug, 
    bugsReceived, 
    bugsRequested,
    bugsRequestFailed,
    bugsAdded
} = slice.actions

export default slice.reducer
