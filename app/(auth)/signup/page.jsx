"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import "./page.css";
import "./signup.module.css";
import Image from "next/image";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [nom, setNom] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    try {
      const res = await fetch("http://localhost:8034/rest/$catalog/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify([
          { nom,
            email,
            password,
          },
        ]),
      });

      const data = await res.json();

      if (data.result && data.result.success) {
        router.push(`/login`);
      } else {
        setError(data.result?.message || "Erreur lors de l'inscription");
      }
    } catch (err) {
      setError("Erreur réseau : " + err.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div style={{textAlign:'center'}}>
                  <div style={{fontSize:44, color:'#fff', width:48, height:68, borderRadius:24, display:'inline-flex', alignItems:'center', justifyContent:'center'}}>   
                    <Image 
                      src="/4d-logo.png" 
                      alt="4D Logo" 
                      width={52} 
                      height={52}
                      className="h-8 w-auto"
                    />
                  </div>
      
        
        <h1 className="login-title">Créer un compte</h1>
        <p className="login-subtitle">Rejoignez ExpenseTracker</p>

</div>
        <form onSubmit={handleSubmit} className="login-form">
          <label>Nom d'utilisateur</label>
          <input
            type="nom"
            placeholder="votre nom d'utilisateur"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
          />
          <label>Email</label>
          <input
            type="email"
            placeholder="votre@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Mot de passe</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label>Confirmer le mot de passe</label>
          <input
            type="password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit"  className="login-button">
            → S'inscrire
          </button>
        </form>

        <p className="login-footer">
          Déjà un compte ? <a href="/login">Se connecter</a>
        </p>
      </div>
    </div>
  );
}
