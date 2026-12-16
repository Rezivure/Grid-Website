'use client'

import { Box, Flex, Grid, Text } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { BRAND, GEIST_MONO, monoCaps } from '#components/brand/brand'

// Sample route along the San Francisco waterfront. x/y are map positions in %.
const FIXES = [
  { lat: 37.8087, lng: -122.4098, x: 18, y: 26, near: 'Fisherman’s Wharf' },
  { lat: 37.8066, lng: -122.4058, x: 34, y: 34, near: 'Pier 33' },
  { lat: 37.8014, lng: -122.3976, x: 52, y: 48, near: 'the Exploratorium' },
  { lat: 37.7955, lng: -122.3937, x: 68, y: 66, near: 'the Ferry Building' },
]
const STEP_MS = 4200

const HEX = '0123456789abcdef'
// Deterministic, so the server and client render the same characters.
const cipher = (seed: number, length: number) => {
  let n = (seed + 1) * 2654435761
  let out = ''
  for (let i = 0; i < length; i++) {
    n = (Math.imul(n ^ (n >>> 15), 2246822519) + i) >>> 0
    out += HEX[(n >>> 9) % 16]
  }
  return out
}

const travelX = keyframes`
  0% { left: 0%; opacity: 0; }
  15%, 85% { opacity: 1; }
  100% { left: 100%; opacity: 0; }
`
const travelY = keyframes`
  0% { top: 0%; opacity: 0; }
  15%, 85% { opacity: 1; }
  100% { top: 100%; opacity: 0; }
`
const ping = keyframes`
  0% { transform: translate(-50%, -50%) scale(0.4); opacity: 0.7; }
  100% { transform: translate(-50%, -50%) scale(2.4); opacity: 0; }
`
const reveal = keyframes`
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
`
const stillIfReduced = {
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
}

const Panel = ({
  label,
  status,
  children,
}: {
  label: string
  status: string
  children: React.ReactNode
}) => (
  <Flex
    direction="column"
    minW={0}
    h={{ base: '250px', lg: '330px' }}
    bg={BRAND.shell}
    border="1px solid"
    borderColor={BRAND.hairline}
    borderRadius="20px"
    overflow="hidden"
  >
    <Flex
      justify="space-between"
      gap={3}
      px={5}
      py={4}
      borderBottom="1px solid"
      borderColor={BRAND.hairline}
      fontSize="11px"
    >
      <Text color={BRAND.paper} fontSize="inherit" {...monoCaps}>
        {label}
      </Text>
      <Text color={BRAND.slateHi} fontSize="inherit" fontFamily={GEIST_MONO}>
        {status}
      </Text>
    </Flex>
    <Box position="relative" flex="1" minH={0}>
      {children}
    </Box>
  </Flex>
)

const Wire = ({ step, delay }: { step: number; delay: number }) => {
  const dot = {
    position: 'absolute' as const,
    w: '8px',
    h: '8px',
    borderRadius: 'full',
    bg: BRAND.mint,
    boxShadow: `0 0 16px ${BRAND.mint}`,
    opacity: 0,
  }
  return (
    <Flex align="center" justify="center" aria-hidden>
      <Box
        display={{ base: 'none', lg: 'block' }}
        position="relative"
        w="full"
        h="1px"
        bg={BRAND.hairlineHi}
      >
        <Box
          key={step}
          {...dot}
          top="-3.5px"
          ml="-4px"
          animation={`${travelX} 900ms ease-in-out ${delay}ms both`}
          sx={stillIfReduced}
        />
      </Box>
      <Box
        display={{ base: 'block', lg: 'none' }}
        position="relative"
        w="1px"
        h="36px"
        bg={BRAND.hairlineHi}
      >
        <Box
          key={step}
          {...dot}
          left="-3.5px"
          mt="-4px"
          animation={`${travelY} 900ms ease-in-out ${delay}ms both`}
          sx={stillIfReduced}
        />
      </Box>
    </Flex>
  )
}

/** Phone → Grid server → agent. Illustrates the path with sample data. */
export const AgentStream = () => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!inView || reduced) return
    const timer = setInterval(() => setStep((s) => s + 1), STEP_MS)
    return () => clearInterval(timer)
  }, [inView, reduced])

  const fix = FIXES[step % FIXES.length]

  return (
    <Box
      ref={ref}
      role="img"
      aria-label="Your phone encrypts a location, Grid's server relays ciphertext it cannot read, and your agent decrypts it on its own machine."
    >
      <Grid
        aria-hidden
        templateColumns={{ base: '1fr', lg: 'minmax(0,1fr) 56px minmax(0,1fr) 56px minmax(0,1fr)' }}
      >
        <Panel label="Your phone" status="encrypts">
          <Box
            position="absolute"
            inset={0}
            backgroundImage={`radial-gradient(${BRAND.hairlineHi} 1.5px, transparent 1.5px)`}
            backgroundSize="24px 24px"
          />
          <Box
            as="svg"
            position="absolute"
            inset={0}
            w="full"
            h="full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <polyline
              points={FIXES.map((f) => `${f.x},${f.y}`).join(' ')}
              fill="none"
              stroke={BRAND.mint}
              strokeOpacity="0.35"
              strokeWidth="2"
              strokeDasharray="4 5"
              vectorEffect="non-scaling-stroke"
            />
          </Box>
          <Box
            position="absolute"
            left={`${fix.x}%`}
            top={`${fix.y}%`}
            transition="left 900ms ease, top 900ms ease"
          >
            <Box
              position="absolute"
              w="44px"
              h="44px"
              borderRadius="full"
              border="2px solid"
              borderColor={BRAND.mint}
              animation={`${ping} 2.4s ease-out infinite`}
              sx={{
                '@media (prefers-reduced-motion: reduce)': { display: 'none' },
              }}
            />
            <Box
              position="absolute"
              w="16px"
              h="16px"
              transform="translate(-50%, -50%)"
              borderRadius="full"
              bg={BRAND.mint}
              border="3px solid"
              borderColor={BRAND.ink}
            />
          </Box>
          <Text
            position="absolute"
            left={5}
            bottom={4}
            fontFamily={GEIST_MONO}
            fontSize="12px"
            color={BRAND.paper}
          >
            {fix.lat.toFixed(4)}, {fix.lng.toFixed(4)}
          </Text>
        </Panel>

        <Wire step={step} delay={300} />

        <Panel label="Grid server" status="can’t read it">
          <Box
            key={step}
            px={5}
            py={4}
            h="full"
            overflow="hidden"
            fontFamily={GEIST_MONO}
            fontSize="12px"
            lineHeight="1.9"
            color={BRAND.slateHi}
            wordBreak="break-all"
            animation={`${reveal} 400ms ease-out ${step ? 1000 : 0}ms both`}
            sx={{
              ...stillIfReduced,
              maskImage: 'linear-gradient(#000 55%, transparent)',
            }}
          >
            <Text as="span" display="block" fontSize="inherit" color={BRAND.paper}>
              m.megolm.v1.aes-sha2
            </Text>
            {cipher(step, 420)}
          </Box>
        </Panel>

        <Wire step={step} delay={1300} />

        <Panel label="Your agent" status="decrypts">
          <Flex direction="column" justify="space-between" h="full" px={5} py={4}>
            <Box>
              <Text fontSize="14px" color={BRAND.slateHi}>
                Where was I last?
              </Text>
              <Box
                mt={3}
                fontFamily={GEIST_MONO}
                fontSize="12px"
                lineHeight="1.8"
                color={BRAND.slateHi}
              >
                <Text as="span" display="block" fontSize="inherit" color={BRAND.mint}>
                  grid_get_location()
                </Text>
                <Box
                  key={step}
                  animation={`${reveal} 400ms ease-out ${step ? 2100 : 0}ms both`}
                  sx={stillIfReduced}
                >
                  latitude: {fix.lat.toFixed(4)}
                  <br />
                  longitude: {fix.lng.toFixed(4)}
                  <br />
                  age_seconds: 12
                </Box>
              </Box>
            </Box>
            <Text
              key={`answer-${step}`}
              color={BRAND.paper}
              fontSize="15px"
              fontWeight={500}
              lineHeight="1.45"
              animation={`${reveal} 400ms ease-out ${step ? 2600 : 0}ms both`}
              sx={stillIfReduced}
            >
              Near {fix.near}, 12 seconds ago.
            </Text>
          </Flex>
        </Panel>
      </Grid>
      <Text mt={4} fontSize="12px" color={BRAND.slateHi} aria-hidden>
        Demo with sample data.
      </Text>
    </Box>
  )
}
