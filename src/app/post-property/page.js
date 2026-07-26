import PageHero from "@/components/ui/PageHero";
import PostPropertyForm from "@/components/forms/PostPropertyForm";

export const metadata = {
  title: "Post Property",
  description:
    "List your property on HomiqueGuide India and reach buyers and tenants across the country.",
};

export default function PostPropertyPage() {
  return (
    <>
      <PageHero
        title="Post Your Property"
        subtitle="List your property on HomiqueGuide India and reach thousands of potential buyers and tenants."
        compact
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <PostPropertyForm />
        </div>
      </section>
    </>
  );
}
