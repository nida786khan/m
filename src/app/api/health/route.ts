import { NextResponse } from 'next/server';

export async function GET() {
  // In a real application, you would check connections to dependent services.
  // For this demo, we'll return a mock status.
  const healthStatus = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    services: {
      arcGateway: {
        status: 'healthy',
        message: 'Mock connection to ARC_TESTNET_RPC_URL is successful.',
      },
      circleApi: {
        status: 'healthy',
        message: 'Mock connection to Circle API is successful.',
      },
    },
  };

  return NextResponse.json(healthStatus);
}
