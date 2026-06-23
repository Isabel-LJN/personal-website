"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  motion,
  useDragControls,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { localizedPath, stripLocale } from "@/i18n/config";
import { useLocale } from "@/i18n/locale-context";

const DOCK_POSITION_KEY = "isabel-dock-offset";
const LONG_PRESS_MS = 480;
const MOVE_CANCEL_PX = 10;

function isActive(path: string, href: string): boolean {
  if (href === "/") return path === "/";
  if (href === "/blog") return path === "/blog" || path.startsWith("/blog/");
  if (href === "/works") return path === "/works" || path.startsWith("/works/");
  if (href === "/knowledge")
    return path === "/knowledge" || path.startsWith("/knowledge/");
  return path === href || path.startsWith(`${href}/`);
}

function readSavedOffset(): { x: number; y: number } {
  if (typeof window === "undefined") return { x: 0, y: 0 };
  try {
    const raw = localStorage.getItem(DOCK_POSITION_KEY);
    if (!raw) return { x: 0, y: 0 };
    const parsed = JSON.parse(raw) as { x?: number; y?: number };
    return {
      x: typeof parsed.x === "number" ? parsed.x : 0,
      y: typeof parsed.y === "number" ? parsed.y : 0,
    };
  } catch {
    return { x: 0, y: 0 };
  }
}

export function BottomDock() {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, dict } = useLocale();
  const { path } = stripLocale(pathname);
  const reduce = useReducedMotion();
  const dragControls = useDragControls();

  const constraintsRef = useRef<HTMLDivElement>(null);
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activePointer = useRef<PointerEvent | null>(null);
  const pointerStart = useRef({ x: 0, y: 0 });
  const suppressClick = useRef(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [isDragging, setIsDragging] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const tabs = [
    ...dict.nav,
    { label: dict.common.work, href: "/works" as const },
  ];

  useEffect(() => {
    const saved = readSavedOffset();
    x.set(saved.x);
    y.set(saved.y);
    setHydrated(true);
  }, [x, y]);

  useEffect(() => {
    const routes = [
      localizedPath(locale, "/"),
      localizedPath(locale, "/about"),
      `${localizedPath(locale, "/knowledge")}?category=product&article=abc-sides`,
      `${localizedPath(locale, "/blog")}?category=cs`,
      localizedPath(locale, "/works"),
      localizedPath(locale, "/contact"),
    ];
    routes.forEach((href) => router.prefetch(href));
  }, [locale, router]);

  const clearLongPress = useCallback(() => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  }, []);

  const saveOffset = useCallback(() => {
    localStorage.setItem(
      DOCK_POSITION_KEY,
      JSON.stringify({ x: x.get(), y: y.get() })
    );
  }, [x, y]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.button !== 0) return;
      activePointer.current = e.nativeEvent;
      pointerStart.current = { x: e.clientX, y: e.clientY };
      clearLongPress();
      longPressTimer.current = setTimeout(() => {
        if (!activePointer.current) return;
        suppressClick.current = true;
        setIsDragging(true);
        if (typeof navigator !== "undefined" && navigator.vibrate) {
          navigator.vibrate(12);
        }
        dragControls.start(activePointer.current);
      }, LONG_PRESS_MS);
    },
    [clearLongPress, dragControls]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (isDragging) return;
      if (!longPressTimer.current) return;
      const dx = e.clientX - pointerStart.current.x;
      const dy = e.clientY - pointerStart.current.y;
      if (Math.hypot(dx, dy) > MOVE_CANCEL_PX) {
        clearLongPress();
      }
    },
    [clearLongPress, isDragging]
  );

  const handlePointerUp = useCallback(() => {
    clearLongPress();
    activePointer.current = null;
    if (isDragging) {
      setIsDragging(false);
      saveOffset();
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 80);
    }
  }, [clearLongPress, isDragging, saveOffset]);

  const handleClickCapture = useCallback((e: React.MouseEvent) => {
    if (suppressClick.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  return (
    <>
      <div
        ref={constraintsRef}
        className="pointer-events-none fixed inset-3 sm:inset-4"
        aria-hidden
      />

      <motion.div
        className="pointer-events-none fixed bottom-4 left-1/2 z-50 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 sm:bottom-6"
        style={{ x, y }}
        drag
        dragControls={dragControls}
        dragListener={false}
        dragConstraints={constraintsRef}
        dragElastic={0.08}
        dragMomentum={false}
        onDragEnd={saveOffset}
        initial={reduce || !hydrated ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.nav
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onClickCapture={handleClickCapture}
          className={cn(
            "pointer-events-auto flex max-w-full select-none items-center gap-1 rounded-full bg-[var(--color-dock)] px-2 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.28)] transition-shadow duration-200 sm:gap-2 sm:px-3",
            isDragging &&
              "cursor-grabbing ring-2 ring-[var(--color-accent)] ring-offset-2 ring-offset-[var(--color-background)] shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
          )}
          aria-label="Main navigation"
          aria-grabbed={isDragging}
        >
          <Link
            href={localizedPath(locale, "/")}
            prefetch
            draggable={false}
            className={cn(
              "relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/10 transition-colors hover:bg-white/20 sm:h-11 sm:w-11",
              isDragging && "pointer-events-none"
            )}
            aria-label={dict.meta.siteName}
          >
            <Image
              src="/logo.png"
              alt=""
              fill
              className="object-cover"
              sizes="44px"
            />
          </Link>

          <div className="mx-1 hidden h-5 w-px bg-white/15 sm:block" />

          <div className="flex items-center gap-0.5 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-1 [&::-webkit-scrollbar]:hidden">
            {tabs.map((item) => {
              const href =
                item.href === "/blog"
                  ? `${localizedPath(locale, "/blog")}?category=cs`
                  : item.href === "/knowledge"
                    ? `${localizedPath(locale, "/knowledge")}?category=product&article=abc-sides`
                    : localizedPath(locale, item.href);
              const active = isActive(path, item.href);

              return (
                <Link
                  key={item.href}
                  href={href}
                  prefetch
                  draggable={false}
                  className={cn(
                    "relative whitespace-nowrap rounded-full px-3 py-2 text-[11px] font-medium uppercase tracking-wider transition-opacity duration-150 sm:px-4 sm:text-xs",
                    active
                      ? "text-white"
                      : "text-[var(--color-dock-muted)] hover:text-white/90",
                    isDragging && "pointer-events-none"
                  )}
                >
                  {active && !reduce && !isDragging && (
                    <motion.span
                      layoutId="dock-pill"
                      className="absolute inset-0 rounded-full bg-white/12"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 34,
                      }}
                    />
                  )}
                  {active && isDragging && (
                    <span className="absolute inset-0 rounded-full bg-white/12" />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <Link
            href={localizedPath(locale, "/contact")}
            prefetch
            draggable={false}
            className={cn(
              "ml-1 shrink-0 rounded-full bg-[var(--color-accent)] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-black transition-colors hover:bg-[var(--color-accent-hover)] sm:px-5 sm:text-xs",
              isDragging && "pointer-events-none"
            )}
          >
            {dict.common.dockCta}
          </Link>
        </motion.nav>
      </motion.div>
    </>
  );
}
