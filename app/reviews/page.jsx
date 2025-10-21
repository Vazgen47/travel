import displayLang from "@/app/lib/lang";
import axios from "@/app/lib/api";
import ReviewsPageLabel from "@/app/components/reviewspage";

export default async function Contact() {
    const lang =await displayLang();
    const res = (await axios.get(`reviewspage_label?lang=${lang}`)).data;
  return (
    <div className="Reviews">
            <ReviewsPageLabel data={res} />
        </div>
  )
}
