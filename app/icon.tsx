import { ImageResponse } from "next/og";

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      // Image response JSX element
      <div
        style={{
          fontSize: 22,
          background: "#FCFAF7", // Warm cream background
          color: "#B85A3E",     // Accent rust monogram
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          fontWeight: 700,
          fontFamily: "sans-serif",
        }}
      >
        N
      </div>
    ),
    // ImageResponse options
    {
      ...size,
    }
  );
}
