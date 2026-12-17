import { useCallback, useEffect, useState } from "react";

export default function useAsync(asyncFn, deps = []) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let ignore = false;
    // resetting loading/error when deps change is intentional here
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoading(true);
    setError("");
    asyncFn()
      .then((result) => !ignore && setData(result))
      .catch((err) => !ignore && setError(err.message || "Something went wrong."))
      .finally(() => !ignore && setIsLoading(false));
    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  return { data, setData, error, isLoading, reload };
}