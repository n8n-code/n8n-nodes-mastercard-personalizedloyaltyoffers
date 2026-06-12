import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class MastercardPersonalizedloyaltyoffers implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Mastercard Personalizedloyaltyoffers',
                name: 'N8nDevMastercardPersonalizedloyaltyoffers',
                icon: { light: 'file:./mastercard-personalizedloyaltyoffers.svg', dark: 'file:./mastercard-personalizedloyaltyoffers.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'API delivers personalized financial content for Mastercard banking apps.',
                defaults: { name: 'Mastercard Personalizedloyaltyoffers' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevMastercardPersonalizedloyaltyoffersApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
