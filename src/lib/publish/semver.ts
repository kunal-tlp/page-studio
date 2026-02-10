import { Page, Section } from "@/registries/sectionRegistry";
import semver from "semver";
import { isEqual } from "lodash";

export type DiffType = "major" | "minor" | "patch" | "none";

export function calculateSemVerBump(oldPage: Page, newPage: Page): DiffType {
    if (oldPage.sections.length > newPage.sections.length) {
        return "major";
    }

    const newSectionIds = new Set(newPage.sections.map(s => s.id));
    for (const section of oldPage.sections) {
        if (!newSectionIds.has(section.id)) {
            return "major";
        }

        const newSection = newPage.sections.find(s => s.id === section.id);
        if (newSection && newSection.type !== section.type) {
            return "major";
        }
    }

    if (newPage.sections.length > oldPage.sections.length) {
        return "minor";
    }

    let hasPatchChanges = false;
    for (const section of newPage.sections) {
        const oldSection = oldPage.sections.find(s => s.id === section.id);
        if (oldSection) {
            if (!isEqual(section.props, oldSection.props)) {
                hasPatchChanges = true;
            }
        }
    }

    if (hasPatchChanges) {
        return "patch";
    }

    return "none";
}

export function getNextVersion(currentVersion: string, diff: DiffType): string {
    if (diff === "none") return currentVersion;
    return semver.inc(currentVersion, diff) || currentVersion;
}
