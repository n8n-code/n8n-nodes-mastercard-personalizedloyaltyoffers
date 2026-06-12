import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class MastercardPersonalizedloyaltyoffersApi implements ICredentialType {
        name = 'N8nDevMastercardPersonalizedloyaltyoffersApi';

        displayName = 'Mastercard Personalizedloyaltyoffers API';

        icon: Icon = { light: 'file:../nodes/MastercardPersonalizedloyaltyoffers/mastercard-personalizedloyaltyoffers.svg', dark: 'file:../nodes/MastercardPersonalizedloyaltyoffers/mastercard-personalizedloyaltyoffers.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Mastercard Personalizedloyaltyoffers API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
