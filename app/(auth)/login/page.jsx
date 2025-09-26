
'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../context/AuthContext';
import Image from "next/image";
import "./page.css";
import "./login.module.css";

export default function LoginPage(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) =>{
    e.preventDefault();
    setError('');
    try{
      const r = await login({email,password});
      if(r.ok){
        // redirect depending on role
        const role = r.user.role;
        if(role === 'admin') router.push('/admin');
        else router.push('/user');
      }else{
        setError(r.message || 'Erreur de connexion');
      }
    }catch(err){
      setError('Erreur réseau: ' + err.message);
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
             
        <h1 className="login-title">ExpenseTracker</h1>
        <p className="login-subtitle">Connectez-vous à votre compte</p>

        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <label>Email</label>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required />

          <label>Mot de passe</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="login-button" >→ Se connecter</button>
        </form>

        <p className="login-footer">
          Déjà un compte ? <a href="/signup">S’inscrire</a>
        </p>
      </div>
    </div>
  );
}