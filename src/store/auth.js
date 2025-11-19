import {createSlice} from '@reduxjs/toolkit'
let initialCount = 0
const slice = createSlice({
    initialState: {
        users: [],
        currentUser: {}
    },
    reducers: {
        addUser: (auth, actions) =>{
            auth.users.push({
                id: ++ initialCount,
                name: actions.payload.name
            })
        },
        deleteUser: (auth, actions) => {
            auth.users = auth.users.filter(user => user.id !== actions.payload.id)
        },
        selectCurrentUser: (auth, actions) => {
            auth.currentUser = auth.users.find(user => user.id === actions.payload.id)
        }
    },
    name: "auth"
})

export const {addUser, deleteUser, selectCurrentUser} = slice.actions
export default slice.reducer