/** The crown of a party in government, drawn about its own centre and 19 units wide. Takes the fill of what holds it. */
export function CrownShape() {
  return (
    <>
      <path d="M-7 6H7V4.1H-7ZM-7 2.9L-8.2 -2.9L-3.9 -0.1L0 -5.5L3.9 -0.1L8.2 -2.9L7 2.9Z" />
      <circle cx={-8.2} cy={-3.9} r={1.5} />
      <circle cy={-6.5} r={1.5} />
      <circle cx={8.2} cy={-3.9} r={1.5} />
    </>
  );
}

/** The same crown, sized to the text beside it. */
export function Crown() {
  return <svg className="crown" viewBox="-10 -8 20 14" aria-hidden="true"><CrownShape /></svg>;
}
