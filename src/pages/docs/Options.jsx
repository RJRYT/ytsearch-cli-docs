import PageHero from "../../components/PageHero.jsx";
import { globalOptions } from "../../data/commands.js";
export default function Options() {
  return (
    <>
      <PageHero
        eyebrow="OPTIONS"
        title="Control YTSearch CLI with global flags."
        description="Reference search, localization, pagination, output, and interactive flags supported by YTSearch CLI v1.2.5."
        crumbs={[
          { label: "Docs", to: "/docs/" },
          { label: "Options", to: "/docs/options/" },
        ]}
      />
      <div className="table">
        {globalOptions.map((o) => (
          <div key={o.name}>
            <div>
              {o.short && (
                <>
                  <code>{o.short}</code>{" "}
                </>
              )}
              <code>{o.name}</code>
              {o.aliases?.map((alias) => (
                <span key={alias}>
                  , <code>{alias}</code>
                </span>
              ))}
              {o.value && (
                <>
                  {" "}
                  <code>{o.value}</code>
                </>
              )}
            </div>
            <span>
              {o.description}. Default: <code>{o.default}</code>
              {o.values && (
                <>
                  . Values: <code>{o.values.join(", ")}</code>
                </>
              )}
            </span>
          </div>
        ))}
      </div>
      <p>
        Interactive search has an additional <code>json</code> choice in its
        mode selector; normal <code>--mode</code> accepts default, compact,
        online, and detailed.
      </p>
      <p>
        Pagination flags apply to search commands and playlist commands. Use
        only one of <code>--all</code>, <code>--pages</code>, or{" "}
        <code>--page</code> per command. By default, commands fetch the first
        page without prompting. <code>--all</code> and <code>--pages</code>{" "}
        also work with <code>--json</code> and return an array of page results.
      </p>
      <p>
        Language and region flags apply to supported search, playlist, and
        channel requests; video details do not accept locale options.
      </p>
    </>
  );
}
