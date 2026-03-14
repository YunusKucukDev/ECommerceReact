import { useAppSelector } from '../Store/Store'
import { Navigate, Outlet, useLocation } from 'react-router';

function AuthGuard() {

    const { user } = useAppSelector(state => state.account);
    const location = useLocation();


    if (!user) {
        return (
            <Navigate to="login" state={{ from: location }} />
        )
    }
    else {
        return <Outlet />
    }

}

export default AuthGuard