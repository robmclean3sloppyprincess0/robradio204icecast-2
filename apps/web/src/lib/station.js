// Rob Radio 204 — station configuration.
// Point these at your AzuraCast VPS (the same server BUTT encodes to).
export const STATION = {
    name: 'Rob Radio 204',
    tagline: 'Live from the Peg — Winnipeg independent radio, around the clock.',
    // Direct listen URL from AzuraCast (Station > Streams > Public URL)
    streamUrl: 'https://liverobradio204antmedia.com:10443/listen/rob_radio_204/robradio204',
    mountPoint: '/radio.mp3',
    streamFormat: '192 kbps MP3',
    // AzuraCast public "now playing" JSON endpoint
    nowPlayingUrl: 'http://93.127.216.35/api/nowplaying/rob_radio_204',
    email: 'robmclean1@hotmail.com',
    phone: '204-792-0415',
    city: 'Winnipeg, MB',
    slogan: 'Live from the Peg',
};

// Station badge — glowing guitar / amp logo
export const LOGO =
    'https://horizons-cdn.hostinger.com/a90254cb-5644-4977-8bc9-eb530f23f9f6/abbd74c00768d42535fcaac068040d55d.png';

// Canadian Museum for Human Rights / Winnipeg skyline at dusk
export const WINNIPEG_SKYLINE =
    'https://horizons-cdn.hostinger.com/a90254cb-5644-4977-8bc9-eb530f23f9f6/167b32efb085b2bce97a5ac71582e5deb4.jpg';
