// Modified in 2026-2027 for Concurrent (@chof64/concurrent)
import { useMemo } from "react";
import { Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { withUnistyles } from "react-native-unistyles";
import type { Theme } from "@/styles/theme";

const foregroundColorMapping = (theme: Theme) => ({
  color: theme.colors.foreground,
});

export interface PaseoLogoProps {
  size?: number;
  color?: string;
  /** Crops the canvas to the drawn mark, so `size` is what the eye sees and margins are real. */
  cropped?: boolean;
}

export interface PaseoLockupProps {
  height?: number;
  color?: string;
}

// Canonical Concurrent 3x3 mark, 700x700 viewBox with 528-unit ink footprint
// (`assets/brand/marks/concurrent-white.svg`).
export const CONCURRENT_MARK_PATH =
  "M105.36 86H207.44A19.36 19.36 0 0 1 226.8 105.36V207.44A19.36 19.36 0 0 1 207.44 226.8H105.36A19.36 19.36 0 0 1 86 207.44V105.36A19.36 19.36 0 0 1 105.36 86Z M279.6 156.4A70.4 70.4 0 1 0 420.4 156.4A70.4 70.4 0 1 0 279.6 156.4Z M473.2 156.4A70.4 70.4 0 1 0 614 156.4A70.4 70.4 0 1 0 473.2 156.4Z M86 350A70.4 70.4 0 1 0 226.8 350A70.4 70.4 0 1 0 86 350Z M279.6 350A70.4 70.4 0 1 0 420.4 350A70.4 70.4 0 1 0 279.6 350Z M473.2 350A70.4 70.4 0 1 0 614 350A70.4 70.4 0 1 0 473.2 350Z M86 543.6A70.4 70.4 0 1 0 226.8 543.6A70.4 70.4 0 1 0 86 543.6Z M279.6 543.6A70.4 70.4 0 1 0 420.4 543.6A70.4 70.4 0 1 0 279.6 543.6Z M473.2 543.6A70.4 70.4 0 1 0 614 543.6A70.4 70.4 0 1 0 473.2 543.6Z";

export const CONCURRENT_LOCKUP_HEIGHT = 144;

const CONCURRENT_MARK_VIEW_BOX = "0 0 700 700";
// The square around the filled 3x3 mark (86..614).
const CONCURRENT_MARK_INK_VIEW_BOX = "86 86 528 528";

function PaseoLogoMark({ size = 64, color, cropped = false }: PaseoLogoProps) {
  const viewBox = cropped ? CONCURRENT_MARK_INK_VIEW_BOX : CONCURRENT_MARK_VIEW_BOX;
  return (
    <Svg width={size} height={size} viewBox={viewBox} fill="none">
      <Path d={CONCURRENT_MARK_PATH} fill={color ?? "currentColor"} />
    </Svg>
  );
}

function PaseoLockupMark({ height = 22, color }: PaseoLockupProps) {
  const strokeColor = color ?? "currentColor";
  const rowStyle = useMemo(
    () => ({
      flexDirection: "row" as const,
      alignItems: "center" as const,
      gap: Math.round(height * 0.34),
    }),
    [height],
  );
  const labelStyle = useMemo(
    () => ({
      color: strokeColor,
      fontSize: Math.round(height * 0.78),
      lineHeight: height,
      fontWeight: "600" as const,
      letterSpacing: -0.3,
    }),
    [height, strokeColor],
  );
  return (
    <View style={rowStyle}>
      <PaseoLogoMark size={height} color={strokeColor} cropped />
      <Text style={labelStyle}>Concurrent</Text>
    </View>
  );
}

const ThemedPaseoLogo = withUnistyles(PaseoLogoMark, foregroundColorMapping);

const ThemedPaseoLockup = withUnistyles(PaseoLockupMark, foregroundColorMapping);

export function PaseoLogo({ size = 64, color, cropped }: PaseoLogoProps) {
  if (color !== undefined) {
    return <PaseoLogoMark size={size} color={color} cropped={cropped} />;
  }
  return <ThemedPaseoLogo size={size} cropped={cropped} />;
}

export function PaseoLockup({ height = 22, color }: PaseoLockupProps) {
  if (color !== undefined) {
    return <PaseoLockupMark height={height} color={color} />;
  }
  return <ThemedPaseoLockup height={height} />;
}
