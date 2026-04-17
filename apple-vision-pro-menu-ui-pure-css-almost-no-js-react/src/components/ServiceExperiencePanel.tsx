import React, { useState, useLayoutEffect, useRef } from 'react';
import { useVisionStore } from '../store/useVisionStore';
import { useToastStore } from '../store/useToastStore';
import type { Service } from '../visionTypes';

const PANEL_WIDTH = 560; // 35rem based on vision.css

const ServiceExperiencePanel: React.FC = () => {
  const { 
    selectedService, 
    isPanelOpen, 
    closeService, 
    panelPosition, 
    updatePanelPosition, 
    isDragging, 
    setDragging 
  } = useVisionStore();
  
  const { addToast } = useToastStore();
  const [loadingAction, setLoadingAction] = useState<string | null>(null);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const panelRef = useRef<HTMLDivElement>(null);

  // VIEWPORT CLAMPING LOGIC
  const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

  useLayoutEffect(() => {
    if (!isDragging) return;

    const handleGlobalPointerMove = (e: PointerEvent) => {
      const newX = e.clientX - dragStartPos.current.x;
      const newY = e.clientY - dragStartPos.current.y;
      
      // Calculate boundaries
      // Since the panel is absolutely centered with translate(-50%, -50%),
      // the base position is window.innerWidth / 2.
      const maxX = (window.innerWidth - PANEL_WIDTH) / 2;
      const maxY = (window.innerHeight - 500) / 2; // Assuming min-height of 500px

      updatePanelPosition({
        x: clamp(newX, -maxX, maxX),
        y: clamp(newY, -maxY, maxY)
      });
    };

    const handleGlobalPointerUp = () => {
      setDragging(false);
    };

    window.addEventListener('pointermove', handleGlobalPointerMove);
    window.addEventListener('pointerup', handleGlobalPointerUp);

    return () => {
      window.removeEventListener('pointermove', handleGlobalPointerMove);
      window.removeEventListener('pointerup', handleGlobalPointerUp);
    };
  }, [isDragging, updatePanelPosition, setDragging]);

  if (!selectedService) return null;

  const handlePointerDown = (e: React.PointerEvent) => {
    // Only allow dragging from the drag handle
    if (!(e.target as HTMLElement).classList.contains('drag-handle')) return;
    
    setDragging(true);
    dragStartPos.current = {
      x: e.clientX - panelPosition.x,
      y: e.clientY - panelPosition.y
    };
  };

  const handleAction = async (actionType: string, service: Service) => {
    setLoadingAction(actionType);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const isSuccess = Math.random() > 0.1;
      
      if (isSuccess) {
        addToast({
          message: `${actionType} for ${service.name} successful`,
          type: 'success',
          duration: 4000
        });
      } else {
        throw new Error(`Failed to execute ${actionType}`);
      }
    } catch (error) {
      addToast({
        message: error instanceof Error ? error.message : `Failed to execute ${actionType}`,
        type: 'error',
        duration: 5000
      });
    } finally {
      setLoadingAction(null);
    }
  };

  return (
    <div className={`service-experience-wrapper ${isPanelOpen ? 'active' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeService();
      }}
    >
      <div 
        ref={panelRef}
        className={`experience-panel-glass glass-window ${isDragging ? 'dragging' : ''}`}
        style={{ 
          '--drag-x': `${panelPosition.x}px`, 
          '--drag-y': `${panelPosition.y}px` 
        } as React.CSSProperties}
      >
        <button className="close-panel-btn" onClick={(e) => { e.stopPropagation(); closeService(); }} title="Close">
          <i className="bi bi-x-lg"></i>
        </button>
        
        {/* TOP SECTION: Hero Image & Identity */}
        <div className="experience-top">
          <div className="hero-img-container">
            <img src={selectedService.image} alt={selectedService.name} className="hero-img" />
            <div className="category-badge">{selectedService.category}</div>
          </div>
          <div className="identity-block">
            <h1 className="service-name">{selectedService.name}</h1>
            {selectedService.rating && (
              <div className="rating-block">
                <i className="bi bi-star-fill"></i>
                <span>{selectedService.rating}</span>
              </div>
            )}
          </div>
        </div>

        {/* SCROLLABLE CONTENT AREA */}
        <div className="experience-scroll-container">
          <div className="experience-middle">
            <p className="service-desc">{selectedService.description}</p>
            {selectedService.price && (
              <div className="service-price-block">
                <span className="price-label">INVESTMENT:</span>
                <span className="price-value">{selectedService.price}</span>
              </div>
            )}
          </div>

          <div className="experience-bottom">
            <div className="actions-grid">
              {selectedService.actions.map((action, index) => {
                const isLoading = loadingAction === action;
                return (
                  <button 
                    key={index} 
                    className={`action-btn ${index === 0 ? 'primary' : ''} ${isLoading ? 'loading' : ''}`}
                    onClick={() => handleAction(action, selectedService)}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <><span className="spinner"></span>Processing...</>
                    ) : (
                      action
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* SPATIAL DRAG HANDLE (VisionOS Style) */}
        <div 
          className="drag-handle" 
          onPointerDown={handlePointerDown}
          title="Drag to reposition"
        />
      </div>
    </div>
  );
};

export default ServiceExperiencePanel;
