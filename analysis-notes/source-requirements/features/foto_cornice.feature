@c4-id:dc487e23-0a3f-05ad-a17e-92db88a7daab
Feature: Stampa della propria foto

  As a cliente del negozio
  I want caricare la mia foto e riceverla stampata nella cornice
  So that avere un ricordo mio senza costi di stampa

  # Per ora la stampa è disponibile solo su carta fotografica
  # La stampa è un servizio in omaggio: non modifica il prezzo
  Background:
    Given sto configurando una cornice 13x18 con profilo "Classico" e passe-partout "Bianco"
