const toast = store => next => action => {
    if (action.type === 'error') {
        console.log("Toastify", action.payload)
    } else {
        // console.log(action)
        next(action)
    }
}

export default toast