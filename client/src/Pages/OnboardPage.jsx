import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthUser } from "../hooks/useAuthUser";
import { useRef, useState } from "react";
import PageLoader from "../components/PageLoader";
import { Globe, LoaderCircle, MapPin } from "lucide-react";
import { LANGUAGES } from "../constants";
import useOnboard from "../hooks/useOnboard";

const OnboardPage = () => {
  
  const { authUser, isLoading } = useAuthUser();
  const [imagePreview, setImagePreview] = useState(null);

  const fileInputRef = useRef(null); 

const handleUploadClick = () => {
  fileInputRef.current.click();
};

  const [onboardData, setOnboardData] = useState({
    fullname: authUser?.fullname || "",
    bio: authUser?.bio || "",
    nativeLanguage: authUser?.nativeLanguage || "",
    learningLanguage: authUser?.learningLanguage || "",
    location: authUser?.location || "",
    profilePic: authUser?.profilePic || "",
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setOnboardData((prev) => ({ ...prev, profilePic: reader.result }));
      setImagePreview(reader.result);
    };
    if (file) reader.readAsDataURL(file);
  };

  const {isPending, onboardMutation} = useOnboard()

  const handleOnboard = (e) => {
    e.preventDefault();
    onboardMutation(onboardData);
  };

  if (isLoading) return <PageLoader />;

  return (
    <div className="h-dvh flex items-center justify-center">
      <div className="max-w-3xl w-full p-4 md:p-8 bg-base-300 rounded-lg shadow-lg flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4 text-[#914fbd]">
          Complete Your Profile
        </h1>

        {/* Form for onboarding user */}
        <form
          onSubmit={handleOnboard}
          className="w-full flex flex-col items-center justify-center space-y-2">
          {/* image upload section */}
          <div className="flex flex-col items-center space-y-2">
            {!authUser?.profilePic ? (
              <img
                src={imagePreview ? imagePreview : "./profile.png"}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover"
              />
            ) : (
              <img
                src={authUser?.profilePic}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover"
              />
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            ref={fileInputRef}
            style={{ display: "none" }}
          />

          {/* Custom button to trigger file input */}
          <button
            type="button"
            onClick={handleUploadClick}
            className="btn bg-[#68348b] hover:bg-[#763a9e]">
            Upload Profile Picture
          </button>

          <div className="flex w-full flex-col items-center justify-center space-y-2">
            <label className="form-control w-full">
              <div className="label">
                <span className="label-text">Full Name</span>
              </div>
              <input
                value={onboardData.fullname}
                onChange={(e) =>
                  setOnboardData({ ...onboardData, fullname: e.target.value })
                }
                type="text"
                className="input input-bordered w-full input-sm"
              />
            </label>
            <label className="form-control w-full">
              <div className="label">
                <span className="label-text">Bio</span>
              </div>
              <textarea
                className="textarea textarea-bordered max-h-16 h-full"
                value={onboardData.bio}
                onChange={(e) =>
                  setOnboardData({ ...onboardData, bio: e.target.value })
                }></textarea>
            </label>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <label className="form-control w-full">
              <div className="label">
                <span className="label-text">Native Language</span>
              </div>
              <select
                className="select select-bordered w-full"
                value={onboardData.nativeLanguage}
                onChange={(e) =>
                  setOnboardData({
                    ...onboardData,
                    nativeLanguage: e.target.value,
                  })
                }>
                <option value="" disabled>
                  Select Language
                </option>
                {LANGUAGES.map((language) => (
                  <option
                    key={`native-${language}`}
                    value={language.toLowerCase()}>
                    {language}
                  </option>
                ))}
              </select>
            </label>
            <label className="form-control w-full">
              <div className="label">
                <span className="label-text">Learning Language</span>
              </div>
              <select
                className="select select-bordered w-full"
                value={onboardData.learningLanguage}
                onChange={(e) =>
                  setOnboardData({
                    ...onboardData,
                    learningLanguage: e.target.value,
                  })
                }>
                <option value="" disabled>
                  Select Language
                </option>
                {LANGUAGES.map((language) => (
                  <option
                    key={`learning-${language}`}
                    value={language.toLowerCase()}>
                    {language}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="w-full">
            <label className="form-control w-full">
              <div className="label">
                <span className="label-text">Location</span>
              </div>

              <div className="input input-bordered input-sm flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                <input
                  value={onboardData.location}
                  onChange={(e) =>
                    setOnboardData({ ...onboardData, location: e.target.value })
                  }
                  type="text"
                  className="grow bg-transparent focus:outline-none"
                  placeholder="City, Country"
                />
              </div>
            </label>
          </div>
          <div className="w-full pt-2">
            <button
              disabled={isPending}
              type="submit"
              className="btn btn-active w-full bg-[#722ca0] text-lg hover:bg-[#7f3bac] flex items-center justify-center gap-2">
              {!isPending ? (
                <>
                  <Globe className="w-5 h-5" />
                  Complete Onboarding
                </>
              ) : (
                <>
                  <LoaderCircle className="w-5 h-5 animate-spin" />
                  Onboarding...
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OnboardPage;
