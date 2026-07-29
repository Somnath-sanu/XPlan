import { ReactNode } from "react";
import { View, ViewProps } from "react-native";

type GlassSurfaceProps = ViewProps & {
  children: ReactNode;
  className?: string;
};

/** Cross-platform faux-glass panel (tokens: glass / glass-border). */
export default function GlassSurface({
  children,
  className = "",
  ...props
}: GlassSurfaceProps) {
  return (
    <View
      className={`rounded-glass border border-glass-border/80 bg-glass/80 p-4 ${className}`}
      {...props}
    >
      {children}
    </View>
  );
}
