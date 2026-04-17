import React, { useState, useEffect } from 'react';
import { useVisionStore } from '../store/useVisionStore';
import { useIntelligenceStore } from '../store/useIntelligenceStore';

const FADE_DURATION = 1000;

const BackgroundScene: React.FC = () => {
  const activeBackdrop = useVisionStore((state) => state.activeBackdrop);
  const isPanelOpen = useVisionStore((state) => state.isPanelOpen);
  const isIntelligenceOpen = useIntelligenceStore((state) => state.isIntelligenceOpen);
  const [currentImage, setCurrentImage] = useState<string>(activeBackdrop);
  const [prevImage, setPrevImage] = useState<string | null>(null);
  const [isFading, setIsFading] = useState(false);
  
  const isFocused = isPanelOpen || isIntelligenceOpen;

  useEffect(() => {
    if (activeBackdrop !== currentImage) {
        // Elite Fix: Preload image to prevent flicker
        const img = new Image();
        img.src = activeBackdrop;

        img.onload = () => {
            setPrevImage(currentImage);
            setCurrentImage(activeBackdrop);
            setIsFading(true);

            // Transition completion cleanup
            setTimeout(() => {
                setIsFading(false);
                setPrevImage(null);
            }, FADE_DURATION);
        };

        img.onerror = () => {
            console.warn("Spatial Environment failed to load:", activeBackdrop);
        };
    }
  }, [activeBackdrop]); 

  return (
    <div className={`bg-scene-container ${isFocused ? 'focused' : ''}`}>
      {/* PREVIOUS IMAGE (Fading Out) */}
      {prevImage && (
        <div 
          className="bg-scene prev" 
          style={{ backgroundImage: `url(${prevImage})` }}
        />
      )}

      {/* CURRENT IMAGE (Fading In) */}
      <div 
        className={`bg-scene current ${isFading ? 'fading' : ''}`} 
        style={{ 
          backgroundImage: `url(${currentImage})`,
          transitionDuration: `${FADE_DURATION}ms`
        }} 
      />
      
      {/* Spatial Overlay Mask (Preserves legibility) */}
      <div className="bg-overlay" />
    </div>
  );
};

export default BackgroundScene;
