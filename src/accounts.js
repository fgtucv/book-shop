const sessionKey = "book-shop:session";
const profileKey = email => "book-shop:profile:" + email.trim().toLowerCase();

export function currentAccount() {
    const key = localStorage.getItem(sessionKey);
    if (key) return JSON.parse(localStorage.getItem(key));

    // Older versions cached the signed-in profile under "account".
    if (localStorage.getItem("status") === '"login"') {
        return JSON.parse(localStorage.getItem("account"));
    }
    return null;
}

async function passwordHash(password, salt) {
    const bytes = new TextEncoder();
    const key = await crypto.subtle.importKey("raw", bytes.encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({
        name: "PBKDF2", hash: "SHA-256", salt: bytes.encode(salt), iterations: 600000
    }, key, 256);
    return btoa(String.fromCharCode(...new Uint8Array(bits)));
}

async function createProfile(name, email, password, cards = []) {
    const key = profileKey(email);
    const salt = crypto.randomUUID();
    const hash = await passwordHash(password, salt);
    if (localStorage.getItem(key)) throw new Error("This email is already registered.");
    localStorage.setItem(key, JSON.stringify({ name, email, cards, salt, hash }));
}

export async function authenticate(name, email, password, register) {
    const key = profileKey(email);
    if (register) {
        await createProfile(name, email, password);
    } else {
        const profile = JSON.parse(localStorage.getItem(key));
        if (!profile || profile.name !== name || profile.hash !== await passwordHash(password, profile.salt)) {
            throw new Error("Incorrect name, email or password.");
        }
    }
    localStorage.setItem(sessionKey, key);
}

export function saveAccount(account) {
    const key = localStorage.getItem(sessionKey) || "account";
    localStorage.setItem(key, JSON.stringify(account));
}

export async function signOut() {
    if (!localStorage.getItem(sessionKey)) {
        const legacy = currentAccount();
        if (legacy?.email && legacy.password) {
            await createProfile(legacy.name, legacy.email, legacy.password, legacy.cards);
        }
        localStorage.removeItem("account");
        localStorage.removeItem("status");
    }
    localStorage.removeItem(sessionKey);
}
