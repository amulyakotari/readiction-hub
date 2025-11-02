import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Users, Sparkles, Heart } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4">About Readiction</h1>
            <p className="text-xl text-muted-foreground">
              Your gateway to endless stories and knowledge
            </p>
          </div>

          <div className="prose prose-lg mx-auto mb-12">
            <p className="text-muted-foreground">
              Welcome to Readiction, where the love of reading meets modern technology. 
              We're more than just a library – we're a community of book lovers dedicated 
              to making literature accessible to everyone.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card>
              <CardHeader>
                <BookOpen className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To create a seamless reading experience by providing easy access to 
                  a vast collection of books, whether you want to rent for a quick read 
                  or purchase to build your personal library.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Sparkles className="h-8 w-8 text-primary mb-2" />
                <CardTitle>AI-Powered Discovery</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Our intelligent chatbot helps you discover your next favorite book 
                  through personalized recommendations based on your reading preferences 
                  and history.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Community First</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Join thousands of readers who share reviews, recommendations, and their 
                  love for literature. Reading is better when shared with others.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Heart className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Flexible Options</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Whether you're a casual reader or a book collector, we offer flexible 
                  rental and purchase options to suit every reading style and budget.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-br from-primary/10 to-accent/10">
            <CardHeader>
              <CardTitle className="text-2xl">Our Story</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Founded by book enthusiasts who wanted to bridge the gap between 
                traditional libraries and modern digital convenience, Readiction was 
                born from a simple idea: everyone deserves access to great books.
              </p>
              <p className="text-muted-foreground">
                We combine the charm of browsing through a curated collection with 
                the power of technology to make discovering and enjoying books easier 
                than ever before. Our AI-powered recommendation system learns your 
                preferences and helps you find hidden gems you might have never discovered.
              </p>
              <p className="text-muted-foreground">
                Today, we're proud to serve a growing community of readers, offering 
                everything from timeless classics to the latest bestsellers across all 
                genres. Join us in celebrating the joy of reading!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}