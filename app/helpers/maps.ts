
export type MapLocation = "Schonbrunn Palace" |
  "Schonbrunn Zoo" |
  "St Stephen's Cathedral" |
  "Naschmarkt" |
  "National Library" |
  "Hotel" |
  "Vienna International Airport" |
  "Manchester Airport" |
  "Grinzing" |
  "Nussberg Hall" |
  "Nussdorf";

export const getGoogleMapsUrl = (location: MapLocation): string =>
  googleMapsUrls[location];

const googleMapsUrls: Record<MapLocation, string> = {
  "Schonbrunn Palace": "https://maps.app.goo.gl/7fz96bhbWKsT48Ni9",
  "Schonbrunn Zoo": "https://maps.app.goo.gl/7ymVaj7a1Hy5mFWw8",
  "St Stephen's Cathedral": "https://maps.app.goo.gl/6ftjcpupj9gbf4Q56",
  "Naschmarkt": "https://maps.app.goo.gl/yS8R3z68ez16qqPs5",
  "National Library": "https://maps.app.goo.gl/8u4g6ZXRmUNEUx1e9",
  "Hotel": "https://maps.app.goo.gl/qM2rgTVesqMzJJf47",
  "Vienna International Airport": "https://maps.app.goo.gl/2RSZz4kc8rdPfKSw7",
  "Manchester Airport": "https://maps.app.goo.gl/YRAFNKAwAmFCpJ2R6",
  "Grinzing": "https://maps.app.goo.gl/QJ7nBEj82xAs95VM8",
  "Nussberg Hall": "https://maps.app.goo.gl/BvsTVXZ96Tf7aGjaA",
  "Nussdorf": "https://maps.app.goo.gl/XTJ7zic5jA8Ntmxh7",
};
