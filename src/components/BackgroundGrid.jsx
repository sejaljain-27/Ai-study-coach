import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const BackgroundGrid = () => {
    const gridRef = useRef(null);

    useEffect(() => {
        gsap.to(gridRef.current, {
            backgroundPosition: '40px 40px',
            duration: 3,
            repeat: -1,
            ease: 'none',
        });
    }, []);

    return (
        <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-background">
            <div
                ref={gridRef}
                className="absolute inset-0 opacity-[0.15]"
                style={{
                    backgroundImage: `
            linear-gradient(to right, #00ffff 1px, transparent 1px),
            linear-gradient(to bottom, #00ffff 1px, transparent 1px)
          `,
                    backgroundSize: '40px 40px',
                }}
            />
            <div className="absolute inset-0 bg-gradient-radial from-transparent via-background to-background" />
            <div className="absolute inset-0 bg-gradient-to-b from-neonPurple/5 to-transparent" />
        </div>
    );
};

export default BackgroundGrid;
