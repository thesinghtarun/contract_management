import { useParams } from "react-router-dom";

function FormPage() {
    const { type } = useParams();

    const inputStyle = `
        bg-white rounded-md px-3 py-2
        shadow-md
        focus:outline-none
        focus:ring-2 focus:ring-blue-500
        focus:shadow-xl
        transition
        w-xs
    `;

    const renderFields = () => {
        switch (type) {
            case "job_offer_letter":
                return (
                    <>
                        <input placeholder="Company Name" className={inputStyle} />
                        <input placeholder="Job Title" className={inputStyle} />
                        <input placeholder="Salary" className={inputStyle} />
                    </>
                );

            case "rent_agreement":
                return (
                    <>
                        <input placeholder="Owner Name" className={inputStyle} />
                        <input placeholder="Tenant Name" className={inputStyle} />
                        <input placeholder="Rent Amount" className={inputStyle} />
                    </>
                );

            case "internship_offer_letter":
                return (
                    <>
                        <input placeholder="Company Name" className={inputStyle} />
                        <input placeholder="Internship Duration" className={inputStyle} />
                        <input placeholder="Stipend" className={inputStyle} />
                    </>
                );

            default:
                return <p>No form available</p>;
        }
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-50">

            {/* Elevated card */}
            <div className="bg-white rounded-xl p-6 w-full max-w-2xl flex gap-8 shadow-2xl">

                {/* Form section */}
                <div className="flex-1">
                    <h1 className="text-xl font-bold mb-4">
                        {type.replaceAll("_", " ").toUpperCase()}
                    </h1>

                    <div className="flex flex-col gap-4">
                        {renderFields()}
                    </div>
                </div>

                {/* Download button */}
                <div className="flex items-end">
                    <div
                        className="
                            bg-white font-bold
                            border border-blue-300
                            shadow-lg shadow-blue-200
                            rounded-4xl h-10 w-40
                            flex justify-center items-center
                            text-blue-500 hover:cursor-pointer
                            hover:shadow-xl hover:shadow-blue-500
                            transition
                        "
                    >
                        Download
                    </div>
                </div>

            </div>
        </div>
    );
}

export default FormPage;
