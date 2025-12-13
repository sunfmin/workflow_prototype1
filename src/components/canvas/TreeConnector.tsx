interface TreeConnectorProps {
  isFirst?: boolean;
}

export function TreeConnector({ isFirst = false }: TreeConnectorProps) {
  if (isFirst) {
    return null;
  }

  return (
    <>
      <div className="absolute left-8 top-6 w-12 connector-h z-0"></div>
      <div className="absolute left-8 top-6 w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-600 ring-4 ring-[#f7f7f7] dark:ring-[#141414] z-10"></div>
    </>
  );
}
