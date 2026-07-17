import { Card, CardGrid } from "@/components/ui/Card";
import { Section, SectionHeader } from "@/components/ui/Section";
import {
 BodyText,
 CardTitle,
 Eyebrow,
 SectionHeading,
} from "@/components/ui/Typography";

const values = [
 {
 title: "Integrity",
 description:
 "We act with transparency and accountability in every partnership and every dollar we deploy.",
 },
 {
 title: "Equity",
 description:
 "We prioritize underserved communities and design programs that close gaps, not widen them.",
 },
 {
 title: "Collaboration",
 description:
 "We believe the best outcomes come from working alongside local leaders who know their communities best.",
 },
 {
 title: "Sustainability",
 description:
 "We invest in solutions built to last — creating systems change, not one-time fixes.",
 },
] as const;

export default function Values() {
 return (
 <Section variant="surface" bordered="top">
 <SectionHeader maxWidth="md">
 <Eyebrow>Our Values</Eyebrow>
 <SectionHeading>The principles that guide our work</SectionHeading>
 </SectionHeader>

 <CardGrid columns={2}>
 {values.map((value) => (
 <li key={value.title}>
 <Card variant="inset">
 <CardTitle>{value.title}</CardTitle>
 <BodyText className="mt-2">{value.description}</BodyText>
 </Card>
 </li>
 ))}
 </CardGrid>
 </Section>
 );
}
