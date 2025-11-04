# Gratia - Tech-Enabled Analyst Marketplace

Gratia is a modern platform that connects businesses with exceptional analysts while providing growth opportunities for analysts through an innovative apprenticeship model.

## What is Gratia?

Gratia is a two-sided marketplace that bridges the gap between companies seeking analytical talent and skilled analysts looking for meaningful work. We've built a comprehensive platform that makes it easy for clients to find pre-vetted analysts for their projects, while helping analysts develop their skills and build successful careers.

## Who It's For

### For Clients
- **Businesses of all sizes** looking for analytical expertise on demand
- **Companies needing specialized skills** in data analysis, financial modeling, market research, and more
- **Organizations wanting flexibility** with project-based, hourly, or retainer engagement models
- **Teams that need quick access** to vetted talent without the traditional hiring overhead

### For Analysts
- **Data analysts** looking to gain real-world experience
- **Business analysts** seeking diverse project opportunities
- **Financial analysts** wanting to work with clients across industries
- **Entry-level to experienced analysts** interested in continuous skill development

## Key Features

### For Clients
- **Pre-vetted talent pool** - Every analyst undergoes rigorous quality checks
- **AI-powered matching** - Get matched with the perfect analyst within 24 hours
- **Flexible engagement models** - Project-based, hourly, or retainer arrangements
- **Quality assurance** - All work undergoes review before delivery
- **Project management tools** - Integrated platform for seamless collaboration
- **Industry coverage** - Financial services, healthcare, retail, technology, manufacturing, and marketing

### For Analysts
- **Flexible work opportunities** - Choose projects that match your skills and availability
- **Skill development programs** - Structured learning paths and certifications
- **Mentorship community** - Connect with experienced analysts for guidance
- **Portfolio builder** - Showcase your best work to potential clients
- **Competitive compensation** - Fair market rates with secure payments
- **Career progression** - Clear paths from junior to expert level

## Technology Stack

- **Frontend**: React + TypeScript with Vite
- **UI Components**: Radix UI + shadcn/ui components
- **Styling**: Tailwind CSS with custom design system
- **State Management**: React Context + TanStack Query
- **Workflow Builder**: React Flow for visual workflow creation
- **Icons**: Lucide React
- **Routing**: React Router DOM

## Project Structure

```
src/
├── components/
│   ├── home/           # Homepage components (Hero, Features, etc.)
│   ├── layout/         # Navigation, sidebar, footer
│   ├── ui/             # Reusable UI components
│   └── workflow/       # Workflow builder components
├── pages/              # Main application pages
│   ├── admin/          # Admin dashboard pages
│   ├── Dashboard.tsx   # Main dashboard
│   ├── WorkflowBuilder.tsx
│   ├── ForClients.tsx
│   ├── ForAnalysts.tsx
│   └── ...
├── contexts/           # React contexts (Auth, Theme, Persistence)
├── hooks/              # Custom React hooks
└── lib/                # Utility functions and configurations
```

## Key Features Implemented

- **Modern, responsive design** with glass-morphism effects
- **Dark/light theme support** with system preference detection
- **Workflow builder** for creating custom analysis workflows
- **Admin dashboard** with analytics and user management
- **Project management** system with status tracking
- **Skill assessment** and badge system
- **Multi-role support** (clients, analysts, administrators)
- **Real-time updates** with optimistic UI updates
- **Data persistence** using localStorage

## Getting Started

### Prerequisites
- Node.js (18 or higher)
- npm, yarn, or bun

### Installation

1. Clone the repository
```bash
git clone https://github.com/mexyusef/gratia-platform.git
cd gratia-platform
```

2. Install dependencies
```bash
npm install
# or
yarn install
# or
bun install
```

3. Start the development server
```bash
npm run dev
# or
yarn dev
# or
bun dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
# or
yarn build
# or
bun build
```

## Future Plans & Extensions

### Short-term (Next 3-6 months)
- **Real authentication system** with JWT tokens
- **Database integration** (PostgreSQL + Prisma ORM)
- **Real-time messaging** between clients and analysts
- **File upload system** for project deliverables
- **Payment processing** integration with Stripe
- **Advanced search and filtering** for analyst discovery

### Medium-term (6-12 months)
- **AI-powered recommendations** for analyst-project matching
- **Automated skill assessment** and testing
- **Video interview integration** for vetting process
- **Project templates** and workflow automation
- **Analytics dashboard** for business insights
- **Mobile app** (React Native) for on-the-go management

### Long-term (1-2 years)
- **Enterprise features** for large organizations
- **Advanced AI tools** for automated analysis
- **Integration marketplace** for third-party tools
- **Global expansion** with multi-language support
- **Advanced analytics** and reporting features
- **API platform** for external integrations

### Additional Features on the Roadmap
- **Time tracking and productivity tools**
- **Team collaboration features**
- **Knowledge base and learning platform**
- **Certification programs**
- **Community features and forums**
- **Advanced reporting and analytics**
- **Custom workflow templates**
- **Integration with popular business tools**

## Contributing

We're always looking for talented people to help us build the future of work. If you're interested in contributing, please reach out or check our open positions.

## License

MIT License - see LICENSE file for details.
