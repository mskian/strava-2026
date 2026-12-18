export async function loadStats({ signal }) {
  const response = await fetch("./stats.json", { cache: "no-store", signal });
  if (!response.ok) throw Error("Stats unavailable");
  const data = await response.json();
  if (
    typeof data.date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(data.date) ||
    new Date(data.date).toISOString().slice(0, 10) !== data.date
  )
    throw Error("Invalid date");
  const sports = ["cycling", "running"].map((key) => {
    const row = data[key];
    for (const field of ["km", "minutes", "gain", "count"]) {
      const n = row?.[field];
      if (
        !Number.isFinite(n) ||
        n < 0 ||
        n > 1e9 ||
        (field !== "km" && !Number.isInteger(n))
      )
        throw Error("Invalid " + key + " " + field);
    }
    return { ...row, name: key === "cycling" ? "Cycling" : "Running" };
  });
  return {
    sports,
    date: new Date(data.date).toLocaleDateString("en-GB", {
      dateStyle: "long",
      timeZone: "UTC",
    }),
  };
}
