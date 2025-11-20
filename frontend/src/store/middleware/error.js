const toast = store => next => action => {
    if (action.type === 'error') {
        console.log("Toastify", action.payload)
    } else {
        action(next)
    }
}

export default toast