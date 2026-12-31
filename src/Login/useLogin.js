import { signInWithGoogle } from "../services/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUserDetails } from "../appUserSlice";

export const useLogin = () => {
  const dispatch = useDispatch();
  const redirect = useNavigate();
  const loginWithGoogle = async () => {
    try {
      const response = await signInWithGoogle();
      dispatch(
        setUserDetails({
          displayName: response.user.displayName,
          photoUrl: response.user.photoURL,
          uid: response.user.uid,
          email: response.user.email,
        }),
      );
      redirect("/project/dashboard");
      return response.user;
    } catch (error) {
      if (error?.code === "auth/popup-closed-by-user") return null;
      throw error;
    }
  };
  return { loginWithGoogle };
};
