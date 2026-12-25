import PageHero from "../../components/PageHero.jsx";
import CodeBlock from "../../components/CodeBlock.jsx";
export default function Interactive() {
  return (
    <>
      <PageHero
        eyebrow="INTERACTIVE MODE"
        title="Use ytsearch --watch for a guided CLI flow."
        description="Interactive watch mode combines guided searches with channel metadata, About details, video and playlist browsing, and live search settings."
        crumbs={[
          { label: "Docs", to: "/docs/" },
          { label: "Interactive mode", to: "/docs/interactive-mode/" },
        ]}
      />
      <CodeBlock>ytsearch --watch</CodeBlock>
      <CodeBlock>ytsearch -w</CodeBlock>
      <h2>Main menu</h2>
      <p>
        Video, channel, playlist, movie, live, details, playlist-videos, any,
        settings, and exit are available in the interactive menu. Navigate
        choices with the arrow keys and repeat searches without restarting the
        CLI.
      </p>
      <h2>Browse a channel</h2>
      <p>
        Interactive mode supports channel metadata and About information, plus
        browsing a channel&apos;s videos and playlists. Identify a channel with
        its ID, <code>@handle</code>, custom URL, or full YouTube channel URL.
      </p>
      <h2>Search settings</h2>
      <p>
        Interactive search supports default, compact, online, detailed, and JSON
        output choices, result preferences, language, and region settings.
      </p>
      <p>Ctrl+C exits the interactive flow.</p>
    </>
  );
}
