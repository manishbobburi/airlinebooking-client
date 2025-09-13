function formatHHMM(hours, minutes) {
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}
function getDuration(x, y) {
  const ms = x - y;
  const totalMinutes = Math.floor(ms / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}h:${String(minutes).padStart(2, '0')}m`;
}

function getHHMMTime(timestamp) {
  const hours = timestamp.getHours();
  const minutes = timestamp.getMinutes();
  return formatHHMM(hours, minutes);
}

function formatDate(isoString) {
  const date = new Date(isoString);

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const weekday = weekdays[date.getDay()];
  const day = String(date.getDate()).padStart(2, '0');
  const month = months[date.getMonth()];
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${weekday} ${day} ${month} ${hours}:${minutes}`;
}

export const timeUtils = {
  getDuration,
  getHHMMTime,
  formatDate,
};
