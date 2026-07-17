export default function FeatureCard({ title, desc }) {
  return (
    <div className="bg-slate-800 hover:bg-slate-700 transition duration-300 rounded-2xl p-8 shadow-xl">

      <h3 className="text-2xl font-bold mb-4">
        {title}
      </h3>

      <p className="text-gray-300 leading-8">
        {desc}
      </p>

    </div>
  );
}