export function generateRoomCode() {
    let s1 = Array.from({ length: 3 }, () =>
        Math.floor(Math.random() * 10)
    ).join("");
    let s2 = Array.from({ length: 3 }, () =>
        Math.floor(Math.random() * 10)
    ).join("");
    return `${s1}-${s2}`;
}
