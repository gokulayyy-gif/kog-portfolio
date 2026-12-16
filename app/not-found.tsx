import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80dvh] flex-col justify-center pt-24">
      <p className="label text-accent">Error 404</p>
      <h1 className="mt-4 font-display text-[clamp(4rem,14vw,12rem)] font-extrabold leading-[0.85] tracking-[-0.06em]">
        Lost<span className="text-accent">.</span>
      </h1>
      <p className="mt-6 max-w-md text-lg text-muted">This page doesn&apos;t exist, but your next website could.</p>
      <div className="mt-10">
        <Button href="/">Back home</Button>
      </div>
    </section>
  );
}
