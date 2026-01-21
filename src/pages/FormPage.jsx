import { useParams, useNavigate } from "react-router-dom"; // <-- added useNavigate
import contractDetails from "../const/contractDetails.json";
import { useMemo, useState } from "react";
import jsPDF from "jspdf";

function FormPage() {
    const { type } = useParams();
    const navigate = useNavigate(); // <-- added navigate
    const details = contractDetails[type];

    const [formData, setFormData] = useState({});

    const inputStyle = `
        bg-white rounded-md px-3 py-2
        shadow-md
        focus:outline-none
        focus:ring-2 focus:ring-blue-500
        focus:shadow-xl
        transition
        w-full
    `;

    // 🔹 Extract placeholders dynamically from preview string
    const fields = useMemo(() => {
        if (!details) return [];

        const regex = /{{(.*?)}}/g;
        const found = new Set();
        let match;

        while ((match = regex.exec(details.preview)) !== null) {
            found.add(match[1]);
        }

        return Array.from(found);
    }, [details]);

    const handleChange = (key, value) => {
        setFormData(prev => ({
            ...prev,
            [key]: value
        }));
    };

    // ✅ Validation
    const validateForm = () => {
        for (let field of fields) {
            if (!formData[field] || formData[field].trim() === "") {
                alert(`Please fill ${field.replaceAll("_", " ")}`);
                return false;
            }
        }
        return true;
    };

    // 🔹 Replace placeholders with user data
    const generateFinalText = () => {
        let finalText = details.preview;

        Object.keys(formData).forEach(key => {
            finalText = finalText.replaceAll(`{{${key}}}`, formData[key]);
        });

        // Split into lines for PDF
        return finalText.split("\n");
    };

    // 📄 Generate PDF
  const handleDownload = () => {
    if (!validateForm()) return;

    const doc = new jsPDF();

    // Use Times font for better Unicode/symbol support
    doc.setFont("times");

    const finalText = generateFinalText();
    let y = 20;

    // Title
    doc.setFontSize(16);
    doc.text(details.title, 20, y);
    y += 15;

    doc.setFontSize(12);

    finalText.forEach(line => {
        const splitLines = doc.splitTextToSize(line, 170); // 170mm width
        splitLines.forEach(l => {
            doc.text(l, 20, y);
            y += 8;
            if (y > 280) {
                doc.addPage();
                y = 20;
            }
        });
        y += 2; // small gap between paragraphs
    });

    // Save PDF
    doc.save(`${type}.pdf`);

    // ✅ Alert and navigate to home
    alert("Form downloaded successfully!");
    navigate("/"); // redirect to Home page
};


    if (!details) {
        return <p className="p-6">No form available</p>;
    }

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-2xl flex gap-8 shadow-2xl">

                {/* Form Section */}
                <div className="flex-1">
                    <h1 className="text-xl font-bold mb-4">
                        {details.title}
                    </h1>

                    <div className="flex flex-col gap-4">
                        {fields.map(field => (
                            <input
                                key={field}
                                placeholder={field.replaceAll("_", " ").toUpperCase()}
                                className={inputStyle}
                                value={formData[field] || ""}
                                onChange={(e) => handleChange(field, e.target.value)}
                            />
                        ))}
                    </div>
                </div>

                {/* Download Button */}
                <div className="flex items-end">
                    <div
                        onClick={handleDownload}
                        className="
                            bg-white font-bold
                            border border-blue-300
                            shadow-lg shadow-blue-200
                            rounded-full h-10 w-40
                            flex justify-center items-center
                            text-blue-500 hover:cursor-pointer
                            hover:shadow-xl hover:shadow-blue-500
                            transition
                        "
                    >
                        Download PDF
                    </div>
                </div>

            </div>
        </div>
    );
}

export default FormPage;
