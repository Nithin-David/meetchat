import { Drama } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import useSignup from "../hooks/useSignup";

const SignupPage = () => {
  

  const [signupData, setSignupData] = useState({
    fullname: "",
    email: "",
    password: "",
  });

const {isPending, error, signupMutation} = useSignup()

  const handleSignup = (e) => {
    e.preventDefault();

    signupMutation(signupData);

    // setSignupData({
    //   fullname: "",
    //   email: "",
    //   password: "",
    // })
  };

  return (
    <div
      className="h-dvh flex items-center justify-center font-mono"
      data-theme="dark">
      <div className="w-full max-w-5xl flex md:flex-row  flex-col md:p-8 p-6 overflow-hidden border border-gray-500 rounded-lg shadow-lg m-2">
        {/* Left side content */}
        <div className="md:w-1/2 w-full flex flex-col md:items-start items-center justify-center">
          <div className="flex items-center justify-center space-x-4 text-[#8b46b9] text-2xl mb-4">
            <Drama color="#8b46b9" size={36} />
            <span>MeetChat</span>
          </div>
          <div className="mb-4 flex flex-col items-center md:items-start justify-center w-full">
            <h2 className="text-lg">Create an Account</h2>
            <p className="opacity-60 text-sm">
              Join and Learn new Languages with Friends.
            </p>
          </div>

          {/* Error message display */}
          {error && (
            <div className="text-red-600">{error.response.data.message}</div>
          )}

          <form onSubmit={handleSignup} className="w-full">
            <div className="flex flex-col md:items-start items-center justify-center space-y-2 w-full">
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text">Full Name</span>
                </div>
                <input
                  value={signupData.fullname}
                  onChange={(e) =>
                    setSignupData({ ...signupData, fullname: e.target.value })
                  }
                  type="text"
                  placeholder="Jone Doe"
                  className="input input-bordered w-full input-sm"
                />
              </label>
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text">Email</span>
                </div>
                <input
                  value={signupData.email}
                  onChange={(e) =>
                    setSignupData({ ...signupData, email: e.target.value })
                  }
                  placeholder="jone@gmail.com"
                  type="text"
                  className="input input-bordered w-full input-sm"
                />
              </label>
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text">Password</span>
                </div>
                <input
                  value={signupData.password}
                  onChange={(e) =>
                    setSignupData({ ...signupData, password: e.target.value })
                  }
                  placeholder="●●●●●●"
                  type="password"
                  className="input input-bordered w-full input-sm"
                />
                <div className="label">
                  <span className="label-text-alt text-xs opacity-60">
                    Password atleast 6 characters long.
                  </span>
                </div>
              </label>
              <div className="w-full pt-4">
                {isPending ? (
                  <button
                    disabled
                    className="btn btn-active w-full bg-[#722ca0] text-lg ">
                    <span className="loading loading-spinner text-[#722ca0]"></span>
                    Loading...
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="btn btn-active w-full bg-[#722ca0] text-lg hover:bg-[#7f3bac]">
                    Create Account
                  </button>
                )}
                <div className="mt-2">
                  <p>
                    Allready have an account.{" "}
                    <Link
                      to={"/login"}
                      className="hover:underline text-[#965dbc]">
                      Sign in
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Right side content  */}
        <div className="md:w-1/2 w-full items-center justify-center hidden md:flex">
          <div className="flex items-center justify-center w-full h-full m-6">
            <img
              src="/signupImage.png"
              alt="Signup Illustration"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
