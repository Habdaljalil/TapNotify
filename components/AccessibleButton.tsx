import { Button } from "@react-navigation/elements";
import { Pressable, StyleProp, ViewStyle } from "react-native";

type Props = {
  label: string;
  additionalStyles?: StyleProp<ViewStyle>;
};

export default function AccessibleButton({
  label,
  additionalStyles,
  onPress,
}: Props) {
  return (
    <>
      <Pressable
        accessible
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={onPress}
      >
        <Button onPress={onPress} style={additionalStyles}>
          {label}
        </Button>
      </Pressable>
    </>
  );
}
