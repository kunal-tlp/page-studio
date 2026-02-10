export default function SignupPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50">
            <h1 className="text-3xl font-bold">Sign Up</h1>
            <p className="text-gray-600">This is a demo route linked from the landing page.</p>
            <a href="/studio/demo-page" className="text-indigo-600 hover:underline">
                Back to Studio
            </a>
        </div>
    );
}
