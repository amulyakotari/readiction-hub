import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User } from "@supabase/supabase-js";
import { Calendar, Book, Phone, CreditCard, Mail, User as UserIcon } from "lucide-react";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<any>(null);
  const [borrowingRecords, setBorrowingRecords] = useState<any[]>([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
        fetchProfile(session.user.id);
        fetchBorrowingRecords(session.user.id);
      }
    });
  }, [navigate]);

  const fetchProfile = async (userId: string) => {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();
    
    if (data) setProfile(data);
  };

  const fetchBorrowingRecords = async (userId: string) => {
    const { data } = await supabase
      .from("borrowing_records")
      .select(`
        *,
        books (title, author, genre)
      `)
      .eq("user_id", userId)
      .order("borrow_date", { ascending: false });
    
    if (data) setBorrowingRecords(data);
  };

  if (!user || !profile) {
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
        <h1 className="text-4xl font-bold mb-8">My Profile</h1>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
              <CardDescription>Your personal details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <UserIcon className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-medium">{profile.full_name}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{user.email}</p>
                </div>
              </div>

              {profile.phone_number && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{profile.phone_number}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Membership</p>
                  <Badge variant="secondary" className="mt-1">
                    {profile.membership_type}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Member Since</p>
                  <p className="font-medium">
                    {new Date(profile.membership_start_date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Borrowing History</CardTitle>
              <CardDescription>Your book transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {borrowingRecords.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No borrowing history yet. Start exploring books!
                  </p>
                ) : (
                  borrowingRecords.map((record) => (
                    <div
                      key={record.id}
                      className="p-4 border rounded-lg flex justify-between items-start"
                    >
                      <div className="flex-1">
                        <div className="flex items-start gap-3">
                          <Book className="h-5 w-5 text-primary mt-1" />
                          <div>
                            <h4 className="font-semibold">{record.books.title}</h4>
                            <p className="text-sm text-muted-foreground">
                              by {record.books.author}
                            </p>
                            <div className="flex gap-2 mt-2">
                              <Badge variant="outline">{record.books.genre}</Badge>
                              <Badge
                                variant={
                                  record.transaction_type === "buy"
                                    ? "default"
                                    : "secondary"
                                }
                              >
                                {record.transaction_type}
                              </Badge>
                              <Badge
                                variant={
                                  record.status === "returned"
                                    ? "default"
                                    : record.status === "overdue"
                                    ? "destructive"
                                    : "secondary"
                                }
                              >
                                {record.status}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-right text-sm text-muted-foreground">
                        <p>Borrowed: {new Date(record.borrow_date).toLocaleDateString()}</p>
                        {record.transaction_type === "rent" && (
                          <p>Due: {new Date(record.due_date).toLocaleDateString()}</p>
                        )}
                        {record.return_date && (
                          <p>Returned: {new Date(record.return_date).toLocaleDateString()}</p>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}