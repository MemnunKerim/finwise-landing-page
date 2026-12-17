/**
 * Sitedeki bütün düğmelerin tek kaynağı.
 *
 * İki tür:
 *   primary   – sarı dolgu; bölümdeki ana eylem
 *   secondary – beyaz dolgu, ince gri çerçeve; yardımcı eylemler
 *
 * Üç boy:
 *   sm – telefonda üst bant ve açılır menü (en az 44 piksel yükseklik)
 *   md – varsayılan
 *   lg – ana sayfanın ilk ekranı
 *
 * İki tür de aynı çerçeve kalınlığını taşır (birincilde saydam); yan yana
 * durduklarında yükseklikleri eşit olur.
 */
export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full border font-semibold text-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-primary text-black hover:bg-primary-accent",
  secondary: "border-gray-300 bg-white text-gray-900 hover:bg-gray-100",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 py-2 text-sm",
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

export const buttonClass = (
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  extra = ""
): string => [base, variants[variant], sizes[size], extra].filter(Boolean).join(" ");
