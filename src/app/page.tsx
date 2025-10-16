'use client'

import React from 'react';
import { Canvas } from '@react-three/fiber';

import Cube from '../components/cube';

export default function Home() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas style={{ background: 'var(--background)' }}>
        <Cube size={[3,3,3]} insideColor="lime" outlineColor="green" wireframe={false} spin={true} />
      </Canvas>
    </div>
  );
}