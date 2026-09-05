export interface FAQItemRo {
  q: string;
  a: string;
}

export function buildFAQSchemaRo(slug: string) {
  const faqs = TOOL_FAQ_RO[slug];
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export const TOOL_FAQ_RO: Record<string, FAQItemRo[]> = {
  "calculator-profit-bitcoin": [
    {
      q: "Cum funcționează instrumentul Calculator Profit Bitcoin?",
      a: "Calculator Profit Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-dca-bitcoin": [
    {
      q: "Cum funcționează instrumentul Calculator DCA Bitcoin?",
      a: "Calculator DCA Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "convertor-satoshi-ron": [
    {
      q: "Cum funcționează instrumentul Convertor Satoshi în RON?",
      a: "Convertor Satoshi în RON utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "indice-frica-lacomie-bitcoin": [
    {
      q: "Cum funcționează instrumentul Indice Frică și Lăcomie Bitcoin?",
      a: "Indice Frică și Lăcomie Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "numaratoare-inversa-halving-bitcoin": [
    {
      q: "Cum funcționează instrumentul Numărătoare Inversă Halving Bitcoin?",
      a: "Numărătoare Inversă Halving Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-profitabilitate-mining-bitcoin": [
    {
      q: "Cum funcționează instrumentul Calculator Profitabilitate Mining Bitcoin?",
      a: "Calculator Profitabilitate Mining Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-roi-crypto": [
    {
      q: "Cum funcționează instrumentul Calculator ROI Crypto?",
      a: "Calculator ROI Crypto utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-impozit-crypto-romania": [
    {
      q: "Cum funcționează instrumentul Calculator Impozit Crypto România?",
      a: "Calculator Impozit Crypto România utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-levier-pnl-crypto": [
    {
      q: "Cum funcționează instrumentul Calculator Levier & PnL Crypto?",
      a: "Calculator Levier & PnL Crypto utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "daca-as-fi-cumparat-bitcoin": [
    {
      q: "Cum funcționează instrumentul Dacă aș fi Cumpărat Bitcoin?",
      a: "Dacă aș fi Cumpărat Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-lichidare-crypto": [
    {
      q: "Cum funcționează instrumentul Calculator Preț Lichidare Crypto?",
      a: "Calculator Preț Lichidare Crypto utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-randament-staking-crypto": [
    {
      q: "Cum funcționează instrumentul Calculator Randament Staking Crypto?",
      a: "Calculator Randament Staking Crypto utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-cagr-bitcoin": [
    {
      q: "Cum funcționează instrumentul Calculator CAGR Bitcoin?",
      a: "Calculator CAGR Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-marime-pozitie-crypto": [
    {
      q: "Cum funcționează instrumentul Calculator Mărime Poziție Crypto?",
      a: "Calculator Mărime Poziție Crypto utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-valoare-viitoare-bitcoin": [
    {
      q: "Cum funcționează instrumentul Calculator Valoare Viitoare Bitcoin?",
      a: "Calculator Valoare Viitoare Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-portofoliu-crypto": [
    {
      q: "Cum funcționează instrumentul Calculator Portofoliu Crypto?",
      a: "Calculator Portofoliu Crypto utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "convertor-valutar-bitcoin-ron": [
    {
      q: "Cum funcționează instrumentul Convertor Valutar Bitcoin RON?",
      a: "Convertor Valutar Bitcoin RON utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "convertor-unitati-bitcoin": [
    {
      q: "Cum funcționează instrumentul Convertor Unități Bitcoin?",
      a: "Convertor Unități Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "convertor-hashrate-bitcoin": [
    {
      q: "Cum funcționează instrumentul Convertor Hashrate Bitcoin?",
      a: "Convertor Hashrate Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-taxe-tranzactie-bitcoin": [
    {
      q: "Cum funcționează instrumentul Calculator Taxe Tranzacție Bitcoin?",
      a: "Calculator Taxe Tranzacție Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "validator-adrese-bitcoin": [
    {
      q: "Cum funcționează instrumentul Validator Adrese Bitcoin?",
      a: "Validator Adrese Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "grafic-curcubeu-bitcoin": [
    {
      q: "Cum funcționează instrumentul Grafic Curcubeu Bitcoin (Rainbow Chart)?",
      a: "Grafic Curcubeu Bitcoin (Rainbow Chart) utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-maxim-istoric-ath-bitcoin": [
    {
      q: "Cum funcționează instrumentul Calculator Maxim Istoric (ATH) Bitcoin?",
      a: "Calculator Maxim Istoric (ATH) Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-inflatie-bitcoin": [
    {
      q: "Cum funcționează instrumentul Calculator Inflație Bitcoin?",
      a: "Calculator Inflație Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-milionar-bitcoin": [
    {
      q: "Cum funcționează instrumentul Calculator Milionar Bitcoin?",
      a: "Calculator Milionar Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-obiectiv-satoshi": [
    {
      q: "Cum funcționează instrumentul Calculator Obiectiv Acumulare Satoshi?",
      a: "Calculator Obiectiv Acumulare Satoshi utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-pret-post-halving-bitcoin": [
    {
      q: "Cum funcționează instrumentul Calculator Preț Post-Halving Bitcoin?",
      a: "Calculator Preț Post-Halving Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-tinta-profit-take-profit": [
    {
      q: "Cum funcționează instrumentul Calculator Țintă de Profit (Take Profit) Crypto?",
      a: "Calculator Țintă de Profit (Take Profit) Crypto utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-comisioane-bancomat-bitcoin": [
    {
      q: "Cum funcționează instrumentul Calculator Comisioane Bancomat (ATM) Bitcoin?",
      a: "Calculator Comisioane Bancomat (ATM) Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-percentila-bogatie-bitcoin": [
    {
      q: "Cum funcționează instrumentul Calculator Percentilă Avuție Bitcoin?",
      a: "Calculator Percentilă Avuție Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-scadere-pret-mediu-crypto": [
    {
      q: "Cum funcționează instrumentul Calculator Scădere Preț Mediu Crypto?",
      a: "Calculator Scădere Preț Mediu Crypto utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-piata-bear-minim-bitcoin": [
    {
      q: "Cum funcționează instrumentul Calculator Minim Piață Bear Bitcoin?",
      a: "Calculator Minim Piață Bear Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-comisioane-burse-crypto": [
    {
      q: "Cum funcționează instrumentul Calculator Comisioane Burse Crypto?",
      a: "Calculator Comisioane Burse Crypto utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "model-stock-to-flow-bitcoin": [
    {
      q: "Cum funcționează instrumentul Model Stock-to-Flow (S2F) Bitcoin?",
      a: "Model Stock-to-Flow (S2F) Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
  "calculator-pensie-fire-bitcoin": [
    {
      q: "Cum funcționează instrumentul Calculator Pensie & FIRE Bitcoin?",
      a: "Calculator Pensie & FIRE Bitcoin utilizează modele matematice financiare consacrate corelate cu date de piață în timp real. Instrumentul deduce comisioanele de schimb, spread-ul și costurile de tranzacție pentru a-ți arăta cifre nete exacte."
    },
    {
      q: "Reprezintă aceste calcule sfaturi financiare?",
      a: "Nu. Toate instrumentele și ghidurile de pe BTCCO sunt puse la dispoziție exclusiv în scop educativ și informativ. Piața criptomonedelor implică riscuri majore. Fă întotdeauna propria cercetare (DYOR) înainte de a investi."
    },
    {
      q: "Salvați sumele introduse sau datele portofoliului meu?",
      a: "Nu. Toate calculele matematice se execută exclusiv local în browserul tău web (Client-Side). Nicio sumă, valoare de portofoliu sau parametru de tranzacție nu este trimisă sau stocată pe serverele noastre."
    },
    {
      q: "Cât de des sunt actualizate prețurile și datele de piață?",
      a: "Cotațiile de preț pentru Bitcoin și alte active crypto sunt preluate prin API-uri publice securizate și reîmprospătate automat în fiecare minut pentru a garanta acuratețea datelor."
    }
  ],
};
