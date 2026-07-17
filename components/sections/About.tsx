import {
 BodyText,
 SectionHeading,
 Eyebrow,
} from "@/components/ui/Typography";
import { Section } from "@/components/ui/Section";

export default function About() {
 return (
 <Section id="about" variant="surface" bordered="top">
 <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
 <div>
 <Eyebrow>About FDN</Eyebrow>
 <SectionHeading>
 A foundation rooted in community, guided by purpose
 </SectionHeading>
 </div>

 <div className="space-y-4">
 <BodyText className="text-base">
 FDN was founded on the belief that lasting change begins at the
 local level. We partner with organizations, leaders, and communities
 to address systemic challenges and unlock human potential.
 </BodyText>
 <BodyText className="text-base">
 From education and workforce development to health and economic
 equity, our work spans the areas where investment today creates
 opportunity for generations to come.
 </BodyText>
 </div>
 </div>
 </Section>
 );
}
