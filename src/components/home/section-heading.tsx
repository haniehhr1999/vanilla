type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      {eyebrow ? (
        <p className="mb-2 text-sm text-pistachio-dark">{eyebrow}</p>
      ) : null}
      <h2 className="text-2xl font-medium text-chocolate sm:text-3xl">{title}</h2>
      {description ? (
        <p className="mt-3 text-base leading-8 text-chocolate/65">{description}</p>
      ) : null}
    </div>
  );
}
