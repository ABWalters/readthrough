// One pull request in the inbox list. The look is the main list's: an index line, the title, then
// the author and age chips. The title runs to two lines at most, and every row is at least the same
// height (see row-metrics.ts), so the list reads as an even column.
import { PixelRatio, Pressable, Text, View } from "react-native";
import type { PullRequestSummary } from "../domain/pull-request.ts";
import { timeAgo } from "../domain/time.ts";
import { Meta, type } from "../ui/common.tsx";
import { c } from "../ui/theme.ts";
import { MAX_FONT_SCALE, rowMinHeight, TITLE_LINES } from "./row-metrics.ts";

export interface InboxRowProps {
  readonly pull: PullRequestSummary;
  readonly index: number;
  readonly desk: boolean;
  // The row previewed beside the list on the desk layout.
  readonly picked: boolean;
  readonly onPress: () => void;
}

export function InboxRow({ pull, index, desk, picked, onPress }: InboxRowProps) {
  const minHeight = rowMinHeight(desk, PixelRatio.getFontScale());
  const first = index === 0;
  return (
    <Pressable
      testID="pull-row"
      accessibilityRole="link"
      aria-current={desk && picked ? "true" : undefined}
      onPress={onPress}
      style={[
        // The divider takes the place of the first row's top padding, so every row is one height.
        { minHeight, padding: 14, gap: 6, borderTopWidth: first ? 0 : 1, borderTopColor: c.line2 },
        first && { paddingTop: 15 },
        desk && {
          paddingLeft: 11,
          borderLeftWidth: 3,
          borderLeftColor: picked ? c.fg : "transparent",
          backgroundColor: picked ? c.track : c.bg,
        },
      ]}
    >
      <Text numberOfLines={1} maxFontSizeMultiplier={MAX_FONT_SCALE} style={type.meta}>
        {String(index + 1).padStart(2, "0")} · {pull.repo} · #{pull.number}
      </Text>
      <Text
        numberOfLines={TITLE_LINES}
        maxFontSizeMultiplier={MAX_FONT_SCALE}
        style={[type.subhead, desk && { fontSize: 16, lineHeight: 21 }]}
      >
        {pull.title}
      </Text>
      <View style={{ flexDirection: "row", gap: 6 }}>
        <Meta numberOfLines={1} maxFontSizeMultiplier={MAX_FONT_SCALE}>
          {pull.author}
        </Meta>
        <Meta numberOfLines={1} maxFontSizeMultiplier={MAX_FONT_SCALE}>
          {timeAgo(pull.updatedAt)}
        </Meta>
      </View>
    </Pressable>
  );
}
