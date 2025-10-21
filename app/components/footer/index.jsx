import displayLang from "@/app/lib/lang";
import axios from "@/app/lib/api";
import FooterLabel from "./FooterLabel";

export default async function Footer() {
    const lang = await displayLang();
    const res = (await axios.get(`footer_label?lang=${lang}`)).data[0];
    return (
        <footer>
            <FooterLabel data={res} />
        </footer>
    )
}
