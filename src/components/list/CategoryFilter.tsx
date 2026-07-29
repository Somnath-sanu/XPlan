import { ScrollView, Pressable, Text } from "react-native";

type CategoryFilterProps = {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
};

export default function CategoryFilter({
  categories,
  selected,
  onSelect,
}: CategoryFilterProps) {
  const options = ["All", ...categories];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 8, paddingVertical: 2 }}
    >
      {options.map((item) => {
        const active = item === selected;
        return (
          <Pressable
            key={item}
            onPress={() => onSelect(item)}
            className={`rounded-full border px-3.5 py-2 ${
              active
                ? "border-primary bg-primary"
                : "border-glass-border/80 bg-glass/80"
            }`}
          >
            <Text
              className={`text-sm font-semibold ${
                active ? "text-primary-foreground" : "text-foreground"
              }`}
            >
              {item}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
