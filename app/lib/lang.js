import { cookies } from "next/headers"
export default async function CurrentLang() {
    const cookieStore = await cookies();
    return cookieStore.get('lang')?.value || "en";

}
