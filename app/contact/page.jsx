import displayLang from "@/app/lib/lang";
import axios from "@/app/lib/api";
import ContactPageLabel from "@/app/components/contactpage";

export default async function Contact() {
    const lang =await displayLang();
    const res = (await axios.get(`contactpage_label?lang=${lang}`)).data[0];
  return (
    <div className="Contact">
            <ContactPageLabel data={res} />
        </div>
  )
}
