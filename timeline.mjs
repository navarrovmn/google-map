function convertTimelineToKML(data, start, end) {
  const placemarks = data
    .filter(item => item.hasOwnProperty("timelinePath"))
    .filter(item => !start || item.startTime > start)
    .filter(item => !end || item.endTime < end)
    .map((item, index) => {
      const { timelinePath } = item;
      const coordinates = timelinePath
        .map(({ point }) => {
          const coords = point.replace('geo:', '').split(',');
          const [lat, long] = coords.map(coord => coord.trim());
          return `${long},${lat}`.replaceAll("°", "");
        })
        .join(" ");
      return `
    <Placemark>
      <name>${index + 1}</name>
      <styleUrl>#lineStyle</styleUrl>
      <LineString>
        <tessellate>1</tessellate>
        <coordinates>
          ${coordinates}
        </coordinates>
      </LineString>
    </Placemark>`;
    });
  return `
    <?xml version="1.0" encoding="UTF-8"?>
      <kml xmlns="http://www.opengis.net/kml/2.2">
      <Document>
        <Style id="lineStyle">
          <LineStyle>
            <color>ffd18802</color>
            <width>4</width>
          </LineStyle>
        </Style>
        ${placemarks.join("")}
      </Document>
    </kml>`;
}

const { default: data } = await import('./Timeline.json', {
  with: { type: 'json' }
});

const kmlOutput = convertTimelineToKML(data, "2025-09-06", "2025-09-15");
console.log(kmlOutput);