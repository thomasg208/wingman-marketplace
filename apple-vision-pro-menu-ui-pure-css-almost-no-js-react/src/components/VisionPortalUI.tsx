import React, { useRef, useEffect } from 'react';
import SideMenu from './SideMenu';
import MainViewHub from './MainViewHub';
import BackgroundScene from './BackgroundScene';
import ServiceExperiencePanel from './ServiceExperiencePanel';
import IntelligencePanel from './IntelligencePanel';
import { Toast } from './Toast';
import { useVisionStore } from '../store/useVisionStore';
import { useIntelligenceStore } from '../store/useIntelligenceStore';
import { useSpatialScroll } from '../hooks/useSpatialScroll';
import '../styles/vision.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const VisionPortalUI: React.FC = () => {
    const portalRef = useRef<HTMLDivElement>(null);
    const { isPanelOpen } = useVisionStore();
    const { isIntelligenceOpen } = useIntelligenceStore();
    
    // GSAP Spatial Scroll Engine
    useSpatialScroll();

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!portalRef.current) return;
            
            // GROUNDED UI LOGIC:
            // If any interaction panel is open, we drastically reduce the sway to keep the workspace stable.
            const isAnyPanelActive = isPanelOpen || isIntelligenceOpen;
            const multiplier = isAnyPanelActive ? 0.8 : 2.5; 
            const bgMultiplier = 1.0; 
            
            const y = (((e.clientY / window.innerHeight) * 2) - 1);
            const x = (((e.clientX / window.innerWidth) * 2) - 1);
            
            // Use requestAnimationFrame for smoother performance on high-refresh displays
            requestAnimationFrame(() => {
                if (portalRef.current) {
                    portalRef.current.style.transform = `translate3d(0,0,-12rem) rotateX(${-y * multiplier}deg) rotateY(${x * multiplier}deg)`;
                }

                const bg = document.querySelector('.bg-scene') as HTMLElement;
                if (bg) {
                    bg.style.transform = `scale(1.1) translate(${x * bgMultiplier}%, ${y * bgMultiplier}%)`;
                }
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [isPanelOpen, isIntelligenceOpen]);

    // Panel interaction lock - disable scroll animations when panels are open
    useEffect(() => {
        import('gsap/ScrollTrigger').then((module) => {
            const { ScrollTrigger } = module;
            const triggers = ScrollTrigger.getAll();
            triggers.forEach((trigger) => {
                if (isPanelOpen || isIntelligenceOpen) {
                    trigger.disable();
                } else {
                    trigger.enable();
                }
            });
        });
    }, [isPanelOpen, isIntelligenceOpen]);

    return (
        <>
            <BackgroundScene />
            
            {/* 🛸 HUD Universe: Flat layers that stay fixed to the viewer */}
            <SideMenu />
            <ServiceExperiencePanel />
            <IntelligencePanel />
            <Toast />

            {/* 🧊 Spatial Universe: 3D transformed content area */}
            <div className={`vision-portal ${isPanelOpen || isIntelligenceOpen ? 'grounded' : ''}`} ref={portalRef}>
                <div className="vision-workspace" data-testid="vision-workspace">
                    <MainViewHub />
                </div>
            </div>

            {/* Bottom fade mask for cinematic scroll */}
            <div className="fade-bottom-mask" />
        </>
    );
};

export default VisionPortalUI;
