"use client";
import Link from 'next/link';
import {  TrendingUp, Shield, Smartphone } from "lucide-react";
import Image from "next/image";
import { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const images = [
    { src: "/travel-7.png", caption: "🚀 Exceptional Journey" },
    { src: "/travel-6.png", caption: "💎 Absolute Comfort" },
    { src: "/travel-5.png", caption: "🌟 Elite Service" },
    { src: "/travel-4.png", caption: "⚡ Premium Speed" },
    { src: "/travel-3.png", caption: "🎯 Total Precision" }
  ];
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const imagesContainerRef = useRef(null);

   useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // ⏱️ Change every 3 seconds

    return () => clearInterval(interval);
  }, [images.length]);
  return (
  
    <section className="trip-hero bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-16 md:py-24">
       <h1 className="text-3xl text-center md:text-5xl font-bold text-white mb-8 ">
        Get your family Happy with ExpenseTracker
      </h1>
      <div className="container mx-auto px-4">
        
          <div className="max-w-5xl mx-auto text-center rounded-xl " style={{
            backgroundImage: "url('/cities-background.png')"
          }}>
            <h2 className="  text-3xl font-bold  px-89 py-29 text-white-900">
              <Button className="relative overflow-hidden bg-gradient-to-r from-[#c4ec4f] to-[#1e3a8a] text-white hover:from-[#d4fc5f] hover:to-[#2a4baa] px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
                <Link href="/login" className="text-white no-underline">
                  Get started with us →
                </Link>
              </Button>
            </h2>
            <br/>
          </div>
          <br/>
        <div className="max-w-5xl mx-auto text-center">
          {/* Features avec icônes améliorées */}
          <div className="trip-features flex flex-wrap justify-center gap-6 mb-10">
            <div className="trip-feature flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <div className="trip-feature-icon bg-accent/20 p-2 rounded-full">
                <TrendingUp className="text-accent" size={28} />
              </div>
              <div className="trip-feature-text text-sm font-medium">Real-time tracking</div>
            </div>
            <div className="trip-feature flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <div className="trip-feature-icon bg-accent/20 p-2 rounded-full">
                <Shield className="text-accent" size={28} />
              </div>
              <div className="trip-feature-text text-sm font-medium">24/7 Secure</div>
            </div>
            <div className="trip-feature flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <div className="trip-feature-icon bg-accent/20 p-2 rounded-full">
                <Smartphone className="text-accent" size={28} />
              </div>
              <div className="trip-feature-text text-sm font-medium">Mobile application</div>
            </div>
          </div>
           <p className="text-lg text-gray-400 min-w-md">
            Stop worrying about how to manage your expenses and business trips.
            
          </p>
          <h3  className="text-3xl font-bold text-white-800">Our solution simplifies everything for you.</h3>
          <br/>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="relative overflow-hidden bg-gradient-to-r from-[#c4ec4f] to-[#1e3a8a] text-white hover:from-[#d4fc5f] hover:to-[#2a4baa] px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
              <Link href="/login" className="text-white no-underline">
                Log In / Sign Up Now →
              </Link>
            </Button>
          </div>
          <br/>
          
          {/* Carousel d'images */}
          <div className="mb-8">
            <div className="images-container overflow-hidden rounded-2xl bg-white/10 backdrop-blur-sm p-4">
              <h3 className="text-2xl text-gray-300 font-bold mb-6">Choose the budget that suits you</h3>
              <div 
                className="images-track flex transition-transform duration-400 ease-in-out"
                style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
                ref={imagesContainerRef}
              >
                {images.map((image, index) => (
                  <div key={index} className="image-slide min-w-full flex flex-col items-center p-4">
                    <div className="relative w-138 h-78 mx-auto mb-4">
                      <Image 
                        src={image.src} 
                        alt={`Trip ${index + 1}`} 
                        fill
                        className="object-cover rounded-xl"
                      />
                    </div>
                    <div className="caption bg-gradient-to-r from-[#c4ec4f] to-[#1e3a8a] text-accent-foreground px-4 py-2 rounded-full font-medium">
                      {image.caption}
                    </div>
                  </div>
                ))}
              </div>
              <div className="image-dots flex justify-center mt-4 gap-2 ">
                {images.map((_, index) => (
                  <button
                    key={index}
                    className={`image-dot w-3 h-3 rounded-full transition-all  ${
                      index === currentImageIndex ? 'bg-gradient-to-r from-[#c4ec4f] to-[#1e3a8a]' : 'bg-white/30'
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Avis clients */}
          <div className="trip-reviews flex flex-wrap items-center justify-center gap-4 mb-8">
            <div className="trip-reviews-text text-sm">
              <span>Our customers say </span>
              <span className="trip-reviews-rating font-bold text-yellow-300">Excellent</span>
            </div>
            <div className="trip-reviews-score bg-white/10 backdrop-blur-sm rounded-xl px-3 py-2 flex items-baseline">
              <span className="trip-reviews-number font-bold text-lg">4.8</span>
              <span className="trip-reviews-out-of text-sm ml-1">out of 5</span>
            </div>
            <div className="trip-reviews-based text-sm opacity-80">based on 12,458 reviews</div>
          </div>

          <p className="text-lg opacity-90 max-w-2xl mx-auto mb-6">
            Manage your personal finances with our modern application. Track your expenses, analyze your habits
            and achieve your financial goals.
          </p>

          <div className="trip-explore flex items-center justify-center gap-2 text-sm">
            <span>Discover our features</span>
            <span className="trip-explore-asia bg-gradient-to-r from-[#c4ec4f] to-[#1e3a8a] text-accent-foreground px-3 py-1 rounded-full font-medium animate-pulse">
              Free
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}