export default function SectionHeading({ number, label, intro }: { number: string; label: string; intro: string }) {
  return (
    <div className="section-heading">
      <p className="section-label"><span>{number}</span> / {label}</p>
      <p className="section-intro">{intro}</p>
    </div>
  );
}
