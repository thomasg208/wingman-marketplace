import React, { useMemo, useEffect } from 'react';
import { useVisionStore } from '../store/useVisionStore';
import { useIntelligenceStore } from '../store/useIntelligenceStore';
import { useChatStore } from '../store/useChatStore';
import { MARKETPLACE_CATEGORIES, ENVIRONMENT_NODES } from '../data/menuData';
import { SERVICES } from '../data/services';
import NodeGrid from './NodeGrid';
import WidgetBoard from './WidgetBoard';
import SocialHub from './SocialHub';


const MainViewHub: React.FC = () => {
  const mode = useVisionStore((state) => state.mode);
  const isPanelOpen = useVisionStore((state) => state.isPanelOpen);
  const setActiveBackdrop = useVisionStore((state) => state.setActiveBackdrop);
  const { isIntelligenceOpen } = useIntelligenceStore();
  const { isChatOpen } = useChatStore();

  // Set appropriate background based on mode
  useEffect(() => {
    const envNode = ENVIRONMENT_NODES.find(node => node.type === mode);
    if (envNode) {
      setActiveBackdrop(envNode.img);
    }
  }, [mode, setActiveBackdrop]);

  // For marketplace mode, show all services in a single spatial grid
  const isMarketplaceMode = mode === 'marketplace';
  const isExploreMode = mode === 'explore';
  const isSocialMode = mode === 'social';
  const isWidgetsMode = mode === 'widgets';


  // Get all services for marketplace mode (flattened, not grouped by category)
  const allServices = useMemo(() => {
    if (isMarketplaceMode) {
      return [...SERVICES].sort((a, b) => {
        const priorityDiff = (a.priority || 0) - (b.priority || 0);
        if (priorityDiff !== 0) return priorityDiff;
        return (b.rating || 0) - (a.rating || 0); // Higher rating first
      });
    }
    return [];
  }, [isMarketplaceMode]);

  return (
    <div 
      className={`main-view-hub ${isPanelOpen || isIntelligenceOpen || isChatOpen ? 'panel-active' : ''}`}
      data-testid="main-view-hub"
    >
      {/* MARKETPLACE LAYER - Primary focus */}
      {isMarketplaceMode && (
        <div className="marketplace-container fade-in">
          <div className="marketplace-header">
            <h1 className="marketplace-title">Wingman Marketplace</h1>
            <p className="marketplace-subtitle">Spatial <strong>AI</strong> Services for Miami Elite</p>
          </div>

          {/* Single spatial grid with all services */}
          <NodeGrid services={allServices} isActive />
          
          {/* Floating category chips at bottom */}
          <div className="category-labels">
            {MARKETPLACE_CATEGORIES[mode]?.map(category => (
              <div key={category} className="category-chip">
                <span className="category-icon">
                  {category === 'Hospitality' && '🏨'}
                  {category === 'Dining' && '🍽️'}
                  {category === 'Events' && '🎪'}
                  {category === 'Travel' && '✈️'}
                  {category === 'Concierge' && '🤖'}
                  {category === 'Transportation' && '🚗'}
                </span>
                {category}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EXPLORE LAYER - Featured and trending */}
      {isExploreMode && (
        <div className="explore-container fade-in">
          <div className="marketplace-header">
            <h1 className="marketplace-title">Explore Miami</h1>
            <p className="marketplace-subtitle">Discover trending experiences</p>
          </div>
          
          <div className="category-section">
            <h2 className="category-header">🌟 FEATURED SERVICES</h2>
            <NodeGrid services={SERVICES.filter(s => s.rating && s.rating >= 4.8)} isActive />
          </div>
        </div>
      )}

      {/* SOCIAL LAYER - Connections and activities */}
      {isSocialMode && (
        <div className="social-container fade-in">
          <SocialHub />
        </div>
      )}

      {/* WIDGETS LAYER - Dynamic information board */}
      {isWidgetsMode && <WidgetBoard />}
    </div>

  );
};

export default MainViewHub;
