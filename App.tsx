import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll, Loader } from '@react-three/drei';
import { Experience } from './components/Experience';
import { Overlay } from './components/Overlay';

const App: React.FC = () => {
  return (
    <>
      {/* 3D Canvas */}
      <Canvas
        shadows
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 2]} // Optimization for varying pixel ratios
        className="w-full h-full fixed top-0 left-0 bg-[#050505]"
      >
        <Suspense fallback={null}>
          {/* ScrollControls manages the virtual scroll height. Increased to 8 to fit all content including expanding cards */}
          <ScrollControls pages={8} damping={0.2}>
            {/* 3D Content that reacts to scroll */}
            <Experience />
            
            {/* HTML Overlay Content */}
            <Scroll html style={{ width: '100%', height: '100%' }}>
              <Overlay />
            </Scroll>
          </ScrollControls>
        </Suspense>
      </Canvas>
      
      {/* Loading Screen */}
      <Loader 
        containerStyles={{ background: '#050505' }}
        innerStyles={{ width: '300px', height: '4px', background: '#222' }}
        barStyles={{ background: '#6366f1', height: '4px' }}
        dataInterpolation={(p) => `Loading ${p.toFixed(0)}%`} 
        initialState={(active) => active}
      />
    </>
  );
};

export default App;