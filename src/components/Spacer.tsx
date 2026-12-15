import React from 'react';
import { View } from 'react-native';

//defines props for spacers
interface SpacerProps {
    size?: number;
    horizontal?: boolean;
}

export default function Spacer({ size = 8, horizontal = false }: SpacerProps) {
    // Adds consistent vertical or horizontal empty space between UI elements.
    return (
        <View
            style={{
                width: horizontal ? size : 'auto',
                height: !horizontal ? size : 'auto',
            }}
        />
    );
}
