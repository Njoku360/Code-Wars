// https://www.codewars.com/kata/55cb632c1a5d7b3ad0000145
// kata: Human Readable Duration Format
// My solution:
function formatDuration (seconds) {
  // Complete this function
  if (seconds === 0) return "now"
  
  const units = [
    { name: "year", secs: 31536000 },
    { name: "day", secs: 86400 },
    { name: "hour", secs: 3600 },
    { name: "minute", secs: 60 },
    { name: "second", secs: 1 }
  ]
  
  const parts = []
  
  for (const { name, secs } of units) {
    const count = Math.floor(seconds / secs)
    if (count > 0) {
      parts.push(`${count} ${name}${count > 1 ? "s" : ""}`)
      seconds %= secs
    }
  }
  
  if (parts.length === 1) return parts[0]
  
  const last = parts.pop()
  return `${parts.join(", ")} and ${last}`
}