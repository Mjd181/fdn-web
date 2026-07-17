import { Card } from "@/components/ui/Card";
import { Section, SectionHeader } from "@/components/ui/Section";
import {
 Eyebrow,
 SectionHeading,
 StatLabel,
 StatValue,
} from "@/components/ui/Typography";

const stats = [
 { value: "$42M+", label: "Invested in community programs" },
 { value: "120+", label: "Partner organizations worldwide" },
 { value: "850K", label: "Lives impacted since founding" },
 { value: "35", label: "Countries with active initiatives" },
] as const;

export default function Statistics() {
 return (
 <Section id="impact">
 <SectionHeader align="center" maxWidth="lg">
 <Eyebrow>Our Impact</Eyebrow>
 <SectionHeading>Measurable results, meaningful change</SectionHeading>
 </SectionHeader>

 <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
 {stats.map((stat) => (
 <Card
 key={stat.label}
 variant="default"
 padding="md"
 className="text-center"
 >
 <StatValue>{stat.value}</StatValue>
 <StatLabel>{stat.label}</StatLabel>
 </Card>
 ))}
 </dl>
 </Section>
 );
}
