import docker from '../assets/docker.svg'
import eslint from '../assets/eslint.svg'
import fakerJS from '../assets/faker.svg'
import fly from '../assets/fly.svg'
import github from '../assets/github.svg'
import msw from '../assets/msw.svg'
import playwright from '../assets/playwright.svg'
import prettier from '../assets/prettier.svg'
import prisma from '../assets/prisma.svg'
import radixUI from '../assets/radix.svg'
import reactEmail from '../assets/react-email.svg'
import remix from '../assets/remix.svg'
import resend from '../assets/resend.svg'
import sentry from '../assets/sentry.svg'
import shadcnUI from '../assets/shadcn-ui.svg'
import sqlite from '../assets/sqlite.svg'
import tailwind from '../assets/tailwind.svg'
import testingLibrary from '../assets/testing-library.png'
import typescript from '../assets/typescript.svg'
import vitest from '../assets/vitest.svg'
import zod from '../assets/zod.svg'

export { EpicStackLogo } from '../components/EpickStackLogo'

export const logos = [
    {
        src: remix,
        alt: 'Remix',
        href: 'https://remix.run',
    },
    {
        src: fly,
        alt: 'Fly.io',
        href: 'https://fly.io',
    },
    {
        src: sqlite,
        alt: 'SQLite',
        href: 'https://sqlite.org',
    },
    {
        src: prisma,
        alt: 'Prisma',
        href: 'https://prisma.io',
    },
    {
        src: zod,
        alt: 'Zod',
        href: 'https://zod.dev/',
    },
    {
        src: github,
        alt: 'GitHub',
        href: 'https://github.com',
    },
    {
        src: resend,
        alt: 'Resend',
        href: 'https://resend.com',
    },
    {
        src: reactEmail,
        alt: 'React Email',
        href: 'https://react.email',
    },
    {
        src: tailwind,
        alt: 'Tailwind CSS',
        href: 'https://tailwindcss.com',
    },
    {
        src: radixUI,
        alt: 'Radix UI',
        href: 'https://www.radix-ui.com/',
    },
    {
        src: shadcnUI,
        alt: 'shadcn/ui',
        href: 'https://ui.shadcn.com/',
    },
    {
        src: playwright,
        alt: 'Playwright',
        href: 'https://playwright.dev/',
    },
    {
        src: msw,
        alt: 'MSW',
        href: 'https://mswjs.io',
    },
    {
        src: fakerJS,
        alt: 'Faker.js',
        href: 'https://fakerjs.dev/',
    },
    {
        src: vitest,
        alt: 'Vitest',
        href: 'https://vitest.dev',
    },
    {
        src: testingLibrary,
        alt: 'Testing Library',
        href: 'https://testing-library.com',
    },
    {
        src: docker,
        alt: 'Docker',
        href: 'https://www.docker.com',
    },
    {
        src: typescript,
        alt: 'TypeScript',
        href: 'https://typescriptlang.org',
    },
    {
        src: prettier,
        alt: 'Prettier',
        href: 'https://prettier.io',
    },
    {
        src: eslint,
        alt: 'ESLint',
        href: 'https://eslint.org',
    },
    {
        src: sentry,
        alt: 'Sentry',
        href: 'https://sentry.io',
    },
] as const
