'use client'

import { Box, Container, Flex, Grid, Heading, Stack, Text } from '@chakra-ui/react'
import type { HeadingProps } from '@chakra-ui/react'
import { Link } from '@saas-ui/react'
import { AgentSetup } from '#components/agents/agent-setup'
import { AgentStream } from '#components/agents/agent-stream'
import { BRAND, GEIST } from '#components/brand/brand'

const controls = [
  {
    title: 'You approve it on your phone',
    body: 'Scan a QR code and check that the six-digit codes match. The agent gets its own account and never sees your login.',
  },
  {
    title: 'Pause or remove it anytime',
    body: 'Each agent has its own switch under Linked agents. Once access is paused or removed, the tool stops returning your location.',
  },
  {
    title: 'It gets one read-only tool',
    body: 'The agent sees your last shared coordinates, their accuracy and how old they are. It can’t wake your phone or see your contacts.',
  },
]

const SectionHeading = (props: HeadingProps) => (
  <Heading
    as="h2"
    fontFamily={GEIST}
    fontWeight={700}
    lineHeight="1.02"
    letterSpacing="-0.035em"
    sx={{ fontSize: 'clamp(32px, 4.4vw, 56px)', textWrap: 'balance' }}
    {...props}
  />
)

export const AgentsContent = () => (
  <Box bg={BRAND.ink} color={BRAND.paper} pt={{ base: 28, md: 36 }} pb={{ base: 20, lg: 28 }}>
    <Container maxW="container.xl" px={{ base: 6, md: 10 }}>
      <Stack spacing={7} maxW="860px" align="flex-start">
        <Heading
          as="h1"
          fontFamily={GEIST}
          fontWeight={700}
          lineHeight="0.98"
          letterSpacing="-0.04em"
          sx={{ fontSize: 'clamp(40px, 7vw, 88px)' }}
        >
          Stream your location{' '}
          <Box as="span" display={{ base: 'inline', md: 'block' }} color={BRAND.mint}>
            to your agent.
          </Box>
        </Heading>
        <Text color={BRAND.slateHi} fontSize={{ base: '17px', md: '20px' }} lineHeight="1.55" maxW="620px">
          End-to-end encrypted from your phone to the machine your agent runs on.
          Works with OpenClaw, Claude Code and other local MCP clients.
        </Text>
        <Flex gap={3} wrap="wrap">
          <Link
            href="#setup"
            bg={BRAND.mint}
            color={BRAND.mintDeep}
            fontWeight={600}
            fontSize="16px"
            borderRadius="full"
            px="24px"
            py="13px"
            _hover={{ bg: BRAND.mintHover, textDecoration: 'none' }}
          >
            Connect your agent
          </Link>
          <Link
            href="https://github.com/Rezivure/Grid-Backend/tree/main/integrations/agent"
            isExternal
            border="1px solid"
            borderColor={BRAND.hairlineHi}
            color={BRAND.paper}
            fontWeight={600}
            fontSize="16px"
            borderRadius="full"
            px="24px"
            py="13px"
            _hover={{ bg: BRAND.shell, textDecoration: 'none' }}
          >
            View the source
          </Link>
        </Flex>
      </Stack>

      <Box mt={{ base: 14, md: 20 }}>
        <AgentStream />
      </Box>

      <Grid
        id="setup"
        scrollMarginTop="96px"
        mt={{ base: 24, lg: 36 }}
        templateColumns={{ base: 'minmax(0,1fr)', lg: 'minmax(0,0.7fr) minmax(0,1.3fr)' }}
        gap={{ base: 10, lg: 16 }}
      >
        <Stack spacing={5}>
          <SectionHeading>Connect in a few minutes</SectionHeading>
          <Text color={BRAND.slateHi} fontSize="16px" lineHeight="1.65">
            In Grid, open{' '}
            <Box as="span" color={BRAND.paper}>
              Settings → Linked agents → Connect an agent
            </Box>{' '}
            and scan the code your agent shows you.
          </Text>
          <Text color={BRAND.slateHi} fontSize="16px" lineHeight="1.65">
            You’ll need Grid 2.2.4 or later and Node 24.16 or later. Grid’s hosted
            server already supports agents.{' '}
            <Link href="https://github.com/Rezivure/Grid-Backend" isExternal color={BRAND.mint}>
              You can also self-host it.
            </Link>
          </Text>
        </Stack>
        <AgentSetup />
      </Grid>

      <Box mt={{ base: 24, lg: 36 }}>
        <SectionHeading maxW="720px">You decide what it sees</SectionHeading>
        <Grid
          mt={{ base: 10, md: 14 }}
          templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }}
          gap={{ base: 8, md: 10 }}
        >
          {controls.map(({ title, body }) => (
            <Box key={title} borderTop="1px solid" borderColor={BRAND.hairlineHi} pt={5}>
              <Heading as="h3" fontFamily={GEIST} fontSize="19px" fontWeight={600} lineHeight="1.3">
                {title}
              </Heading>
              <Text mt={3} color={BRAND.slateHi} fontSize="16px" lineHeight="1.6">
                {body}
              </Text>
            </Box>
          ))}
        </Grid>
        <Text
          mt={{ base: 12, md: 16 }}
          maxW="760px"
          color={BRAND.slateHi}
          fontSize="16px"
          lineHeight="1.65"
        >
          <Box as="span" color={BRAND.paper} fontWeight={600}>
            Where the encryption ends:
          </Box>{' '}
          your location is decrypted on the agent’s machine. If your agent uses a
          cloud model, that AI provider can see a location when the agent looks it
          up, and removing the agent doesn’t erase copies already kept.{' '}
          <Link href="/privacy" color={BRAND.mint}>
            Read the privacy policy
          </Link>
        </Text>
      </Box>
    </Container>
  </Box>
)
