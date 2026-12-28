/** Turns from Booting to Accepted once the connector's last pin has lit. */
export function BootStatus() {
  return (
    <p className="inline-flex h-10 items-center gap-3 overflow-hidden rounded-full border border-line bg-panel px-4 font-mono text-sm">
      <span className="text-muted">BootNotification</span>
      <span className="grid *:[grid-area:1/1]">
        <span aria-hidden="true" className="boot-wait text-pending">
          Booting…
        </span>
        <span className="boot-done text-charge-ink">Accepted</span>
      </span>
    </p>
  );
}
