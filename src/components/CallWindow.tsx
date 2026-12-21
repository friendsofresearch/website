import Image from "next/image";
import { MessageSquare, MicOff, MonitorUp, PhoneOff, UserRound, Video } from "lucide-react";

// One tidy call window, re-composed from real sessions. No face from a screenshot is published:
// founders and guest speakers appear through their own headshots, a guest without one is a
// blurred, named tile, and attendees are blurred and unnamed (scripts/blur-sessions.py).

// "seat" is an empty place in an upcoming session, waiting for the reader.
export type Tile = { kind: "headshot" | "guest" | "avatar" | "attendee" | "seat"; src: string; name?: string };
export type Call = {
  layout: "grid" | "spotlight" | "stage";
  stage?: { src: string; alt: string };
  tiles: Tile[];
};

const avatarTones = ["#1f3b5c", "#2b2a45", "#203f3c"];

function TileView({ t, i, big = false }: { t: Tile; i: number; big?: boolean }) {
  return (
    <div className="relative min-h-0 overflow-hidden rounded-[0.7rem] bg-[#1a212d]">
      {t.kind === "seat" ? (
        <div className="absolute inset-1 grid place-items-center rounded-[0.55rem] border border-dashed border-white/20 text-on-night/45">
          <span className="flex flex-col items-center gap-1 text-[0.7rem] sm:text-xs">
            <UserRound aria-hidden className="size-5" />
            Your seat
          </span>
        </div>
      ) : t.kind === "headshot" ? (
        <Image
          src={t.src}
          alt=""
          fill
          sizes={big ? "(min-width: 1024px) 50vw, 90vw" : "(min-width: 1024px) 15vw, 30vw"}
          className="object-cover object-[50%_22%]"
        />
      ) : t.kind === "avatar" ? (
        <div className="absolute inset-0 grid place-items-center" style={{ background: avatarTones[i % avatarTones.length] }}>
          <Image src={t.src} alt="" width={96} height={96} className="size-[38%] rounded-full bg-white object-cover" />
        </div>
      ) : (
        <Image
          src={t.src}
          alt=""
          fill
          sizes={big ? "(min-width: 1024px) 50vw, 90vw" : "(min-width: 1024px) 15vw, 30vw"}
          className="object-cover"
        />
      )}
      {t.name && (
        <span className="absolute bottom-1.5 left-1.5 max-w-[calc(100%-0.75rem)] truncate rounded-md bg-black/50 px-1.5 py-0.5 text-[0.7rem] leading-tight text-white backdrop-blur sm:text-xs">
          {t.name}
        </span>
      )}
    </div>
  );
}

export function CallWindow({
  call,
  title,
  platform,
  compact = false,
}: {
  call: Call;
  title: string;
  platform: string;
  compact?: boolean;
}) {
  const named = call.tiles.filter((t) => t.name).map((t) => t.name);
  const label = `Video call from "${title}" on ${platform}${named.length ? `, with ${named.join(", ")}` : ""}. Other attendees are blurred.`;
  const [first, ...rest] = call.tiles;

  return (
    <div role="img" aria-label={label} className="overflow-hidden rounded-[1.25rem] bg-[#0e1117] p-2 text-on-night shadow-[0_30px_70px_-35px_rgba(5,10,19,0.55)] sm:p-2.5">
      <div className="flex items-center justify-between gap-3 px-1.5 pb-2 pt-0.5 text-xs sm:text-sm">
        <span className="truncate text-on-night/80">{title}</span>
        <span className="flex shrink-0 items-center gap-1.5 text-on-night/50">
          <span className="size-1.5 rounded-full bg-[#e5484d]" /> {platform}
        </span>
      </div>

      {/* Every window has the same 16:10 body, so cards line up whatever the layout. */}
      <div className="aspect-[16/10]">
        {call.layout === "grid" && (
          <div
            className="grid size-full gap-1.5"
            style={{
              gridTemplateColumns: `repeat(${Math.min(4, Math.ceil(Math.sqrt(call.tiles.length * 1.6)))}, minmax(0, 1fr))`,
              gridAutoRows: "minmax(0, 1fr)",
            }}
          >
            {call.tiles.map((t, i) => (
              <TileView key={t.src} t={t} i={i} />
            ))}
          </div>
        )}

        {call.layout === "spotlight" && first && (
          <div className="grid size-full grid-cols-[3fr_1fr] gap-1.5">
            <TileView t={first} i={0} big />
            <div className="grid min-h-0 grid-rows-3 gap-1.5">
              {rest.slice(0, 3).map((t, i) => (
                <TileView key={t.src} t={t} i={i + 1} />
              ))}
            </div>
          </div>
        )}

        {call.layout === "stage" && call.stage && (
          <div className="grid size-full grid-cols-[3fr_1fr] gap-1.5">
            <div className="relative min-h-0 overflow-hidden rounded-[0.7rem] bg-white">
              <Image src={call.stage.src} alt="" fill sizes="(min-width: 1024px) 50vw, 75vw" className="object-contain" />
              <span className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded-md bg-black/55 px-1.5 py-0.5 text-[0.7rem] text-white">
                <MonitorUp className="size-3" /> Presenting
              </span>
            </div>
            <div className="grid min-h-0 grid-rows-3 gap-1.5">
              {call.tiles.slice(0, 3).map((t, i) => (
                <TileView key={t.src} t={t} i={i} />
              ))}
            </div>
          </div>
        )}
      </div>

      {!compact && (
        <div className="mt-2 flex justify-center gap-1.5" aria-hidden>
          {[MicOff, Video, MonitorUp, MessageSquare].map((Icon, i) => (
            <span key={i} className="grid size-8 place-items-center rounded-full bg-white/10">
              <Icon className="size-3.5" />
            </span>
          ))}
          <span className="grid h-8 w-11 place-items-center rounded-full bg-[#e5484d]">
            <PhoneOff className="size-3.5" />
          </span>
        </div>
      )}
    </div>
  );
}
