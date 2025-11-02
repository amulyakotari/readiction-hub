import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function Books() {
  const [books, setBooks] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchParams] = useSearchParams();
  const genreFilter = searchParams.get("genre");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const { data } = await supabase
      .from("books")
      .select("*")
      .order("title");
    
    if (data) setBooks(data);
  };

  const filteredBooks = books.filter((book) => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.genre.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesGenre = !genreFilter || book.genre.toLowerCase() === genreFilter.toLowerCase();
    
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">
            {genreFilter ? `${genreFilter} Books` : "Book Collection"}
          </h1>
          <p className="text-muted-foreground mb-6">
            {genreFilter ? `Showing all ${genreFilter} books` : "Browse our extensive collection of books"}
          </p>
          
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search books, authors, or genres..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBooks.map((book) => (
            <Card key={book.id} className="hover:shadow-lg transition-shadow flex flex-col">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary">{book.genre}</Badge>
                  <Badge variant={book.available_copies > 0 ? "default" : "destructive"}>
                    {book.available_copies > 0 ? `${book.available_copies} Available` : "Out of Stock"}
                  </Badge>
                </div>
                <CardTitle className="line-clamp-2">{book.title}</CardTitle>
                <CardDescription>{book.author}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {book.description}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Published: {book.publication_year}
                </p>
              </CardContent>
              <CardFooter className="flex justify-between items-center">
                <div className="text-sm">
                  <p className="text-muted-foreground">Rent: ${book.rent_price}</p>
                  <p className="text-muted-foreground">Buy: ${book.buy_price}</p>
                </div>
                <Button size="sm" asChild>
                  <Link to={`/books/${book.id}`}>View</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No books found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}