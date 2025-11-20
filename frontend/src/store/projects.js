import {createSlice} from '@reduxjs/toolkit'

let lastIndex = 0
const slice = createSlice({
    initialState: [],
    name: "projects",
    reducers: {
        addProjects: (projects, action) =>{
            projects.push(
                {
                    id: ++ lastIndex,
                    name: action.payload.name
                }
            )
        },
        renameProject: (projects, action) => {
            const index = projects.findIndex(bug => bug.id === action.payload.id)
            projects[index].name = action.payload.name
        },
        deleteProject: (projects, action) => {
            projects = projects.map(project => project.id !== action.payload.id)
        }
    }
})

export const {addProjects, renameProject, deleteProject}  = slice.actions

export default slice.reducer