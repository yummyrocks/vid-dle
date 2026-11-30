export function readCookie(key: string): string | null {
    const raw = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${key}=`));
    return raw ? raw.slice(`${key}=`.length) : null;
}

export function setCookie(key: string, value: string, path="/", age=60*60*24){
    document.cookie=`${key}=${value}; path=${path}; max-age=${age}; Same-Site=Lax `
}