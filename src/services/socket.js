import io from 'socket.io-client';

// Replace with actual backend if diverse from API base
const SOCKET_URL = 'https://hiring-dev.internal.kloudspot.com';

export const socket = io(SOCKET_URL, {
    transports: ['websocket'],
    autoConnect: true,
});

export const subscribeToOccupancy = (cb) => {
    socket.on('live_occupancy', cb);
};

export const subscribeToAlerts = (cb) => {
    socket.on('alert_event', cb);
};

export const disconnectSocket = () => {
    if (socket.connected) socket.disconnect();
};
