"use client";

import { useEffect } from "react";
import { startWheelGlide } from "@/lib/wheelGlide";

export default function WheelGlide() {
  useEffect(() => startWheelGlide(), []);
  return null;
}
