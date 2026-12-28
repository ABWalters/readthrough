// One pull request in the inbox list (storyboard look N1). The top line has the index, the pull
// request number in blue and the age in quiet italics. Then the title, at most two lines. Then
// "repo · author" in grey. No label badges. Every row is at least the same height (see
// row-metrics.ts), so the list reads as an even column.
import { PixelRatio, Pressable, Text, View } from "react-native";
import type { PullRequestSummary } from "../domain/pull-request.ts";
import { timeAgo } from "../domain/time.ts";
import { type } from "../ui/common.tsx";
import { c, font } from "../ui/theme.ts";
import { MAX_FONT_SCALE, rowMinHeight, type TitleLines } from "./row-metrics.ts";

export interface InboxRowProps {
  readonly pull: PullRequestSummary;
  readonly index: number;
  readonly desk: boolean;
  // Set by the list's width, not the screen's: one line on a wide list, two on a narrow one.
  readonly titleLines: TitleLines;
  // The row previewed beside the list on the desk layout.
  readonly picked: boolean;
  readonly onPress: () => void;
}

export function InboxRow({ pull, index, desk, titleLines, picked, onPress }: InboxRowProps) {
  const minHeight = rowMinHeight(desk, PixelRatio.getFontScale(), titleLines);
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
      <View style={{ flexDirection: "row", alignItems: "baseline", gap: 8 }}>
        <Text numberOfLines={1} maxFontSizeMultiplier={MAX_FONT_SCALE} style={type.meta}>
          {String(index + 1).padStart(2, "0")}
        </Text>
        <Text
          numberOfLines={1}
          maxFontSizeMultiplier={MAX_FONT_SCALE}
          style={{ fontFamily: font.uiSemi, fontSize: 15, lineHeight: 20, color: c.accent }}
        >
          #{pull.number}
        </Text>
        <View style={{ flex: 1 }} />
        <Text
          numberOfLines={1}
          maxFontSizeMultiplier={MAX_FONT_SCALE}
          style={{ fontFamily: font.uiItalic, fontSize: 13, lineHeight: 17, color: c.muted }}
        >
          {timeAgo(pull.updatedAt)}
        </Text>
      </View>
      <Text
        numberOfLines={titleLines}
        maxFontSizeMultiplier={MAX_FONT_SCALE}
        style={[type.subhead, desk && { fontSize: 16, lineHeight: 21 }]}
      >
        {pull.title}
      </Text>
      <Text
        numberOfLines={1}
        maxFontSizeMultiplier={MAX_FONT_SCALE}
        style={[type.ui, { color: c.muted }]}
      >
        {pull.repo} · {pull.author}
      </Text>
    </Pressable>
  );
}
