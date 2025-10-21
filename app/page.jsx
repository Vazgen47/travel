
import Lang from "@/app/lib/lang";
import Packages from "@/app/components/homepage/Packages"
import Slider from '@/app/components/homepage/Slider'
import axios from "@/app/lib/api";

export default async function Home() {
  const lang = await Lang();
  const resSlider = (await axios.get(`home_page_slider?lang=${lang}`)).data
  const resPackagesHeading = (await axios.get(`homepage_packages_heading?lang=${lang}`)).data[0];
  const resPackages = (await axios.get(`homepage_packages?lang=${lang}`)).data
  return (
    <div>
      <Slider data={resSlider} />
      <Packages heading={resPackagesHeading} data={resPackages} />
    </div>
  )
}
