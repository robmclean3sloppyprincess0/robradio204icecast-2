// Rob Radio 204 — station configuration.
// Point these at your AzuraCast VPS (the same server BUTT encodes to).
export const STATION = {
    name: 'Rob Radio 204',
    tagline: 'Live from the Peg — Winnipeg independent radio, around the clock.',
    // Direct listen URL from AzuraCast (Station > Streams > Public URL)
    streamUrl: 'https://radio.liverobradio204antmedia.com/listen/rob_radio_204/robradio204',
    mountPoint: '/radio.mp3',
    streamFormat: '192 kbps MP3',
    // AzuraCast public "now playing" JSON endpoint
    nowPlayingUrl: 'https://radio.liverobradio204antmedia.com/api/nowplaying/rob_radio_204',
    email: 'robmclean1@hotmail.com',
    phone: '204-792-0415',
    city: 'Winnipeg, MB',
    slogan: 'Live from the Peg',
};

// Station badge — glowing guitar / amp logo
export const LOGO = '/rob_radio_live_from_peg_cutout.png';

// Canadian Museum for Human Rights / Winnipeg skyline at dusk
export const WINNIPEG_SKYLINE = '/winnipeg1.jpg';
