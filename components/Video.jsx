import React, { useState, useEffect } from "react";
import "@/styles/components/Video.scss";

const Video = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    const video = document.getElementById("vid-col");
    video.play();
    setIsPlaying(true);
  };

  return (
    <section>
      <div className="video__layout">
        {/*VIDEO SECTION HEADER TEXT*/}
        <div className="video__layout__header__text">
          <h2 className="video__layout__main__text">
            How Colonees AI works for your <br /> day to day activity
          </h2>
        </div>
        {/*VIDEO CARD*/}
        <div>
          <video controls preload="none" className="video__card">
            <source src="@/public/videos/col-vid.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
};

export default Video;
