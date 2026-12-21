import { mapUser } from "../utils/mapUser";

export const fetchLocalUsers = async() => {
    await new Promise((r) => setTimeout(r, 300))
    const res = await fetch('users.json')
    if (!res.ok) {
        throw new Error('json файл не загружен')
    }
    const data = await res.json()
    return data.results.map(mapUser)

}