
import PageHeader from "../components/layout/PageHeader";

export default function BasicPage({ title, description }) {
    return (
        <div>
            <PageHeader
                title={title}
                description={description}
            />

            <div className="rounded-xl border border-slate-200 bg-white p-8">
                <h2 className="text-lg font-semibold text-slate-800">
                    {title} Overview
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    This section is under development.
                </p>
            </div>
        </div>
    );
}
