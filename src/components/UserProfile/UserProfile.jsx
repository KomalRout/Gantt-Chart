import { useSelector } from "react-redux";

const UserProfile = () => {
  const userDetails = useSelector((store) => store.userInfo.userDetails);

  return (
    <div className="relative right-0 flex h-[53px] w-[186px] items-center gap-2.5">
      <img
        src={userDetails.photoUrl}
        className="h-[53px] w-[53px] rounded-full object-cover"
        alt={userDetails.displayName}
      />
      <p className="text-sm font-medium text-slate-700">
        {userDetails.displayName}
      </p>
    </div>
  );
};

export default UserProfile;
