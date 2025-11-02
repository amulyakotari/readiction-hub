import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { ArrowLeft, ShoppingCart, BookOpen } from "lucide-react";
import { User } from "@supabase/supabase-js";

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState<any>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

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
    if (id) fetchBook();
  }, [id]);

  const fetchBook = async () => {
    const { data } = await supabase
      .from("books")
      .select("*")
      .eq("id", id)
      .single();
    
    if (data) setBook(data);
  };

  const handleTransaction = async (type: "rent" | "buy") => {
    if (!user) {
      toast.error("Please sign in to continue");
      navigate("/auth");
      return;
    }

    if (book.available_copies === 0) {
      toast.error("This book is currently out of stock");
      return;
    }

    setLoading(true);

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + (type === "rent" ? 14 : 0));

    const { error } = await supabase
      .from("borrowing_records")
      .insert({
        user_id: user.id,
        book_id: book.id,
        due_date: dueDate.toISOString(),
        transaction_type: type,
      });

    setLoading(false);

    if (error) {
      toast.error("Failed to complete transaction");
    } else {
      toast.success(`Book ${type === "rent" ? "rented" : "purchased"} successfully!`);
      fetchBook();
      navigate("/profile");
    }
  };

  if (!book) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex gap-2 mb-4">
                  <Badge variant="secondary">{book.genre}</Badge>
                  <Badge variant={book.available_copies > 0 ? "default" : "destructive"}>
                    {book.available_copies > 0 ? `${book.available_copies} Available` : "Out of Stock"}
                  </Badge>
                </div>
                <CardTitle className="text-3xl">{book.title}</CardTitle>
                <CardDescription className="text-lg">{book.author}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Description</h3>
                    <p className="text-muted-foreground">{book.description}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <p className="text-sm text-muted-foreground">Publication Year</p>
                      <p className="font-medium">{book.publication_year}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">ISBN</p>
                      <p className="font-medium">{book.isbn}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Copies</p>
                      <p className="font-medium">{book.total_copies}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Available</p>
                      <p className="font-medium">{book.available_copies}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Get This Book</CardTitle>
                <CardDescription>Choose how you'd like to enjoy this book</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border rounded-lg space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold flex items-center gap-2">
                        <BookOpen className="h-4 w-4" />
                        Rent for 14 days
                      </p>
                      <p className="text-2xl font-bold text-primary">${book.rent_price}</p>
                    </div>
                    <Button
                      onClick={() => handleTransaction("rent")}
                      disabled={loading || book.available_copies === 0}
                    >
                      Rent Now
                    </Button>
                  </div>
                </div>

                <div className="p-4 border rounded-lg space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold flex items-center gap-2">
                        <ShoppingCart className="h-4 w-4" />
                        Buy to own
                      </p>
                      <p className="text-2xl font-bold text-primary">${book.buy_price}</p>
                    </div>
                    <Button
                      onClick={() => handleTransaction("buy")}
                      disabled={loading || book.available_copies === 0}
                      variant="secondary"
                    >
                      Buy Now
                    </Button>
                  </div>
                </div>

                {book.available_copies === 0 && (
                  <p className="text-sm text-destructive text-center">
                    This book is currently out of stock. Check back later!
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}