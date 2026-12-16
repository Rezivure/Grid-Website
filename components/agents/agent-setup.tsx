'use client'

import {
  Box,
  Button,
  Flex,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  useClipboard,
} from '@chakra-ui/react'
import { Link } from '@saas-ui/react'
import { BRAND, GEIST_MONO } from '#components/brand/brand'

const REPO = 'https://github.com/Rezivure/Grid-Backend'
const DOCS = `${REPO}/blob/main/integrations/agent`

// Keep in step with integrations/agent in Grid-Backend.
const setups = [
  {
    name: 'OpenClaw',
    intro: 'Send this to your agent. It installs the plugin and shows you a QR code to scan.',
    code: 'Read https://raw.githubusercontent.com/Rezivure/Grid-Backend/main/integrations/agent/AGENTS.md and connect my Grid account to OpenClaw.',
    prose: true,
    guide: `${DOCS}/AGENTS.md`,
  },
  {
    name: 'Claude Code',
    intro: 'Run this in a terminal and scan the QR code with Grid. Then restart Claude Code.',
    code: `git clone ${REPO}.git ~/grid-backend
cd ~/grid-backend/integrations/agent && npm ci

node cli.js connect \\
  --homeserver https://matrix.mygrid.app \\
  --name "Claude Code"

claude mcp add --transport stdio --scope user grid -- \\
  "$(command -v node)" "$PWD/cli.js" serve`,
    guide: `${DOCS}/MCP.md`,
  },
  {
    name: 'Other MCP clients',
    intro:
      'Install and pair using the guide, then add this to any client that runs local (stdio) MCP servers.',
    code: `{
  "mcpServers": {
    "grid": {
      "command": "/absolute/path/to/node",
      "args": [
        "/absolute/path/to/Grid-Backend/integrations/agent/cli.js",
        "serve"
      ]
    }
  }
}`,
    guide: `${DOCS}/MCP.md`,
  },
]

const Snippet = ({ code, prose }: { code: string; prose?: boolean }) => {
  const { hasCopied, onCopy } = useClipboard(code)
  return (
    <Box
      bg={BRAND.ink}
      border="1px solid"
      borderColor={BRAND.hairline}
      borderRadius="14px"
      overflow="hidden"
    >
      <Flex justify="flex-end" px={3} pt={3}>
        <Button
          onClick={onCopy}
          size="sm"
          borderRadius="full"
          bg={BRAND.mint}
          color={BRAND.mintDeep}
          _hover={{ bg: BRAND.mintHover }}
          aria-live="polite"
        >
          {hasCopied ? 'Copied' : 'Copy'}
        </Button>
      </Flex>
      <Box
        as="pre"
        tabIndex={0}
        px={5}
        pt={2}
        pb={5}
        overflowX="auto"
        fontFamily={GEIST_MONO}
        fontSize={{ base: '13px', md: '14px' }}
        lineHeight="1.75"
        color={BRAND.paper}
        whiteSpace={prose ? 'pre-wrap' : 'pre'}
        overflowWrap={prose ? 'anywhere' : undefined}
      >
        {code}
      </Box>
    </Box>
  )
}

export const AgentSetup = () => (
  <Tabs variant="unstyled">
    <TabList
      gap={2}
      flexWrap="wrap"
    >
      {setups.map(({ name }) => (
        <Tab
          key={name}
          px={4}
          py={2}
          fontSize="15px"
          fontWeight={600}
          borderRadius="full"
          border="1px solid"
          borderColor={BRAND.hairlineHi}
          color={BRAND.slateHi}
          _selected={{ color: BRAND.ink, bg: BRAND.paper, borderColor: BRAND.paper }}
          _focusVisible={{ boxShadow: `0 0 0 3px ${BRAND.mint}` }}
        >
          {name}
        </Tab>
      ))}
    </TabList>
    <TabPanels>
      {setups.map(({ name, intro, code, prose, guide }) => (
        <TabPanel key={name} px={0} pt={6} pb={0}>
          <Text color={BRAND.slateHi} fontSize="16px" lineHeight="1.6" mb={4}>
            {intro}
          </Text>
          <Snippet code={code} prose={prose} />
          <Link
            href={guide}
            isExternal
            display="inline-block"
            mt={4}
            fontSize="15px"
            color={BRAND.mint}
          >
            Read the full setup guide
          </Link>
        </TabPanel>
      ))}
    </TabPanels>
  </Tabs>
)
