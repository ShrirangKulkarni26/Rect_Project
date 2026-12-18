//Protected Route

import {Navigate} from 'react-router-dom';
import {Outlet} from 'react-router-dom';
import {useAuth} from '../context/AuthContext.js';

export default function ProtectedRoute() {
    const {isLoggedIn} = useAuth();

    return isLoggedIn ? <Outlet/> : <Navigate to='/login' replace/>;
}
