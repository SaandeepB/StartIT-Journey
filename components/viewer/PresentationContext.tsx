"use client";

import { createContext, useContext } from "react";

type PresentationApi = { active: boolean; next: () => void; prev: () => void; goTo: (index: number) => void };

const Ctx = createContext<PresentationApi>({ active: false, next: () => {}, prev: () => {}, goTo: () => {} });

export const PresentationProvider = Ctx.Provider;
export const usePresentation = () => useContext(Ctx);
