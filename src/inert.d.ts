import "react";

/** React 18 passes `inert` through but does not have a type for it. */
declare module "react" {
  // React's own type has this T, so the names must match.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface HTMLAttributes<T> { inert?: "" | undefined }
}
