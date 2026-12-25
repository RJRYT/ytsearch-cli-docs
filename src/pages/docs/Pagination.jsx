import PageHero from "../../components/PageHero.jsx";
import CodeBlock from "../../components/CodeBlock.jsx";
export default function Pagination() {
  return (
    <>
      <PageHero
        eyebrow="PAGINATION"
        title="Load more YouTube search and playlist results."
        description="Fetch every available page, a bounded number of pages, or one specific page from search and playlist commands without interactive prompts."
        crumbs={[
          { label: "Docs", to: "/docs/" },
          { label: "Pagination", to: "/docs/pagination/" },
        ]}
      />
      <h2>Search pagination</h2>
      <CodeBlock>ytsearch video "react" --pages 3</CodeBlock>
      <p>
        Search commands return the first page by default and do not prompt to
        continue. <code>--pages &lt;n&gt;</code> fetches up to{" "}
        <code>n</code> pages beginning with page 1. Use{" "}
        <code>--page &lt;n&gt;</code> to fetch only a specific page, or{" "}
        <code>--all</code> to fetch every available page.
      </p>
      <h2>Playlist pagination</h2>
      <CodeBlock>
        ytsearch playlist-videos PL4QNnZJr8sRPEJPqe7jZnsLPTBu1E3nIY --page 2
      </CodeBlock>
      <p>
        Playlist commands use the same flags. The <code>--all</code>,{" "}
        <code>--pages</code>, and <code>--page</code> options are mutually
        exclusive. The <code>playlist-videos</code> command has a default
        per-page limit of 50.
      </p>
      <h2>JSON output</h2>
      <CodeBlock>ytsearch search "lofi hip hop" --all --json</CodeBlock>
      <p>
        Pagination works with <code>--json</code>. <code>--all</code> and{" "}
        <code>--pages</code> return an array containing the page results; use{" "}
        <code>--page</code> to select a single page.
      </p>
    </>
  );
}
