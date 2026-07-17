import { Badge } from "@/components/ui/Badge";
import { Card, CardGrid } from "@/components/ui/Card";
import { Section, SectionHeader } from "@/components/ui/Section";
import {
 BodyText,
 Eyebrow,
 SectionHeading,
 Subheading,
} from "@/components/ui/Typography";

const programs = [
 {
 title: "Education & Youth",
 description:
 "Scholarships, mentorship, and school partnerships that help the next generation thrive.",
 tag: "Programs",
 },
 {
 title: "Economic Opportunity",
 description:
 "Workforce training, small business grants, and financial literacy initiatives.",
 tag: "Programs",
 },
 {
 title: "Health & Wellbeing",
 description:
 "Community health clinics, mental health access, and wellness education.",
 tag: "Programs",
 },
 {
 title: "Community Grants",
 description:
 "Flexible funding for grassroots organizations driving change in their neighborhoods.",
 tag: "Grants",
 },
] as const;

export default function BusinessCards() {
 return (
 <Section id="programs">
 <SectionHeader align="center" maxWidth="lg">
 <Eyebrow>What We Do</Eyebrow>
 <SectionHeading>Programs that move communities forward</SectionHeading>
 </SectionHeader>

 <CardGrid columns={2}>
 {programs.map((program) => (
 <li key={program.title}>
 <Card variant="interactive" className="flex h-full flex-col">
 <Badge className="mb-4">{program.tag}</Badge>
 <Subheading>{program.title}</Subheading>
 <BodyText className="mt-3 flex-1">{program.description}</BodyText>
 </Card>
 </li>
 ))}
 </CardGrid>
 </Section>
 );
}
