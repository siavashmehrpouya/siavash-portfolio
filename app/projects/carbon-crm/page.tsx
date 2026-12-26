
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaseStudyHero from "@/components/case-study/CaseStudyHero";
import Section from "@/components/case-study/Section";
import StatCard from "@/components/case-study/StatCard";
import TechStack from "@/components/case-study/TechStack";
import Timeline from "@/components/case-study/Timeline";
import ResultsGrid from "@/components/case-study/ResultsGrid";
import NextProject from "@/components/case-study/NextProject";
import RoleCards from "@/components/case-study/RoleCards";
import DecisionCards from "@/components/case-study/DecisionCards";
import Lessons from "@/components/case-study/Lessons";

export default function CarbonCRMPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-zinc-50 text-zinc-900 pt-24">
        <CaseStudyHero
          eyebrow="Enterprise Software & Cross-Team Delivery"
          title="Carbon CRM Transformation"
          description="Full-lifecycle delivery of an enterprise CRM enhancement initiative involving Microsoft Dynamics 365, custom development, system integrations, cross-functional teams, and external vendors."
          tags={[
            "Technical Project Manager",
            "Enterprise CRM",
            "Microsoft Dynamics 365",
            "Dependency Management",
            "Release Management",
            "Cross-Team Coordination",
            "Agile",
          ]}
        />

        {/* Project Snapshot */}
        <section className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Project Duration"
              value="~8 Months"
            />

            <StatCard
              title="Core Delivery Team"
              value="9 Contributors"
            />

            <StatCard
              title="External Vendors"
              value="4"
            />

            <StatCard
              title="CRM Handoff Improvement"
              value="20–25%"
            />
          </div>
        </section>

        {/* Overview */}
        <Section title="Overview">
          <p>
            This initiative focused on enhancing an existing
            enterprise CRM environment built on Microsoft Dynamics
            365. The project involved improvements to customer
            and contact management, marketing campaign workflows,
            customer service processes, system integrations, and
            business reporting capabilities.
          </p>

          <p className="mt-6">
            As Technical Project Manager, I coordinated the
            delivery lifecycle from requirements and planning
            through development, integration, testing, user
            acceptance, production release, and post-release
            stabilization.
          </p>

          <p className="mt-6">
            The CRM initiative was part of a broader delivery
            environment in which I managed approximately 4–6
            concurrent software and technical initiatives,
            balancing shared resources, competing priorities,
            technical dependencies, and stakeholder expectations.
          </p>
        </Section>

        {/* Business Challenge */}
        <Section title="Business Challenge">
          <p>
            The project required coordination across engineering,
            QA, Product, business stakeholders, and four external
            vendors. Several development and testing activities
            depended on the readiness of external integrations
            and vendor deliverables.
          </p>

          <p className="mt-6">
            Approximately three to four weeks before the planned
            release, the client requested that the production
            launch be moved forward by two weeks.
          </p>

          <p className="mt-6">
            The challenge was to accommodate the accelerated
            business deadline without compromising essential
            functionality, integration readiness, testing quality,
            or production stability.
          </p>
        </Section>

        {/* My Role */}
        <Section title="My Role">
          <RoleCards
            items={[
              {
                title: "Full-Lifecycle Project Management",
                description:
                  "Managed project scope, milestones, schedules, risks, dependencies, stakeholder expectations, and release readiness throughout the software delivery lifecycle.",
              },
              {
                title: "Cross-Team Coordination",
                description:
                  "Coordinated a nine-person core team consisting of three developers, two QA specialists, Product, UI, Data, and Technical Project Management, alongside external vendors and business stakeholders.",
              },
              {
                title: "Roadmap & Dependency Management",
                description:
                  "Maintained visibility into delivery milestones, integration dependencies, shared resource constraints, and activities affecting the critical path.",
              },
              {
                title: "Release & Quality Coordination",
                description:
                  "Coordinated integration readiness, QA, business UAT, release criteria, Go/No-Go documentation, and post-release follow-up.",
              },
              {
                title: "Risk & Issue Management",
                description:
                  "Identified emerging delivery risks, maintained project-health visibility, escalated blockers, and coordinated mitigation activities with responsible teams.",
              },
              {
                title: "Stakeholder Communication",
                description:
                  "Communicated project progress, delivery forecasts, risks, scope decisions, and trade-offs to technical and business stakeholders.",
              },
            ]}
          />
        </Section>

        {/* Key Decisions */}
        <Section title="Key Decisions & Delivery Trade-Offs">
          <DecisionCards
            items={[
              {
                title: "Reassessed the Critical Path",
                description:
                  "Following the accelerated release request, reviewed remaining work, integration dependencies, QA requirements, and team capacity to identify activities essential to the revised launch date.",
              },
              {
                title: "Prioritized Essential Release Scope",
                description:
                  "Worked with Product and business stakeholders to distinguish essential launch functionality from lower-priority enhancements that could be delivered after the initial release.",
              },
              {
                title: "Resequenced Delivery Activities",
                description:
                  "Adjusted the delivery sequence and coordinated parallel activities where dependencies allowed, reducing unnecessary waiting between teams.",
              },
              {
                title: "Protected Quality & Release Readiness",
                description:
                  "Maintained integration validation, QA, business UAT, and Go/No-Go criteria despite the compressed schedule.",
              },
              {
                title: "Managed Stakeholder Expectations",
                description:
                  "Communicated the impact of the revised deadline, updated project-health reporting, and aligned stakeholders on scope trade-offs and post-release commitments.",
              },
              {
                title: "Improved Requirements & Handoffs",
                description:
                  "Clarified requirements, ownership, acceptance expectations, and handoff responsibilities, contributing to an approximately 20–25% improvement in CRM handoff turnaround.",
              },
            ]}
          />
        </Section>

        {/* Technology Stack */}
        <Section title="Technology & Delivery Environment">
          <TechStack
            items={[
              "Microsoft Dynamics 365",
              "Power Apps",
              "Dataverse",
              "Custom Development",
              "System Integrations",
              "Jira",
              "Confluence",
              "Azure DevOps",
              "Microsoft Project",
              "Excel",
              "Agile",
              "Scrum",
              "QA / UAT",
              "Release Management",
              "External Vendors",
            ]}
          />
        </Section>

        {/* Project Timeline */}
        <Section title="Project Delivery Lifecycle">
          <Timeline
            items={[
              {
                title: "March 2025 — Discovery & Requirements",
                description:
                  "Aligned business objectives, clarified requirements, reviewed the existing CRM environment, identified technical dependencies, and established initial delivery priorities.",
              },
              {
                title: "Planning & Delivery Roadmap",
                description:
                  "Established milestones, coordinated engineering and QA capacity, identified vendor dependencies, and structured the delivery backlog.",
              },
              {
                title: "Development & Integration",
                description:
                  "Coordinated sprint execution, technical dependencies, external vendor activities, integration readiness, and ongoing stakeholder communication.",
              },
              {
                title: "Release Schedule Change",
                description:
                  "Responded to a client request to accelerate the launch by two weeks through critical-path reassessment, scope prioritization, and delivery resequencing.",
              },
              {
                title: "October 2025 — Production Release",
                description:
                  "Coordinated integration validation, QA, business UAT, Go/No-Go readiness, and production release of essential functionality.",
              },
              {
                title: "Post-Release Stabilization",
                description:
                  "Coordinated production follow-up, minor issue resolution, and delivery of deferred enhancements over the following one to two sprints.",
              },
            ]}
          />
        </Section>

        {/* Results */}
        <Section title="Results & Business Impact">
          <ResultsGrid
            items={[
              {
                title: "Accelerated Release",
                description:
                  "Delivered essential CRM functionality in line with the revised launch date, two weeks ahead of the original schedule.",
              },
              {
                title: "20–25% Faster CRM Handoffs",
                description:
                  "Improved handoff turnaround through clearer requirements, ownership, and coordination between business and technical teams.",
              },
              {
                title: "Controlled Scope Trade-Offs",
                description:
                  "Protected essential launch functionality while scheduling lower-priority enhancements for subsequent sprints.",
              },
              {
                title: "Coordinated Vendor Dependencies",
                description:
                  "Maintained alignment across four external vendors and internal delivery teams throughout integration, testing, and release activities.",
              },
              {
                title: "Release Quality Maintained",
                description:
                  "Preserved essential QA, UAT, integration validation, and Go/No-Go readiness despite the accelerated schedule.",
              },
              {
                title: "Post-Release Continuity",
                description:
                  "Coordinated stabilization and completion of deferred enhancements following the initial production launch.",
              },
            ]}
          />
        </Section>

        {/* Delivery Scale */}
        <Section title="Broader Delivery Responsibilities at Carbon">
          <p>
            Alongside this CRM initiative, I managed multiple
            concurrent software and digital-platform projects,
            coordinating shared resources, delivery priorities,
            dependencies, risks, and stakeholder communication
            across the broader project portfolio.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Concurrent Initiatives"
              value="4–6"
            />

            <StatCard
              title="Typical Core Teams"
              value="6–10"
            />

            <StatCard
              title="Project Budgets"
              value="$100K–$300K"
            />

            <StatCard
              title="Typical Delivery Cycle"
              value="5–9 Months"
            />
          </div>
        </Section>

        {/* AI in Delivery */}
        <Section title="AI-Assisted Project Management">
          <p>
            I incorporated AI tools such as ChatGPT and Claude
            into selected project-management activities,
            including documentation, reporting, meeting
            summaries, and communication support.
          </p>

          <p className="mt-6">
            These tools supported productivity and information
            organization, while validation, professional judgment,
            stakeholder decisions, and final accountability
            remained with me and the delivery team.
          </p>
        </Section>

        {/* Lessons */}
        <Section title="Lessons Learned">
          <Lessons
            items={[
              {
                title: "Dependencies Matter More Than Task Completion",
                description:
                  "Individual teams can appear to be progressing well while unresolved integration or vendor dependencies threaten the overall release. Delivery visibility must extend beyond individual tasks.",
              },
              {
                title: "Scope Flexibility Protects Delivery",
                description:
                  "When deadlines change, transparent prioritization and informed scope trade-offs can protect business objectives without sacrificing essential quality standards.",
              },
              {
                title: "Early Risk Visibility Enables Better Decisions",
                description:
                  "Communicating emerging risks and changes in project health early gives stakeholders more time to evaluate options and agree on mitigation strategies.",
              },
              {
                title: "Release Readiness Is a Shared Responsibility",
                description:
                  "Successful production delivery requires alignment across engineering, QA, Product, business stakeholders, and external partners rather than isolated team-level completion.",
              },
              {
                title: "Project Management Enables Technical Teams",
                description:
                  "The project manager's role is to create the structure, visibility, alignment, and decision-making environment that allows technical specialists to perform effectively.",
              },
            ]}
          />
        </Section>

        {/* Next Project */}
        <section className="mx-auto max-w-6xl px-6 py-24">
          <NextProject
            href="/projects/ava-media"
            title="Ava Media — Streaming Platform"
            description="Explore the delivery of a multi-platform streaming product across Web, Mobile, and Smart TV, serving more than 50,000 users."
          />
        </section>
      </main>

      <Footer />
    </>
  );
}
