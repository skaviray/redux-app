import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import store  from './store/store';
import {addBug,deleteBug,getBugsOfCurrentUser, resolveBug, assignBug, loadBugs, addBugs} from './store/bugs'
import * as projectsActions from './store/projects'
import * as authActions from './store/auth'
const root = ReactDOM.createRoot(document.getElementById('root'));
console.log(store)
store.dispatch(loadBugs())
store.dispatch(addBugs({
    "description": "Bug 7",
    "userId": 11,
    "resolved": false
}))
// console.log("sleeping for 2000 seconds")
// setTimeout(() => store.dispatch(loadBugs()), 2000)
console.log(store.getState().entities.bugs)
console.log("hello")
// store.dispatch((dispatch, getState) => {
//     console.log("this is from middleware")
//     dispatch({type: "bugsReceived", bugs: [1,2,3]})
//     console.log(store.getState())
//     // console.log(getState())
// })
// store.dispatch({type: "error", payload: {message: "An error occured..."}})
// console.log(store.getState().entities.bugs)
// store.dispatch()
// store.subscribe(() => console.log("dispatcher called..."))

// store.dispatch(addBug({description: "First Bug"}))
// console.log(store.getState().entities.bugs)
// store.dispatch(addBug({description: "Second Bug"}))
// store.dispatch(addBug({description: "Third Bug"}))
// store.dispatch(assignBug({user_id: 1, id: 1}))
// store.dispatch(resolveBug({id: 2}))
// store.dispatch(deleteBug({id: 1}))
// store.dispatch(projectsActions.addProjects({name: "first"}))
// store.dispatch(projectsActions.addProjects({name: "second"}))
// store.dispatch(projectsActions.addProjects({name: "third"}))
// store.dispatch(projectsActions.renameProject({id: 3, name: "third_renamed"}))
// store.dispatch(projectsActions.deleteProject({id: 2}))
// store.dispatch(authActions.addUser({name: "Shiva"}))
// store.dispatch(authActions.addUser({name: "Manu"}))
// store.dispatch(authActions.addUser({name: "Ammu"}))
// // store.dispatch(authActions.ass({name: "Ammu"}))
// store.dispatch(authActions.selectCurrentUser({id: 1}))
// console.log(store.getState().entities.auth.users)
// console.log(store.getState().entities.auth.currentUser)
// console.log(getBugsOfCurrentUser(store.getState().entities.auth.currentUser.id)(store.getState()))
// console.log(store.getState().entities.bugs)


// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
