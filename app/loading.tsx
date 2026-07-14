import LoadingSVG from "@/shared/components/common/LoadingSVG";

export default function Loading() {
  return (
    <div className="flex flex-col gap-10 h-screen w-full items-center justify-center bg-background">
      <LoadingSVG size={200} />
      <span className="text-xl text-center">کمی صبوری کن؛ دارم دقیق‌تر دوروبر رو نگاه می‌کنم...</span>
    </div>
  );
}
