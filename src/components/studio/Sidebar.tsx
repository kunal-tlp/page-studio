"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addSection, removeSection, updateSectionProps, reorderSections, setPage } from "@/store/slices/draftSlice";
import { selectSection } from "@/store/slices/uiSlice";
import { SectionType, sectionSchemas } from "@/registries/sectionRegistry";
import { Trash2, Plus } from "lucide-react";
import { PublishButton } from "./PublishButton";

export function Sidebar() {
    const dispatch = useAppDispatch();
    const page = useAppSelector((state) => state.draft.page);
    const selectedSectionId = useAppSelector((state) => state.ui.selectedSectionId);

    if (!page) {
        return <div className="w-80 border-r bg-white p-4">Loading...</div>;
    }

    const selectedSection = page.sections.find((s) => s.id === selectedSectionId);

    const handleAddSection = (type: SectionType) => {
        const newSectionId = crypto.randomUUID();
        const newSection = {
            id: newSectionId,
            type,
            props: getDefaultProps(type),
        };
        dispatch(addSection({ section: newSection }));
    };

    const handlePropChange = (key: string, value: any) => {
        if (!selectedSectionId) return;
        dispatch(updateSectionProps({ id: selectedSectionId, props: { [key]: value } }));
    };

    return (
        <aside className="flex h-[50vh] w-full flex-col border-r bg-white overflow-hidden md:h-full md:w-80">
            <div className="border-b p-4 space-y-4 flex-shrink-0">
                <h2 className="text-lg font-semibold">Page Studio</h2>
                <PublishButton />
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
                <div className="space-y-2">
                    {page.sections.map((section, index) => (
                        <div
                            key={section.id}
                            className={`flex items-center justify-between rounded-md border p-2 cursor-pointer hover:bg-gray-50 ${selectedSectionId === section.id ? "border-indigo-500 bg-indigo-50" : "border-gray-200"
                                }`}
                            onClick={() => dispatch(selectSection(section.id))}
                        >
                            <span className="text-sm font-medium capitalize">{section.type}</span>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    dispatch(removeSection(section.id));
                                }}
                                className="text-gray-400 hover:text-red-500"
                                aria-label={`Remove ${section.type} section`}
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-2 gap-2 mt-4">
                    {(Object.keys(sectionSchemas) as SectionType[]).map((type) => (
                        <button
                            key={type}
                            onClick={() => handleAddSection(type)}
                            className="flex items-center justify-center gap-1 rounded border border-dashed border-gray-300 p-2 text-xs font-medium hover:border-gray-400 hover:bg-gray-50 capitalize"
                        >
                            <Plus size={12} /> {type}
                        </button>
                    ))}
                </div>
            </div>

            {selectedSection && (
                <div className="border-t bg-gray-50 p-4 h-1/2 overflow-y-auto flex-shrink-0">
                    <h3 className="mb-4 text-sm font-semibold capitalize">Edit {selectedSection.type}</h3>
                    <div className="space-y-4">
                        {Object.keys(selectedSection.props).map((key) => {
                            const value = selectedSection.props[key];
                            if (typeof value === 'string') {
                                return (
                                    <div key={key}>
                                        <label className="mb-1 block text-xs font-medium text-gray-700 capitalize">{key}</label>
                                        <input
                                            type="text"
                                            value={value}
                                            onChange={(e) => handlePropChange(key, e.target.value)}
                                            className="w-full rounded-md border border-gray-300 p-2 text-sm focus:border-indigo-500 focus:outline-none"
                                        />
                                    </div>
                                );
                            }
                            return null;
                        })}
                    </div>
                </div>
            )}
        </aside>
    );
}

function getDefaultProps(type: SectionType) {
    switch (type) {
        case 'hero':
            return { headline: "New Hero", subheadline: "Subtitle goes here", ctaText: "Click Me", ctaUrl: "#" };
        case 'featureGrid':
            return { title: "Features", features: [] };
        case 'testimonial':
            return { quote: "This is great!", authorArg: "John Doe" };
        case 'cta':
            return { heading: "Call to Action", primaryCtaText: "Sign Up", primaryCtaUrl: "#" };
        default:
            return {};
    }
}
