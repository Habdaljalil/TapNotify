import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  FlatList,
  StyleSheet,
  AccessibilityInfo,
} from "react-native";

export type DropdownItem<T = any> = {
  id: string;
  label: string;
  value: T;
};

type Props<T = any> = {
  label: string;
  items: DropdownItem<T>[];
  selectedId?: string;
  onSelect: (item: DropdownItem<T>) => void;
};

export function AccessibleDropdown<T>({
  label,
  items,
  selectedId,
  onSelect,
}: Props<T>) {
  const [expanded, setExpanded] = useState(false);

  const selectedItem = items.find((i) => i.id === selectedId);

  const toggleDropdown = () => {
    setExpanded((prev) => !prev);

    AccessibilityInfo.announceForAccessibility(
      expanded ? "Dropdown collapsed" : "Dropdown expanded",
    );
  };

  const handleSelect = (item: DropdownItem<T>) => {
    onSelect(item);
    setExpanded(false);

    AccessibilityInfo.announceForAccessibility(`Selected ${item.label}`);
  };

  return (
    <View style={styles.container}>
      <Pressable
        onPress={toggleDropdown}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={`${label}. ${
          selectedItem
            ? `Currently selected ${selectedItem.label}`
            : "No selection"
        }`}
        accessibilityState={{ expanded }}
        style={styles.button}
      >
        <Text style={styles.buttonText}>
          {selectedItem ? selectedItem.label : label}
        </Text>
      </Pressable>

      {expanded && (
        <View style={styles.menu}>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => handleSelect(item)}
                accessible={true}
                accessibilityRole="button"
                accessibilityLabel={item.label}
                style={styles.menuItem}
              >
                <Text style={styles.menuItemText}>{item.label}</Text>
              </Pressable>
            )}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  button: {
    padding: 16,
    backgroundColor: "#222",
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
  menu: {
    marginTop: 8,
    backgroundColor: "#333",
    borderRadius: 8,
  },
  menuItem: {
    padding: 16,
  },
  menuItemText: {
    color: "white",
    fontSize: 16,
  },
});
