import { useCallback, useEffect, useState } from "react";

export interface PlannedWaypoint {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

export interface PlannedRoute {
  id: string;
  name: string;
  startLocation: string;
  destination: string;
  waypoints: PlannedWaypoint[];
  createdAt: number;
}

const STORAGE_KEY = "transitflow_saved_routes";

function loadFromStorage(): PlannedRoute[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as PlannedRoute[]) : [];
  } catch {
    return [];
  }
}

function saveToStorage(routes: PlannedRoute[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(routes));
}

export function useSavedRoutes() {
  const [routes, setRoutes] = useState<PlannedRoute[]>(loadFromStorage);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setRoutes(loadFromStorage());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const saveRoute = useCallback(
    (route: Omit<PlannedRoute, "id" | "createdAt">) => {
      const newRoute: PlannedRoute = {
        ...route,
        id: `route_${Date.now()}`,
        createdAt: Date.now(),
      };
      setRoutes((prev) => {
        const updated = [newRoute, ...prev];
        saveToStorage(updated);
        return updated;
      });
      return newRoute.id;
    },
    [],
  );

  const deleteRoute = useCallback((id: string) => {
    setRoutes((prev) => {
      const updated = prev.filter((r) => r.id !== id);
      saveToStorage(updated);
      return updated;
    });
  }, []);

  return { routes, saveRoute, deleteRoute };
}
