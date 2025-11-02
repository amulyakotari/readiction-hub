import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, ArrowRight, Sparkles } from "lucide-react";
import { User } from "@supabase/supabase-js";
import heroImage from "@/assets/hero-library.jpg";

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [featuredBooks, setFeaturedBooks] = useState<any[]>([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const fetchFeaturedBooks = async () => {
      const { data } = await supabase
        .from("books")
        .select("*")
        .limit(3);
      
      if (data) setFeaturedBooks(data);
    };

    fetchFeaturedBooks();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section 
        className="relative h-[600px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto px-4 text-center z-10">
          <Badge className="mb-4 bg-accent/20 text-accent-foreground border-accent">
            <Sparkles className="h-3 w-3 mr-1" />
            AI-Powered Book Discovery
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            Welcome to Readiction
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Your personal gateway to endless stories. Discover, rent, or buy your next favorite book.
          </p>
          <div className="flex gap-4 justify-center">
            {user ? (
              <Button size="lg" asChild>
                <Link to="/books">
                  Browse Collection <BookOpen className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            ) : (
              <Button size="lg" asChild>
                <Link to="/auth">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            )}
            <Button size="lg" variant="secondary" asChild>
              <Link to="/genres">Explore Genres</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Books</h2>
          <p className="text-muted-foreground text-lg">Handpicked selections just for you</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featuredBooks.map((book) => (
            <Card key={book.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <Badge variant="secondary">{book.genre}</Badge>
                  <Badge variant={book.available_copies > 0 ? "default" : "destructive"}>
                    {book.available_copies > 0 ? "Available" : "Out of Stock"}
                  </Badge>
                </div>
                <CardTitle className="line-clamp-1">{book.title}</CardTitle>
                <CardDescription>{book.author}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {book.description}
                </p>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Rent: ${book.rent_price}</p>
                  <p className="text-sm text-muted-foreground">Buy: ${book.buy_price}</p>
                </div>
                <Button asChild>
                  <Link to={`/books/${book.id}`}>View Details</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" asChild>
            <Link to="/books">
              View All Books <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}