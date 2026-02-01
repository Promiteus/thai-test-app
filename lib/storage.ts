/**
 * Записать данные в локальное хранилище типа сессия
 * @param key string
 * @param value any
 * @returns void
 */
export function storeSessionStorageData(key: string, value: any): void {
    const ISSERVER = typeof window === "undefined";
  
    if (!ISSERVER) { 
        sessionStorage.setItem(key, JSON.stringify(value));
    }
}

/**
 * Получить данные из локального хранилища типа сессия
 * @param key string
 * @returns any
 */
export function getSessionStorageData(key: string): any {
    const ISSERVER = typeof window === "undefined";

    if (!ISSERVER) {
        let data = sessionStorage.getItem(key);
        data = !!data ? JSON.parse(data) : null;
        return data;
    }
    return null;
}
