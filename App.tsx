import React, { useState, useEffect, useRef } from "react";
import {
  Text,
  View,
  ScrollView,
  TextInput,
  Button,
  Alert,
  Animated,
  Linking,
  Pressable,
  Image,
} from "react-native";
import { useList } from "./useList";

const parse = (s: string) => Math.round(100 * Number(s.replace(",", ".")));
const cash = (cents: number) => "R$ " + (cents / 100).toFixed(2);
const Title = ({ children }: React.PropsWithChildren) => (
  <Text style={{ fontSize: 21, fontWeight: "700", color: "#1b343a" }}>
    {children}
  </Text>
);
const Card = ({ children }: React.PropsWithChildren) => (
  <View
    style={{ padding: 18, gap: 12, borderRadius: 20, backgroundColor: "white" }}
  >
    {children}
  </View>
);
const Field = (p: React.ComponentProps<typeof TextInput>) => (
  <TextInput
    {...p}
    placeholderTextColor="#66737c"
    style={{
      padding: 16,
      backgroundColor: "white",
      color: "#182f38",
      borderRadius: 12,
      fontSize: 17,
    }}
  />
);
const Action = (p: React.ComponentProps<typeof Button>) => (
  <Button {...p} color="#21634b" />
);
export default function App() {
  const [items, set] = useList<{ person: string; cents: number }>();
  const [person, write] = useState(""),
    [value, amount] = useState("");
  const names = Array.from(new Set(items.map((x) => x.person))).sort(),
    total = items.reduce((n, x) => n + x.cents, 0);

  return (
    <ScrollView
      style={{ backgroundColor: "#ecf3f0" }}
      contentContainerStyle={{ padding: 22, paddingVertical: 68, gap: 14 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={{ fontSize: 34, fontWeight: "900", color: "#215842" }}>
        Dividir
      </Text>
      <Title>Total {cash(total)}</Title>
      <Field value={person} onChangeText={write} placeholder="Participante" />
      <Field
        value={value}
        onChangeText={amount}
        placeholder="Valor pago"
        keyboardType="decimal-pad"
      />
      <Action
        title="Registrar"
        onPress={() => {
          const cents = parse(value);
          if (person.trim() && Number.isSafeInteger(cents) && cents >= 0) {
            set([...items, { person: person.trim(), cents }]);
            write("");
            amount("");
          }
        }}
      />
      {names.map((n, i) => {
        const share =
            Math.floor(total / names.length) + Number(i < total % names.length),
          paid = items
            .filter((x) => x.person === n)
            .reduce((s, x) => s + x.cents, 0);
        return (
          <Card key={n}>
            <Title>{n}</Title>
            <Text>
              Pagou {cash(paid)} • Saldo {cash(paid - share)}
            </Text>
          </Card>
        );
      })}
      <Action title="Limpar despesas" onPress={() => set([])} />
    </ScrollView>
  );
}
