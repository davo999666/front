import SHA256 from "crypto-js/sha256";


function createRoleHash(role: string): string {
    return SHA256(role).toString();
}


export function checkToken(token: string | undefined, role: string): boolean {
    if (!token) return false;
    return token === createRoleHash(role);
}
