import { story } from "@/content/profile";
import { scenes } from "./story-scenes";
import { StoryTrack } from "./story-track";

export function Story() {
  return (
    <StoryTrack chapters={story.length}>
      {story.map(({ date, title, text, scene }) => {
        const Scene = scenes[scene];
        return (
          <li key={scene} className="story-chapter">
            <Scene />
            <div className="story-text mt-6">
              <p className="font-serif text-2xl text-accent italic">{date}</p>
              <h3 className="mt-2 font-serif text-4xl leading-[1.05] tracking-tight text-balance text-foreground sm:text-5xl">
                {title}
              </h3>
              <p className="mt-4 max-w-md leading-relaxed text-pretty text-muted">{text}</p>
            </div>
          </li>
        );
      })}
    </StoryTrack>
  );
}
