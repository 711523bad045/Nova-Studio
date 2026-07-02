import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type Props = {
  image:string;
  title:string;
  category:string;
};

export default function PortfolioCard({
  image,
  title,
  category,
}:Props){

return(

<div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900">

<Image
src={image}
alt={title}
width={700}
height={500}
className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
/>

<div className="p-6">

<p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
{category}
</p>

<div className="mt-2 flex items-center justify-between">

<h3 className="text-2xl font-bold text-slate-900 dark:text-white">
{title}
</h3>

<ArrowUpRight className="text-indigo-600"/>

</div>

</div>

</div>

);

}