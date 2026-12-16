import { Button } from '@chakra-ui/react'
import { Link } from '@saas-ui/react'
import { NextSeoProps } from 'next-seo'
import { FaGithub, FaLink, FaMastodon, FaTwitter } from 'react-icons/fa'
import { FiCheck } from 'react-icons/fi'
import { Logo } from './logo'

const siteConfig = {
  logo: Logo,
  seo: {
    title: 'Grid – Private Location Sharing',
    description: 'Grid is an end-to-end encrypted location sharing app. Like Life360, but Grid can\'t see your location.',
    canonical: 'https://mygrid.app',
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: 'https://mygrid.app',
      site_name: 'Grid',
      title: 'Grid – Private Location Sharing',
      description:
        'Grid is an end-to-end encrypted location sharing app. Your location is encrypted on your phone before it\'s sent, so unlike Life360, Grid can\'t track you or sell your data.',
      images: [
        {
          url: 'https://r2-static-grid-files.mygrid.app/iphone-mockup.png',
          width: 1200,
          height: 630,
          alt: 'Grid App Preview',
          type: 'image/png',
        },
      ],
    },
    twitter: {
      handle: '@MyGridHQ',
      site: '@MyGridHQ',
      cardType: 'summary_large_image',
    },
    additionalMetaTags: [
      {
        name: 'theme-color',
        content: '#0E1115',
      },
      {
        name: 'application-name',
        content: 'Grid',
      },
    ],
  } as NextSeoProps,
  termsUrl: '/terms',
  privacyUrl: '/privacy',
  header: {
    links: [
      {
        label: 'Why Grid?',
        href: '/compare',
        id: 'why-grid',
      },
      {
        label: 'Agents',
        href: '/agents',
        id: 'agents',
      },
      {
        label: 'Github',
        href: 'https://github.com/rezivure/Grid-Mobile',
        id: 'github',
      },
      {
        label: 'Privacy',
        href: '/privacy',
        id: 'privacy',
      },
      {
        label: 'Donate',
        href: '/donate',
        id: 'donate',
      },
      {
        label: 'Discord',
        href: 'https://discord.gg/cJrQXMn6Hk',
        variant: 'primary',
        id: 'discord-nav',
      },
    ],
  },
  footer: {
    copyright: (
      <>
        © 2024 Rezivure LLC. All rights reserved.
      </>
    ),
    links: [
      {
        href: '/about',
        label: 'About',
      },
      {
        href: '/privacy',
        label: 'Privacy Policy',
      },
      {
        href: '/terms',
        label: 'Terms and Conditions',
      },
      {
        href: '/report',
        label: 'Report Abuse',
      },
      {
        href: 'mailto:contact@mygrid.app',
        label: 'Contact',
      },
      {
        href: 'https://x.com/MyGridHQ',
        label: <FaTwitter size="14" />,
      },
      {
        href: 'https://github.com/rezivure/grid-mobile',
        label: <FaGithub size="14" />,
      },
      {
        href: 'https://mastodon.social/@getgrid',
        label: <FaMastodon size="14" />,
      },
      {
        href: 'https://bsky.app/profile/getgrid.bsky.social',
        label: <FaLink size="14" />,
      },
    ],
  },
}

export default siteConfig
