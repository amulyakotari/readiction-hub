import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen } from "lucide-react";

export default function Genres() {
  const [genreStats, setGenreStats] = useState<any[]>([]);

  useEffect(() => {
    fetchGenreStats();
  }, []);

  const fetchGenreStats = async () => {
    const { data } = await supabase
      .from("books")
      .select("genre");
    
    if (data) {
      const stats = data.reduce((acc: any, book) => {
        acc[book.genre] = (acc[book.genre] || 0) + 1;
        return acc;
      }, {});

      setGenreStats(
        Object.entries(stats).map(([genre, count]) => ({ genre, count }))
      );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Browse by Genre</h1>
          <p className="text-muted-foreground">Explore books by your favorite genres</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {genreStats.map(({ genre, count }) => (
            <Link to={`/books?genre=${genre}`} key={genre}>
              <Card className="hover:shadow-lg transition-shadow h-full cursor-pointer group">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <BookOpen className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
                    <Badge variant="secondary">{count} books</Badge>
                  </div>
                  <CardTitle className="text-2xl">{genre}</CardTitle>
                  <CardDescription>
                    Discover {count} amazing {genre.toLowerCase()} {count === 1 ? "book" : "books"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Click to explore all {genre.toLowerCase()} titles
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}