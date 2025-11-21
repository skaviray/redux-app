
import axios from 'axios';
import * as apiActions from '../api'
import {bugsRequested} from '../bugs'
const api = ({ dispatch}) => next => async action => {
    console.log(action)
    if (action.type !== "api/CallBegan") {
        return next(action)
    }
    next(action)
    const {url, method, data, onSuccess,onStart, onError} = action.payload 
    if (onStart) dispatch({type: onStart})
    try {
        const response =  await axios.request({
            baseURL: "http://localhost:9001/api",
            url: url,
            method: method,
            data: data
        })
        dispatch(apiActions.apiCallSuccess(response.data))
        if (onSuccess) dispatch({type: onSuccess, payload: response.data})

    } catch (error) {
        dispatch(apiActions.apiCallFailed(error.message))
        if (onError) dispatch({type: onError, payload: error.message})
    }
}

export default api;