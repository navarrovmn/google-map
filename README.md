# How to Use

1. Retrieve your timeline data by going into (mobile) Google Maps > Your timeline > Three dots > Location & privacy settings > Export timeline data;
2. Save that as "Timeline.json" in this repository;
3. On the timeline.mjs script, make sure to update the dates you want to filter out for;
4. Run `node timeline.mjs > timeline.kml` to generate a KML file;
5. With that file, go to `My Maps` on Google and create a map and import the KML file;

This code was based on this article: https://mikhailmelnik.medium.com/google-maps-multi-day-timeline-e6a63e26fbc9
