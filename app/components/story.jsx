'use client';
import React, { useEffect, useState }  from "react";
import comp from './Comp.module.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCamera } from "@fortawesome/free-solid-svg-icons";
import { CarouselProvider, Slider, Slide, ButtonBack, ButtonNext } from 'pure-react-carousel';
// Mock data - replace with your actual data source
const stories = Array(20).fill(null).map((_, index) => ({
  id: index + 1,
  imageUrl: `https://picsum.photos/100/100?random=${index}`,
  username: `user${index + 1}`,
  seen: index % 4 === 0 // Example: every 4th story is "seen"
}));


export default function Story() {
  return (
    <div className="container mx-auto">
      <div 
        className="flex space-x-4 overflow-x-auto py-4 px-4 no-scrollbar"
        aria-label="Stories"
      >
        <CarouselProvider
          naturalSlideWidth={100}
          naturalSlideHeight={125}
          totalSlides={stories.length}
        >
          <Slider>
            {
              stories.map((story, index) => (
                <Slide key={story.id}>
                  <StoryItem 
                    imageUrl={story.imageUrl}
                    username={story.username}
                    seen={story.seen}
                    currentUserStory={index === 0}
                  />
                </Slide>
              ))
            }
          </Slider>
        </CarouselProvider>
      </div>
    </div>
  );
}

function StoryItem({ imageUrl, username, seen , currentUserStory}) {
  return (
    <div 
      className="flex flex-col items-center space-y-1 flex-shrink-0"
      role="article"
      aria-label={`Story from ${username}`}
    >
      <div className={`relative p-0.5 rounded-full ${seen ? 'bg-gray-200' : 'bg-gradient-to-tr from-yellow-400 to-pink-500'}`}>
        <div className="p-0.5 bg-white rounded-full">
          <img 
            src={imageUrl}
            alt=""
            className="w-16 h-16 rounded-full object-cover border-2 border-white"
            loading="lazy"
          />
        </div>
        {!seen && (
          <span className="sr-only">Unseen story</span>
        )}
        {
          currentUserStory && (
            <div className={`absolute ${comp.camera}`}>
              <FontAwesomeIcon icon={faCamera} />
            </div>
          ) 
          
        }
      </div>
      <span className="text-xs truncate w-16 text-center">{username}</span>
    </div>
  );
}

// Add this to your global CSS
// .no-scrollbar::-webkit-scrollbar {
//   display: none;
// }
// .no-scrollbar {
//   -ms-overflow-style: none;
//   scrollbar-width: none;
// }