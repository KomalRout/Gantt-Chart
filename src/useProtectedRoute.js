import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth } from 'firebase/auth';
import { setUserDetails } from "./todoGanttChartSlice";
import { useDispatch } from "react-redux";

const useProtectedRoute = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        getAuth().onAuthStateChanged((user) => {
            if(user){
              console.log("userLoggedIn",user);
              dispatch(setUserDetails({displayName: user.displayName, photoUrl: user.photoURL}));
            }else{
              console.log('Not Logged In',user);
              navigate('/');
            }
          })
    },[navigate]);
}

export default useProtectedRoute;