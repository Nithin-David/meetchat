import { Drama } from 'lucide-react';
import React, { useState } from 'react'
import { Link } from 'react-router';
import useLogin from '../hooks/useLogin';

const LoginPage = () => {

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

const {isPending, loginMutation} = useLogin();

const handleLogin = (e) => {
  e.preventDefault()
  loginMutation(loginData);
}

  return (
    <div className="h-dvh flex items-center justify-center p-4 md:p-2">
      <div className="w-full max-w-5xl flex md:flex-row  flex-col md:p-0 p-6 overflow-hidden border border-gray-500 rounded-lg shadow-lg m-2">
        {/* left section */}
        <div className="flex flex-col items-start justify-start gap-2 w-full md:w-1/2 p-4">
          <div className="flex items-center justify-center space-x-4 text-[#8b46b9] text-2xl mb-4">
            <Drama color="#8b46b9" size={36} />
            <span>MeetChat</span>
          </div>
          <div className="flex flex-col items-start justify-center">
            <h2 className="text-xl font-bold">Welcome Back</h2>
            <p className="text-sm opacity-70">
              Sign in to your account to countinue your language journy...
            </p>
          </div>

          <form onSubmit={handleLogin} className="w-full mt-2">
            <div className="flex flex-col md:items-start items-center justify-center space-y-2 w-full">
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text">Email</span>
                </div>
                <input
                  value={loginData.email}
                  onChange={(e) =>
                    setLoginData({ ...loginData, email: e.target.value })
                  }
                  type="email"
                  placeholder="jonedoe@gmail.com"
                  className="input input-bordered w-full input-sm"
                />
              </label>
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text">Password</span>
                </div>
                <input
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({ ...loginData, password: e.target.value })
                  }
                  type="password"
                  placeholder="●●●●●●"
                  className="input input-bordered w-full input-sm"
                />
              </label>
              <div className="pt-8 w-full">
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
                    Sign In
                  </button>
                )}
              </div>

              <div className="mt-2 text-center">
                <p>
                  Don't have an account.{" "}
                  <Link
                    to={"/signup"}
                    className="hover:underline text-[#965dbc]">
                    Create one
                  </Link>
                </p>
              </div>
            </div>
          </form>
        </div>

        {/* right section */}
        <div className="md:w-1/2 w-full items-center justify-center hidden md:flex md:flex-col bg-[#3f2550] rounded-tr-lg rounded-br-lg p-4">
          <div className="flex items-center justify-center w-full h-full m-6">
            <img
              src="/signupImage.png"
              alt="Signup Illustration"
              className="w-full h-96 object-cover"
            />
          </div>
          <div className="flex flex-col items-center justify-center">
            <h3 className="text-xl font-bold">
              Connect with Language Partners
            </h3>
            <h3 className="text-xl font-bold">Worldwide</h3>
            <p className="text-center mt-4">
              Practice conversations, make frieds and improve your language
              skills together.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage