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
          eyebrow="Software & Technical Project Delivery"
          title="Carbon CRM Transformation"
          description="Technical project management across CRM, software, and digital-platform initiatives, coordinating engineering, QA, Product, business stakeholders, and external vendors."
          tags={[
            "Technical Project Manager",
            "Microsoft Dynamics 365",
            "Power Apps",
            "Dataverse",
            "Jira",
            "Agile",
          ]}
        />

        {/* Project Snapshot */}
        <section className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Role"
              value="Technical Project Manager"
            />

            <StatCard
              title="Concurrent Initiatives"
              value="4–6"
            />

            <StatCard
              title="Core Team"
              value="6–9"
            />

            <StatCard
              title="Project Budgets"
              value="$100K–$300K"
            />
          </div>
        </section>

        {/* Overview */}
        <Section title="Overview">
          <p>
            At Carbon, I managed software, CRM, and digital-platform
            initiatives across cross-functional technical and business
            teams. My role focused on turning business requirements into
            structured delivery plans and keeping engineering, QA,
            Product, stakeholders, and external vendors aligned throughout
            the project lifecycle.
          </p>

          <p className="mt-6">
            Across the role, I managed approximately 4–6 concurrent
            technical initiatives, with core delivery teams typically
            ranging from 6–9 contributors. Projects commonly ran over
            approximately 5–7 months, with budgets in the $100K–$300K
            range.
          </p>
        </Section>

        {/* My Role */}
        <Section title="My Role">
          <RoleCards
            items={[
              {
                title: "Technical Project Management",
                description:
                  "Managed multiple concurrent software and CRM initiatives from planning through delivery, coordinating scope, schedule, dependencies, risks, and stakeholder expectations.",
              },
              {
                title: "Cross-functional Delivery",
                description:
                  "Coordinated teams commonly including 3–5 developers, 1–2 QA resources, Product, business stakeholders, and external vendors.",
              },
              {
                title: "Agile Delivery",
                description:
                  "Supported Agile delivery through sprint planning, backlog coordination, Jira tracking, progress reporting, blocker removal, and release readiness.",
              },
              {
                title: "Stakeholder Management",
                description:
                  "Maintained alignment between technical and business stakeholders by clarifying requirements, ownership, priorities, dependencies, and delivery expectations.",
              },
            ]}
          />
        </Section>

        {/* Key Decisions */}
        <Section title="Key Decisions">
          <DecisionCards
            items={[
              {
                title: "Structured Requirements & Ownership",
                description:
                  "Clarified requirements, responsibilities, and handoff points between teams to reduce ambiguity and improve the flow of work.",
              },
              {
                title: "Managed Multiple Priorities",
                description:
                  "Balanced 4–6 concurrent technical initiatives by continuously evaluating priorities, dependencies, capacity, risks, and business needs.",
              },
              {
                title: "Coordinated Technical Dependencies",
                description:
                  "Worked across engineering, QA, Product, business teams, and external vendors to identify dependencies early and keep delivery moving.",
              },
              {
                title: "Improved CRM Handoffs",
                description:
                  "Clarified requirements, ownership, and handoff responsibilities, contributing to an approximately 20–25% improvement in CRM handoff turnaround.",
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
              "Jira",
              "Confluence",
              "Microsoft Project",
              "Excel",
              "Agile",
              "Scrum",
              "QA / UAT",
              "Custom Development",
              "Integrations",
              "External Vendors",
            ]}
          />
        </Section>

        {/* Business Challenge */}
        <Section title="Business Challenge">
          <p>
            The delivery environment involved multiple concurrent
            initiatives, changing priorities, technical dependencies,
            cross-functional teams, and external vendors. Keeping work
            moving required more than tracking tasks; it required
            maintaining a shared understanding of requirements, ownership,
            risks, and priorities across technical and business teams.
          </p>

          <p className="mt-6">
            I also supported internal systems used by approximately
            20–100 users and coordinated UAT activities with groups
            commonly ranging from around 10–20 participants.
          </p>
        </Section>

        {/* Project Timeline */}
        <Section title="Project Delivery">
          <Timeline
            items={[
              {
                title: "Discovery & Requirements",
                description:
                  "Worked with business and technical stakeholders to understand objectives, clarify requirements, identify dependencies, and establish delivery priorities.",
              },
              {
                title: "Planning & Coordination",
                description:
                  "Built delivery plans, coordinated engineering and QA capacity, tracked dependencies, and maintained visibility across approximately 6 Jira boards.",
              },
              {
                title: "Development & QA",
                description:
                  "Supported engineering and QA through implementation, sprint execution, blocker resolution, testing, UAT coordination, and stakeholder communication.",
              },
              {
                title: "Release & Continuous Improvement",
                description:
                  "Coordinated release readiness and production delivery while using feedback and lessons learned to improve future workflows and handoffs.",
              },
            ]}
          />
        </Section>

        {/* Results */}
        <Section title="Results">
          <ResultsGrid
            items={[
              {
                title: "4–6 Concurrent Initiatives",
                description:
                  "Managed multiple technical product, software, CRM, and digital-platform initiatives simultaneously.",
              },
              {
                title: "20–25% Faster CRM Handoffs",
                description:
                  "Improved CRM handoff turnaround by clarifying requirements, ownership, and responsibilities between teams.",
              },
              {
                title: "6–9 Core Contributors",
                description:
                  "Coordinated delivery across engineering, QA, Product, business stakeholders, and external vendors.",
              },
            ]}
          />
        </Section>

        {/* Delivery Scale */}
        <Section title="Delivery Scale">
          <div className="grid gap-6 md:grid-cols-3">
            <StatCard
              title="Projects"
              value="4–6"
            />

            <StatCard
              title="Typical Cycle"
              value="5–7 Months"
            />

            <StatCard
              title="Projects Delivered"
              value="4–6 / ~18 Months"
            />
          </div>
        </Section>

        {/* AI in Delivery */}
        <Section title="AI-Assisted Delivery">
          <p>
            I also incorporated AI tools such as ChatGPT and Claude into
            parts of the project-management workflow, including
            documentation, reporting, meeting summaries, and communication
            support.
          </p>

          <p className="mt-6">
            AI was used as a productivity and drafting tool, while project
            decisions, validation, context, and final ownership remained
            with me and the delivery team.
          </p>
        </Section>

        {/* Lessons */}
        <Section title="Lessons Learned">
          <Lessons
            items={[
              {
                title: "Clarity Creates Momentum",
                description:
                  "When requirements, ownership, and priorities are clear, technical teams can spend more time delivering and less time resolving ambiguity.",
              },
              {
                title: "Technical Delivery Is Cross-functional",
                description:
                  "Successful software delivery depends on keeping engineering, QA, Product, business stakeholders, and external partners connected throughout the lifecycle.",
              },
              {
                title: "Good Project Management Creates Space for Teams",
                description:
                  "The project manager's role is not to control every technical decision, but to create the clarity, structure, and communication that allow specialists to do their best work.",
              },
            ]}
          />
        </Section>

        {/* Next Project */}
        <section className="mx-auto max-w-6xl px-6 py-24">
          <NextProject
            href="/projects/ava-media"
            title="Ava Media"
            description="Explore a multi-platform software delivery project spanning Web, Mobile, Smart TV, engineering, QA, and external partners."
          />
        </section>
      </main>

      <Footer />
    </>
  );
}