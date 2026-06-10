import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    console.log('Metal Language Support extension is now active!');

    // Register hover provider for Metal built-in functions
    const hoverProvider = vscode.languages.registerHoverProvider('metal', {
        provideHover(document: vscode.TextDocument, position: vscode.Position, token: vscode.CancellationToken) {
            const range = document.getWordRangeAtPosition(position);
            const word = document.getText(range);
            
            const metalFunctions: { [key: string]: string } = {
                'normalize': 'Normalizes a vector to unit length.\n\n`normalize(vector)` → Returns vector / length(vector)',
                'dot': 'Computes the dot product of two vectors.\n\n`dot(x, y)` → Returns sum of x[i] * y[i]',
                'cross': 'Computes the cross product of two 3D vectors.\n\n`cross(x, y)` → Returns perpendicular vector to both x and y',
                'length': 'Computes the length of a vector.\n\n`length(vector)` → Returns sqrt(dot(vector, vector))',
                'distance': 'Computes the distance between two points.\n\n`distance(p1, p2)` → Returns length(p1 - p2)',
                'mix': 'Linear interpolation between two values.\n\n`mix(x, y, a)` → Returns x * (1 - a) + y * a',
                'clamp': 'Clamps a value between minimum and maximum.\n\n`clamp(x, min, max)` → Returns min(max(x, min), max)',
                'smoothstep': 'Smooth interpolation with cubic Hermite.\n\n`smoothstep(edge0, edge1, x)` → Returns smooth transition from 0 to 1',
                'sample': 'Samples a texture with a sampler.\n\n`texture.sample(sampler, coordinates)` → Returns sampled color',
                'kernel': 'Defines a compute kernel function.\n\n`kernel void function_name(parameters)` → GPU compute function',
                'vertex': 'Defines a vertex shader function.\n\n`vertex VertexOut function_name(VertexIn in [[stage_in]])` → Vertex processing',
                'fragment': 'Defines a fragment shader function.\n\n`fragment float4 function_name(VertexOut in [[stage_in]])` → Pixel processing'
            };

            if (metalFunctions[word]) {
                const hoverText = new vscode.MarkdownString(metalFunctions[word]);
                hoverText.isTrusted = true;
                return new vscode.Hover(hoverText);
            }
        }
    });

    // Register completion provider for Metal
    const completionProvider = vscode.languages.registerCompletionItemProvider('metal', {
        provideCompletionItems(document: vscode.TextDocument, position: vscode.Position, token: vscode.CancellationToken, context: vscode.CompletionContext) {
            const completions: vscode.CompletionItem[] = [];

            // Add Metal built-in functions
            const functions = ['normalize', 'dot', 'cross', 'length', 'distance', 'mix', 'clamp', 'smoothstep', 'sample', 'read', 'write'];
            functions.forEach(func => {
                const completion = new vscode.CompletionItem(func, vscode.CompletionItemKind.Function);
                completion.detail = 'Metal built-in function';
                completions.push(completion);
            });

            // Add Metal types
            const types = ['float', 'float2', 'float3', 'float4', 'half', 'half2', 'half3', 'half4', 'int', 'int2', 'int3', 'int4'];
            types.forEach(type => {
                const completion = new vscode.CompletionItem(type, vscode.CompletionItemKind.Keyword);
                completion.detail = 'Metal data type';
                completions.push(completion);
            });

            return completions;
        }
    });

    // Register command for creating new Metal file
    const createMetalFileCommand = vscode.commands.registerCommand('metal.createFile', async () => {
        const fileName = await vscode.window.showInputBox({
            prompt: 'Enter Metal file name',
            placeHolder: 'shader.metal'
        });

        if (fileName) {
            const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
            if (workspaceFolder) {
                const filePath = vscode.Uri.joinPath(workspaceFolder.uri, fileName.endsWith('.metal') ? fileName : `${fileName}.metal`);
                
                const template = `// Metal Shader Template
#include <metal_stdlib>
using namespace metal;

// Vertex input structure
struct VertexIn {
    float3 position [[attribute(0)]];
    float2 texCoord [[attribute(1)]];
};

// Vertex output structure
struct VertexOut {
    float4 position [[position]];
    float2 texCoord;
};

// Vertex shader
vertex VertexOut vertex_main(VertexIn in [[stage_in]]) {
    VertexOut out;
    out.position = float4(in.position, 1.0);
    out.texCoord = in.texCoord;
    return out;
}

// Fragment shader
fragment float4 fragment_main(VertexOut in [[stage_in]]) {
    return float4(1.0, 0.0, 0.0, 1.0); // Red color
}
`;

                await vscode.workspace.fs.writeFile(filePath, new Uint8Array(Buffer.from(template, 'utf8')));
                const document = await vscode.workspace.openTextDocument(filePath);
                await vscode.window.showTextDocument(document);
            }
        }
    });

    context.subscriptions.push(hoverProvider, completionProvider, createMetalFileCommand);
}

export function deactivate() {
    console.log('Metal Language Support extension is deactivated.');
}