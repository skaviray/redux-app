import {createSlice, createSelector} from '@reduxjs/toolkit'

let lastId = 0
const slice = createSlice({
    name: "bugs",
    initialState: [],
    reducers: {
        bugsReceived: (bugs, action) =>{
            bugs = action.payload.bugs
        },
        addBug: (bugs, action) =>{
            bugs.push({
                id: ++ lastId,
                description: action.payload.description,
                resolved: false
             })
        },
        resolveBug: (bugs, action) => {
            const index = bugs.findIndex(bug => bug.id === action.payload.id)
            bugs[index].resolved = true
        },
        deleteBug: (bugs, action) => {
            bugs = bugs.filter(bug => bug.id !== action.payload.id)
        },
        assignBug: (bugs, action) =>{
            let bug = bugs.find(bug => bug.id === action.payload.id)
            bug.assignee = action.payload.user_id
            bugs = { ...bugs, bug}
        }
    
    }
})
export const getBugsOfCurrentUser = (userId) => createSelector(
    state => state.entities.bugs,
    // state => state.entities.auth,
    bugs => bugs.filter(bug => bug.assignee === userId)
)

export const {addBug,resolveBug, deleteBug, assignBug, bugsReceived} = slice.actions
export default slice.reducer
