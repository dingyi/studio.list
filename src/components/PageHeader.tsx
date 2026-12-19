import { Menu, Search, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import AgencySearch, {
  type AgencySearchItem,
} from "@/components/AgencySearch";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Props {
  active?: "discover" | "work" | "fonts" | "about";
  homeSearch?: boolean;
  onSearch?: () => void;
}

export default function PageHeader({
  active,
  homeSearch = false,
  onSearch,
}: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchItems, setSearchItems] = useState<AgencySearchItem[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const openSearch = useCallback(() => {
    if (homeSearch) onSearch?.();
    else setSearchOpen(true);
  }, [homeSearch, onSearch]);

  useEffect(() => {
    setReady(true);
    const showSubmitNotice = () => setSubmitOpen(true);
    const openSearchShortcut = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k")
        return;
      const target = event.target as HTMLElement | null;
      if (
        target?.matches("input, textarea, select") ||
        target?.isContentEditable
      )
        return;
      event.preventDefault();
      openSearch();
    };
    window.addEventListener("studio-submit", showSubmitNotice);
    window.addEventListener("keydown", openSearchShortcut);
    return () => {
      window.removeEventListener("studio-submit", showSubmitNotice);
      window.removeEventListener("keydown", openSearchShortcut);
    };
  }, [openSearch]);

  useEffect(() => {
    if (homeSearch || !searchOpen || searchItems.length) return;
    let ignore = false;
    setSearchLoading(true);
    fetch("/search-index.json")
      .then((response) => {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json() as Promise<AgencySearchItem[]>;
      })
      .then((items) => {
        if (!ignore) setSearchItems(items);
      })
      .catch(() => {
        if (!ignore) setSearchItems([]);
      })
      .finally(() => {
        if (!ignore) setSearchLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [homeSearch, searchItems.length, searchOpen]);

  return (
    <>
      <header className="site-header" data-header-ready={ready}>
        <nav className="site-nav" aria-label="Primary navigation">
          <div className="nav-left">
            <a className="wordmark" href="/" aria-label="studio.list home">
              studio.list
            </a>
            <div className="desktop-nav">
              <a
                className={active === "discover" ? "is-active" : ""}
                href="/"
                aria-current={active === "discover" ? "page" : undefined}
              >
                Discover
              </a>
              <a
                className={active === "work" ? "is-active" : ""}
                href="/work/"
                aria-current={active === "work" ? "page" : undefined}
              >
                Work
              </a>
              <a
                className={active === "fonts" ? "is-active" : ""}
                href="/free-fonts/"
                aria-current={active === "fonts" ? "page" : undefined}
              >
                Free Fonts
              </a>
              <a
                className={active === "about" ? "is-active" : ""}
                href="/about/"
                aria-current={active === "about" ? "page" : undefined}
              >
                About
              </a>
            </div>
          </div>
          <Button
            variant="quiet"
            size="search"
            className="w-64"
            type="button"
            onClick={openSearch}
          >
            <Search
              aria-hidden="true"
              className="size-3.75"
              strokeWidth={1.8}
            />
            <span className="truncate max-compact:hidden">Search agencies</span>
            <kbd
              className="flex items-center gap-0.5 font-sans text-2xs text-control-faint max-compact:hidden"
              aria-hidden="true"
            >
              <span>⌘</span>K
            </kbd>
          </Button>
          <div className="nav-right">
            <Button
              variant="solid"
              size="nav"
              type="button"
              onClick={() => setSubmitOpen(true)}
            >
              Submit
            </Button>
            <Button
              variant="quiet"
              size="icon-control"
              className="hidden max-compact:grid max-compact:place-items-center"
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? (
                <X className="size-4.25 text-control-ink" />
              ) : (
                <Menu className="size-4.25 text-control-ink" />
              )}
            </Button>
          </div>
          {mobileOpen && (
            <nav className="mobile-nav" aria-label="Mobile navigation">
              <a
                className={active === "discover" ? "is-active" : ""}
                href="/"
                aria-current={active === "discover" ? "page" : undefined}
              >
                Discover
              </a>
              <a
                className={active === "work" ? "is-active" : ""}
                href="/work/"
                aria-current={active === "work" ? "page" : undefined}
              >
                Work
              </a>
              <a
                className={active === "fonts" ? "is-active" : ""}
                href="/free-fonts/"
                aria-current={active === "fonts" ? "page" : undefined}
              >
                Free Fonts
              </a>
              <a
                className={active === "about" ? "is-active" : ""}
                href="/about/"
                aria-current={active === "about" ? "page" : undefined}
              >
                About
              </a>
              <Button
                variant="menu"
                size="menu"
                type="button"
                onClick={() => setSubmitOpen(true)}
              >
                Submit
              </Button>
            </nav>
          )}
        </nav>
      </header>
      <Dialog open={submitOpen} onOpenChange={setSubmitOpen}>
        <DialogContent variant="notice">
          <DialogHeader>
            <DialogTitle variant="notice">
              Submissions are opening soon.
            </DialogTitle>
            <DialogDescription variant="notice">
              We are preparing a careful review process for independent design
              agencies. Check back soon.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      {!homeSearch && (
        <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
          <DialogContent variant="search" showCloseButton={false}>
            <DialogTitle className="sr-only">Search agencies</DialogTitle>
            <AgencySearch
              items={searchItems}
              value={searchQuery}
              onValueChange={setSearchQuery}
              onClose={() => setSearchOpen(false)}
              loading={searchLoading}
            />
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
