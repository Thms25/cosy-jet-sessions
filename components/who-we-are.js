'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Reveal } from './animations/Reveal'

export const WhoWeAre = () => {
  return (
    <div className="bg-cjsWhite hide-scrollbar">
      <TextParallaxContent
        imgUrl="/images/decor.png"
        subheading="Cosy Jet Sessions"
        heading="We love discovering artists"
      >
        <TextContent
          title="Welcome to Cosy Jet Sessions"
          content={
            'Cosy Jet Sessions was born out of a passionate desire to celebrate music in its most intimate form. Picture a vintage-inspired oasis in the heart of Brussels, where the warm glow of dimmed lights dances across the room and melodies linger in the air.\nIt all began with a belief in the power of simplicity: in an era of grand stages and elaborate productions, we wanted a return to the basics, where an artist\'s voice and an acoustic guitar are enough to create magic.'
          }
        />
      </TextParallaxContent>

      <TextParallaxContent
        imgUrl="/images/synth.png"
        subheading="Modern Vintage"
        heading="The best of both worlds"
      >
        <TextContent
          title="A sanctuary for artists"
          content={
            'More than a media, Cosy Jet Sessions is a space where musicians share their artistry in a setting that embraces them like an old friend. Our mission is to let emerging talents be discovered as they should: no elaborate productions, just raw talent ready to captivate an audience.\nAnd it\'s for you too, the listeners looking for an escape from the chaos of the world. Let Cosy Jet Sessions be your refuge and the place where you find your new favourite songs.'
          }
        />
      </TextParallaxContent>
    </div>
  )
}

const IMG_PADDING = 0

const TextParallaxContent = ({ imgUrl, subheading, heading, children }) => {
  return (
    <div
    // style={{
    //   paddingLeft: IMG_PADDING,
    //   paddingRight: IMG_PADDING,
    // }}
    >
      <div className="relative h-[150vh] hide-scrollbar">
        <StickyImage imgUrl={imgUrl} />
        <OverlayCopy heading={heading} subheading={subheading} />
      </div>
      {children}
    </div>
  )
}

const StickyImage = ({ imgUrl }) => {
  const targetRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['end end', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.5])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])

  return (
    <motion.div
      style={{
        backgroundImage: `url(${imgUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        // height: `calc(100vh - ${IMG_PADDING * 2}px)`,
        height: '125vh',
        top: 0,
        scale,
      }}
      ref={targetRef}
      className="sticky z-0 overflow-hidden rounded-3xl"
    >
      <motion.div
        className="absolute inset-0 bg-cjsWhite bg-opacity-25"
        style={{
          opacity,
        }}
      />
    </motion.div>
  )
}

const OverlayCopy = ({ subheading, heading }) => {
  const targetRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [250, -250])
  const opacity = useTransform(scrollYProgress, [0.25, 0.5, 0.75], [0, 1, 0])

  return (
    <motion.div
      style={{
        y,
        opacity,
      }}
      ref={targetRef}
      className="absolute left-0 top-0 flex h-screen w-full flex-col items-center justify-center text-cjsWhite"
    >
      <Reveal>
        <p className="mb-2 text-center text-xl md:mb-4 md:text-3xl">
          {subheading}
        </p>
      </Reveal>
      <p className="text-center text-4xl font-bold md:text-8xl">{heading}</p>
    </motion.div>
  )
}

const TextContent = ({ title, content = '' }) => (
  <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 pb-24 pt-12 md:grid-cols-12">
    <h2 className="col-span-1 text-3xl font-bold md:col-span-4">{title}</h2>
    <div className="col-span-1 md:col-span-8">
      {content.split('\n').map((line, index) => (
        <p key={index} className="mb-4 text-xl text-cjsBrown">
          {line === '' ? <br /> : line}
        </p>
      ))}
    </div>
  </div>
)
