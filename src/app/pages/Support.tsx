import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { site } from "../content/site";
import { Btn } from "../components/Btn";
import { FaqAccordion } from "../components/FaqAccordion";
import { DownloadBanner } from "../components/DownloadBanner";
import { Split } from "../components/Split";

export default function Support() {
  const [query, setQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("All");

  const groups = useMemo(() => ["All", ...Array.from(new Set(site.faq.map((i) => i.group)))], []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return site.faq.filter((item) => {
      const matchGroup = selectedGroup === "All" || item.group === selectedGroup;
      const matchQuery =
        !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      return matchGroup && matchQuery;
    });
  }, [query, selectedGroup]);

  const visibleGroups = useMemo(() => {
    const set = Array.from(new Set(filtered.map((item) => item.group)));
    return set;
  }, [filtered]);

  return (
    <>
      <section className="page-head">
        <div className="page-head__inner">
          <Split text="Support & FAQ" as="h1" className="page-h1" />
          <p className="page-lead">
            Answers to common questions about messages, facility review, contacts, and your release
            countdown.
          </p>
        </div>
      </section>

      <section className="support-groups-sec" aria-label="Help topics">
        <div className="container">
          <div className="support-toolbar">
            <label className="support-search">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Help"
                aria-label="Search Help"
              />
            </label>

            <div className="support-filters" role="group" aria-label="Filter by topic">
              {groups.map((group) => (
                <button
                  key={group}
                  type="button"
                  className={`app-tab ${selectedGroup === group ? "is-active" : ""}`}
                  onClick={() => setSelectedGroup(group)}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>

          {visibleGroups.length > 0 ? (
            <div className="support-groups">
              {visibleGroups.map((group) => (
                <div key={group} className="support-group-row">
                  <div className="support-group-label">
                    <h2>{group}</h2>
                  </div>
                  <div className="support-group-list">
                    <FaqAccordion items={filtered.filter((item) => item.group === group)} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="support-empty">
              <p>
                No matching answers for “{query}”. Email{" "}
                <a className="inline-email" href={`mailto:${site.email}`}>
                  {site.email}
                </a>{" "}
                for direct support.
              </p>
            </div>
          )}

          <div className="support-help-band">
            <div className="support-help-copy">
              <h2>Need help with something else?</h2>
              <p>
                Send an email to{" "}
                <a className="inline-email" href={`mailto:${site.email}`}>
                  {site.email}
                </a>{" "}
                or open the Contact page to compose a message.
              </p>
            </div>
            <div className="support-help-cta">
              <Btn label="Contact support" to="/contact" variant="dark" />
            </div>
          </div>
        </div>
      </section>

      <DownloadBanner />
    </>
  );
}
