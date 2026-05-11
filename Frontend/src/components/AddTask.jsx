import { Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";

function AddTask() {
  return (
    <>
      <Card className="p-4 border-0 rounded-2xl bg-gradient-card shadow-custom-lg m-2.5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            type="text"
            placeholder="Cần phải làm gì?"
            className="h-12 text-base bg-slate-50 sm:flex-1 border-border/50 focus:border-primary/50 focus:ring-primary/20"
          ></Input>
          <Button variant="gradient" size="xl" className="px-6">
            <Plus className="size-5" />
            Thêm
          </Button>
        </div>
      </Card>
    </>
  );
}

export default AddTask;
