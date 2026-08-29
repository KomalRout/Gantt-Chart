import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth } from "firebase/auth";
import { useDispatch } from "react-redux";
import { setUserDetails } from "./appUserSlice";
import { useToast } from "./components/ToastContainer/ToastContext";

const useProtectedRoute = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { showToast } = useToast();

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
        showToast("Welcome to the dashboard!", "success");
      } else {
        showToast("Not able to access this page.", "error");
        navigate("/");
      }
    });
    return () => unsubscribe();
  }, [dispatch, navigate]);
};
export default useProtectedRoute;
