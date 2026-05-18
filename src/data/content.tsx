import type { ReactNode } from 'react';
import { Kw, Metric } from '../components/text.tsx';

export interface SiteIdentity {
  name: string;
  tagline: string;
  email: string;
  location: string;
  links: {
    linkedin: string;
    github: string;
    medium: string;
  };
}

export const site: SiteIdentity = {
  name: 'Harry Tran',
  tagline:
    'Fullstack Developer & AI Engineer — building agentic systems, LLM-powered products, and resilient backend infrastructure at scale.',
  email: 'tqueansg15012003@gmail.com',
  location: 'Singapore',
  links: {
    linkedin: 'https://www.linkedin.com/in/que-an-tran',
    github: 'https://github.com/harrytran001',
    medium: 'https://medium.com/@tqueansg15012003',
  },
};

export interface HeroStat {
  value: string;
  label: string;
}

export const heroStats: HeroStat[] = [
  { value: 'NTU CS', label: 'Highest Distinction' },
  { value: '4x', label: 'Hackathon placements' },
  { value: '200k+', label: 'SGD saved / yr' },
];

export interface SkillRow {
  category: string;
  tags: { name: string; featured?: boolean }[];
}

export const skillRows: SkillRow[] = [
  {
    category: 'AI / LLM',
    tags: [
      { name: 'Agentic AI', featured: true },
      { name: 'LangChain', featured: true },
      { name: 'Agno', featured: true },
      { name: 'MCP', featured: true },
      { name: 'Langfuse' },
      { name: 'FastAPI' },
      { name: 'Python' },
      { name: 'OpenAI API' },
    ],
  },
  {
    category: 'Frontend',
    tags: [
      { name: 'ReactJS' },
      { name: 'TypeScript' },
      { name: 'NextJS' },
      { name: 'React Native' },
    ],
  },
  {
    category: 'Backend',
    tags: [
      { name: 'NodeJS' },
      { name: 'NestJS' },
      { name: 'ExpressJS' },
      { name: 'FastAPI' },
      { name: 'Flask' },
    ],
  },
  {
    category: 'Cloud / DevOps',
    tags: [
      { name: 'AWS Services' },
      { name: 'Terraform' },
      { name: 'Docker' },
      { name: 'GitHub Actions' },
      { name: 'DataBricks' },
    ],
  },
  {
    category: 'Databases',
    tags: [
      { name: 'PostgreSQL' },
      { name: 'MySQL' },
      { name: 'DynamoDB' },
      { name: 'Redis' },
      { name: 'RabbitMQ' },
    ],
  },
];

export interface Experience {
  company: string;
  dates: string;
  current?: boolean;
  role: string;
  stack?: string;
  bullets: ReactNode[];
}

export const experiences: Experience[] = [
  {
    company: 'Asurion',
    dates: 'Jan 2025 – Present',
    current: true,
    role: 'Junior Associate, Fullstack Developer',
    stack:
      'Python · FastAPI · ReactJS · Agno · LangChain · MCP · LLM Observability · Terraform · Docker · GitHub Actions · AWS',
    bullets: [
      <>
        Built an <Metric>agent harness</Metric> with modular skills, secure
        code sandboxing, and browser interaction to power long-running
        reasoning tasks — automating data validation, sourcing, and scenario
        generation for the Trade-In pricing engine.
      </>,
      <>
        Developed Agentic AI workflow to automate chargeback dispute defense
        with <Metric>Human-in-the-loop</Metric>, saving{' '}
        <Metric>200k SGD yearly</Metric>.
      </>,
      <>
        Built an Agentic AI chatbot and <Metric>MCP server</Metric> with
        Langfuse for full LLM observability — handling{' '}
        <Metric>1,000+ monthly chats</Metric> and reducing human-agent
        transfers by <Metric>20%</Metric>.
      </>,
      <>
        Developed LLM-powered QA evaluation system analyzing{' '}
        <Metric>1,000+ chats and calls monthly</Metric>, achieving human-level
        QA accuracy at scale.
      </>,
      <>
        Built customer retention portal with integrated AI chatbot handling{' '}
        <Metric>8,000+ monthly chats</Metric>, WhatsApp automation, and
        webview integrations in M1 and StarHub mobile apps.
      </>,
      <>
        Automated project deployment using Terraform and GitHub Actions,
        improving reliability and reducing manual overhead.
      </>,
    ],
  },
  {
    company: 'Asurion',
    dates: 'Aug 2023 – Jan 2025',
    role: 'Full-stack Engineer Intern',
    bullets: [
      <>
        Resolved a <Metric>memory-leak</Metric> in Presidio&rsquo;s
        implementation, reducing the PII-masking process from{' '}
        <Metric>10 seconds to 1 second</Metric>.
      </>,
      <>
        Implemented an AI system to automate work-queue entry creation,
        replacing manual processes and handling{' '}
        <Metric>10,000+ interactions monthly</Metric>.
      </>,
    ],
  },
  {
    company: 'Pinvest Pte. Ltd.',
    dates: 'May 2023 – Aug 2023',
    role: 'Software Developer Intern',
    stack:
      'React Native · NextJS · NestJS · Jest · PostgreSQL · RabbitMQ · Redis · Docker',
    bullets: [
      <>
        Built trading and AI-finance web applications using React Native,
        NextJS, and NestJS — developing microservices for stock order
        execution and improving deployment reliability through comprehensive
        backend API testing.
      </>,
    ],
  },
  {
    company: 'Kinexcs Pte. Ltd.',
    dates: 'Jul 2022 – Dec 2022',
    role: 'Software Development Intern',
    stack: 'Swift · Flask · PostgreSQL · AWS S3 · RDS · Cognito',
    bullets: [
      <>
        Developed and modernized a rehabilitation-focused iOS app using Swift
        and Flask.
      </>,
    ],
  },
];

export interface Project {
  type: string;
  name: string;
  award?: { label: string; variant?: 'default' | 'writing' };
  description: string;
  stack: string;
  link?: { href: string; label: string };
}

export const projects: Project[] = [
  {
    type: 'Hackathon · 2024',
    name: 'TikTok TechJam 2024 — Sales Assistant',
    award: { label: '2nd Runner Up · 5 Fighters' },
    description:
      'Led a 4-person team to build a real-time sales assistant using React, FastAPI, and OpenAI API. Streams chat via WebSockets, auto-summarizes conversations, generates agent to-dos and replies, and performs real-time web retrieval.',
    stack: 'React · FastAPI · OpenAI · WebSockets',
  },
  {
    type: 'Hackathon · 2022',
    name: 'Semame — P2P Mental Health Platform',
    award: { label: '2nd Runner Up · 70+ teams' },
    description:
      'AWS × MLDA Aifinity Hackathon. Built a peer-to-peer mental health support chat platform with human-in-the-loop AI that moderates content, rewrites and suggests responses, and auto-replies when supporters are unavailable.',
    stack: 'AWS · LLM · HITL · Real-time chat',
  },
  {
    type: 'Writing · Ongoing',
    name: 'Medium — Developer Blog',
    award: { label: 'Technical writing', variant: 'writing' },
    description:
      'Blog series demystifying AWS deployment, CI/CD pipelines, and GenAI — with beginner-friendly, actionable guides and personal insights for developers at all levels.',
    stack: 'AWS · CI/CD · GenAI',
    link: { href: site.links.medium, label: 'Read' },
  },
];

export interface OssContribution {
  project: string;
  role: string;
  bullets: ReactNode[];
}

export const ossContributions: OssContribution[] = [
  {
    project: 'Agno Agentic AI Framework',
    role: 'Contributor',
    bullets: [
      <>
        Added <Kw>AsyncMySQL</Kw> implementation with full{' '}
        <Kw>test coverage</Kw>, detailed documentation, and user-facing
        examples.
      </>,
      <>
        Fixed <Kw>serialization logic</Kw>, corrected schema definitions and
        query syntax, and ensured compliance with <Kw>AWS DynamoDB</Kw>{' '}
        standards for <Kw>agent memory</Kw> operations.
      </>,
      <>
        Corrected <Kw>streaming task delegation</Kw> by closing async
        iteration properly for end-to-end streaming and reliable{' '}
        <Kw>OpenTelemetry tracing</Kw> in <Kw>multi-agent workflows</Kw>.
      </>,
    ],
  },
  {
    project: 'LangChain AWS',
    role: 'Contributor',
    bullets: [
      <>
        Added configurable <Kw>Bedrock code interpreter</Kw> with full
        integration support.
      </>,
      <>
        Fixed a <Kw>race condition</Kw> in the Code Interpreter Toolkit when{' '}
        <Kw>parallel tool calls</Kw> share a thread.
      </>,
    ],
  },
  {
    project: 'Microsoft Playwright',
    role: 'Contributor',
    bullets: [
      <>
        Fixed <Kw>environment config parsing</Kw> to prevent unintended
        overrides of existing config values.
      </>,
      <>
        Added <Kw>regression test coverage</Kw> for the affected code paths.
      </>,
    ],
  },
];
