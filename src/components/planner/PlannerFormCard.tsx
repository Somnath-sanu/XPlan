import { useStore } from "@/store/store";
import { Priority } from "@/types";
import { FontAwesome6 } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

const priorities: Priority[] = ["low", "medium", "high"];

const categoryIcons = {
  Produce: "leaf",
  Dairy: "cow",
  Bakery: "bread-slice",
  Pantry: "box-open",
  Snacks: "cookie-bite",
};

const PlannerFormCard = ({ token }: { token: string | null }) => {
  const { error, addItem } = useStore();

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState<string | null>(null);
  const [category, setCategory] = useState<string>("Travel");
  const [priority, setPriority] = useState<Priority>("medium");

  const canCreate = name.trim().length > 0;

  // const handleQuantityChange = (value: string) => {
  //   // this regex is used to remove all non-numeric characters from the input
  //   setQuantity(value.replace(/[^0-9]/g, ""));
  // };

  const createItem = async () => {
    await addItem(
      {
        name: name.trim(),
        category,
        priority,
        quantity: null,
      },
      token,
    );

    // optional
    // Alert.alert("Success", "Item created");

    // reset our form
    setName("");
    setQuantity(null);
    setCategory("Produce");
    setPriority("medium");
  };

  return (
    <View className="rounded-3xl border border-border bg-card p-4">
      {/* NAME */}
      <Text className="text-sm font-semibold text-foreground">Item name</Text>
      <View className="mt-2 flex-row items-center rounded-2xl border border-border bg-muted px-4 py-3">
        <FontAwesome6 name="bag-shopping" size={13} color="#5b7567" />
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Ex: Blueberries"
          className="ml-3 flex-1 text-base text-foreground"
          placeholderTextColor="#8aa397"
        />
      </View>

      {/* QUANTITY */}
      <Text className="mt-4 text-sm font-semibold text-foreground">
        Quantity (Optional)
      </Text>
      <View className="mt-2 flex-row items-center rounded-2xl border border-border bg-muted px-4 py-3">
        <FontAwesome6 name="hashtag" size={13} color="#5b7567" />
        <TextInput
          value={quantity ? quantity : '0'}
          // onChangeText={handleQuantityChange}
          keyboardType="number-pad"
          placeholder="1"
          placeholderTextColor="#8aa397"
          className="ml-3 flex-1 text-base text-foreground"
        />
      </View>

      {/* CATEGORIES */}
      <Text className="mt-4 text-sm font-semibold text-foreground">
        Category
      </Text>
      // TODO: TextInput for category as well
      {/* <View className="mt-2 flex-row flex-wrap gap-2">
        {categories.map((option) => {
          const active = option === category;
          return (
            <Pressable
              key={option}
              onPress={() => setCategory(option)}
              className={`flex-row items-center rounded-full px-4 py-2 ${
                active ? "bg-primary" : "bg-secondary"
              }`}
            >
              <FontAwesome6
                name={categoryIcons[option]}
                size={12}
                color={active ? "#fff" : "#486856"}
              />
              <Text
                className={`ml-2 text-sm font-semibold ${
                  active
                    ? "text-primary-foreground"
                    : "text-secondary-foreground"
                }`}
              >
                {option}
              </Text>
            </Pressable>
          );
        })}
      </View> */}

      {/* PRIORITY */}
      <Text className="mt-4 text-sm font-semibold text-foreground">
        Priority
      </Text>
      <View className="mt-2 flex-row gap-2">
        {priorities.map((option) => {
          const active = option === priority;
          const icon =
            option === "high"
              ? "bolt"
              : option === "medium"
                ? "compass"
                : "seedling";
          return (
            <Pressable
              key={option}
              onPress={() => setPriority(option)}
              className={`flex-1 flex-row items-center justify-center gap-2 rounded-2xl py-2 ${
                active ? "bg-primary" : "bg-secondary"
              }`}
            >
              <FontAwesome6
                name={icon}
                size={12}
                color={active ? "#ffffff" : "#486856"}
              />
              <Text
                className={`mt-1 text-sm font-semibold capitalize ${
                  active
                    ? "text-primary-foreground"
                    : "text-secondary-foreground"
                }`}
              >
                {option}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        className={`mt-5 flex-row items-center justify-center rounded-2xl py-3 ${
          canCreate ? "bg-primary" : "bg-muted"
        }`}
        onPress={createItem}
        disabled={!canCreate}
      >
        <FontAwesome6
          name="plus"
          size={14}
          color={canCreate ? "#ffffff" : "#7a9386"}
        />
        <Text
          className={`ml-2 text-base font-semibold ${
            canCreate ? "text-primary-foreground" : "text-muted-foreground"
          }`}
        >
          Add to Grocery List
        </Text>
      </Pressable>

      {error ? (
        <View className="mt-3 rounded-2xl border border-destructive bg-destructive px-3 py-2">
          <Text className="text-sm text-white text-center uppercase">
            {error}
          </Text>
        </View>
      ) : null}
    </View>
  );
};
export default PlannerFormCard;
