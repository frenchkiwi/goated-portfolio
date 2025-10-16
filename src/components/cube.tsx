'use client'

import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Edges } from '@react-three/drei'
import { Mesh } from 'three'

type CubeProps = {
  size?: [number, number, number]
  insideColor?: string
  outlineColor?: string
  wireframe?: boolean
  spin?: boolean
} & React.ComponentProps<'mesh'>

export default function Cube({
  size = [1, 1, 1],
  insideColor = 'white',
  outlineColor = 'black',
  wireframe = false,
  spin = false,
  ...props
}: CubeProps) {
  const meshRef = useRef<Mesh | null>(null)

  useFrame(() => {
    if (spin && meshRef.current) {
      meshRef.current.rotation.x += 0.005
      meshRef.current.rotation.y += 0.005
    }
  })

  return (
    <mesh ref={meshRef} {...props}>
      <boxGeometry args={size} />
      <meshBasicMaterial color={insideColor} wireframe={wireframe} />
      {!wireframe && <Edges color={outlineColor} />}
    </mesh>
  )
}
