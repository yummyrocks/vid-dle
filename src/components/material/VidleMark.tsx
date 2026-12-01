import { PlayIcon } from "@phosphor-icons/react";

export default function VidleMark({
  className = "size-12 rounded-2xl",
  iconSize = 24,
}: {
  className?: string;
  iconSize?: number;
}) {
  return (
    <span className={`grid shrink-0 place-items-center bg-primary ${className}`}>
      <PlayIcon size={iconSize} weight="fill" className="text-white" />
    </span>
  );
}
