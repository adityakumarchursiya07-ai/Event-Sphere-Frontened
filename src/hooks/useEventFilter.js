import { useMemo } from "react";
import { useSearchParams } from "react-router";

export function useEventFilter() {
  const [serchParam, setSearchParam] = useSearchParams();
  const ispaidParam = serchParam.get("isPaid");

  const filters = useMemo(() => {
    return {
      format: serchParam.get("format") || "",
      isPaid:
        serchParam.get("isPaid") === "true"
          ? true
          : ispaidParam === "false"
            ? false
            : "",
      category: serchParam.get("category") || "",
      search: serchParam.get("search") || "",
      city: serchParam.get("city") || "All",
      sort: serchParam.get("sort") || "startDate",
      oredr: serchParam.get("order") || "asc",
      startDate : serchParam.get("startDate") || null ,
      endDate : serchParam.get("endDate") || null ,
    };
  }, [serchParam]);
  // function filters() {

  //
  // }

  function updatepram(update) {
    const params = new URLSearchParams(serchParam);
    Object.entries(update).forEach(([key, value]) => {
      if (value !== null && value !== "" && value !== undefined) {
        params.set(key, String(value));
      } else {
        params.delete(key);
      }
    });
    setSearchParam(params);
  }

  function apiQueryString() {
    const params = new URLSearchParams();
    if (filters.format) {
      params.set("format", filters.format);
    }

    if (filters.isPaid !== "") {
      params.set("isPaid", String(filters.isPaid));
    }

    if (filters.category) {
      params.set("category", String(filters.category));
    }

    if (filters.search) {
      params.set("search", String(filters.search));
    }

    if (filters.city !== "All") {
      params.set("city", String(filters.city));
    }
    if (filters.sort) {
      params.set("sort", String(filters.sort));
    }
    if (filters.oredr) {
      params.set("order", String(filters.oredr));
    }
    if (filters.fromDate) {
      params.set("fromDate", String(filters.fromDate));
    }
    if (filters.endDate) {
      params.set("endDate", String(filters.endDate));
    }

    return params.toString();
  }

  const hasActiveFilter = useMemo(() => {
    return Boolean(
      filters.search ||
        filters.category ||
        filters.city !== "All" ||
        filters.isPaid  !== ""||
        filters.oredr !== "asc" ||
        filters.sort !== "startDate"||
      filters.format,
    );
  }, [filters]);

  function resetFilters ( ){
    setSearchParam( new URLSearchParams())
  }
  return {
    apiQueryString,
    updatepram,
    serchParam,
    filters,
    hasActiveFilter,
    resetFilters
  };
}
