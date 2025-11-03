import React, { useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Examp from "./Examp";

const Card = () => {
  const [count, setCount] = useState(3000);
  const [buttonText, setButtonText] = useState("Follow");
  const [isFollowing, setIsFollowing] = useState(false);
  const [index, setIndex] = useState(-1); // -1 = profile mode
  const totalImages = 4;

  // Follow / Unfollow handler
  const handleFollow = () => {
    if (!isFollowing) {
      setCount((prev) => prev + 1);
      setButtonText("Unfollow");
      setIsFollowing(true);
    } else {
      setCount((prev) => prev - 1);
      setButtonText("Follow");
      setIsFollowing(false);
      setIndex(-1); // reset slider
    }
  };

  // Next image handler
  const handleNext = () => {
    if (index === -1) setIndex(0); // open slider
    else if (index < totalImages - 1) setIndex((prev) => prev + 1);
  };

  // Previous image handler
  const handlePrev = () => {
    if (index === 0) setIndex(-1); // go back to profile
    else if (index > 0) setIndex((prev) => prev - 1);
  };

  return (
    <div className="flex items-center justify-center gap-5 transition-all duration-500">
      {/* LEFT ARROW */}
      <div className="w-[50px] flex justify-center">
        {isFollowing && index !== -1 ? (
          <button
            onClick={handlePrev}
            className="px-3 py-3 rounded-full bg-black text-white transition-all duration-300 hover:scale-110"
          >
            <ArrowLeft />
          </button>
        ) : (
          <div className="w-[48px] h-[48px]" /> // placeholder to keep width fixed
        )}
      </div>

      {/* PROFILE + SLIDER */}
      <div className="flex w-[400px] h-[400px] gap-5 relative overflow-hidden">
        {/* --- PROFILE CARD --- */}
        <div
          className={`absolute transition-all duration-700 ease-in-out ${
            index === -1
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-[-100%]"
          }`}
        >
          <div className="h-[400px] w-[400px] bg-[#3F464C] text-white rounded-3xl overflow-hidden drop-shadow-lg">
            <div className='w-full h-[180px] bg-[url("https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&q=80&w=870")] bg-center bg-cover flex justify-center relative'>
              <div className="w-[130px] h-[130px] bg-white absolute bottom-[-35px] rounded-full overflow-hidden flex justify-center items-center">
                <div className="w-[120px] h-[120px] overflow-hidden rounded-full">
                  <img
                    className="rounded-full"
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fG1vZGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500"
                    alt="profile"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center pt-10 text-3xl font-medium gap-5">
              <h1 className="capitalize">Angel priya</h1>

              <div className="w-[250px] flex justify-center gap-5">
                <h5 className="text-[20px]">36 posts</h5>
                <h5 className="text-[20px]">{count} followers</h5>
                <h5 className="text-[20px]">455 following</h5>
              </div>

              <button
                onClick={handleFollow}
                className={`rounded-2xl text-[22px] py-2 px-10 transition-all duration-300 ${
                  isFollowing ? "bg-gray-300 text-black" : "bg-white text-black"
                }`}
              >
                {buttonText}
              </button>
            </div>
          </div>
        </div>

        {/* --- SLIDER --- */}
        {index >= 0 && <Examp index={index} />}
      </div>

      {/* RIGHT ARROW */}
      <div className="w-[50px] flex justify-center">
        {isFollowing && index < totalImages - 1 ? (
          <button
            onClick={handleNext}
            className="px-3 py-3 rounded-full bg-black text-white transition-all duration-300 hover:scale-110"
          >
            <ArrowRight />
          </button>
        ) : (
          <div className="w-[48px] h-[48px]" /> // placeholder for layout stability
        )}
      </div>
    </div>
  );
};

export default Card;
