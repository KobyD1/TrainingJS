export async function getUserFromApi(id) {
    const response = await fetch(`https://failed.com/api/user/${id}`);
    return await response.json();
}
