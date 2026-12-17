import { useEffect } from "react";
import { brandName } from "../constants";

// title === null: leave document.title alone (the page sets it itself)
export default function useDocumentTitle(title) {
  useEffect(() => {
    if (title === null) return;
    document.title = title ? `${title} | ${brandName}` : brandName;
  }, [title]);
}
