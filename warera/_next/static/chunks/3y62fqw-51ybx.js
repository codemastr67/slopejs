(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,673642,e=>{"use strict";var r=e.i(633867),t=e.i(728554),n=e.i(256108),u=e.i(186750),i=e.i(224337);let a=`fn arithmetic_add(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x + y;
}

fn arithmetic_subtract(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x - y;
}

fn arithmetic_multiply(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x * y;
}

fn arithmetic_divide(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x / y;
}

fn arithmetic_tan(x: f32) -> f32 {
  return tan_fp32(x);
}
`,s=`\
fn row_dot(x: array<{TYPE}, {X_LEN}>, y: array<{TYPE}, {Y_LEN}>) -> array<f32, 1> {
  var sum = 0.0;
  for (var i = 0u; i < {X_LEN}u; i = i + 1u) {
    sum += f32(x[i]) * f32(y[i]);
  }
  return array<f32, 1>(sum);
}
`,o=`\
fn equalAll(x: array<{TYPE}, {X_LEN}>, y: array<{TYPE}, {Y_LEN}>) -> array<u32, 1> {
  var allEqual = 1u;
  for (var i = 0u; i < {X_LEN}u; i = i + 1u) {
    if (x[i] != y[i]) {
      allEqual = 0u;
      break;
    }
  }
  return array<u32, 1>(allEqual);
}
`;var l=e.i(817159),f=e.i(852370),d=e.i(789051),p=e.i(854383);function c(e,r,t){let n=(0,i.u)(r.type);return`@group(0) @binding(${t}) var<storage, read> ${e}: array<${n}>;`}function g(e,r,t,n=e){let u=(0,i.u)(t);if(r.isConstant){let e=r.value;if(!e)throw Error(`Constant input ${r} is missing CPU values`);return`fn read_${n}(_sourceIndex: u32) -> array<${u}, ${r.size}> {
  return array<${u}, ${r.size}>(${Array.from({length:r.size},(r,t)=>(0,i.J)(u,e[t]??0)).join(", ")});
}`}let a=r.stride/r.ValueType.BYTES_PER_ELEMENT,s=r.offset/r.ValueType.BYTES_PER_ELEMENT,o=(0,i.u)(r.type)===u?"":`${u}`;return`fn read_${n}(sourceIndex: u32) -> array<${u}, ${r.size}> {
  var value: array<${u}, ${r.size}>;
  let rowOffset = ${s}u + sourceIndex * ${a}u;
${Array.from({length:r.size},(r,t)=>o?`  value[${t}] = ${o}(${e}[rowOffset + ${t}u]);`:`  value[${t}] = ${e}[rowOffset + ${t}u];`).join("\n")}
  return value;
}`}function x(e,r){return g("sourceValues",e,r,"source_values")}function m(e,r){let t=(0,i.u)(e.type);return`@group(0) @binding(${r}) var<storage, read_write> result: array<${t}>;`}function h(e){let r=e.stride/e.ValueType.BYTES_PER_ELEMENT,t=e.offset/e.ValueType.BYTES_PER_ELEMENT,n=(0,i.u)(e.type);return`fn write_result(rowIndex: u32, value: array<${n}, ${e.size}>) {
  let rowOffset = ${t}u + rowIndex * ${r}u;
${Array.from({length:e.size},(e,r)=>`  result[rowOffset + ${r}u] = value[${r}];`).join("\n")}
}`}let y=`\
const LE: bool = ${new Uint8Array(new Uint16Array([255]).buffer)[0]>0?"true":"false"};
const F32_NAN: u32 = 0xffffffffu;
const F32_INF: u32 = 0x7f800000u;

fn roundShiftRight(value: u32, shift: i32) -> u32 {
  if (shift <= 0) {
    return value << u32(-shift);
  }

  if (shift >= 32) {
    if (shift == 32 && value > 0x80000000u) {
      return 1u;
    }
    return 0u;
  }

  let shiftU32 = u32(shift);
  let truncated = value >> shiftU32;
  let halfShift = 1u << u32(shift - 1);
  let remainder = value & ((1u << shiftU32) - 1u);
  if (remainder > halfShift || (remainder == halfShift && (truncated & 1u) == 1u)) {
    return truncated + 1u;
  }
  return truncated;
}

fn makeFloatImmediate(sign: u32, exponent: i32, mantissa: u32) -> u32 {
  return (sign << 31u) | (u32(exponent + 127) << 23u) | (mantissa & 0x7fffffu);
}

fn makeFloat(sign: u32, exponent: i32, significand: u32) -> u32 {
  if (significand == 0u) {
    return sign << 31u;
  }

  let leadingZeros = i32(countLeadingZeros(significand));
  var normalizedExponent = exponent + 31 - leadingZeros;

  if (normalizedExponent > 127) {
    return (sign << 31u) | F32_INF;
  }

  var mantissa: u32;
  if (normalizedExponent >= -126) {
    mantissa = roundShiftRight(significand, 8 - leadingZeros);
    if (mantissa >= 0x1000000u) {
      mantissa = mantissa >> 1u;
      normalizedExponent += 1;
      if (normalizedExponent > 127) {
        return (sign << 31u) | F32_INF;
      }
    }
    return makeFloatImmediate(sign, normalizedExponent, mantissa);
  }

  let subnormalShift = -149 - exponent;
  mantissa = roundShiftRight(significand, subnormalShift);
  if (mantissa >= 0x800000u) {
    return (sign << 31u) | (1u << 23u);
  }
  return (sign << 31u) | mantissa;
}

fn parseAsDouble(words: vec2<u32>) -> vec2<u32> {
  var d = words;
  if (LE) {
    d = d.yx;
  }

  let sign = (d.x >> 31u) & 1u;
  let exponentBits = (d.x >> 20u) & 0x7ffu;
  let exponent = i32(exponentBits) - 1023;
  let fractionHigh = d.x & 0xfffffu;
  let fractionLow = d.y;

  if (exponentBits == 0x7ffu) {
    if (fractionHigh == 0u && fractionLow == 0u) {
      return vec2<u32>((sign << 31u) | F32_INF, F32_NAN);
    }
    return vec2<u32>(F32_NAN);
  }

  if (exponentBits == 0u) {
    return vec2<u32>(sign << 31u);
  }

  if (exponent > 127) {
    return vec2<u32>((sign << 31u) | F32_INF, ((1u - sign) << 31u) | F32_INF);
  }

  let highSignificand = 0x800000u | (fractionHigh << 3u) | (fractionLow >> 29u);
  let lowSignificand = fractionLow & 0x1fffffffu;

  if (exponent < -126) {
    let highPart = makeFloat(sign, exponent - 23, highSignificand);
    let lowPart = makeFloat(sign, exponent - 52, lowSignificand);
    return vec2<u32>(highPart, lowPart);
  }

  let roundUp = lowSignificand > 0x10000000u ||
    (lowSignificand == 0x10000000u && (highSignificand & 1u) == 1u);

  var roundedSignificand = highSignificand + select(0u, 1u, roundUp);
  var highExponent = exponent;
  if (roundedSignificand == 0x1000000u) {
    roundedSignificand = 0x800000u;
    highExponent += 1;
  }

  if (highExponent > 127) {
    return vec2<u32>((sign << 31u) | F32_INF, ((1u - sign) << 31u) | F32_INF);
  }

  let highPart = makeFloatImmediate(sign, highExponent, roundedSignificand);

  var remainder = i32(lowSignificand);
  var lowSign = sign;
  if (roundUp) {
    remainder -= 0x20000000;
  }
  if (remainder < 0) {
    lowSign = 1u - sign;
    remainder = -remainder;
  }

  let lowPart = makeFloat(lowSign, exponent - 52, u32(remainder));
  return vec2<u32>(highPart, lowPart);
}

fn fround(x: array<u32, {X_LEN}>) -> array<f32, {RESULT_LEN}> {
  var result: array<f32, {RESULT_LEN}>;
  let n = {X_LEN}u / 2u;
  for (var i = 0u; i < n; i = i + 1u) {
    let parts = parseAsDouble(vec2<u32>(x[i * 2u], x[i * 2u + 1u]));
    result[i] = bitcast<f32>(parts.x);
    result[i + n] = bitcast<f32>(parts.y);
  }
  return result;
}
`,$=async({inputs:e,output:r,target:t})=>{var n,u,a,s,o,f;let d,g,y,{ids:$,sourceValues:w}=e,v=(0,i.u)($.type),E=[];$.isConstant||E.push({name:"ids",input:$,index:E.length}),w.isConstant||E.push({name:"sourceValues",input:w,index:E.length});let I=(0,p.R)(Math.ceil(r.length/64),t.device.limits.maxComputeWorkgroupsPerDimension),_=`
${E.map(({name:e,input:r,index:t})=>c(e,r,t)).join("\n")}
${function(e,r){if(e.isConstant){let t=e.value;if(!t)throw Error(`Constant input ${e} is missing CPU values`);return`fn read_ids(_rowIndex: u32) -> ${r} {
  return ${(0,i.J)(r,t[0]??0)};
}`}let t=e.stride/e.ValueType.BYTES_PER_ELEMENT,n=e.offset/e.ValueType.BYTES_PER_ELEMENT;return`fn read_ids(rowIndex: u32) -> ${r} {
  let rowOffset = ${n}u + rowIndex * ${t}u;
  return ids[rowOffset];
}`}($,v)}
${x(w,r.type)}
${m(r,E.length)}
${h(r)}
${(n=r.type,u=r.size,y=(0,i.z)(n),`fn zero_result() -> array<${(0,i.u)(n)}, ${u}> {
  var result: array<${(0,i.u)(n)}, ${u}>;
${Array.from({length:u},(e,r)=>`  result[${r}] = ${y};`).join("\n")}
  return result;
}`)}
${(a=$.type,s=r.type,o=r.size,f=w.length,d=(0,i.u)(a),g=(0,i.u)(s),`fn gather(idsValue: ${d}) -> array<${g}, ${o}> {
  let sourceIndex = ${"u32"===d?"i32(idsValue)":"i32"===d?"idsValue":"i32(idsValue)"};
  if (sourceIndex < 0 || sourceIndex >= ${f}) {
    return zero_result();
  }
  return read_source_values(u32(sourceIndex));
}`)}

@compute @workgroup_size(64) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${(0,p.z)(I,64)};
  if (rowIndex >= ${r.length}u) {
    return;
  }

  let idsValue = read_ids(rowIndex);
  let result = gather(idsValue);
  write_result(rowIndex, result);
}
`,T=new l.f(t.device,{source:_,shaderLayout:{bindings:[...E.map(({name:e,index:r})=>({name:e,type:"storage",group:0,location:r})),{name:"result",type:"storage",group:0,location:E.length}]}}),b={};$.isConstant||(b.ids=$.buffer),w.isConstant||(b.sourceValues=w.buffer),b.result=t,T.setBindings(b);let P=t.device.beginComputePass({});return T.dispatch(P,I.x,I.y,I.z),P.end(),t.device.submit(),T.destroy(),{success:!0}},w=async({inputs:e,output:r,target:t})=>{var n;let{segments:u}=e,i=u.isConstant?[]:[{name:"segments",input:u,index:0}],a=(0,p.R)(Math.ceil(r.length/64),t.device.limits.maxComputeWorkgroupsPerDimension),s=`
${i.map(({name:e,input:r,index:t})=>c(e,r,t)).join("\n")}
${g("segments",u,"uint32")}
${m(r,i.length)}
${h(r)}
${(n=u.length,`fn segmented_map(vertexIndex: u32) -> array<u32, 2> {
  var low = 0i;
  var high = ${n}i;
  while (low < high) {
    let mid = low + (high - low) / 2i;
    let midStart = read_segments(u32(mid))[0];
    if (midStart <= vertexIndex) {
      low = mid + 1i;
    } else {
      high = mid;
    }
  }

  let segmentIndex = u32(max(low - 1i, 0i));
  let segmentStart = read_segments(segmentIndex)[0];
  return array<u32, 2>(segmentIndex, vertexIndex - segmentStart);
}`)}

@compute @workgroup_size(64) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${(0,p.z)(a,64)};
  if (rowIndex >= ${r.length}u) {
    return;
  }

  let result = segmented_map(rowIndex);
  write_result(rowIndex, result);
}
`,o=new l.f(t.device,{source:s,shaderLayout:{bindings:[...i.map(({name:e,index:r})=>({name:e,type:"storage",group:0,location:r})),{name:"result",type:"storage",group:0,location:i.length}]}}),f=Object.fromEntries(i.map(({name:e,input:r})=>[e,r.buffer]));f.result=t,o.setBindings(f);let d=t.device.beginComputePass({});return o.dispatch(d,a.x,a.y,a.z),d.end(),t.device.submit(),o.destroy(),{success:!0}};var v=e.i(945121);let E=`\
fn row_length(x: array<{TYPE}, {X_LEN}>) -> array<f32, 1> {
  var sum = 0.0;
  for (var i = 0u; i < {X_LEN}u; i = i + 1u) {
    sum += f32(x[i]) * f32(x[i]);
  }
  return array<f32, 1>(sqrt(sum));
}
`,I=async({inputs:e,output:r,target:t})=>{let n=(0,i.z)(r.type);return(0,u.f)({module:{name:"select",source:"// inline expression select\n"},inputs:e,output:r,operationType:r.type,outputBuffer:t,expression:r=>{let t=_("condition",e.condition,r,n),u=_("whenTrue",e.whenTrue,r,n),i=_("whenFalse",e.whenFalse,r,n);return`select(${i}, ${u}, ${t} != ${n})`}}),{success:!0}};function _(e,r,t,n){return t<r.size?`${e}[${t}]`:1===r.size?`${e}[0]`:n}e.s(["arithmetic",0,({inputs:e,output:s,target:o})=>{let l=s.type,f=(0,i.u)(l),d=(0,i.z)(l),p=e.namedInputs;return(0,u.f)({module:{name:"arithmetic",source:a,dependencies:[r.f]},inputs:p,output:s,operationType:l,outputBuffer:o,expression:r=>(0,t.f)(e.expression,{operations:n.f,inputs:p,laneIndex:r,formatInput:e=>`${e}[${r}]`,formatOutOfBoundsInput:e=>1===p[e].size?`${e}[0]`:d,formatLiteral:e=>{let t=Array.isArray(e)?e[r]??0:e;return`${f}(${(0,i.a)(l,t)})`},formatCall:(e,r)=>`${e}(${r.join(", ")})`})}),{success:!0}},"dot",0,({inputs:e,output:r,target:t})=>((0,u.f)({module:{name:"row_dot",source:s},inputs:e,output:r,operationType:"float32",outputBuffer:t}),{success:!0}),"equalAll",0,({inputs:e,output:r,target:t})=>((0,u.f)({module:{name:"equalAll",source:o},inputs:e,output:r,operationType:e.x.type,outputBuffer:t}),{success:!0}),"extent",0,({inputs:e,output:r,target:t})=>{let{sourceValues:n}=e;if(0===n.length){let e=new r.ValueType(r.length*r.size);return t.write(e),{success:!0,value:e}}if(n.isConstant){let e=n.value;if(!e)throw Error(`Constant input ${n} is missing CPU values`);let u=new r.ValueType(r.length*r.size);for(let t=0;t<r.length;t++){let r=e[t];u[2*t]=r,u[2*t+1]=r}return t.write(u),{success:!0,value:u}}let u=[],a=n,s="raw",o=n.length;try{for(;;){let e=Math.ceil(o/64),n=r.length*e,g=1===e?t:d.f.createOrReuse(t.device,n*r.stride);if(e>1&&u.push(g),function({input:e,inputMode:r,inputGroupCount:t,channelCount:n,outputType:u,outputBuffer:a,outputLength:s,outputStride:o,outputOffset:d}){let g=(0,i.u)(u),y=(0,p.R)(s,a.device.limits.maxComputeWorkgroupsPerDimension),$=new f.y({buffer:a,type:u,size:2,length:s,stride:o,offset:d}),w=`
${e.isConstant?"":c("sourceValues",e,0)}
${x(e,u)}
${m($,+!e.isConstant)}
${h($)}
${function(e,r,t,n){let u=(0,i.u)(r),[a,s]=function(e){switch(e){case"uint32":return["0xffffffffu","0u"];case"sint32":return["2147483647","-2147483648"];case"float32":return["3.402823e38","-3.402823e38"];default:throw Error(`Unsupported WebGPU extent type for ${e}`)}}(r);return"raw"===e?`fn extent_pass(channelIndex: u32, inputGroupIndex: u32) -> array<${u}, 2> {
  var result: array<${u}, 2>;
  result[0] = ${a};
  result[1] = ${s};

  if (inputGroupIndex < ${n}u) {
    let value = read_source_values(inputGroupIndex);
    result[0] = value[channelIndex];
    result[1] = value[channelIndex];
  }

  return result;
}`:`fn extent_pass(channelIndex: u32, inputGroupIndex: u32) -> array<${u}, 2> {
  var result: array<${u}, 2>;
  result[0] = ${a};
  result[1] = ${s};

  if (inputGroupIndex < ${n}u) {
    let rowIndex = inputGroupIndex * ${t}u + channelIndex;
    let value = read_source_values(rowIndex);
    result[0] = value[0];
    result[1] = value[1];
  }

  return result;
}`}(r,u,n,t)}

var<workgroup> sharedMin: array<${g}, 64>;
var<workgroup> sharedMax: array<${g}, 64>;

@compute @workgroup_size(64) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let outputRowIndex = ${(0,p.n)(y)};
  if (outputRowIndex >= ${s}u) {
    return;
  }

  let channelIndex = outputRowIndex % ${n}u;
  let outputGroupIndex = outputRowIndex / ${n}u;
  let inputGroupIndex = outputGroupIndex * 64u + localId.x;

  let result = extent_pass(channelIndex, inputGroupIndex);
  sharedMin[localId.x] = result[0];
  sharedMax[localId.x] = result[1];
  workgroupBarrier();

  var stride = 32u;
  loop {
    if (stride == 0u) {
      break;
    }
    if (localId.x < stride) {
      let compareIndex = localId.x + stride;
      if (sharedMin[compareIndex] < sharedMin[localId.x]) {
        sharedMin[localId.x] = sharedMin[compareIndex];
      }
      if (sharedMax[compareIndex] > sharedMax[localId.x]) {
        sharedMax[localId.x] = sharedMax[compareIndex];
      }
    }
    workgroupBarrier();
    stride = stride / 2u;
  }

  if (localId.x == 0u) {
    write_result(outputRowIndex, array<${g}, 2>(sharedMin[0], sharedMax[0]));
  }
}
`,v=new l.f(a.device,{source:w,shaderLayout:{bindings:[...e.isConstant?[]:[{name:"sourceValues",type:"storage",group:0,location:0}],{name:"result",type:"storage",group:0,location:+!e.isConstant}]}}),E={result:a};e.isConstant||(E.sourceValues=e.buffer),v.setBindings(E);let I=a.device.beginComputePass({});v.dispatch(I,y.x,y.y,y.z),I.end(),a.device.submit(),v.destroy()}({input:a,inputMode:s,inputGroupCount:o,channelCount:r.length,outputType:r.type,outputBuffer:g,outputLength:n,outputStride:r.stride,outputOffset:r.offset}),1===e)break;a=new f.y({buffer:g,type:r.type,size:2,length:n}),s="partial",o=e}return{success:!0}}finally{for(let e of u)d.f.recycle(e)}},"fround",0,({inputs:e,output:r,target:t})=>((0,u.f)({module:{name:"fround",source:y},inputs:e,output:r,operationType:"uint32",outputBuffer:t}),{success:!0}),"gather",0,$,"interleave",()=>v.f,"length",0,({inputs:e,output:r,target:t})=>((0,u.f)({module:{name:"row_length",source:E},inputs:e,output:r,operationType:"float32",outputBuffer:t}),{success:!0}),"segmentedMap",0,w,"select",0,I,"sequence",0,({inputs:e,output:r,target:t})=>{let n=(0,p.R)(Math.ceil(r.length/64),t.device.limits.maxComputeWorkgroupsPerDimension),u=`\
@group(0) @binding(0) var<storage, read_write> result: array<i32>;

@compute @workgroup_size(64) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${(0,p.z)(n,64)};
  if (rowIndex >= ${r.length}u) {
    return;
  }

  let rowOffset = ${r.offset/r.ValueType.BYTES_PER_ELEMENT}u + rowIndex * ${r.stride/r.ValueType.BYTES_PER_ELEMENT}u;
  result[rowOffset] = ${e.start} + i32(rowIndex) * ${e.step};
}
`,i=new l.f(t.device,{source:u,shaderLayout:{bindings:[{name:"result",type:"storage",group:0,location:0}]}});i.setBindings({result:t});let a=t.device.beginComputePass({});return i.dispatch(a,n.x,n.y,n.z),a.end(),t.device.submit(),i.destroy(),{success:!0}},"swizzle",0,({inputs:e,output:r,target:t})=>{let{columns:n}=e;return(0,u.f)({module:{name:"swizzle",source:"// swizzle expression handled inline"},expression:e=>`x[${n[e]}]`,inputs:{x:e.x},output:r,outputBuffer:t}),{success:!0}}],673642)},728554,e=>{"use strict";e.s(["f",0,function(e,r){return!function e(r,{operations:t,inputs:n}){switch(r.kind){case"input":if(!(r.name in n))throw Error(`Unknown expression input '${r.name}'`);return;case"literal":if(Array.isArray(r.value)){for(let e of r.value)if(!Number.isFinite(e))throw Error(`Expression literal array must contain only finite values, got ${e}`)}else if(!Number.isFinite(r.value))throw Error(`Expression literal must be finite, got ${r.value}`);return;case"call":{let u=t[r.op];if(!u)throw Error(`Unknown expression op '${r.op}'`);if(r.args.length!==u.arity)throw Error(`Expression op '${r.op}' expects ${u.arity} args, got ${r.args.length}`);for(let u of r.args)e(u,{operations:t,inputs:n});return}default:throw Error(`Unsupported expression node ${r.kind}`)}}(e,r),function e(r,t){switch(r.kind){case"input":{let e=t.inputs[r.name];if(t.laneIndex<e.size)return t.formatInput(r.name);return t.formatOutOfBoundsInput(r.name)}case"literal":return t.formatLiteral(r.value);case"call":{let n=t.operations[r.op],u=r.args.map(r=>e(r,t));return t.formatCall(n.symbol,u)}default:throw Error(`Unsupported expression node ${r.kind}`)}}(e,r)}])}]);