// Left-aligned section title with an optional action on the right.
const SectionHeader = ({ title, description, action, id }) => (
  <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
    <div className="max-w-2xl">
      <h2 id={id} className="font-display text-3xl leading-none md:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-[17px] leading-relaxed text-slate">{description}</p>
      )}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

export default SectionHeader;
