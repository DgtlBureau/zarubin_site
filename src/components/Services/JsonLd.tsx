/** Renders each schema object as its own JSON-LD script tag. */
export const JsonLd = ({ schemas }: { schemas: object[] }) => (
  <>
    {schemas.map((schema, idx) => (
      <script
        key={idx}
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    ))}
  </>
);
