// Example Metal Shader
// This demonstrates the syntax highlighting and features of the Metal Language Support extension

#include <metal_stdlib>
using namespace metal;

// Vertex input structure with attributes
struct VertexIn {
    float3 position [[attribute(0)]];
    float2 texCoord [[attribute(1)]];
    float3 normal [[attribute(2)]];
};

// Vertex output structure
struct VertexOut {
    float4 position [[position]];
    float2 texCoord;
    float3 worldNormal;
    float3 worldPosition;
};

// Uniforms structure
struct Uniforms {
    float4x4 modelViewProjectionMatrix;
    float4x4 modelMatrix;
    float4x4 normalMatrix;
    float3 lightPosition;
    float3 cameraPosition;
    float time;
};

// Vertex shader
vertex VertexOut vertex_main(VertexIn in [[stage_in]],
                            constant Uniforms& uniforms [[buffer(1)]]) {
    VertexOut out;
    
    // Transform position to clip space
    out.position = uniforms.modelViewProjectionMatrix * float4(in.position, 1.0);
    
    // Pass through texture coordinates
    out.texCoord = in.texCoord;
    
    // Transform normal to world space
    out.worldNormal = normalize((uniforms.normalMatrix * float4(in.normal, 0.0)).xyz);
    
    // Transform position to world space
    out.worldPosition = (uniforms.modelMatrix * float4(in.position, 1.0)).xyz;
    
    return out;
}

// Fragment shader with lighting
fragment float4 fragment_main(VertexOut in [[stage_in]],
                             constant Uniforms& uniforms [[buffer(1)]],
                             texture2d<float> diffuseTexture [[texture(0)]],
                             sampler textureSampler [[sampler(0)]]) {
    
    // Sample the diffuse texture
    float4 diffuseColor = diffuseTexture.sample(textureSampler, in.texCoord);
    
    // Calculate lighting
    float3 lightDirection = normalize(uniforms.lightPosition - in.worldPosition);
    float3 normal = normalize(in.worldNormal);
    
    // Diffuse lighting
    float ndotl = max(0.0, dot(normal, lightDirection));
    
    // Specular lighting
    float3 viewDirection = normalize(uniforms.cameraPosition - in.worldPosition);
    float3 halfVector = normalize(lightDirection + viewDirection);
    float ndoth = max(0.0, dot(normal, halfVector));
    float specular = pow(ndoth, 32.0);
    
    // Combine lighting
    float3 finalColor = diffuseColor.rgb * ndotl + float3(1.0) * specular;
    
    return float4(finalColor, diffuseColor.a);
}

// Compute kernel example
kernel void compute_main(device float* input [[buffer(0)]],
                        device float* output [[buffer(1)]],
                        uint index [[thread_position_in_grid]]) {
    
    // Simple processing
    output[index] = sin(input[index] * 2.0) * 0.5 + 0.5;
}

// Ray tracing example (Metal 3+)
kernel void ray_tracing_kernel(texture2d<float, access::write> outputTexture [[texture(0)]],
                              constant Uniforms& uniforms [[buffer(0)]],
                              uint2 gid [[thread_position_in_grid]]) {
    
    // Get texture dimensions
    uint2 textureSize = uint2(outputTexture.get_width(), outputTexture.get_height());
    
    // Calculate normalized coordinates
    float2 uv = float2(gid) / float2(textureSize);
    
    // Simple procedural pattern
    float pattern = sin(uv.x * 10.0 + uniforms.time) * cos(uv.y * 10.0 + uniforms.time);
    float3 color = float3(pattern * 0.5 + 0.5);
    
    // Write to output texture
    outputTexture.write(float4(color, 1.0), gid);
}