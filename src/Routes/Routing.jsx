import {createBrowserRouter} from 'react-router-dom'
import CreateUser from '../components/CreateUser'
import AllUsers from '../components/AllUsers'

export let routes = createBrowserRouter([
    {
        path : "/",
        element : <CreateUser/>
    },
    {
        path : "/alluser",
        element : <AllUsers/>
    }
])