'use client'

import { Box, Container, Heading, Stack, Text } from '@chakra-ui/react'
import { Link } from '@saas-ui/react'
import { AgentStream } from '#components/agents/agent-stream'
import { BRAND, GEIST } from '#components/brand/brand'

export const AgentsTeaser = () => (
  <Box
    as="section"
    id="agents"
    scrollMarginTop="72px"
    bg={BRAND.ink}
    color={BRAND.paper}
    py={{ base: 20, lg: 28 }}
    borderTop="1px solid"
    borderColor={BRAND.hairline}
  >
    <Container maxW="container.xl" px={{ base: 6, md: 10 }}>
      <Stack spacing={5} maxW="760px" align="flex-start">
        <Heading
          as="h2"
          fontFamily={GEIST}
          fontWeight={700}
          lineHeight="0.98"
          letterSpacing="-0.035em"
          sx={{ fontSize: 'clamp(34px, 5vw, 64px)' }}
        >
          Share with your agent,{' '}
          <Box as="span" color={BRAND.mint}>
            encrypted.
          </Box>
        </Heading>
        <Text color={BRAND.slateHi} fontSize={{ base: '16px', md: '18px' }} lineHeight="1.6">
          Stream your location to OpenClaw, Claude Code or another local MCP
          client. You approve each agent on your phone and can pause it anytime.
        </Text>
        <Link
          href="/agents"
          bg={BRAND.mint}
          color={BRAND.mintDeep}
          fontWeight={600}
          fontSize="15px"
          borderRadius="full"
          px="22px"
          py="13px"
          _hover={{ bg: BRAND.mintHover, textDecoration: 'none' }}
        >
          Connect your agent
        </Link>
      </Stack>
      <Box mt={{ base: 12, lg: 16 }}>
        <AgentStream />
      </Box>
    </Container>
  </Box>
)
