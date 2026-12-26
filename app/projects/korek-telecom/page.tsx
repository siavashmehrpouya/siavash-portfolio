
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

export default function KorekTelecomPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-zinc-50 text-zinc-900 pt-24">
        <CaseStudyHero
          eyebrow="Telecommunications & Technology Project Management"
          title="Korek Telecom"
          description="Project coordination and management across telecommunications and technology initiatives, involving technical teams, external contractors, vendors, and business stakeholders."
          tags={[
            "Project Management",
            "Telecommunications",
            "IT Projects",
            "Vendor Management",
            "Cross-Team Coordination",
            "Project Planning",
            "Risk Management",
          ]}
        />

        {/* Project Snapshot */}
        <section className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Period"
              value="2017–2019"
            />

            <StatCard
              title="Industry"
              value="Telecommunications"
            />

            <StatCard
              title="Experience"
              value="~2.5 Years"
            />

            <StatCard
              title="Career Progression"
              value="Coordinator to PM"
            />
          </div>
        </section>

        {/* Overview */}
        <Section title="Overview">
          <p>
            My experience at Korek Telecom marked an important
            stage in my transition from an engineering background
            into technology project management.
          </p>

          <p className="mt-6">
            I initially worked in project coordination before
            progressing into project management responsibilities
            across telecommunications and technology initiatives.
            My work involved coordinating technical activities,
            external contractors, vendors, internal teams, and
            business stakeholders.
          </p>

          <p className="mt-6">
            This environment provided practical experience in
            managing complex technical dependencies, competing
            priorities, project schedules, resource requirements,
            and stakeholder expectations.
          </p>
        </Section>

        {/* Business Challenge */}
        <Section title="Delivery Environment">
          <p>
            Telecommunications projects require coordination
            across multiple technical disciplines, internal
            departments, external service providers, and
            operational stakeholders.
          </p>

          <p className="mt-6">
            Project delivery depended on the alignment of
            technical requirements, resource availability,
            contractor activities, procurement dependencies,
            and business priorities.
          </p>

          <p className="mt-6">
            Maintaining visibility into project progress,
            responsibilities, dependencies, and emerging risks
            was essential to keeping delivery activities
            coordinated.
          </p>
        </Section>

        {/* My Role */}
        <Section title="My Role & Responsibilities">
          <RoleCards
            items={[
              {
                title: "Project Planning & Scheduling",
                description:
                  "Coordinated project plans, delivery milestones, activity schedules, resource requirements, and progress tracking across technical initiatives.",
              },
              {
                title: "Cross-Functional Coordination",
                description:
                  "Maintained alignment between technical teams, operational departments, business stakeholders, and external service providers.",
              },
              {
                title: "Vendor & Contractor Management",
                description:
                  "Coordinated external contractor and vendor activities, monitored deliverables, clarified responsibilities, and followed up on outstanding dependencies.",
              },
              {
                title: "Risk & Dependency Management",
                description:
                  "Identified project risks, technical dependencies, resource constraints, and delivery blockers requiring coordination or escalation.",
              },
              {
                title: "Project Monitoring & Reporting",
                description:
                  "Tracked project progress, milestones, outstanding actions, and delivery concerns while maintaining visibility for relevant stakeholders.",
              },
              {
                title: "Stakeholder Management",
                description:
                  "Facilitated communication between technical and business stakeholders to maintain alignment around project requirements, priorities, and delivery expectations.",
              },
            ]}
          />
        </Section>

        {/* Delivery Approach */}
        <Section title="Project Management Approach">
          <DecisionCards
            items={[
              {
                title: "Establish Clear Responsibilities",
                description:
                  "Clarify ownership, deliverables, and coordination requirements across internal teams and external contractors.",
              },
              {
                title: "Maintain Dependency Visibility",
                description:
                  "Track activities that depend on technical readiness, external deliverables, resource availability, and stakeholder decisions.",
              },
              {
                title: "Coordinate Competing Priorities",
                description:
                  "Balance project requirements, available resources, operational needs, and delivery milestones across concurrent activities.",
              },
              {
                title: "Monitor & Escalate Delivery Risks",
                description:
                  "Identify emerging issues, coordinate follow-up with responsible teams, and escalate concerns when additional decisions or support are required.",
              },
            ]}
          />
        </Section>

        {/* Career Progression */}
        <Section title="Career Progression">
          <Timeline
            items={[
              {
                title: "Project Coordinator",
                description:
                  "Supported project planning, documentation, activity tracking, stakeholder communication, and coordination between technical teams and external contractors.",
              },
              {
                title: "Expanded Delivery Responsibilities",
                description:
                  "Took on broader responsibilities involving project schedules, dependencies, resource coordination, vendor deliverables, and progress monitoring.",
              },
              {
                title: "Project Manager",
                description:
                  "Progressed into project management responsibilities, coordinating technology initiatives, delivery priorities, risks, stakeholders, and external service providers.",
              },
              {
                title: "Transition to Software Delivery",
                description:
                  "Built upon telecommunications project management experience to pursue broader technical project management responsibilities in software, CRM, and digital-platform delivery.",
              },
            ]}
          />
        </Section>

        {/* Delivery Environment */}
        <Section title="Technology & Project Management Environment">
          <TechStack
            items={[
              "Telecommunications",
              "Information Technology",
              "Technical Project Management",
              "Project Scheduling",
              "Milestone Tracking",
              "Resource Coordination",
              "Vendor Management",
              "Contractor Coordination",
              "Risk Management",
              "Dependency Management",
              "Stakeholder Communication",
              "Project Reporting",
              "Cross-Functional Delivery",
            ]}
          />
        </Section>

        {/* Professional Outcomes */}
        <Section title="Professional Outcomes">
          <ResultsGrid
            items={[
              {
                title: "Career Advancement",
                description:
                  "Progressed from project coordination into project management responsibilities within a telecommunications and technology environment.",
              },
              {
                title: "Cross-Team Delivery Experience",
                description:
                  "Developed practical experience coordinating technical teams, business stakeholders, contractors, and external service providers.",
              },
              {
                title: "Technical Project Management Foundation",
                description:
                  "Established a foundation in managing technical dependencies, delivery schedules, project risks, and resource coordination.",
              },
              {
                title: "Transferable Delivery Skills",
                description:
                  "Applied telecommunications project management experience to subsequent software, CRM, and digital-platform initiatives.",
              },
            ]}
          />
        </Section>

        {/* Lessons */}
        <Section title="Lessons Learned">
          <Lessons
            items={[
              {
                title: "Technical Understanding Supports Better Decisions",
                description:
                  "An engineering background helps project managers understand technical constraints, communicate with specialists, and evaluate delivery risks.",
              },
              {
                title: "Dependencies Extend Beyond Internal Teams",
                description:
                  "Successful technology delivery requires coordination across internal departments, vendors, contractors, and operational stakeholders.",
              },
              {
                title: "Clear Ownership Reduces Ambiguity",
                description:
                  "Clearly defined responsibilities and deliverables help teams maintain alignment and address outstanding issues more effectively.",
              },
              {
                title: "Communication Is a Delivery Mechanism",
                description:
                  "Effective stakeholder communication is essential for maintaining visibility, resolving dependencies, and supporting timely decisions.",
              },
              {
                title: "Project Management Skills Transfer Across Industries",
                description:
                  "Planning, risk management, resource coordination, dependency management, and stakeholder alignment remain valuable across telecommunications, software, and other technical environments.",
              },
            ]}
          />
        </Section>

        {/* Next Project */}
        <section className="mx-auto max-w-6xl px-6 py-24">
          <NextProject
            href="/projects/carbon-crm"
            title="Carbon CRM Transformation"
            description="Explore how my technology project management experience evolved into full-lifecycle enterprise software and CRM delivery."
          />
        </section>
      </main>

      <Footer />
    </>
  );
}
