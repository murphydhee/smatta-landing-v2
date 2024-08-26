import React, { useState } from 'react';
import '@/styles/components/Video.scss';

const Video = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    const video = document.getElementById('vid-col');
    video.play();
    setIsPlaying(true);
  };

  return (
    <section id="video">
      <div className="video__layout">
        {/*VIDEO SECTION HEADER TEXT*/}
        <div className="video__layout__header__text">
          <h2 className="video__layout__main__text">
            How Colonees AI works for your <br /> day to day activity
          </h2>
        </div>
        {/*VIDEO CARD*/}
        <div>
          <video controls preload="auto" className="video__card" id="vid-col">
            <source
              src="https://colonees.nyc3.digitaloceanspaces.com/media/video/col-vid.ca20a00bda427e7b5953.mp4"
              type="video/mp4"
              width="100%"
            />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
};

export default Video;
