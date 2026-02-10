import { Page, sectionComponents, sectionSchemas, SectionType } from "@/registries/sectionRegistry";
import { UnsupportedSection } from "./sections/UnsupportedSection";

export function RenderPage({ page }: { page: Page }) {
    return (
        <main>
            {page.sections.map((section) => {
                const SectionComponent = sectionComponents[section.type as SectionType];
                const Schema = sectionSchemas[section.type as SectionType];

                if (!SectionComponent || !Schema) {
                    return <UnsupportedSection key={section.id} type={section.type} error="Unknown section type" />;
                }

                const result = Schema.safeParse(section.props);

                if (!result.success) {
                    console.error(`Invalid props for section ${section.type} (${section.id}):`, result.error);
                    return (
                        <UnsupportedSection
                            key={section.id}
                            type={section.type}
                            error="Invalid props: Check console for details"
                        />
                    );
                }

                return <SectionComponent key={section.id} {...result.data} />;
            })}
        </main>
    );
}
