import "./login.css";
import { useLogin } from "./useLogin";

const Login = () => {
  const { loginWithGoogle } = useLogin();

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-1/3 p-8 flex flex-col justify-center">
        <div className="text-2xl text-indigo-600 flex items-center font-bold">
          <img src="task.svg" />
          <span>To-Do-List</span>
        </div>
        <p className="mt-4 text-gray-600">
          Streamline your workflow and track progress effortlessly with our
          all-in-one task management app.
        </p>
        <button
          className="mt-6 flex items-center justify-center bg-black text-white py-3 px-6 rounded-md hover:bg-gray-800 transition"
          onClick={loginWithGoogle}
        >
          <img
            src="/public/assets/google.svg"
            alt="Google"
            className="h-5 mr-3"
          />
          Continue with Google
        </button>
      </div>

      {/* Task Manager Section */}
      <div className="relative w-2/3 flex justify-center items-center p-8 overflow-hidden">
        {/* Decorative Ellipses */}
        <div className="absolute w-[1000px] h-[1000px] top-[57px] left-[300px] opacity-60 border border-indigo-700 rounded-full z-10"></div>
        <div className="absolute w-[800px] h-[800px] top-[131px] left-[430px] opacity-50 border border-indigo-600 rounded-full z-10"></div>
        {/* Task Manager Image */}
        <img
          src="todoimage.svg"
          alt="Task Manager"
          className="max-w-[90%] max-h-[90%] absolute top-[111px] right-0 z-20"
        />
      </div>
    </div>
  );
};

export default Login;
