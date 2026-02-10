export function UnsupportedSection({ type, error }: { type: string; error?: string }) {
    return (
        <div className="border-2 border-dashed border-red-300 bg-red-50 p-8 text-center">
            <h3 className="text-lg font-semibold text-red-800">Unsupported Section: {type}</h3>
            {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
        </div>
    );
}
