import { getUserFromApi } from "./api.js";

export async function fetchUser(id) {
    const user = await getUserFromApi(id);
    return { ...user, fullName: `${user.first} ${user.last}` };
}
