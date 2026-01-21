import { useParams, useNavigate } from "react-router-dom";
import contractDetails from "../const/contractDetails.json"

function DetailsPage() {
    const { type } = useParams();
    const navigate = useNavigate();

    const details = contractDetails[type];

    if (!details) {
        return <p className="p-6">No details available</p>;
    }

    return (
        <div className="p-6 flex min-h-screen">

            {/* Left section */}
            <div className="max-w-xl">
                <h1 className="text-2xl font-bold mb-2">
                    {details.title}
                </h1>

                <p className="text-gray-600 mb-4">
                    {details.longDescription}
                </p>

                <h2 className="font-semibold mb-2">Includes:</h2>
                <ul className="list-disc pl-5 space-y-1 text-gray-700">
                    {details.sections.map((section, index) => (
                        <li key={index}>{section}</li>
                    ))}
                </ul>
            </div>

            {/* Next button */}
            <div className="ml-auto mt-auto">
                <div
                    onClick={() => navigate(`/form/${type}`)}
                    className="
                        border-blue-300 font-bold shadow-blue-300
                        border-2 rounded-4xl h-10 w-40
                        flex justify-center items-center
                        text-blue-300 hover:cursor-pointer
                        hover:border-blue-600 hover:text-blue-600
                        hover:shadow-xl hover:shadow-blue-600
                        transition
                    "
                >
                    NEXT
                </div>
            </div>

        </div>
    );
}

export default DetailsPage;
