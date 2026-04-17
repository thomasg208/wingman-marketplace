import React from 'react';
import { WIDGETS } from '../data/widgetData';
import type { Widget } from '../data/widgetData';

const WidgetBoard: React.FC = () => {
    return (
        <div className="widget-board-container fade-in">
            <div className="marketplace-header">
                <h1 className="marketplace-title">Wingman Status</h1>
                <p className="marketplace-subtitle">Live intelligence and environment telemetry</p>
            </div>
            
            <div className="widget-grid">
                {WIDGETS.map((widget: Widget) => (
                    <div 
                        key={widget.id} 
                        className={`glass-widget widget-${widget.size} widget-type-${widget.type}`}
                    >
                        <div className="widget-icon">
                            <i className={`bi ${widget.icon}`}></i>
                        </div>
                        <div className="widget-info">
                            <h3 className="widget-title">{widget.title}</h3>
                            <p className="widget-content">{widget.content}</p>
                        </div>
                        {widget.value && (
                            <div className="widget-stats">
                                <span className="widget-value">{widget.value}</span>
                                <span className="widget-unit">{widget.unit}</span>
                            </div>
                        )}
                        <div className="widget-glass-shine"></div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WidgetBoard;
