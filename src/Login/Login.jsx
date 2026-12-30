import { useLogin } from "./useLogin";

const Login = () => {
  const { loginWithGoogle } = useLogin();

  return (
    <div className="flex h-screen">
      <div className="flex w-1/3 flex-col justify-center p-8">
        <div className="flex items-center text-2xl font-bold text-indigo-600">
          <img src="/assets/task.svg" alt="Task Logo" className="h-8 w-8" />
          <span>To-Do-List</span>
        </div>
        <p className="mt-4 text-gray-600">
          Streamline your workflow and track progress effortlessly with our
          all-in-one task management app.
        </p>
        <button
          className="mt-6 flex items-center justify-center rounded-md bg-black px-6 py-3 text-white transition hover:bg-gray-800"
          onClick={loginWithGoogle}
        >
          <img
            src="/assets/google.svg"
            alt="Google"
            className="mr-3 h-5"
          />
          Continue with Google
        </button>
      </div>

      <div className="relative flex w-2/3 items-center justify-center overflow-hidden p-8">
        <div className="absolute left-[300px] top-[57px] z-10 h-[1000px] w-[1000px] rounded-full border border-indigo-700 opacity-60"></div>
        <div className="absolute left-[430px] top-[131px] z-10 h-[800px] w-[800px] rounded-full border border-indigo-600 opacity-50"></div>
        <img
          src="/assets/todoimage.svg"
          alt="Task Manager"
          className="absolute right-0 top-[111px] z-20 max-h-[90%] max-w-[90%]"
        />
      </div>
    </div>
  );
};

export default Login;
