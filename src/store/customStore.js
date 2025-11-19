export default function createStore(reducer) {
    let state = [];
    let handler = () => {}
    const dispatch = (action) => {
            // console.log("hello")
            state = reducer(state, action)
            handler()
        }
    const subscribe = (h) => {
      handler = h
    }
    const getState = () => {
        return state
    }
    return {
        subscribe,
        getState,
        dispatch
    }
}
