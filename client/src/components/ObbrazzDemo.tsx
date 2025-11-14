import { useState } from "react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shuffle, Trash2 } from "lucide-react";
import { obrazzDemoItems } from "@/data/projects";
import type { ObbrazzDemoItem } from "@shared/schema";

interface DraggedItem extends ObbrazzDemoItem {
  x: number;
  y: number;
}

interface DraggableItemProps {
  item: ObbrazzDemoItem;
}

function DraggableItem({ item }: DraggableItemProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "clothing",
    item: item,
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`w-20 h-20 bg-background border-2 border-border rounded-lg flex items-center justify-center cursor-move hover-elevate ${
        isDragging ? "opacity-50" : ""
      }`}
      data-testid={`draggable-${item.id}`}
    >
      <div className="text-xs text-center text-muted-foreground px-1">{item.name}</div>
    </div>
  );
}

function ObbrazzDemoInner() {
  const [placedItems, setPlacedItems] = useState<DraggedItem[]>([]);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: "clothing",
    drop: (item: ObbrazzDemoItem, monitor) => {
      const offset = monitor.getClientOffset();
      const dropArea = document.getElementById("drop-area");
      if (offset && dropArea) {
        const rect = dropArea.getBoundingClientRect();
        const x = offset.x - rect.left;
        const y = offset.y - rect.top;
        
        setPlacedItems((prev) => [
          ...prev,
          { ...item, x, y, id: `${item.id}-${Date.now()}` },
        ]);
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  const randomizeOutfit = () => {
    const categories = ["tops", "bottoms", "shoes", "accessories"];
    const newItems: DraggedItem[] = [];
    
    categories.forEach((category, index) => {
      const categoryItems = obrazzDemoItems.filter((item) => item.category === category);
      if (categoryItems.length > 0) {
        const randomItem = categoryItems[Math.floor(Math.random() * categoryItems.length)];
        newItems.push({
          ...randomItem,
          x: 150 + index * 30,
          y: 100 + index * 80,
          id: `${randomItem.id}-${Date.now()}`,
        });
      }
    });
    
    setPlacedItems(newItems);
  };

  const clearCanvas = () => {
    setPlacedItems([]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Sidebar with draggable items */}
      <Card className="p-4 lg:col-span-1">
        <h5 className="font-semibold mb-4">Гардероб</h5>
        <div className="space-y-4">
          {["tops", "bottoms", "shoes", "accessories"].map((category) => (
            <div key={category}>
              <div className="text-sm text-muted-foreground mb-2 capitalize">
                {category === "tops" && "Верх"}
                {category === "bottoms" && "Низ"}
                {category === "shoes" && "Обувь"}
                {category === "accessories" && "Аксессуары"}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {obrazzDemoItems
                  .filter((item) => item.category === category)
                  .map((item) => (
                    <DraggableItem key={item.id} item={item} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Drop area canvas */}
      <div className="lg:col-span-3 space-y-4">
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={randomizeOutfit}
            data-testid="button-randomize"
          >
            <Shuffle className="mr-2 h-4 w-4" />
            Случайный образ
          </Button>
          <Button
            variant="outline"
            onClick={clearCanvas}
            data-testid="button-clear"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Очистить
          </Button>
        </div>

        <div
          ref={drop}
          id="drop-area"
          className={`relative w-full h-[600px] bg-muted/30 border-2 border-dashed rounded-xl flex items-center justify-center ${
            isOver ? "border-primary bg-primary/5" : "border-border"
          }`}
          data-testid="drop-area"
        >
          {placedItems.length === 0 && (
            <p className="text-muted-foreground text-center">
              Перетащите элементы одежды сюда,<br />чтобы создать образ
            </p>
          )}
          
          {placedItems.map((item) => (
            <div
              key={item.id}
              className="absolute w-20 h-20 bg-background border-2 border-primary rounded-lg flex items-center justify-center shadow-lg"
              style={{
                left: `${item.x - 40}px`,
                top: `${item.y - 40}px`,
              }}
            >
              <div className="text-xs text-center text-foreground px-1">{item.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ObbrazzDemo() {
  return (
    <DndProvider backend={HTML5Backend}>
      <ObbrazzDemoInner />
    </DndProvider>
  );
}
