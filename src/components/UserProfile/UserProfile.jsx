import { useSelector } from "react-redux";
import "./userProfile.css";
const UserProfile = () => {
  const userDetails = useSelector((store) => store.userInfo.userDetails);
  console.log(userDetails);
  return (
    <div className="user-profile task-right-content">
      <img src={userDetails.photoUrl} className="user-img" />
      <p>{userDetails.displayName}</p>
    </div>
  );
};

export default UserProfile;
