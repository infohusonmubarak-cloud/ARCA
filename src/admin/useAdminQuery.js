import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api";

// Fetches an admin-only endpoint. api.adminGet already handles refreshing
// an expired access token transparently and redirecting to login if the
// session is truly gone, so this just surfaces loading/error state.
export function useAdminQuery(path, deps = []) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setStatus("loading");
    try {
      const result = await api.adminGet(path);
      setData(result);
      setStatus("ready");
    } catch (err) {
      setError(err.message || "Failed to load data.");
      setStatus("error");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, status, error, reload };
}
