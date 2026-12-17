(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,130103,e=>{"use strict";var t=e.i(633867),n=e.i(728554),i=e.i(256108),r=e.i(17720),s=e.i(920266),u=e.i(852370),a=e.i(789051);function o(e,t,n=!1){if(n)return 1===t?"float":`vec${t}`;switch(e){case"uint8":case"uint16":case"uint32":return 1===t?"uint":`uvec${t}`;case"sint8":case"sint16":case"sint32":return 1===t?"int":`ivec${t}`;default:return 1===t?"float":`vec${t}`}}function l(e,t,n=!1){let i;if(n)switch(e){case"uint8":i="unorm8";break;case"sint8":i="snorm8";break;case"uint16":i="unorm16";break;case"sint16":i="snorm16";break;case"float32":i="float32";break;default:throw Error(`Unsupported normalized vertex format for ${e}`)}else i=e;return 1===t?i:3!==t||i.startsWith("float32")||i.endsWith("32")?`${i}x${t}`:`${i}x3-webgl`}function f(e){switch(e[0]){case"u":return"0u";case"s":return"0";default:return"0."}}let d=new s.I;function c({module:e,elementWise:t=!1,expression:n,inputs:i,output:s,operationType:l=s.type,outputBuffer:h}){var _;let x=h.device,v=g("result",s.type,s.size,s.normalized),E=[e,v],y=[],$={},b=o(s.type,1,s.normalized),w=o(l,1,s.normalized),T="",z=null,S={TYPE:w,RESULT_LEN:s.size.toString()},L=Array.isArray(_=i)?_.map((e,t)=>[`x${t}`,e]):Object.entries(_);for(let[e,t]of L)E.push(p(e,t.type,t.size,t.normalized,l)),y.push(m(e,t)),t instanceof u.y?$[e]=t.buffer:(z=z||a.f.createOrReuse(x,h.byteLength),$[e]=z),T+=`TYPE ${e}[${t.size}]; get_${e}(${e});
`,S[`${e.toUpperCase()}_LEN`]=t.size.toString();let P="";if(n)for(let e=0;e<s.size;e++)P+=`result[${e}]=${n(e)};
`;else if(t)for(let t=0;t<s.size;t++){let n=f(w),i=L.map(([e,i])=>t<i.size?`${e}[${t}]`:n);P+=`result[${t}]=${e.name}(${i.join(", ")});
`}else P=`${e.name}(${L.map(([e])=>e).join(", ")}, result);`;let N=`\
#version 300 es

void main() {
${T}
${b} result[${s.size}];
${P}
set_result(result);
}
  `,I=new r.f(x,{vs:N,shaderAssembler:d,defines:S,modules:E,bufferLayout:y,vertexCount:1,instanceCount:s.length,attributes:$,feedbackBufferMode:"interleaved",outputs:v.varyings});x.statsManager.getStats("GPGPU Operation Counts").get("Transform Runs").incrementCount(),I.run({inputBuffers:$,outputBuffers:{[v.varyings[0]]:0===s.offset?h:{buffer:h,byteOffset:s.offset,byteLength:s.byteLength}}}),z&&a.f.recycle(z)}function p(e,t,n,i=!1,r=t){let s="",u="";for(let a=0;a<n;a+=4){let l=Math.min(n-a,4),f=o(t,l,i);s+=`in ${f} a${e}_${a};
`;for(let n=0;n<l;n++){let s=`a${e}_${a}`;l>1&&(s=`${s}[${n}]`),(i||t!==r)&&(s=`TYPE(${s})`),u+=`v[${a+n}]=${s};
`}}let a=`
${s}
void get_${e}(out TYPE v[${n}]) {
  ${u}
}
`;return{name:e,vs:a}}function m(e,t){let n={name:e,stepMode:t.isConstant?"vertex":"instance",byteStride:t.stride,attributes:[]};for(let i=0;i<t.size;i+=4){let r=Math.min(t.size-i,4);n.attributes.push({attribute:`a${e}_${i}`,format:l(t.type,r,t.normalized),byteOffset:t.offset+t.ValueType.BYTES_PER_ELEMENT*i})}return n}function g(e,t,n,i=!1){let r=[],s=o(t,1,i),u="",a="";for(let s=0;s<n;s+=4){let l=Math.min(n-s,4),f=o(t,l,i);r.push(`${e}_${s}`),u+=`flat out ${f} ${e}_${s};
`;let d=Array.from({length:l},(e,t)=>s+t);a+=`${e}_${s} = ${f}(${d.map(e=>`v[${e}]`).join(",")});
`}return{name:e,varyings:r,vs:`
${u}
void set_${e}(in ${s} v[${n}]) {
  ${a}
}
`}}let h=`\
TYPE arithmetic_add(TYPE x, TYPE y) {
  return x + y;
}

TYPE arithmetic_subtract(TYPE x, TYPE y) {
  return x - y;
}

TYPE arithmetic_multiply(TYPE x, TYPE y) {
  return x * y;
}

TYPE arithmetic_divide(TYPE x, TYPE y) {
  return x / y;
}

float arithmetic_tan(float x) {
  return tan_fp32(x);
}
`,_=({inputs:e,output:r,target:s})=>{let u=r.type,a=o(u,1,r.normalized),l=f(a),d=e.namedInputs;return c({module:{name:"arithmetic",dependencies:[t.f],vs:h},inputs:d,output:r,operationType:u,outputBuffer:s,expression:t=>(0,n.f)(e.expression,{operations:i.f,inputs:d,laneIndex:t,formatInput:e=>`${e}[${t}]`,formatOutOfBoundsInput:e=>1===d[e].size?`${e}[0]`:l,formatLiteral:e=>{let n=Array.isArray(e)?e[t]??0:e;return`${a}(${function(e,t){switch(e){case"uint8":case"uint16":case"uint32":return`${Math.trunc(t)}u`;case"sint8":case"sint16":case"sint32":return`${Math.trunc(t)}`;default:return Number.isInteger(t)?`${t}.0`:`${t}`}}(u,n)})`},formatCall:(e,t)=>`${e}(${t.join(", ")})`})}),{success:!0}};var x=e.i(187778),v=e.i(216582);let E=`\
#define LE ${+(new Uint8Array(new Uint16Array([255]).buffer)[0]>0)}
const uint F32_NAN = 0xffffffffu;
const uint F32_INF = 0x7f800000u;

// Find first set bit using binary search
// https://en.wikipedia.org/wiki/Find_first_set#CLZ
int countLeadingZeros(uint a) {
  if (a == 0u) return 32;
  int n = 0;
  if ((a & 0xffff0000u) == 0u) { n += 16; a = a << 16; }
  if ((a & 0xff000000u) == 0u) { n += 8;  a = a << 8;  }
  if ((a & 0xf0000000u) == 0u) { n += 4;  a = a << 4;  }
  if ((a & 0xc0000000u) == 0u) { n += 2;  a = a << 2;  }
  if ((a & 0x80000000u) == 0u) return n + 1;
  return n;
}

uint roundShiftRight(uint value, int shift) {
  if (shift <= 0) {
    return value << (-shift);
  }

  if (shift >= 32) {
    if (shift == 32 && value > 0x80000000u) {
      return 1u;
    }
    return 0u;
  }

  uint truncated = value >> shift;
  uint halfShift = 1u << (shift - 1);
  uint remainder = value & ((1u << shift) - 1u);
  if (remainder > halfShift || (remainder == halfShift && (truncated & 1u) == 1u)) {
    return truncated + 1u;
  }
  return truncated;
}

uint makeFloat_(uint sign, int exponent, uint mantissa) {
  return (sign << 31) | (uint(exponent + 127) << 23) | (mantissa & 0x7fffffu);
}

/**
 * Assemble a float32 in bit representation according to IEEE 754
 * https://en.wikipedia.org/wiki/Single-precision_floating-point_format
 */
uint makeFloat(uint sign, int exponent, uint significand) {
  if (significand == 0u) {
    return sign << 31;
  }

  // Remove any extra leading zeros for better precision
  int lead_zeros = countLeadingZeros(significand);
  // Significand is encoded as 1.fraction
  int normalizedExponent = exponent + 31 - lead_zeros;

  if (normalizedExponent > 127) {
    return (sign << 31) | F32_INF;
  }

  uint mantissa;
  if (normalizedExponent >= -126) {
    mantissa = roundShiftRight(significand, 8 - lead_zeros);
    if (mantissa >= 0x1000000u) {
      mantissa >>= 1;
      normalizedExponent++;
      if (normalizedExponent > 127) {
        return (sign << 31) | F32_INF;
      }
    }
    return makeFloat_(sign, normalizedExponent, mantissa);
  }

  int subnormalShift = -149 - exponent;
  mantissa = roundShiftRight(significand, subnormalShift);
  if (mantissa >= 0x800000u) {
    return (sign << 31) | (1u << 23);
  }
  return (sign << 31) | mantissa;
}

/**
 * Parse 8-byte memory as a float64 number according to IEEE 754
 * https://en.wikipedia.org/wiki/Double-precision_floating-point_format
 * Returns 8-byte memory as 2 float32 numbers, consisting of
 * high part: fround(d)
 * low part: d - fround(d)
 */
uvec2 parseAsDouble(uvec2 d) {
  #if LE
  d = d.yx; // to big endian
  #endif

  uint sign = (d[0] >> 31) & 1u; // first bit
  uint exponentBits = (d[0] >> 20) & 0x7ffu;
  int exponent = int(exponentBits) - 1023; // next 11 bits
  uint fractionHigh = d[0] & 0xfffffu;
  uint fractionLow = d[1];

  if (exponentBits == 0x7ffu) {
    if (fractionHigh == 0u && fractionLow == 0u) {
      return uvec2((sign << 31) | F32_INF, F32_NAN);
    }
    return uvec2(F32_NAN);
  }
  
  if (exponentBits == 0u) {
    // All float64 subnormals are too small to survive a float32 split.
    return uvec2(sign << 31);
  }

  if (exponent > 127) {
    return uvec2((sign << 31) | F32_INF, ((1u - sign) << 31) | F32_INF);
  }

  uint hi_part;
  uint low_part;

  // float64 significand has 52 bits
  // float32 significand has 23 bits
  // The significand of the high part is the significand of the double, trimmed
  uint f_hi = 0x800000u | (fractionHigh << 3) | (fractionLow >> 29);
  uint f_low = fractionLow & 0x1fffffffu;

  if (exponent < -126) {
    // For tiny normals, the top 24 significand bits still contribute to the float32
    // high part, but they land in the float32 subnormal range.
    hi_part = makeFloat(sign, exponent - 23, f_hi);

    // The residual keeps the remaining 29 significand bits at the original double scale.
    low_part = makeFloat(sign, exponent - 52, f_low);
    return uvec2(hi_part, low_part);
  }

  bool roundUp = f_low > 0x10000000u || (f_low == 0x10000000u && (f_hi & 1u) == 1u);

  uint f_rounded = f_hi + (roundUp ? 1u : 0u);
  int exponent_hi = exponent;
  if (f_rounded == 0x1000000u) {
    f_rounded = 0x800000u;
    exponent_hi++;
  }

  if (exponent_hi > 127) {
    // Overflows float32 limit
    hi_part = (sign << 31) | F32_INF;
    low_part = ((1u - sign) << 31) | F32_INF;
    return uvec2(hi_part, low_part);
  }
  
  hi_part = makeFloat_(sign, exponent_hi, f_rounded);

  int remainder = int(f_low);
  uint sign_low = sign;
  if (roundUp) {
    remainder -= 0x20000000;
  }
  if (remainder < 0) {
    sign_low = 1u - sign;
    remainder = -remainder;
  }
  low_part = makeFloat(sign_low, exponent - 52, uint(remainder));

  return uvec2(hi_part, low_part);
}

void fround(in uint x[X_LEN], out float result[X_LEN]) {
  int n = X_LEN / 2;
  for (int i = 0; i < n; i++) {
    uvec2 f = parseAsDouble(uvec2(x[i * 2], x[i * 2 + 1]));
    result[i] = uintBitsToFloat(f.x);
    result[i + n] = uintBitsToFloat(f.y);
  }
}
`;function y(e,t,n){let i=function(e){switch(e){case"uint32":return"usampler2D";case"sint32":return"isampler2D";case"float32":return"sampler2D";default:throw Error(`Unsupported WebGL gather sampler type for ${e}`)}}(n),r=o(t,1),s=Array.from({length:e.size},(e,t)=>`  v[${t}] = ${r}(texelFetch(source_values_texture, ivec2(${t}, rowIndex), 0).r);`).join("\n");return{name:"source_values_texture",vs:`
uniform highp ${i} source_values_texture;
void read_source_values(int rowIndex, out TYPE v[${e.size}]) {
${s}
}
`}}function $(e,t,n){let i=n.createTexture({width:Math.max(e.size,1),height:e.length,format:function(e){switch(e){case"uint8":return"r8uint";case"sint8":return"r8sint";case"uint16":return"r16uint";case"sint16":return"r16sint";case"uint32":return"r32uint";case"sint32":return"r32sint";case"float32":return"r32float";default:throw Error(`Unsupported WebGL gather texture format for ${e}`)}}(t),usage:x.f.SAMPLE|x.f.COPY_DST});if(0===e.length)return i;let r=n.createCommandEncoder();return r.copyBufferToTexture({sourceBuffer:e.buffer,destinationTexture:i,byteOffset:e.offset,bytesPerRow:e.stride,rowsPerImage:e.length,size:[e.size,e.length,1]}),n.submit(r.finish()),i}let b=async({inputs:e,output:t,target:n})=>{var i,s,u;let a,d,c,{ids:p,sourceValues:m}=e,h=n.device,_=g("result",t.type,t.size),x=o(p.type,1),v=o(t.type,1),E=t.type,b=$(m,E,h),w=`\
#version 300 es

void main() {
  INDEX_TYPE ids[1];
  get_ids(ids);
  TYPE result[${t.size}];
  gather(ids, result);
  set_result(result);
}
  `,T=new r.f(h,{vs:w,defines:{INDEX_TYPE:x,TYPE:v,RESULT_LEN:t.size.toString(),SOURCE_VALUES_ROWS:m.length.toString()},modules:[(i=p,s=x,a=o(i.type,1),d="aids_0",i.type!==function(e){switch(e){case"uint":return"uint32";case"int":return"sint32";default:return"float32"}}(s)&&(d=`${s}(${d})`),{name:"ids",vs:`
in ${a} aids_0;
void get_ids(out INDEX_TYPE v[1]) {
  v[0] = ${d};
}
`}),y(m,t.type,E),(c=f(t.type),{name:"gather",vs:`
void zero_result(out TYPE result[RESULT_LEN]) {
  for (int i = 0; i < RESULT_LEN; i++) {
    result[i] = ${c};
  }
}

void gather(in INDEX_TYPE ids[1], out TYPE result[RESULT_LEN]) {
  int sourceIndex = int(ids[0]);
  if (sourceIndex < 0 || sourceIndex >= SOURCE_VALUES_ROWS) {
    zero_result(result);
    return;
  }
  read_source_values(sourceIndex, result);
}
`}),_],bindings:{source_values_texture:b},bufferLayout:[{name:"ids",stepMode:(u=p).isConstant?"vertex":"instance",byteStride:u.stride,attributes:[{attribute:"aids_0",format:l(u.type,1,u.normalized),byteOffset:u.offset}]}],vertexCount:1,instanceCount:t.length,feedbackBufferMode:"interleaved",outputs:_.varyings});try{return T.run({inputBuffers:{ids:p.buffer},outputBuffers:{[_.varyings[0]]:n}}),{success:!0}}finally{T.destroy(),b.destroy()}},w=`\
void row_dot(in TYPE x[X_LEN], in TYPE y[Y_LEN], out float result[1]) {
  float sum = 0.0;
  for (int i = 0; i < X_LEN; i++) {
    sum += float(x[i]) * float(y[i]);
  }
  result[0] = sum;
}
`,T=`\
void equalAll(in TYPE x[X_LEN], in TYPE y[Y_LEN], out uint result[1]) {
  uint allEqual = uint(1);
  for (int i = 0; i < X_LEN; i++) {
    if (x[i] != y[i]) {
      allEqual = uint(0);
      break;
    }
  }
  result[0] = allEqual;
}
`,z=`\
void row_length(in TYPE x[X_LEN], out float result[1]) {
  float sum = 0.0;
  for (int i = 0; i < X_LEN; i++) {
    sum += float(x[i]) * float(x[i]);
  }
  result[0] = sqrt(sum);
}
`,S=async({inputs:e,output:t,target:n})=>{let{segments:i}=e,s=n.device,u=g("result",t.type,t.size),a=i.type,o=$(i,a,s),l=new r.f(s,{vs:`\
#version 300 es

void main() {
  TYPE result[RESULT_LEN];
  segmentedMap(result);
  set_result(result);
}
`,defines:{TYPE:"uint",RESULT_LEN:t.size.toString(),SEGMENTS_LENGTH:i.length.toString()},modules:[y(i,t.type,a),{name:"segmentedMap",vs:`
uint read_segment_start(int segmentIndex) {
  TYPE value[1];
  read_source_values(segmentIndex, value);
  return uint(value[0]);
}

void segmentedMap(out TYPE result[RESULT_LEN]) {
  uint vertexIndex = uint(gl_InstanceID);
  int low = 0;
  int high = SEGMENTS_LENGTH;

  while (low < high) {
    int mid = low + (high - low) / 2;
    uint midStart = read_segment_start(mid);
    if (midStart <= vertexIndex) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }

  uint segmentIndex = uint(max(low - 1, 0));
  uint segmentStart = read_segment_start(int(segmentIndex));
  result[0] = segmentIndex;
  result[1] = vertexIndex - segmentStart;
}
`},u],bindings:{source_values_texture:o},vertexCount:1,instanceCount:t.length,feedbackBufferMode:"interleaved",outputs:u.varyings});try{return l.run({outputBuffers:{[u.varyings[0]]:n}}),{success:!0}}finally{l.destroy(),o.destroy()}},L=async({inputs:e,output:t,target:n})=>{let i=f(o(t.type,1,t.normalized));return c({module:{name:"select",vs:""},inputs:e,output:t,operationType:t.type,outputBuffer:n,expression:t=>{let n=P("condition",e.condition,t,i),r=P("whenTrue",e.whenTrue,t,i),s=P("whenFalse",e.whenFalse,t,i);return`(${n} != ${i} ? ${r} : ${s})`}}),{success:!0}};function P(e,t,n,i){return n<t.size?`${e}[${n}]`:1===t.size?`${e}[0]`:i}e.s(["arithmetic",0,_,"dot",0,({inputs:e,output:t,target:n})=>(c({module:{name:"row_dot",vs:w},inputs:e,output:t,operationType:"float32",outputBuffer:n}),{success:!0}),"equalAll",0,({inputs:e,output:t,target:n})=>(c({module:{name:"equalAll",vs:T},inputs:e,output:t,operationType:"uint32"===t.type?e.x.type:t.type,outputBuffer:n}),{success:!0}),"extent",0,({inputs:e,output:t,target:n})=>{let{sourceValues:i}=e,r=n.device;if(0===i.length){let e=new t.ValueType(t.length*t.size);return n.write(e),{success:!0,value:e}}if(i.isConstant){let e=i.value,r=new t.ValueType(t.length*t.size);for(let n=0;n<t.length;n++){let t=e[n];r[2*n]=t,r[2*n+1]=t}return n.write(r),{success:!0,value:r}}let s=r.createTexture({width:1,height:t.length,format:"rg32float",usage:x.f.RENDER|x.f.COPY_SRC|x.f.COPY_DST}),o=r.createFramebuffer({colorAttachments:[s]}),l=`\
#version 300 es

flat out float extent_value;

void main() {
  float sourceValues[SOURCE_VALUES_LEN];
  get_sourceValues(sourceValues);
  extent_value = sourceValues[gl_VertexID];

  float y = (float(gl_VertexID) + 0.5) / float(CHANNEL_COUNT) * 2.0 - 1.0;
  gl_Position = vec4(0.0, y, 0.0, 1.0);
  gl_PointSize = 1.0;
}
  `,f=`\
#version 300 es

precision highp float;

flat in float extent_value;
out vec2 fragColor;

void main() {
  fragColor = vec2(-extent_value, extent_value);
}
  `,d=new v.f(r,{vs:l,fs:f,topology:"point-list",parameters:{depthCompare:"always",blend:!0,blendColorSrcFactor:"one",blendColorDstFactor:"one",blendColorOperation:"max",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one",blendAlphaOperation:"max"},modules:[p("sourceValues",i.type,i.size,i.normalized)],defines:{TYPE:"float",SOURCE_VALUES_LEN:i.size.toString(),CHANNEL_COUNT:t.length.toString()},attributes:{sourceValues:i.buffer},bufferLayout:[m("sourceValues",i)],instanceCount:i.length,vertexCount:t.length,disableWarnings:!0}),c=a.f.createOrReuse(r,t.byteLength);try{let e=r.beginRenderPass({framebuffer:o,parameters:{viewport:[0,0,1,t.length]},clearColor:[-3e38,-3e38,0,0],clearDepth:!1,clearStencil:!1});r.statsManager.getStats("GPGPU Operation Counts").get("Transform Runs").incrementCount(),d.draw(e),e.end();let i=r.createCommandEncoder();return i.copyTextureToBuffer({sourceTexture:s,width:1,height:t.length,destinationBuffer:c,byteOffset:0,bytesPerRow:8}),r.submit(i.finish()),_({device:r,inputs:{expression:{kind:"call",op:"multiply",args:[{kind:"input",name:"x"},{kind:"literal",value:[-1,1]}]},namedInputs:{x:new u.y({buffer:c,size:2,type:"float32",length:t.length})}},output:t,target:n})}finally{d.destroy(),a.f.recycle(c),o.destroy(),s.destroy()}},"fround",0,({inputs:e,output:t,target:n})=>(c({module:{name:"fround",vs:E},inputs:e,output:t,operationType:"uint32",outputBuffer:n}),{success:!0}),"gather",0,b,"interleave",0,({inputs:e,output:t,target:n})=>{let i=e.map((e,t)=>[`x${t}`,e]);(function(e,t){let n=t.reduce((e,[,t])=>e+Math.ceil(t.size/4),0);if(n>e)throw Error(`interleave() requires ${n} vertex attributes, exceeding device limit ${e}`)})(n.device.limits.maxVertexAttributes,i),function(e,t){if(t.size>e)throw Error(`interleave() output size ${t.size} exceeds device inter-stage component limit ${e}`)}(n.device.limits.maxInterStageShaderVariables,t);let r=i.map(([e,t])=>`in TYPE ${e}[${t.size}]`).join(", "),s=0,u=i.map(([e,t])=>{let n=Array.from({length:t.size},(t,n)=>`  result[${s+n}] = ${e}[${n}];`).join("\n");return s+=t.size,n}).join("\n");return c({module:{name:"interleave",vs:`\
void interleave(${r}, out TYPE result[RESULT_LEN]) {
${u}
}
`},inputs:e,output:t,outputBuffer:n}),{success:!0}},"length",0,({inputs:e,output:t,target:n})=>(c({module:{name:"row_length",vs:z},inputs:e,output:t,operationType:"float32",outputBuffer:n}),{success:!0}),"segmentedMap",0,S,"select",0,L,"sequence",0,({inputs:e,output:t,target:n})=>{let i=g("result",t.type,t.size),s=new r.f(n.device,{vs:`\
#version 300 es

void main() {
  int result[1];
  result[0] = START + gl_InstanceID * STEP;
  set_result(result);
}
`,defines:{START:e.start.toString(),STEP:e.step.toString()},modules:[i],vertexCount:1,instanceCount:t.length,feedbackBufferMode:"interleaved",outputs:i.varyings});try{return s.run({outputBuffers:{[i.varyings[0]]:n}}),{success:!0}}finally{s.destroy()}},"swizzle",0,({inputs:e,output:t,target:n})=>{let{columns:i}=e;return c({module:{name:"swizzle",vs:"// swizzle expression handled inline"},expression:e=>`x[${i[e]}]`,inputs:{x:e.x},output:t,outputBuffer:n}),{success:!0}}],130103)},728554,e=>{"use strict";e.s(["f",0,function(e,t){return!function e(t,{operations:n,inputs:i}){switch(t.kind){case"input":if(!(t.name in i))throw Error(`Unknown expression input '${t.name}'`);return;case"literal":if(Array.isArray(t.value)){for(let e of t.value)if(!Number.isFinite(e))throw Error(`Expression literal array must contain only finite values, got ${e}`)}else if(!Number.isFinite(t.value))throw Error(`Expression literal must be finite, got ${t.value}`);return;case"call":{let r=n[t.op];if(!r)throw Error(`Unknown expression op '${t.op}'`);if(t.args.length!==r.arity)throw Error(`Expression op '${t.op}' expects ${r.arity} args, got ${t.args.length}`);for(let r of t.args)e(r,{operations:n,inputs:i});return}default:throw Error(`Unsupported expression node ${t.kind}`)}}(e,t),function e(t,n){switch(t.kind){case"input":{let e=n.inputs[t.name];if(n.laneIndex<e.size)return n.formatInput(t.name);return n.formatOutOfBoundsInput(t.name)}case"literal":return n.formatLiteral(t.value);case"call":{let i=n.operations[t.op],r=t.args.map(t=>e(t,n));return n.formatCall(i.symbol,r)}default:throw Error(`Unsupported expression node ${t.kind}`)}}(e,t)}])}]);