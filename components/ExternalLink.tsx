import { Link } from "expo-router";
import * as React from "react";

export function ExternalLink(
  props: Omit<React.ComponentProps<typeof Link>, "href"> & {
    href: string;
  }
) {
  return (
    <Link
      {...props}
      href={props.href as React.ComponentProps<typeof Link>["href"]}
      target="_blank"
    />
  );
}
