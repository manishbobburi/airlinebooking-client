function formatHHMM(hours, minutes) {
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}
function getDuration(x, y) {
  const ms = x - y;
  const totalMinutes = Math.floor(ms / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}h:${String(minutes).padStart(2, '0')}m`;
};

function getHHMMTime(timestamp) {
  const hours = timestamp.getHours();
  const minutes = timestamp.getMinutes();
  return formatHHMM(hours, minutes);
}

export const timeUtils = {
  getDuration,
  getHHMMTime,
};
