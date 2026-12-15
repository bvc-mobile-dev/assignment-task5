import { EdgePadding, LatLng, Region } from 'react-native-maps';

// Defines the default map center and zoom for the Calgary-area event map.
export const DEFAULT_POSITION: LatLng = {
    latitude: 51.03,
    longitude: -114.093,
};
//default zoom and delta
export const DEFAULT_DELTA = { latitudeDelta: 0.008, longitudeDelta: 0.008 };

export const DEFAULT_REGION: Region = {
    ...DEFAULT_POSITION,
    ...DEFAULT_DELTA,
};
//padding for map edge
export const EDGE_PADDING: EdgePadding = {
    top: 64,
    right: 16,
    bottom: 104,
    left: 16,
};
