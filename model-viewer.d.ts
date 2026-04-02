declare namespace JSX {
  interface IntrinsicElements {
    "model-viewer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
      src?: string;
      alt?: string;
      poster?: string;
      loading?: "auto" | "lazy" | "eager";
      reveal?: string;
      "camera-controls"?: boolean;
      "auto-rotate"?: boolean;
      "disable-pan"?: boolean;
      "disable-zoom"?: boolean;
      "interaction-prompt"?: string;
      "shadow-intensity"?: string;
      "shadow-softness"?: string;
      exposure?: string;
      "environment-image"?: string;
      "camera-orbit"?: string;
      "min-camera-orbit"?: string;
      "max-camera-orbit"?: string;
      "field-of-view"?: string;
      "auto-rotate-delay"?: string;
      "rotation-per-second"?: string;
      "touch-action"?: string;
    };
  }
}
