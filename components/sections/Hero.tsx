import { ButtonLink } from "@/components/ui/ButtonLink";
import {
 DisplayHeading,
 Eyebrow,
 Lead,
} from "@/components/ui/Typography";
import {
 Section,
 SectionActions,
} from "@/components/ui/Section";
import { siteConfig } from "@/config/site";

export default function Hero() {
 return (
 <Section spacing="hero" containerSize={false} className="relative overflow-hidden px-container-x">
 <div
 aria-hidden
 className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--color-accent-muted)_0%,_transparent_60%)]"
 />

 <div className="mx-auto max-w-3xl animate-slide-up text-center">
 <Eyebrow className="mb-4">{siteConfig.tagline}</Eyebrow>
 <DisplayHeading>
 Building lasting change through community and purpose
 </DisplayHeading>
 <Lead className="mx-auto mt-6 max-w-2xl">{siteConfig.description}</Lead>

 <SectionActions className="mt-10">
 <ButtonLink href="/about#programs">Explore Programs</ButtonLink>
 <ButtonLink href="/about" variant="secondary">
 Learn About Us
 </ButtonLink>
 </SectionActions>
 </div>
 </Section>
 );
}
