import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../../services/firebase";
import { setUserDetails } from "../../appUserSlice";
import { useToast } from "../ToastContainer/ToastContext";
import { useEffect, useRef, useState } from "react";

const UserProfile = () => {
  const userDetails = useSelector((store) => store.userInfo.userDetails);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [profileImage, setProfileImage] = useState(
    userDetails.photoUrl || "/assets/avatar-svgrepo-com.svg",
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    setProfileImage(
      userDetails.photoUrl || "/assets/avatar-svgrepo-com.svg",
    );
  }, [userDetails.photoUrl]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isMenuOpen]);

  const handleLogout = async () => {
    try {
      await logoutUser();
      dispatch(setUserDetails({}));
      showToast("Logged out successfully!", "success");
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Failed to log out:", error);
      showToast("Failed to log out.", "error");
    }
  };

  return (
    <div ref={profileRef} className="relative right-0 mr-5 p-2">
      <button
        type="button"
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        className="flex h-[53px] items-center gap-2.5 rounded-lg px-2 transition hover:bg-slate-50"
        aria-expanded={isMenuOpen}
        aria-haspopup="menu"
      >
        <img
          key={profileImage}
          src={profileImage}
          referrerPolicy="no-referrer"
          className="h-[53px] w-[53px] rounded-full object-cover"
          alt={userDetails.displayName || "User"}
          onError={() => {
            if (profileImage !== "/assets/avatar-svgrepo-com.svg") {
              setProfileImage("/assets/avatar-svgrepo-com.svg");
            }
          }}
        />
        {userDetails.displayName && (
          <p className="text-sm font-medium text-slate-700">
            {userDetails.displayName}
          </p>
        )}
      </button>
      {isMenuOpen && (
        <div
          role="menu"
          className="absolute right-0 top-[61px] z-50 w-36 rounded-lg border border-slate-200 bg-white p-1 shadow-lg"
        >
          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="w-full rounded-md px-3 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
