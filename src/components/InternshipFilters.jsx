export default function InternshipFilters({
  search,
  setSearch,
  company,
  setCompany,
  type,
  setType,
}) {
  return (
    <div className="grid md:grid-cols-3 gap-4 mb-8">

      <input
        type="text"
        placeholder="🔍 Search company or role..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border rounded-xl p-3"
      />

      <select
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        className="border rounded-xl p-3"
      >
        <option value="">All Companies</option>
        <option>Google</option>
        <option>Microsoft</option>
        <option>Amazon</option>
        <option>Adobe</option>
        <option>Oracle</option>
        <option>IBM</option>
        <option>Infosys</option>
        <option>TCS</option>
        <option>Accenture</option>
        <option>Zoho</option>
      </select>

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border rounded-xl p-3"
      >
        <option value="">All Types</option>
        <option>Remote</option>
        <option>Hybrid</option>
        <option>Onsite</option>
      </select>

    </div>
  );
}