import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth } from "firebase/auth";
import { useDispatch } from "react-redux";
import { setUserDetails } from "./appUserSlice";

const useProtectedRoute = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        dispatch(
          setUserDetails({
            displayName: user.displayName,
            photoUrl: user.photoURL,
          }),
        );
        console.log("useeffect");
      } else {
        console.log("Not Logged In", user);
        navigate("/");
      }
    });
    return () => unsubscribe();
  }, [dispatch, navigate]);
};
console.log("render");
export default useProtectedRoute;
