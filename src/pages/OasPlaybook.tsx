import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { frameHash, OAS_PLAYBOOK_PATH } from "@/lib/privateRoutes";

type State = "loading" | "ready" | "signed-out" | "no-access" | "error";

const FUNCTION_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/oas-playbook`;
const SIGN_IN_PATH = `/auth?returnTo=${encodeURIComponent(OAS_PLAYBOOK_PATH)}`;

const OasPlaybook = () => {
  const navigate = useNavigate();
  const [state, setState] = useState<State>("loading");
  const [src, setSrc] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const revoke = () => {
      if (urlRef.current) {
        URL.revokeObjectURL(urlRef.current);
        urlRef.current = null;
      }
    };

    const load = async () => {
      setState("loading");
      try {
        // getSession waits for the client to finish reading a sign-in return,
        // so coming back from Google does not bounce to sign-in again.
        const { data } = await supabase.auth.getSession();
        const token = data.session?.access_token;
        if (cancelled) return;
        if (!token) {
          navigate(SIGN_IN_PATH, { replace: true });
          return;
        }

        const res = await fetch(FUNCTION_URL, {
          method: "POST",
          cache: "no-store",
          headers: {
            Authorization: `Bearer ${token}`,
            apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          },
        });
        if (cancelled) return;

        if (res.status === 401) {
          setState("signed-out");
          return;
        }
        if (res.status === 403) {
          setState("no-access");
          return;
        }
        if (!res.ok) {
          setState("error");
          return;
        }

        const bytes = await res.arrayBuffer();
        if (cancelled) return;
        revoke();
        const url = URL.createObjectURL(new Blob([bytes], { type: "text/html" }));
        urlRef.current = url;
        // Old links carry the tab name after "#"; hand it to the document.
        setSrc(url + frameHash(window.location.hash));
        setState("ready");
      } catch {
        if (!cancelled) setState("error");
      }
    };

    load();
    window.addEventListener("pagehide", revoke);
    return () => {
      cancelled = true;
      window.removeEventListener("pagehide", revoke);
      revoke();
    };
  }, [navigate, attempt]);

  // index.html ships a static robots tag that allows indexing. Helmet adds a
  // second tag and cannot replace that one, so set it here and restore it on exit.
  useEffect(() => {
    const tag = document.querySelector<HTMLMetaElement>('meta[name="robots"]:not([data-react-helmet])');
    if (!tag) return;
    const previous = tag.content;
    tag.content = "noindex, nofollow, noarchive";
    return () => {
      tag.content = previous;
    };
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate(SIGN_IN_PATH, { replace: true });
  };

  return (
    <>
      <Helmet>
        <title>Private document</title>
        <meta name="robots" content="noindex, nofollow, noarchive" />
      </Helmet>
      <div className="fixed inset-0 overflow-hidden bg-background text-foreground">
        {state === "ready" && src ? (
          <iframe
            title="OAS playbook"
            src={src}
            sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-modals"
            referrerPolicy="no-referrer"
            className="block h-full w-full border-0 bg-background"
          />
        ) : (
          <main className="flex h-full w-full items-center justify-center p-6">
            <div className="max-w-sm space-y-4 text-center" role="status" aria-live="polite">
              {state === "loading" && <p className="text-muted-foreground">Loading</p>}
              {state === "signed-out" && (
                <>
                  <p>Sign in to continue.</p>
                  <Button onClick={() => navigate(SIGN_IN_PATH, { replace: true })}>Sign in</Button>
                </>
              )}
              {state === "no-access" && (
                <>
                  <p>This account does not have access.</p>
                  <Button variant="outline" onClick={signOut}>
                    Sign out and use another account
                  </Button>
                </>
              )}
              {state === "error" && (
                <>
                  <p>Something went wrong. Try again.</p>
                  <Button variant="outline" onClick={() => setAttempt((n) => n + 1)}>
                    Try again
                  </Button>
                </>
              )}
            </div>
          </main>
        )}
      </div>
    </>
  );
};

export default OasPlaybook;
