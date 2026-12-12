import { useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { View, Preload } from '@react-three/drei'
import { BallScene } from './canvas'   // see below
import { SectionWrapper } from '../hoc'
import { technologies } from '../constants'

const Tech = () => {
  const container = useRef()

  return (
    <div
      ref={container}
      id="tech"
      className="relative flex flex-row flex-wrap justify-center gap-10 max-w-9xl mx-auto mt-12"
    >
      {technologies.map((technology) => (
        <div className="w-28 h-28" key={technology.name}>
          <View className="w-full h-full">
            <BallScene icon={technology.icon} />
          </View>
        </div>
      ))}

      <Canvas
        eventSource={container}
        className="!absolute inset-0 pointer-events-none"
      >
        <View.Port />
        <Preload all />
      </Canvas>
    </div>
  )
}

export default SectionWrapper(Tech, "tech")