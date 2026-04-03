import { config } from 'dotenv';
config();

import '@/ai/flows/generate-claim-summary-flow.ts';
import '@/ai/flows/extract-claim-details-flow.ts';
import '@/ai/flows/detect-claim-discrepancies-flow.ts';