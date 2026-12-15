import { useCallback, useEffect, useState } from "react";

// asyncFn یک تابع بدون آرگومان است که Promise برمی‌گرداند؛ deps مثل useEffect
export default function useAsync(asyncFn, deps = []) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let ignore = false;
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