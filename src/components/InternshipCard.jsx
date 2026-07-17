import google from "../assets/logos/google.png";
import microsoft from "../assets/logos/microsoft.png";
import amazon from "../assets/logos/amazon.png";
import adobe from "../assets/logos/adobe.png";
import oracle from "../assets/logos/oracle.png";
import ibm from "../assets/logos/ibm.jpeg";
import infosys from "../assets/logos/infosys.png";
import tcs from "../assets/logos/tcs.jpeg";
import accenture from "../assets/logos/accenture.png";
import zoho from "../assets/logos/zoho.png";

const logos = {
  Google: google,
  Microsoft: microsoft,
  Amazon: amazon,
  Adobe: adobe,
  Oracle: oracle,
  IBM: ibm,
  Infosys: infosys,
  TCS: tcs,
  Accenture: accenture,
  Zoho: zoho,
};

export default function InternshipCard({
  job,
  onDelete,
  role,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">

      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">
            {job.company}
          </h2>

          <p className="text-blue-600 font-semibold">
            {job.role}
          </p>
        </div>

        <img
          src={logos[job.company] || google}
          alt={job.company}
          className="w-14 h-14 object-contain rounded-lg"
        />
      </div>

      <div className="mt-4 space-y-2 text-gray-700">
        <p>📍 {job.location}</p>
        <p>💰 {job.stipend}</p>
        <p>💻 {job.internship_type}</p>
        <p>{job.description}</p>

        {job.deadline && (
          <p className="text-red-500">
            ⏰ Apply Before: {job.deadline}
          </p>
        )}
      </div>

      <div className="flex gap-3 mt-6">

        <a
          href={job.apply_link}
          target="_blank"
          rel="noreferrer"
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-lg"
        >
          Apply Now
        </a>

        {role === "faculty" && onDelete && (
          <button
            onClick={() => onDelete(job.id)}
            className="bg-red-600 hover:bg-red-700 text-white px-4 rounded-lg"
          >
            Delete
          </button>
        )}

      </div>

    </div>
  );
}