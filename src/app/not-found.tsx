import { Shell } from "@/components/marketing/Page";
import { Button, Container, Label } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <Shell>
      <section className="relative overflow-hidden bg-night pt-40 pb-32 text-white">
        <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
        <Container className="relative text-center">
          <div className="flex justify-center">
            <Label dark>404</Label>
          </div>
          <h1 className="mx-auto mt-5 max-w-3xl text-[2.6rem] leading-[1.02] text-balance sm:text-6xl">
            Looks like you&apos;ve taken <span className="serif text-mint">a different path.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-white/65">
            The page you&apos;re looking for may have moved or no longer exists.
          </p>
          <div className="mt-10 flex justify-center">
            <Button href="/" variant="light" size="lg">
              Back to Homepage
            </Button>
          </div>
        </Container>
      </section>
    </Shell>
  );
}
