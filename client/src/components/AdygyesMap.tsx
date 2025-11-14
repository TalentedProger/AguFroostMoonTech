import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Navigation, Heart, X } from "lucide-react";
import { adygyesPlaces } from "@/data/projects";
import type { AdygyesPlace } from "@shared/schema";

export default function AdygyesMap() {
  const [selectedPlace, setSelectedPlace] = useState<AdygyesPlace | null>(null);

  return (
    <div className="relative">
      <Card className="overflow-hidden">
        <div className="relative h-[600px] bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-950 dark:to-blue-950">
          {/* Map background */}
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/50">
            <div className="text-center">
              <MapPin className="h-16 w-16 mx-auto mb-2" />
              <p>Интерактивная карта Адыгеи</p>
            </div>
          </div>

          {/* Markers */}
          {adygyesPlaces.map((place, index) => (
            <motion.button
              key={place.id}
              className="absolute group"
              style={{
                left: `${20 + index * 20}%`,
                top: `${30 + (index % 2) * 30}%`,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              whileHover={{ scale: 1.2 }}
              onClick={() => setSelectedPlace(place)}
              data-testid={`button-map-marker-${place.id}`}
            >
              {/* Pulse animation */}
              <motion.div
                className="absolute inset-0 bg-primary/30 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              
              {/* Marker icon */}
              <div className="relative z-10 w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg border-2 border-background">
                <MapPin className="h-5 w-5 text-primary-foreground" />
              </div>

              {/* Tooltip on hover */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="bg-background border border-border rounded-lg px-3 py-1 shadow-lg whitespace-nowrap">
                  <p className="text-sm font-semibold">{place.name}</p>
                </div>
              </div>
            </motion.button>
          ))}

          {/* Selected place popup */}
          <AnimatePresence>
            {selectedPlace && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 w-full max-w-md mx-4"
              >
                <Card className="shadow-2xl">
                  <CardHeader className="relative">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2"
                      onClick={() => setSelectedPlace(null)}
                      data-testid="button-close-popup"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                    <div className="aspect-[3/2] bg-muted rounded-lg mb-4 overflow-hidden">
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        {selectedPlace.name}
                      </div>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{selectedPlace.name}</CardTitle>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-semibold">{selectedPlace.rating}</span>
                          </div>
                          <Badge variant="secondary" className="capitalize">
                            {selectedPlace.category === "nature" && "Природа"}
                            {selectedPlace.category === "culture" && "Культура"}
                            {selectedPlace.category === "adventure" && "Приключения"}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-base">
                      {selectedPlace.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      <Button className="flex-1" data-testid="button-route">
                        <Navigation className="mr-2 h-4 w-4" />
                        Маршрут
                      </Button>
                      <Button variant="outline" className="flex-1" data-testid="button-favorite">
                        <Heart className="mr-2 h-4 w-4" />
                        В избранное
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Overlay when popup is open */}
          {selectedPlace && (
            <div
              className="absolute inset-0 bg-background/50 backdrop-blur-sm z-10"
              onClick={() => setSelectedPlace(null)}
            />
          )}
        </div>
      </Card>
    </div>
  );
}
