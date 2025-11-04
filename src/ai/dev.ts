import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-transactions.ts';
import '@/ai/flows/parse-payment-intent.ts';