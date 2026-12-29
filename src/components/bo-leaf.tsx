import Svg, { Path } from 'react-native-svg';

/** The Bo leaf mark. Same shape as the app icon and splash image. */
export function BoLeaf({ height, color, vein }: { height: number; color: string; vein?: string }) {
  return (
    <Svg width={(height * 100) / 130} height={height} viewBox="0 0 100 130">
      <Path
        d="M50 25C50 17 53 9 58 4"
        stroke={color}
        strokeWidth={3.4}
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M50 24C44 12 14 10 8 36C3 60 26 82 40 94C46 100 49 110 50 128C51 110 54 100 60 94C74 82 97 60 92 36C86 10 56 12 50 24Z"
        fill={color}
      />
      {vein && (
        <Path
          d="M50 26V112M50 44C40 38 28 34 18 34M50 44C60 38 72 34 82 34M50 62C40 55 28 51 17 52M50 62C60 55 72 51 83 52M50 79C43 73 35 69 27 69M50 79C57 73 65 69 73 69"
          stroke={vein}
          strokeWidth={2}
          strokeLinecap="round"
          fill="none"
        />
      )}
    </Svg>
  );
}
