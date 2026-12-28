import moment from "moment";
import { options } from "../assets/options";

export const jobTypeLabel = (value) =>
  options.find((option) => option.value === value)?.label || value;

export const postedOn = (date) => moment(date).format("D MMM YYYY");

// Lists are typed as "React, CSS" and older entries were saved with stray spaces
export const cleanList = (list) =>
  (Array.isArray(list) ? list : String(list || "").split(","))
    .map((item) => item.trim())
    .filter(Boolean);

// People often type "github.com/name", which a browser would treat as a page on this site
export const externalLink = (link) => {
  const url = (link || "").trim();
  if (!url) return "";
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
};
