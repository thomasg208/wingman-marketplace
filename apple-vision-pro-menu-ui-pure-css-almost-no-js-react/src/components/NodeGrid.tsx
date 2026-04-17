import React, { useMemo } from 'react';
import type { VisionNode, Service } from '../visionTypes';
import { useVisionStore } from '../store/useVisionStore';
import { useMCP } from '../hooks/useMCP';

interface NodeGridProps {
  nodes?: VisionNode[];
  services?: Service[];
  isActive: boolean;
}

const NodeGrid: React.FC<NodeGridProps> = ({ nodes, services, isActive }) => {
  const setActiveBackdrop = useVisionStore(state => state.setActiveBackdrop);
  const openService = useVisionStore(state => state.openService);
  const { executeMCPCapability } = useMCP();

  // Memoized items calculation - prioritize services over nodes
  const items = useMemo(() => {
    if (services && services.length > 0) {
      return services.map(s => ({ 
        id: s.id, 
        label: s.name, 
        img: s.image, 
        original: s,
        isService: true 
      }));
    }
    
    if (nodes && nodes.length > 0) {
      return nodes.map(n => ({ 
        id: n.id, 
        label: n.label, 
        img: n.img, 
        original: n,
        isService: false 
      }));
    }
    
    return [];
  }, [services, nodes]);

  // Memoized click handler - enhanced with MCP capability execution
  const handleItemClick = useMemo(() => {
    return async (item: { id: string; original: VisionNode | Service; isService: boolean }) => {
      if (item.isService) {
        const service = item.original as Service;
        
        // Check if service has MCP capability
        if (service.aiReady && service.capability && service.mcpEndpoint) {
          try {
            // Execute MCP capability
            const result = await executeMCPCapability(
              service.capability,
              'execute', // Default action
              {
                serviceId: service.id,
                serviceName: service.name,
                source: 'marketplace_click'
              }
            );
            
            if (result.success) {
              // Open service panel with MCP result
              openService(service);
            } else {
              // Fallback to regular service panel
              openService(service);
            }
          } catch (error) {
            console.error('MCP execution failed, falling back to regular service:', error);
            openService(service);
          }
        } else {
          // Regular service without MCP capability
          openService(service);
        }
      } else {
        // For environment nodes, change background
        const node = item.original as VisionNode;
        setActiveBackdrop(node.img);
      }
    };
  }, [openService, setActiveBackdrop, executeMCPCapability]);

  return (
    <div className={`node-grid ${isActive ? 'fade-in' : 'fade-out'}`}>
      {items.map((item, index) => (
        <div 
          key={item.id} 
          className="node-item"
          onClick={() => handleItemClick(item)}
          title={item.label}
          style={{ '--item-index': index } as React.CSSProperties}
        >
          <div className="node-img-container">
            <img src={item.img} alt={item.label} className="node-img" />
            {item.isService && (
              <>
                <div className="service-badge">
                  <span className="badge-text">Service</span>
                </div>
                {(item.original as Service).aiReady && (
                  <div className="ai-badge">
                    <span className="badge-text">⚡ AI</span>
                  </div>
                )}
              </>
            )}
          </div>
          <span className="node-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default NodeGrid;
