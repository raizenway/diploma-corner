import Image from "next/image";
import { RoleTag } from "./role-tag";

/**
 * Speaker/narasumber card, matching the `Speaker` component in
 * UIUX/draft_v1.pen: ringed circular photo with a Role Tag overlay,
 * name and title below.
 */
export interface SpeakerProps {
  photo: string;
  name: string;
  title: string;
  role: string;
}

export function Speaker({ photo, name, title, role }: SpeakerProps) {
  return (
    <div className="flex w-[280px] flex-col items-center gap-4">
      <div className="relative size-[240px]">
        <div className="size-full overflow-hidden rounded-full ring-[10px] ring-primary ring-inset">
          <Image
            src={photo}
            alt={name}
            width={240}
            height={240}
            className="size-full object-cover grayscale"
          />
        </div>
        <RoleTag label={role} className="absolute -bottom-2 -left-6 text-sm" />
      </div>
      <div className="flex flex-col items-center gap-0.5 text-center">
        <p className="font-body text-[22px] font-bold italic text-ink">
          {name}
        </p>
        <p className="font-body text-lg font-semibold italic text-primary">
          {title}
        </p>
      </div>
    </div>
  );
}
