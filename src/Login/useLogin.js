import { signInWithGoogle } from "../services/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUserDetails } from "../todoGanttChartSlice";
export const useLogin = () => {
  const dispatch = useDispatch();
  const redirect = useNavigate();
  const loginWithGoogle = async () => {
    const response = await signInWithGoogle();
    response.user;
    dispatch(
      setUserDetails({
        displayName: response.user.displayName,
        photoUrl: response.user.photoURL,
      }),
    );
    redirect("/project/dashboard");
  };
  return { loginWithGoogle };
};
