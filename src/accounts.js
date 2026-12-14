function getAccounts() {
    return JSON.parse(localStorage.getItem("book-shop:accounts") || "[]");
}

export function currentAccount() {
    return getAccounts().find(account => account.active);
}

export function saveAccount(account) {
    const accounts = getAccounts().filter(item => item.email !== account.email);
    if (account.active) accounts.forEach(item => item.active = false);
    accounts.push(account);
    localStorage.setItem("book-shop:accounts", JSON.stringify(accounts));
}

export function authenticate(name, email, password, register) {
    email = email.toLowerCase();
    const account = getAccounts().find(item => item.email === email);

    if (register) {
        if (account) throw new Error("This email is already registered.");

        // Keep the old shopping list when registering again on this browser.
        const oldProfile = JSON.parse(localStorage.getItem("book-shop:profile:" + email));
        saveAccount({ name, email, password, cards: oldProfile?.cards || [], active: true });
    } else {
        if (!account || account.name !== name || account.password !== password) {
            throw new Error("Incorrect name, email or password.");
        }
        account.active = true;
        saveAccount(account);
    }
}

export function signOut() {
    const account = currentAccount();
    if (account) {
        account.active = false;
        saveAccount(account);
    }
}
