import { ButtonLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";
import {
 BodyText,
 SectionHeading,
 Eyebrow,
} from "@/components/ui/Typography";
import {
 Section,
 SectionActions,
} from "@/components/ui/Section";
import { siteConfig } from "@/config/site";

export default function CTA() {
 return (
 <Section id="contact" containerSize="md">
 <Card
 variant="default"
 padding="lg"
 className="rounded-3xl px-8 text-center sm:px-12"
 >
 <Eyebrow>Get Involved</Eyebrow>
 <SectionHeading>Partner with us to create lasting impact</SectionHeading>
 <BodyText className="mx-auto mt-4 max-w-xl text-base">
 Whether you&apos;re a donor, nonprofit, or community leader — we want
 to hear from you. Let&apos;s build something meaningful together.
 </BodyText>

 <SectionActions>
 <ButtonLink href={`mailto:${siteConfig.email}`} external>
 Contact Us
 </ButtonLink>
 <ButtonLink href="/about#programs" variant="secondary">
 View Programs
 </ButtonLink>
 </SectionActions>
 </Card>
 </Section>
 );
}
