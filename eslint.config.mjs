import eslint from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    // iktisat-defteri: bu uygulamadan bağımsız, tarayıcıda çalışan tek dosyalık
    // bir proje. src/ içindeki JS parçaları tek bir IIFE'nin bölümleridir ve
    // ayrı ayrı ayrıştırılamaz.
    ignores: [
      ".next/**",
      "node_modules/**",
      "coverage/**",
      "next-env.d.ts",
      "iktisat-defteri/**",
    ],
  },
);
