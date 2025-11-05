import Feed from "@/components/Feed";
import UsernameGate from "@/components/UsernameGate";

export default function Page() {
  return (
    <div className="space-y-6">
      <UsernameGate />
      <Feed />
    </div>
  );
}
