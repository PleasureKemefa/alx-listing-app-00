interface PillProps {
  label: string;
}

const Pill: React.FC<PillProps> = ({ label }) => {
  return (
    <button className="px-4 py-2 rounded-full border text-sm hover:bg-black hover:text-white transition">
      {label}
    </button>
  );
};

export default Pill;

const filters = ["Top Villa", "Self Checkin", "Pet Friendly", "Luxury"];

<div className="flex gap-3 flex-wrap my-6">
  {filters.map(filter => (
    <Pill key={filter} label={filter} />
  ))}
</div>
