import{aA as Bt,aB as Ya,ap as Wt,o as sn,d as ke,aC as Za,aD as tt,aE as ze,ax as Et,aF as Pi,e as kt,aG as $a,aH as Yr,aI as wi,W as Vt,_ as $e,ao as en,Q as zt,D as Gt,a7 as Tt,ar as ln,g as Ge,aJ as ja,aK as Ni,aL as Qa,aM as Ja,aN as gn,aO as eo,aP as to,aQ as no,aR as io,aS as ro,aT as ao,aU as oo,aV as so,aW as lo,aX as co,aY as fo,aZ as uo,a_ as po,a$ as ho,b0 as mo,b1 as Zr,af as Bn,as as Gn,b2 as $r,ae as Mt,b3 as ai,b4 as Nn,b5 as St,b6 as _o,b7 as go,b8 as jr,b9 as vo,ba as Qr,bb as So,bc as Jr,bd as Eo,be as Mo,bf as xo,v as cn,V as mt,j as bn,l as Tn,b as Zt,r as Dn,K as To,X as an,bg as En,bh as fn,bi as An,bj as Ht,bk as un,bl as ea,bm as tn,F as Di,Z as Ro,N as ta,bn as qt,bo as dn,$ as qe,bp as Ao,q as In,bq as bo,br as qn,bs as Yt,bt as Co,bu as Lo,bv as mi,bw as oi,bx as pn,by as nn,bz as na,bA as rn,bB as Be,bC as Po,bD as ia,bE as ra,bF as aa,bG as Hn,bH as oa,bI as sa,bJ as wo,bK as No,bL as Do,bM as Io,bN as Uo,bO as yo,bP as Oo,bQ as Fo,bR as Ii,bS as Bo,ad as Un,bT as Go,bU as Ui,bV as yi,A as Oi,U as Ho,bW as Fi,bX as Vo,B as _i,bY as si,P as la,bZ as ca,b_ as fa,b$ as ua,c0 as Dt,c1 as ko,c2 as Wo,c3 as zo,c4 as Xo,c5 as da,c6 as Ko,c7 as qo,c8 as Yo,c9 as Yn,ca as Zn,cb as $n,cc as jn,cd as Bi,ce as Gi,cf as Hi,cg as Vi,ch as ki,ci as Wi,cj as zi,ck as Xi,cl as Ki,cm as li,cn as qi,co as Yi,cp as Zi,cq as $i,cr as ji,cs as Qi,ct as Ji,cu as er,cv as tr,cw as nr,cx as ir,cy as rr,cz as ar,cA as or,cB as sr,cC as lr,cD as cr,cE as fr,cF as ur,cG as dr,cH as ci,cI as pr,cJ as pa,cK as hr,cL as ha,cM as Zo,cN as $o,cO as mr,cP as vt,cQ as jo,a6 as ma,a5 as _a,a4 as ga,a3 as va,a2 as Sa,a1 as Ea,a0 as Ma,cR as yn,cS as On,cT as Qo,cU as Jo,cV as es,cW as ts,cX as ns,ay as fi,cY as is,cZ as rs,c_ as as,c$ as os,d0 as ui,d1 as xa,d2 as ss,d3 as Rn,d4 as Ta,M as It,I as ls,J as cs,a9 as fs,ah as us,ag as Ra,an as _r,ak as Aa,aw as ds,d5 as ps,d6 as hs,d7 as ms,ac as _s,d8 as Qn,aq as gs,a as ba,m as Mn,d9 as vs,av as Ss,H as Es,x as Ms,da as xs,ab as Ts,G as Jn,k as Rs,au as As,db as bs,at as Cs,dc as Ls,dd as Ca,de as gr,df as vr,dg as Sr,dh as Ps,di as ws,dj as Ns}from"./three.core-DXqvL3xh.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function La(){let e=null,n=!1,t=null,i=null;function r(a,o){i=e.requestAnimationFrame(r),t(a,o)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function Ds(e){const n=new WeakMap;function t(l,h){const m=l.array,g=l.usage,_=m.byteLength,S=e.createBuffer();e.bindBuffer(h,S),e.bufferData(h,m,g),l.onUploadCallback();let M;if(m instanceof Float32Array)M=e.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=e.HALF_FLOAT;else if(m instanceof Uint16Array)M=e.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=e.SHORT;else if(m instanceof Uint32Array)M=e.UNSIGNED_INT;else if(m instanceof Int32Array)M=e.INT;else if(m instanceof Int8Array)M=e.BYTE;else if(m instanceof Uint8Array)M=e.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:S,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:l.version,size:_}}function i(l,h,m){const g=h.array,_=h.updateRanges;if(e.bindBuffer(m,l),_.length===0)e.bufferSubData(m,0,g);else{_.sort(r);let S=0;for(let M=1;M<_.length;M++){const w=_[S],p=_[M];p.start<=w.start+w.count+1?w.count=Math.max(w.count,p.start+p.count-w.start):(++S,_[S]=p)}_.length=S+1;for(let M=0,w=_.length;M<w;M++){const p=_[M];e.bufferSubData(m,p.start*g.BYTES_PER_ELEMENT,g,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(l,h){return l.start-h.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=n.get(l);h&&(e.deleteBuffer(h.buffer),n.delete(l))}function u(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const g=n.get(l);(!g||g.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const m=n.get(l);if(m===void 0)n.set(l,t(l,h));else if(m.version<l.version){if(m.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(m.buffer,l,h),m.version=l.version}}return{get:a,remove:o,update:u}}var Is=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Us=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ys=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Os=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gs=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Hs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vs=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ks=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ws=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xs=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ks=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,qs=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ys=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Zs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$s=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,js=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Js=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,el=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,nl=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,il=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,rl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,al=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ol=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ll="gl_FragColor = linearToOutputTexel( gl_FragColor );",cl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fl=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ul=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dl=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hl=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ml=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_l=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sl=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,El=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ml=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xl=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tl=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Rl=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Al=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bl=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ll=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pl=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wl=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Nl=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dl=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Il=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ul=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,yl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ol=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,kl=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kl=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ql=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yl=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Zl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$l=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jl=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ql=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ec=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tc=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,nc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ic=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ac=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,oc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sc=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,lc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hc=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,mc=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_c=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gc=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sc=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ec=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mc=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ac=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bc=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cc=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Lc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Nc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ic=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yc=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Gc=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hc=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Vc=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,kc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zc=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xc=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,qc=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yc=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zc=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$c=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jc=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qc=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jc=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ef=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,af=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,of=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,lf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ff=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,df=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,De={alphahash_fragment:Is,alphahash_pars_fragment:Us,alphamap_fragment:ys,alphamap_pars_fragment:Os,alphatest_fragment:Fs,alphatest_pars_fragment:Bs,aomap_fragment:Gs,aomap_pars_fragment:Hs,batching_pars_vertex:Vs,batching_vertex:ks,begin_vertex:Ws,beginnormal_vertex:zs,bsdfs:Xs,iridescence_fragment:Ks,bumpmap_pars_fragment:qs,clipping_planes_fragment:Ys,clipping_planes_pars_fragment:Zs,clipping_planes_pars_vertex:$s,clipping_planes_vertex:js,color_fragment:Qs,color_pars_fragment:Js,color_pars_vertex:el,color_vertex:tl,common:nl,defaultnormal_vertex:il,displacementmap_pars_vertex:rl,displacementmap_vertex:al,emissivemap_fragment:ol,emissivemap_pars_fragment:sl,colorspace_fragment:ll,colorspace_pars_fragment:cl,envmap_fragment:fl,envmap_common_pars_fragment:ul,envmap_pars_fragment:dl,envmap_pars_vertex:pl,envmap_physical_pars_fragment:Rl,envmap_vertex:hl,fog_vertex:ml,fog_pars_vertex:_l,fog_fragment:gl,fog_pars_fragment:vl,gradientmap_pars_fragment:Sl,lightmap_pars_fragment:El,lights_lambert_fragment:Ml,lights_lambert_pars_fragment:xl,lights_pars_begin:Tl,lights_toon_fragment:Al,lights_toon_pars_fragment:bl,lights_phong_fragment:Cl,lights_phong_pars_fragment:Ll,lights_physical_fragment:Pl,lights_physical_pars_fragment:wl,lights_fragment_begin:Nl,lights_fragment_maps:Dl,lights_fragment_end:Il,lightprobes_pars_fragment:Ul,logdepthbuf_fragment:yl,logdepthbuf_pars_fragment:Ol,logdepthbuf_pars_vertex:Fl,logdepthbuf_vertex:Bl,map_fragment:Gl,map_pars_fragment:Hl,map_particle_fragment:Vl,map_particle_pars_fragment:kl,metalnessmap_fragment:Wl,metalnessmap_pars_fragment:zl,morphinstance_vertex:Xl,morphcolor_vertex:Kl,morphnormal_vertex:ql,morphtarget_pars_vertex:Yl,morphtarget_vertex:Zl,normal_fragment_begin:$l,normal_fragment_maps:jl,normal_pars_fragment:Ql,normal_pars_vertex:Jl,normal_vertex:ec,normalmap_pars_fragment:tc,clearcoat_normal_fragment_begin:nc,clearcoat_normal_fragment_maps:ic,clearcoat_pars_fragment:rc,iridescence_pars_fragment:ac,opaque_fragment:oc,packing:sc,premultiplied_alpha_fragment:lc,project_vertex:cc,dithering_fragment:fc,dithering_pars_fragment:uc,roughnessmap_fragment:dc,roughnessmap_pars_fragment:pc,shadowmap_pars_fragment:hc,shadowmap_pars_vertex:mc,shadowmap_vertex:_c,shadowmask_pars_fragment:gc,skinbase_vertex:vc,skinning_pars_vertex:Sc,skinning_vertex:Ec,skinnormal_vertex:Mc,specularmap_fragment:xc,specularmap_pars_fragment:Tc,tonemapping_fragment:Rc,tonemapping_pars_fragment:Ac,transmission_fragment:bc,transmission_pars_fragment:Cc,uv_pars_fragment:Lc,uv_pars_vertex:Pc,uv_vertex:wc,worldpos_vertex:Nc,background_vert:Dc,background_frag:Ic,backgroundCube_vert:Uc,backgroundCube_frag:yc,cube_vert:Oc,cube_frag:Fc,depth_vert:Bc,depth_frag:Gc,distance_vert:Hc,distance_frag:Vc,equirect_vert:kc,equirect_frag:Wc,linedashed_vert:zc,linedashed_frag:Xc,meshbasic_vert:Kc,meshbasic_frag:qc,meshlambert_vert:Yc,meshlambert_frag:Zc,meshmatcap_vert:$c,meshmatcap_frag:jc,meshnormal_vert:Qc,meshnormal_frag:Jc,meshphong_vert:ef,meshphong_frag:tf,meshphysical_vert:nf,meshphysical_frag:rf,meshtoon_vert:af,meshtoon_frag:of,points_vert:sf,points_frag:lf,shadow_vert:cf,shadow_frag:ff,sprite_vert:uf,sprite_frag:df};class gi extends Vt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new fa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new _i(5,5,5),a=new cn({name:"CubemapFromEquirect",uniforms:si(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tt,blending:an});a.uniforms.tEquirect.value=t;const o=new Zt(r,a),u=t.minFilter;return t.minFilter===en&&(t.minFilter=Mt),new mi(1,10,this).update(n,o),t.minFilter=u,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){const a=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,r);n.setRenderTarget(a)}}class Pa{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new mi(1,10,null),this._boxMesh=new Zt(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===pn||n.mapping===nn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mr(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Er(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){const r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=n,a.activeMipmapLevel=t;const o=n.width>>t;n.viewport.set(0,0,o,o),a.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mr(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Er(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Vn(e,n,t){return new gi(e,{minFilter:en,generateMipmaps:n,type:zt,colorSpace:Dt,depthBuffer:t})}function hn(e,n,t){return new cn({name:e,uniforms:n,vertexShader:De.cube_vert,fragmentShader:t,side:Tt,blending:an,depthTest:!1,depthWrite:!1})}function Er(e){return hn(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Mr(e){return hn(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const pf=256,xr=256,hf=512;class mf{constructor(n){this._cubeMapGenerator=new Pa(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){const r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(oi(6/a),16),pf),u=Math.min(2*o,xr),l=2/u,h=2/o,m=Math.max(Math.sqrt(Math.max(a*a-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Vn(o,!1,!1),i.texture.minFilter=Mt);const g=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=_f());const _=this._blurMaterial.uniforms;return _.envMap.value=g.texture,_.falloff.value=-.5/(m*m),_.level.value=Math.log2(g.width/u),_.sourceSize.value=u,_.radius.value=o>16?Math.ceil(4*m/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){const t=n.image,r=n.mapping===pn||n.mapping===nn?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(oi(r),xr),hf);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vn(a,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}}function _f(){return hn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const ue={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Ft={basic:{uniforms:vt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:vt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:vt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:vt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:vt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ke(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:vt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:vt([ue.points,ue.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:vt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:vt([ue.common,ue.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:vt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:vt([ue.sprite,ue.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:vt([ue.common,ue.displacementmap,{referencePosition:{value:new Ge},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:vt([ue.lights,ue.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Ft.physical={uniforms:vt([Ft.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};const Pn={r:0,b:0,g:0},gf=new kt,wa=new Be;wa.set(-1,0,0,0,1,0,0,0,1);function vf(e,n,t,i,r,a){const o=new ke(0);let u=r===!0?0:1,l,h,m=null,g=0,_=null,S=new WeakMap,M=null;function w(L){let x=L.isScene===!0?L.background:null;if(x&&x.isTexture){const s=x.mapping;(s===pn||s===nn||s===yn||s===On)&&L.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=p(L):x=n.get(x)}return x}function p(L){const x=L.background;let s=S.get(L);s===void 0&&(s={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){s.texture.removeEventListener("dispose",s.onTextureDispose),s.texture=null,s.renderTarget.dispose(),s.renderTarget=null}},S.set(L,s));const E=L.backgroundBlurriness;if(s.texture!==x||s.version!==x.pmremVersion||s.blurriness!==E){const H=x.image;if(!(H&&(x.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;M===null&&(M=new mf(e)),s.renderTarget=M.fromTexture(x,E,s.renderTarget),s.texture!==x&&(s.texture!==null&&s.texture.removeEventListener("dispose",s.onTextureDispose),x.addEventListener("dispose",s.onTextureDispose),s.texture=x),s.version=x.pmremVersion,s.blurriness=E}return s.renderTarget.texture}function d(L){let x=!1;const s=w(L);s===null?N(o,u):s&&s.isColor&&(N(s,1),x=!0);const E=e.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function R(L,x){const s=w(x);s&&s.isCubeTexture?(h===void 0&&(h=new Zt(new _i(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:si(Ft.backgroundCube.uniforms),vertexShader:Ft.backgroundCube.vertexShader,fragmentShader:Ft.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,H,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=s,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gf.makeRotationFromEuler(x.backgroundRotation)).transpose(),s.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(wa),h.material.toneMapped=$e.getTransfer(s.colorSpace)!==qe,(m!==s||g!==s.version||_!==e.toneMapping)&&(h.material.needsUpdate=!0,m=s,g=s.version,_=e.toneMapping),h.layers.enableAll(),L.unshift(h,h.geometry,h.material,0,0,null)):s&&s.isTexture&&(l===void 0&&(l=new Zt(new la(2,2),new cn({name:"BackgroundMaterial",uniforms:si(Ft.background.uniforms),vertexShader:Ft.background.vertexShader,fragmentShader:Ft.background.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=s,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=$e.getTransfer(s.colorSpace)!==qe,s.matrixAutoUpdate===!0&&s.updateMatrix(),l.material.uniforms.uvTransform.value.copy(s.matrix),(m!==s||g!==s.version||_!==e.toneMapping)&&(l.material.needsUpdate=!0,m=s,g=s.version,_=e.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function N(L,x){L.getRGB(Pn,ca(e)),t.buffers.color.setClear(Pn.r,Pn.g,Pn.b,x,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),S=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return o},setClearColor:function(L,x=1){o.set(L),u=x,N(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(L){u=L,N(o,u)},render:d,addToRenderList:R,dispose:b}}function Sf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=_(null);let a=r,o=!1;function u(F,K,U,W,Q){let j=!1;const G=g(F,W,U,K);a!==G&&(a=G,h(a.object)),j=S(F,W,U,Q),j&&M(F,W,U,Q),Q!==null&&n.update(Q,e.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,b(F,K,U,W),Q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Q).buffer))}function l(){return e.createVertexArray()}function h(F){return e.bindVertexArray(F)}function m(F){return e.deleteVertexArray(F)}function g(F,K,U,W){const Q=W.wireframe===!0;let j=i[K.id];j===void 0&&(j={},i[K.id]=j);const G=F.isInstancedMesh===!0?F.id:0;let J=j[G];J===void 0&&(J={},j[G]=J);let q=J[U.id];q===void 0&&(q={},J[U.id]=q);let te=q[Q];return te===void 0&&(te=_(l()),q[Q]=te),te}function _(F){const K=[],U=[],W=[];for(let Q=0;Q<t;Q++)K[Q]=0,U[Q]=0,W[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:U,attributeDivisors:W,object:F,attributes:{},index:null}}function S(F,K,U,W){const Q=a.attributes,j=K.attributes;let G=0;const J=U.getAttributes();for(const q in J)if(J[q].location>=0){const Me=Q[q];let xe=j[q];if(xe===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(xe=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(xe=F.instanceColor)),Me===void 0||Me.attribute!==xe||xe&&Me.data!==xe.data)return!0;G++}return a.attributesNum!==G||a.index!==W}function M(F,K,U,W){const Q={},j=K.attributes;let G=0;const J=U.getAttributes();for(const q in J)if(J[q].location>=0){let Me=j[q];Me===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(Me=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(Me=F.instanceColor));const xe={};xe.attribute=Me,Me&&Me.data&&(xe.data=Me.data),Q[q]=xe,G++}a.attributes=Q,a.attributesNum=G,a.index=W}function w(){const F=a.newAttributes;for(let K=0,U=F.length;K<U;K++)F[K]=0}function p(F){d(F,0)}function d(F,K){const U=a.newAttributes,W=a.enabledAttributes,Q=a.attributeDivisors;U[F]=1,W[F]===0&&(e.enableVertexAttribArray(F),W[F]=1),Q[F]!==K&&(e.vertexAttribDivisor(F,K),Q[F]=K)}function R(){const F=a.newAttributes,K=a.enabledAttributes;for(let U=0,W=K.length;U<W;U++)K[U]!==F[U]&&(e.disableVertexAttribArray(U),K[U]=0)}function N(F,K,U,W,Q,j,G){G===!0?e.vertexAttribIPointer(F,K,U,Q,j):e.vertexAttribPointer(F,K,U,W,Q,j)}function b(F,K,U,W){w();const Q=W.attributes,j=U.getAttributes(),G=K.defaultAttributeValues;for(const J in j){const q=j[J];if(q.location>=0){let te=Q[J];if(te===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){const Me=te.normalized,xe=te.itemSize,We=n.get(te);if(We===void 0)continue;const X=We.buffer,pe=We.type,ve=We.bytesPerElement,be=pe===e.INT||pe===e.UNSIGNED_INT||te.gpuType===da;if(te.isInterleavedBufferAttribute){const he=te.data,ye=he.isInterleavedBuffer===!0?he.stride:he.itemSize,gt=te.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Le=0;Le<q.locationSize;Le++)d(q.location+Le,he.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Le=0;Le<q.locationSize;Le++)p(q.location+Le);e.bindBuffer(e.ARRAY_BUFFER,X);for(let Le=0;Le<q.locationSize;Le++)N(q.location+Le,xe/q.locationSize,pe,Me,ye*ve,(gt+xe/q.locationSize*Le)*ve,be)}else{if(te.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)d(q.location+he,te.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<q.locationSize;he++)p(q.location+he);e.bindBuffer(e.ARRAY_BUFFER,X);for(let he=0;he<q.locationSize;he++)N(q.location+he,xe/q.locationSize,pe,Me,xe*ve,xe/q.locationSize*he*ve,be)}}else if(G!==void 0){const Me=G[J];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(q.location,Me);break;case 3:e.vertexAttrib3fv(q.location,Me);break;case 4:e.vertexAttrib4fv(q.location,Me);break;default:e.vertexAttrib1fv(q.location,Me)}}}}R()}function L(){H();for(const F in i){const K=i[F];for(const U in K){const W=K[U];for(const Q in W){const j=W[Q];for(const G in j)m(j[G].object),delete j[G];delete W[Q]}}delete i[F]}}function x(F){if(i[F.id]===void 0)return;const K=i[F.id];for(const U in K){const W=K[U];for(const Q in W){const j=W[Q];for(const G in j)m(j[G].object),delete j[G];delete W[Q]}}delete i[F.id]}function s(F){for(const K in i){const U=i[K];for(const W in U){const Q=U[W];if(Q[F.id]===void 0)continue;const j=Q[F.id];for(const G in j)m(j[G].object),delete j[G];delete Q[F.id]}}}function E(F){for(const K in i){const U=i[K],W=F.isInstancedMesh===!0?F.id:0,Q=U[W];if(Q!==void 0){for(const j in Q){const G=Q[j];for(const J in G)m(G[J].object),delete G[J];delete Q[j]}delete U[W],Object.keys(U).length===0&&delete i[K]}}}function H(){P(),o=!0,a!==r&&(a=r,h(a.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:u,reset:H,resetDefaultState:P,dispose:L,releaseStatesOfGeometry:x,releaseStatesOfObject:E,releaseStatesOfProgram:s,initAttributes:w,enableAttribute:p,disableUnusedAttributes:R}}function Ef(e,n,t){let i;function r(l){i=l}function a(l,h){e.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,m){m!==0&&(e.drawArraysInstanced(i,l,h,m),t.update(h,i,m))}function u(l,h,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,m);let _=0;for(let S=0;S<m;S++)_+=h[S];t.update(_,i,1)}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=u}function Mf(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const s=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(s){return!(s!==Yt&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(s){const E=s===zt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(s!==Bt&&s!==Ht&&!E&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(s){if(s==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";s="mediump"}return s==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=l(h);m!==h&&(ze("WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const g=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const S=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),R=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),N=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=e.getParameter(e.MAX_SAMPLES),x=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:u,precision:h,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:S,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:R,maxVaryings:N,maxFragmentUniforms:b,maxSamples:L,samples:x}}function xf(e){const n=this;let t=null,i=0,r=!1,a=!1;const o=new Po,u=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const S=g.length!==0||_||i!==0||r;return r=_,i=g.length,S},this.beginShadows=function(){a=!0,m(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,_){t=m(g,_,0)},this.setState=function(g,_,S){const M=g.clippingPlanes,w=g.clipIntersection,p=g.clipShadows,d=e.get(g);if(!r||M===null||M.length===0||a&&!p)a?m(null):h();else{const R=a?0:i,N=R*4;let b=d.clippingState||null;l.value=b,b=m(M,_,N,S);for(let L=0;L!==N;++L)b[L]=t[L];d.clippingState=b,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=R}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function m(g,_,S,M){const w=g!==null?g.length:0;let p=null;if(w!==0){if(p=l.value,M!==!0||p===null){const d=S+w*4,R=_.matrixWorldInverse;u.getNormalMatrix(R),(p===null||p.length<d)&&(p=new Float32Array(d));for(let N=0,b=S;N!==w;++N,b+=4)o.copy(g[N]).applyMatrix4(R,u),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return n.numPlanes=w,n.numIntersection=0,p}}const Tr=256,Tf=3,Rf=20,Na=256,Da=16,Af=3,bf=new Ge,Cf=new ke;class kn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pa(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,a={}){const{size:o=256,position:u=bf}=a,l=this._renderer;this._setSize(o);const h=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);const g=l.autoClear,_=l.autoClearColor,S=l.autoClearDepth,M=l.autoClearStencil,w=n.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(n.background=l.getClearColor(Cf));const p=new mi(i,r,m);return p.position.copy(u),p.update(l,n),l.autoClear=g,l.autoClearColor=_,l.autoClearDepth=S,l.autoClearStencil=M,n.background=w,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Tr,oi(n))}_fromTexture(n,t){n.mapping===pn||n.mapping===nn?this._setSize(n.image.length===0?Tr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Vn(n,!1,!1),i=Math.log2(n)-Tf;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Vn(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Lf(),this._integrationMaterial=Pf());const t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Da);for(let o=0;o<=i;o++){const u=kn.lodToRoughness(o,i);if(o>i-Af)a.roughness.value=u,this._cubeMapGenerator.render(n,o,this._integrationMaterial);else{const l=u>0?Math.log2(t)+.5*Math.log2(6/(Na*Math.pow(u,4)))+.5:0;r.roughness.value=u,r.lodBias.value=l,this._cubeMapGenerator.render(n,o,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=wf());const i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(n,0,i),r.envMap.value=n.texture,this._cubeMapGenerator.render(a,0,i)}}function Lf(){return hn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Na}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Pf(){return hn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Da}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wf(){return hn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Nf(e){let n=new WeakMap,t=new WeakMap,i=null;function r(_,S=!1){return _==null?null:S?o(_):a(_)}function a(_){if(_&&_.isTexture){const S=_.mapping;if(S===yn||S===On)if(n.has(_)){const M=n.get(_).texture;return u(M,_.mapping)}else{const M=_.image;if(M&&M.height>0){const w=new gi(M.height);return w.fromEquirectangularTexture(e,_),n.set(_,w),_.addEventListener("dispose",h),u(w.texture,_.mapping)}else return null}}return _}function o(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const S=_.mapping,M=S===yn||S===On,w=S===pn||S===nn;if(M||w){let p=t.get(_);const d=p!==void 0?p.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==d)return i===null&&(i=new kn(e)),p=M?i.fromEquirectangular(_,p):i.fromCubemap(_,p),p.texture.pmremVersion=_.pmremVersion,t.set(_,p),p.texture;if(p!==void 0)return p.texture;{const R=_.image;return M&&R&&R.height>0||w&&R&&l(R)?(i===null&&(i=new kn(e)),p=M?i.fromEquirectangular(_):i.fromCubemap(_),p.texture.pmremVersion=_.pmremVersion,t.set(_,p),_.addEventListener("dispose",m),p.texture):null}}}return _}function u(_,S){return S===yn?_.mapping=pn:S===On&&(_.mapping=nn),_}function l(_){let S=0;const M=6;for(let w=0;w<M;w++)_[w]!==void 0&&S++;return S===M}function h(_){const S=_.target;S.removeEventListener("dispose",h);const M=n.get(S);M!==void 0&&(n.delete(S),M.dispose())}function m(_){const S=_.target;S.removeEventListener("dispose",m);const M=t.get(S);M!==void 0&&(t.delete(S),M.dispose())}function g(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:g}}function Df(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&na("WebGLRenderer: "+i+" extension not supported."),r}}}function If(e,n,t,i){const r={},a=new WeakMap,o=new FinalizationRegistry(M=>delete r[M]);function u(M){l(M.target)}function l(M){M.index!==null&&n.remove(M.index);for(const p in M.attributes)n.remove(M.attributes[p]);M.removeEventListener("dispose",u),delete r[M.id],o.unregister(M);const w=a.get(M);w&&(n.remove(w),a.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function h(M,w){return r[w.id]!==void 0||(w.addEventListener("dispose",u),r[w.id]=new WeakRef(w),o.register(w,w.id,w),t.memory.geometries++),w}function m(M){const w=M.attributes;for(const p in w)n.update(w[p],e.ARRAY_BUFFER)}function g(M){const w=M.index,p=M.attributes.position;let d=0;if(p===void 0)return;const R=w!==null?w.count:p.count-1,N=p.count>=65535?Zo:$o,b=new N(Math.ceil(R/3)*6,1),L=b.array;if(w!==null){const s=w.array;d=w.version;for(let E=0,H=0;E<R;E+=3){const P=s[E+0],F=s[E+1],K=s[E+2];L[H++]=P,L[H++]=F,L[H++]=F,L[H++]=K,L[H++]=K,L[H++]=P}}else{d=p.version;for(let s=0,E=0;s<R;s+=3){const H=s+0,P=s+1,F=s+2;L[E++]=H,L[E++]=P,L[E++]=P,L[E++]=F,L[E++]=F,L[E++]=H}}b.version=d;const x=a.get(M);x&&n.remove(x),a.set(M,b)}function _(M){const w=a.get(M);if(w){const p=M.index;p!==null&&w.version<p.version&&g(M)}else g(M);return a.get(M)}function S(){for(const M in r){const w=r[M].deref();w!==void 0&&l(w)}}return{get:h,update:m,getWireframeAttribute:_,dispose:S}}function Uf(e,n,t){let i;function r(g){i=g}let a,o;function u(g){a=g.type,o=g.bytesPerElement}function l(g,_){e.drawElements(i,_,a,g*o),t.update(_,i,1)}function h(g,_,S){S!==0&&(e.drawElementsInstanced(i,_,a,g*o,S),t.update(_,i,S))}function m(g,_,S){if(S===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,a,g,0,S);let w=0;for(let p=0;p<S;p++)w+=_[p];t.update(w,i,1)}this.setMode=r,this.setIndex=u,this.render=l,this.renderInstances=h,this.renderMultiDraw=m}function yf(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,u){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=u*(a/3);break;case e.LINES:t.lines+=u*(a/2);break;case e.LINE_STRIP:t.lines+=u*(a-1);break;case e.LINE_LOOP:t.lines+=u*a;break;case e.POINTS:t.points+=u*a;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Of(e,n,t){const i=new WeakMap,r=new Et;function a(o,u,l){const h=o.morphTargetInfluences,m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=m!==void 0?m.length:0;let _=i.get(u);if(_===void 0||_.count!==g){let H=function(){s.dispose(),i.delete(u),u.removeEventListener("dispose",H)};_!==void 0&&_.texture.dispose();const S=u.morphAttributes.position!==void 0,M=u.morphAttributes.normal!==void 0,w=u.morphAttributes.color!==void 0,p=u.morphAttributes.position||[],d=u.morphAttributes.normal||[],R=u.morphAttributes.color||[];let N=0;S===!0&&(N=1),M===!0&&(N=2),w===!0&&(N=3);let b=u.attributes.position.count*N,L=1;b>n.maxTextureSize&&(L=Math.ceil(b/n.maxTextureSize),b=n.maxTextureSize);const x=new Float32Array(b*L*4*g),s=new pa(x,b,L,g);s.type=Ht,s.needsUpdate=!0;const E=N*4;for(let P=0;P<g;P++){const F=p[P],K=d[P],U=R[P],W=b*L*4*P;for(let Q=0;Q<F.count;Q++){const j=Q*E;S===!0&&(r.fromBufferAttribute(F,Q),x[W+j+0]=r.x,x[W+j+1]=r.y,x[W+j+2]=r.z,x[W+j+3]=0),M===!0&&(r.fromBufferAttribute(K,Q),x[W+j+4]=r.x,x[W+j+5]=r.y,x[W+j+6]=r.z,x[W+j+7]=0),w===!0&&(r.fromBufferAttribute(U,Q),x[W+j+8]=r.x,x[W+j+9]=r.y,x[W+j+10]=r.z,x[W+j+11]=U.itemSize===4?r.w:1)}}_={count:g,texture:s,size:new mt(b,L)},i.set(u,_),u.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let S=0;for(let w=0;w<h.length;w++)S+=h[w];const M=u.morphTargetsRelative?1:1-S;l.getUniforms().setValue(e,"morphTargetBaseInfluence",M),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",_.texture,t),l.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:a}}function Ff(e,n,t,i,r){let a=new WeakMap;function o(h){const m=r.render.frame,g=h.geometry,_=n.get(h,g);if(a.get(_)!==m&&(n.update(_),a.set(_,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),a.get(h)!==m&&(t.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,e.ARRAY_BUFFER),a.set(h,m))),h.isSkinnedMesh){const S=h.skeleton;a.get(S)!==m&&(S.update(),a.set(S,m))}return _}function u(){a=new WeakMap}function l(h){const m=h.target;m.removeEventListener("dispose",l),i.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:o,dispose:u}}const Bf={[Ma]:"LINEAR_TONE_MAPPING",[Ea]:"REINHARD_TONE_MAPPING",[Sa]:"CINEON_TONE_MAPPING",[va]:"ACES_FILMIC_TONE_MAPPING",[ga]:"AGX_TONE_MAPPING",[_a]:"NEUTRAL_TONE_MAPPING",[ma]:"CUSTOM_TONE_MAPPING"};function Gf(e,n,t,i,r,a){const o=new Vt(n,t,{type:e,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let u=null,l=null,h=null;const m=new bn;m.setAttribute("position",new Di([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Di([0,2,0,0,2,0],2));const g=new Ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new Zt(m,g),S=new ta(-1,1,1,-1,0,1);let M=null,w=null,p=!1,d,R=null,N=[],b=!1,L=performance.now();this.setSize=function(x,s){o.setSize(x,s),u!==null&&u.setSize(x,s),l!==null&&l.setSize(x,s);for(let E=0;E<N.length;E++){const H=N[E];H.setSize&&H.setSize(x,s)}},this.setEffects=function(x){N=x,b=N.length>0&&N[0].isRenderPass===!0;const s=o.width,E=o.height;N.length>0&&u===null&&(u=new Vt(s,E,{type:zt,depthBuffer:!1,stencilBuffer:!1}),l=new Vt(s,E,{type:zt,depthBuffer:!1,stencilBuffer:!1}));const H=r===!0&&N.some(P=>P.needsDepthTexture===!0);H!==(o.depthTexture!==null)&&(H===!0&&h===null&&(h=new An(s,E),a===!0&&(h.format=qt,h.type=dn)),o.dispose(),o.depthTexture=H?h:null,o.resolveDepthBuffer=H,o.storeMultisampledDepthBuffer=H);for(let P=0;P<N.length;P++){const F=N[P];F.setSize&&F.setSize(s,E),H&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(h)}},this.begin=function(x,s){if(p||x.toneMapping===Wt&&N.length===0)return!1;if(R=s,s!==null){const E=s.width,H=s.height;(o.width!==E||o.height!==H)&&this.setSize(E,H)}return b===!1&&x.setRenderTarget(o),d=x.toneMapping,x.toneMapping=Wt,!0},this.hasRenderPass=function(){return b},this.end=function(x){x.toneMapping=d,p=!0;const s=performance.now(),E=(s-L)/1e3;L=s;let H=o,P=u;for(let F=0;F<N.length;F++){const K=N[F];K.enabled!==!1&&(K.render(x,P,H,E),K.needsSwap!==!1&&(H=P,P=P===u?l:u))}if(M!==x.outputColorSpace||w!==x.toneMapping){M=x.outputColorSpace,w=x.toneMapping,g.defines={},$e.getTransfer(M)===qe&&(g.defines.SRGB_TRANSFER="");const F=Bf[w];F&&(g.defines[F]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=H.texture,x.setRenderTarget(R),x.render(_,S),R=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),u!==null&&u.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),m.dispose(),g.dispose()}}const Ia=new fi,Ua=new An(1,1),ya=new ea(1),Oa=new pa,Fa=new ns,Ba=new fa,Rr=[],Ar=[],br=new Float32Array(16),Cr=new Float32Array(9),Lr=new Float32Array(4);function mn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let a=Rr[r];if(a===void 0&&(a=new Float32Array(r),Rr[r]=a),n!==0){i.toArray(a,0);for(let o=1,u=0;o!==n;++o)u+=t,e[o].toArray(a,u)}return a}function lt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ct(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Wn(e,n){let t=Ar[n];t===void 0&&(t=new Int32Array(n),Ar[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Hf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2fv(this.addr,n),ct(t,n)}}function kf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(lt(t,n))return;e.uniform3fv(this.addr,n),ct(t,n)}}function Wf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4fv(this.addr,n),ct(t,n)}}function zf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ct(t,n)}else{if(lt(t,i))return;Lr.set(i),e.uniformMatrix2fv(this.addr,!1,Lr),ct(t,i)}}function Xf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ct(t,n)}else{if(lt(t,i))return;Cr.set(i),e.uniformMatrix3fv(this.addr,!1,Cr),ct(t,i)}}function Kf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ct(t,n)}else{if(lt(t,i))return;br.set(i),e.uniformMatrix4fv(this.addr,!1,br),ct(t,i)}}function qf(e,n){const t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Yf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2iv(this.addr,n),ct(t,n)}}function Zf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(lt(t,n))return;e.uniform3iv(this.addr,n),ct(t,n)}}function $f(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4iv(this.addr,n),ct(t,n)}}function jf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Qf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2uiv(this.addr,n),ct(t,n)}}function Jf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(lt(t,n))return;e.uniform3uiv(this.addr,n),ct(t,n)}}function eu(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4uiv(this.addr,n),ct(t,n)}}function zn(e){return e.version===0&&(e.compareFunction=Jr,e.needsUpdate=!0),e}function tu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?a=zn(Ua):a=Ia,t.setTexture2D(n||a,r)}function nu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||Fa,r)}function iu(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=zn(ya):a=Ba,t.setTextureCube(n||a,r)}function ru(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||Oa,r)}function au(e){switch(e){case 5126:return Hf;case 35664:return Vf;case 35665:return kf;case 35666:return Wf;case 35674:return zf;case 35675:return Xf;case 35676:return Kf;case 5124:case 35670:return qf;case 35667:case 35671:return Yf;case 35668:case 35672:return Zf;case 35669:case 35673:return $f;case 5125:return jf;case 36294:return Qf;case 36295:return Jf;case 36296:return eu;case 35678:case 36198:case 36298:case 36306:case 35682:return tu;case 35679:case 36299:case 36307:return nu;case 35680:case 36300:case 36308:case 36293:return iu;case 36289:case 36303:case 36311:case 36292:return ru}}function ou(e,n){e.uniform1fv(this.addr,n)}function su(e,n){const t=mn(n,this.size,2);e.uniform2fv(this.addr,t)}function lu(e,n){const t=mn(n,this.size,3);e.uniform3fv(this.addr,t)}function cu(e,n){const t=mn(n,this.size,4);e.uniform4fv(this.addr,t)}function fu(e,n){const t=mn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function uu(e,n){const t=mn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function du(e,n){const t=mn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function pu(e,n){e.uniform1iv(this.addr,n)}function hu(e,n){e.uniform2iv(this.addr,n)}function mu(e,n){e.uniform3iv(this.addr,n)}function _u(e,n){e.uniform4iv(this.addr,n)}function gu(e,n){e.uniform1uiv(this.addr,n)}function vu(e,n){e.uniform2uiv(this.addr,n)}function Su(e,n){e.uniform3uiv(this.addr,n)}function Eu(e,n){e.uniform4uiv(this.addr,n)}function Mu(e,n,t){const i=this.cache,r=n.length,a=Wn(t,r);lt(i,a)||(e.uniform1iv(this.addr,a),ct(i,a));let o;this.type===e.SAMPLER_2D_SHADOW?o=zn(Ua):o=Ia;for(let u=0;u!==r;++u)t.setTexture2D(n[u]||o,a[u])}function xu(e,n,t){const i=this.cache,r=n.length,a=Wn(t,r);lt(i,a)||(e.uniform1iv(this.addr,a),ct(i,a));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||Fa,a[o])}function Tu(e,n,t){const i=this.cache,r=n.length,a=Wn(t,r);lt(i,a)||(e.uniform1iv(this.addr,a),ct(i,a));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=zn(ya):o=Ba;for(let u=0;u!==r;++u)t.setTextureCube(n[u]||o,a[u])}function Ru(e,n,t){const i=this.cache,r=n.length,a=Wn(t,r);lt(i,a)||(e.uniform1iv(this.addr,a),ct(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||Oa,a[o])}function Au(e){switch(e){case 5126:return ou;case 35664:return su;case 35665:return lu;case 35666:return cu;case 35674:return fu;case 35675:return uu;case 35676:return du;case 5124:case 35670:return pu;case 35667:case 35671:return hu;case 35668:case 35672:return mu;case 35669:case 35673:return _u;case 5125:return gu;case 36294:return vu;case 36295:return Su;case 36296:return Eu;case 35678:case 36198:case 36298:case 36306:case 35682:return Mu;case 35679:case 36299:case 36307:return xu;case 35680:case 36300:case 36308:case 36293:return Tu;case 36289:case 36303:case 36311:case 36292:return Ru}}class bu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=au(t.type)}}class Cu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Au(t.type)}}class Lu{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const u=r[a];u.setValue(n,t[u.id],i)}}}const ei=/(\w+)(\])?(\[|\.)?/g;function Pr(e,n){e.seq.push(n),e.map[n.id]=n}function Pu(e,n,t){const i=e.name,r=i.length;for(ei.lastIndex=0;;){const a=ei.exec(i),o=ei.lastIndex;let u=a[1];const l=a[2]==="]",h=a[3];if(l&&(u=u|0),h===void 0||h==="["&&o+2===r){Pr(t,h===void 0?new bu(u,e,n):new Cu(u,e,n));break}else{let g=t.map[u];g===void 0&&(g=new Lu(u),Pr(t,g)),t=g}}}class Fn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const u=n.getActiveUniform(t,o),l=n.getUniformLocation(t,u.name);Pu(u,l,this)}const r=[],a=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(n,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,o=t.length;a!==o;++a){const u=t[a],l=i[u.id];l.needsUpdate!==!1&&u.setValue(n,l.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.id in t&&i.push(o)}return i}}function wr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const wu=37297;let Nu=0;function Du(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let o=r;o<a;o++){const u=o+1;i.push(`${u===n?">":" "} ${u}: ${t[o]}`)}return i.join(`
`)}const Nr=new Be;function Iu(e){$e._getMatrix(Nr,$e.workingColorSpace,e);const n=`mat3( ${Nr.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(e)){case ha:return[n,"LinearTransferOETF"];case qe:return[n,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Dr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const u=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+Du(e.getShaderSource(n),u)}else return a}function Uu(e,n){const t=Iu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const yu={[Ma]:"Linear",[Ea]:"Reinhard",[Sa]:"Cineon",[va]:"ACESFilmic",[ga]:"AgX",[_a]:"Neutral",[ma]:"Custom"};function Ou(e,n){const t=yu[n];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wn=new Ge;function Fu(){$e.getLuminanceCoefficients(wn);const e=wn.x.toFixed(4),n=wn.y.toFixed(4),t=wn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xn).join(`
`)}function Gu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Hu(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(n,r),o=a.name;let u=1;a.type===e.FLOAT_MAT2&&(u=2),a.type===e.FLOAT_MAT3&&(u=3),a.type===e.FLOAT_MAT4&&(u=4),t[o]={type:a.type,location:e.getAttribLocation(n,o),locationSize:u}}return t}function xn(e){return e!==""}function Ir(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Ur(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Vu=/^[ \t]*#include +<([\w\d./]+)>/gm;function di(e){return e.replace(Vu,ku)}function ku(e,n){const t=De[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return di(t)}const Wu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yr(e){return e.replace(Wu,zu)}function zu(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Or(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const Xu={[Dn]:"SHADOWMAP_TYPE_PCF",[En]:"SHADOWMAP_TYPE_VSM"};function Ku(e){return Xu[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const qu={[nn]:"ENVMAP_MODE_REFRACTION"};function Yu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":qu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Zu={[ts]:"ENVMAP_BLENDING_MULTIPLY",[es]:"ENVMAP_BLENDING_MIX",[Jo]:"ENVMAP_BLENDING_ADD"};function $u(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Zu[e.combine]||"ENVMAP_BLENDING_NONE"}function ju(e,n,t,i){const r=e.getContext(),a=t.defines;let o=t.vertexShader,u=t.fragmentShader;const l=Ku(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=Yu(t),g=$u(t),_=Bu(t),S=Gu(a),M=r.createProgram();let w,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(xn).join(`
`),w.length>0&&(w+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(xn).join(`
`),p.length>0&&(p+=`
`)):(w=[Or(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xn).join(`
`),p=[Or(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wt?"#define TONE_MAPPING":"",t.toneMapping!==Wt?De.tonemapping_pars_fragment:"",t.toneMapping!==Wt?Ou("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,Uu("linearToOutputTexel",t.outputColorSpace),Fu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xn).join(`
`)),o=di(o),o=Ir(o,t),o=Ur(o,t),u=di(u),u=Ir(u,t),u=Ur(u,t),o=yr(o),u=yr(u),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,w=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,p=["#define varying in",t.glslVersion===mr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const R=d+w+o,N=d+p+u,b=wr(r,r.VERTEX_SHADER,R),L=wr(r,r.FRAGMENT_SHADER,N);r.attachShader(M,b),r.attachShader(M,L),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function x(P){if(e.debug.checkShaderErrors){const F=r.getProgramInfoLog(M)||"",K=r.getShaderInfoLog(b)||"",U=r.getShaderInfoLog(L)||"",W=F.trim(),Q=K.trim(),j=U.trim();let G=!0,J=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,M,b,L);else{const q=Dr(r,b,"vertex"),te=Dr(r,L,"fragment");tt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+q+`
`+te)}else W!==""?ze("WebGLProgram: Program Info Log:",W):(Q===""||j==="")&&(J=!1);J&&(P.diagnostics={runnable:G,programLog:W,vertexShader:{log:Q,prefix:w},fragmentShader:{log:j,prefix:p}})}r.deleteShader(b),r.deleteShader(L),s=new Fn(r,M),E=Hu(r,M)}let s;this.getUniforms=function(){return s===void 0&&x(this),s};let E;this.getAttributes=function(){return E===void 0&&x(this),E};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=r.getProgramParameter(M,wu)),H},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nu++,this.cacheKey=n,this.usedTimes=1,this.program=M,this.vertexShader=b,this.fragmentShader=L,this}let Qu=0;class Ju{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new ed(n),t.set(n,i)),i}}class ed{constructor(n){this.id=Qu++,this.code=n,this.usedTimes=0}}function td(e){return e===fn||e===li||e===ci}function nd(e,n,t,i,r,a){const o=new jo,u=new Ju,l=new Set,h=[],m=new Map,g=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(s){return l.add(s),s===0?"uv":`uv${s}`}function M(s,E,H,P,F,K){const U=P.fog,W=F.geometry,Q=s.isMeshStandardMaterial||s.isMeshLambertMaterial||s.isMeshPhongMaterial?P.environment:null,j=s.isMeshStandardMaterial||s.isMeshLambertMaterial&&!s.envMap||s.isMeshPhongMaterial&&!s.envMap,G=n.get(s.envMap||Q,j),J=_[s.type];let q=i.precision;s.precision!==null&&(q=i.getMaxPrecision(s.precision),q!==s.precision&&ze("WebGLProgram.getParameters:",s.precision,"not supported, using",q,"instead."));const te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=te!==void 0?te.length:0;let xe=0;W.morphAttributes.position!==void 0&&(xe=1),W.morphAttributes.normal!==void 0&&(xe=2),W.morphAttributes.color!==void 0&&(xe=3);let We,X,pe,ve;if(J){const fe=Ft[J];We=fe.vertexShader,X=fe.fragmentShader}else{We=s.vertexShader,X=s.fragmentShader;const fe=u.getVertexShaderStage(s),Ne=u.getFragmentShaderStage(s);u.update(s,fe,Ne),pe=fe.id,ve=Ne.id}const be=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),ye=F.isInstancedMesh===!0,gt=F.isBatchedMesh===!0,Le=!!s.map,Ye=!!s.matcap,je=!!G,Oe=je&&G.isPMREMTexture===!0,ut=!!s.aoMap,it=!!s.lightMap,Rt=!!s.bumpMap&&s.wireframe===!1,Qe=!!s.normalMap,Pt=!!s.displacementMap,dt=!!s.emissiveMap,xt=!!s.metalnessMap,At=!!s.roughnessMap,bt=s.anisotropy>0,C=s.clearcoat>0,Ct=s.diffuseRoughness>0,Je=s.dispersion>0,et=s.retroreflectivity>0,re=s.iridescence>0,ot=s.sheen>0,Re=s.transmission>0,Pe=bt&&!!s.anisotropyMap,v=C&&!!s.clearcoatMap,c=C&&!!s.clearcoatNormalMap,D=C&&!!s.clearcoatRoughnessMap,Y=Ct&&!!s.diffuseRoughnessMap,z=re&&!!s.iridescenceMap,ne=re&&!!s.iridescenceThicknessMap,ae=ot&&!!s.sheenColorMap,V=ot&&!!s.sheenRoughnessMap,k=!!s.specularMap,ie=!!s.specularColorMap,me=!!s.specularIntensityMap,T=Re&&!!s.transmissionMap,B=Re&&!!s.thicknessMap,Z=!!s.gradientMap,ee=!!s.alphaMap,le=s.alphaTest>0,ce=!!s.alphaHash,Ae=!!s.extensions;let $=Wt;s.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&($=e.toneMapping);const we=Oe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ee={shaderID:J,shaderType:s.type,shaderName:s.name,vertexShader:We,fragmentShader:X,defines:s.defines,customVertexShaderID:pe,customFragmentShaderID:ve,isRawShaderMaterial:s.isRawShaderMaterial===!0,glslVersion:s.glslVersion,precision:q,batching:gt,batchingColor:gt&&F._colorsTexture!==null,instancing:ye,instancingColor:ye&&F.instanceColor!==null,instancingMorph:ye&&F.morphTexture!==null,outputColorSpace:be===null?e.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!s.alphaToCoverage,map:Le,matcap:Ye,envMap:je,envMapMode:je&&G.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?we.length-1:null,envMapSize:Oe?we[0].width:null,aoMap:ut,lightMap:it,bumpMap:Rt,normalMap:Qe,displacementMap:Pt,emissiveMap:dt,normalMapObjectSpace:Qe&&s.normalMapType===Vo,normalMapTangentSpace:Qe&&s.normalMapType===Fi,packedNormalMap:Qe&&s.normalMapType===Fi&&td(s.normalMap.format),metalnessMap:xt,roughnessMap:At,anisotropy:bt,anisotropyMap:Pe,clearcoat:C,clearcoatMap:v,clearcoatNormalMap:c,clearcoatRoughnessMap:D,diffuseRoughness:Ct,diffuseRoughnessMap:Y,dispersion:Je,retroreflection:et,iridescence:re,iridescenceMap:z,iridescenceThicknessMap:ne,sheen:ot,sheenColorMap:ae,sheenRoughnessMap:V,specularMap:k,specularColorMap:ie,specularIntensityMap:me,transmission:Re,transmissionMap:T,thicknessMap:B,gradientMap:Z,opaque:s.transparent===!1&&s.blending===Un&&s.alphaToCoverage===!1,alphaMap:ee,alphaTest:le,alphaHash:ce,combine:s.combine,mapUv:Le&&S(s.map.channel),aoMapUv:ut&&S(s.aoMap.channel),lightMapUv:it&&S(s.lightMap.channel),bumpMapUv:Rt&&S(s.bumpMap.channel),normalMapUv:Qe&&S(s.normalMap.channel),displacementMapUv:Pt&&S(s.displacementMap.channel),emissiveMapUv:dt&&S(s.emissiveMap.channel),metalnessMapUv:xt&&S(s.metalnessMap.channel),roughnessMapUv:At&&S(s.roughnessMap.channel),anisotropyMapUv:Pe&&S(s.anisotropyMap.channel),clearcoatMapUv:v&&S(s.clearcoatMap.channel),clearcoatNormalMapUv:c&&S(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&S(s.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&S(s.diffuseRoughnessMap.channel),iridescenceMapUv:z&&S(s.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&S(s.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&S(s.sheenColorMap.channel),sheenRoughnessMapUv:V&&S(s.sheenRoughnessMap.channel),specularMapUv:k&&S(s.specularMap.channel),specularColorMapUv:ie&&S(s.specularColorMap.channel),specularIntensityMapUv:me&&S(s.specularIntensityMap.channel),transmissionMapUv:T&&S(s.transmissionMap.channel),thicknessMapUv:B&&S(s.thicknessMap.channel),alphaMapUv:ee&&S(s.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Qe||bt),vertexNormals:!!W.attributes.normal,vertexColors:s.vertexColors,vertexAlphas:s.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(Le||ee),fog:!!U,useFog:s.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:s.wireframe===!1&&(s.flatShading===!0||W.attributes.normal===void 0&&Qe===!1&&(s.isMeshLambertMaterial||s.isMeshPhongMaterial||s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),sizeAttenuation:s.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:he,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:xe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:K.filter(fe=>fe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:s.dithering,shadowMapEnabled:e.shadowMap.enabled&&H.length>0,shadowMapType:e.shadowMap.type,toneMapping:$,decodeVideoTexture:Le&&s.map.isVideoTexture===!0&&$e.getTransfer(s.map.colorSpace)===qe,decodeVideoTextureEmissive:dt&&s.emissiveMap.isVideoTexture===!0&&$e.getTransfer(s.emissiveMap.colorSpace)===qe,premultipliedAlpha:s.premultipliedAlpha,doubleSided:s.side===Gt,flipSided:s.side===Tt,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionClipCullDistance:Ae&&s.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&s.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function w(s){const E=[];if(s.shaderID?E.push(s.shaderID):(E.push(s.customVertexShaderID),E.push(s.customFragmentShaderID)),s.defines!==void 0)for(const H in s.defines)E.push(H),E.push(s.defines[H]);return s.isRawShaderMaterial===!1&&(p(E,s),d(E,s)),E.push(s.customProgramCacheKey),E.join()}function p(s,E){s.push(E.precision),s.push(E.outputColorSpace),s.push(E.envMapMode),s.push(E.envMapPMREM),s.push(E.envMapMaxLod),s.push(E.envMapSize),s.push(E.mapUv),s.push(E.alphaMapUv),s.push(E.lightMapUv),s.push(E.aoMapUv),s.push(E.bumpMapUv),s.push(E.normalMapUv),s.push(E.displacementMapUv),s.push(E.emissiveMapUv),s.push(E.metalnessMapUv),s.push(E.roughnessMapUv),s.push(E.anisotropyMapUv),s.push(E.clearcoatMapUv),s.push(E.clearcoatNormalMapUv),s.push(E.clearcoatRoughnessMapUv),s.push(E.diffuseRoughnessMapUv),s.push(E.iridescenceMapUv),s.push(E.iridescenceThicknessMapUv),s.push(E.sheenColorMapUv),s.push(E.sheenRoughnessMapUv),s.push(E.specularMapUv),s.push(E.specularColorMapUv),s.push(E.specularIntensityMapUv),s.push(E.transmissionMapUv),s.push(E.thicknessMapUv),s.push(E.combine),s.push(E.fogExp2),s.push(E.sizeAttenuation),s.push(E.morphTargetsCount),s.push(E.numSunLights),s.push(E.numDirLights),s.push(E.numPointLights),s.push(E.numSpotLights),s.push(E.numSpotLightMaps),s.push(E.numHemiLights),s.push(E.numRectAreaLights),s.push(E.numSunLightShadows),s.push(E.numDirLightShadows),s.push(E.numPointLightShadows),s.push(E.numSpotLightShadows),s.push(E.numSpotLightShadowsWithMaps),s.push(E.numLightProbeGrids),s.push(E.shadowMapType),s.push(E.toneMapping),s.push(E.numClippingPlanes),s.push(E.numClipIntersection),s.push(E.depthPacking)}function d(s,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),s.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),s.push(o.mask)}function R(s){const E=_[s.type];let H;if(E){const P=Ft[E];H=Ho.clone(P.uniforms)}else H=s.uniforms;return H}function N(s,E){let H=m.get(E);return H!==void 0?++H.usedTimes:(H=new ju(e,E,s,r),h.push(H),m.set(E,H)),H}function b(s){if(--s.usedTimes===0){const E=h.indexOf(s);h[E]=h[h.length-1],h.pop(),m.delete(s.cacheKey),s.destroy()}}function L(s){u.remove(s)}function x(){u.dispose()}return{getParameters:M,getProgramCacheKey:w,getUniforms:R,acquireProgram:N,releaseProgram:b,releaseShaderCache:L,programs:h,dispose:x}}function id(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let u=e.get(o);return u===void 0&&(u={},e.set(o,u)),u}function i(o){e.delete(o)}function r(o,u,l){e.get(o)[u]=l}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function rd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Fr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Br(){const e=[];let n=0;const t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function o(_){let S=0;return _.isInstancedMesh&&(S+=2),_.isSkinnedMesh&&(S+=1),S}function u(_,S,M,w,p,d){let R=e[n];return R===void 0?(R={id:_.id,object:_,geometry:S,material:M,materialVariant:o(_),groupOrder:w,renderOrder:_.renderOrder,z:p,group:d},e[n]=R):(R.id=_.id,R.object=_,R.geometry=S,R.material=M,R.materialVariant=o(_),R.groupOrder=w,R.renderOrder=_.renderOrder,R.z=p,R.group=d),n++,R}function l(_,S,M,w,p,d,R){R.reversedDepth===!0&&(p=-p);const N=u(_,S,M,w,p,d);M.transmission>0?i.push(N):M.transparent===!0?r.push(N):t.push(N)}function h(_,S,M,w,p,d){const R=u(_,S,M,w,p,d);M.transmission>0?i.unshift(R):M.transparent===!0?r.unshift(R):t.unshift(R)}function m(_,S){t.length>1&&t.sort(_||rd),i.length>1&&i.sort(S||Fr),r.length>1&&r.sort(S||Fr)}function g(){for(let _=n,S=e.length;_<S;_++){const M=e[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:l,unshift:h,finish:g,sort:m}}function ad(){let e=new WeakMap;function n(i,r){const a=e.get(i);let o;return a===void 0?(o=new Br,e.set(i,[o])):r>=a.length?(o=new Br,a.push(o)):o=a[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function od(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new Ge,color:new ke};break;case"SpotLight":t={position:new Ge,direction:new Ge,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ge,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ge,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new Ge,halfWidth:new Ge,halfHeight:new Ge};break}return e[n.id]=t,t}}}function sd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let ld=0;function cd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function fd(e){const n=new od,t=sd(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new Ge,a=new kt,o=new kt;function u(h){let m=0,g=0,_=0,S=0,M=0,w=0,p=0,d=0,R=0,N=0,b=0,L=0,x=0,s=0,E=0,H=0;h.sort(cd);for(let F=0,K=h.length;F<K;F++){const U=h[F],W=U.color,Q=U.intensity,j=U.distance;let G=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===fn?G=U.shadow.map.texture:G=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)m+=W.r*Q,g+=W.g*Q,_+=W.b*Q;else if(U.isSunLight){const J=n.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const q=U.shadow,te=t.get(U);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[M]=te,i.sunShadowMap[M]=G;const Me=q.getViewportCount();for(let xe=0;xe<Me;xe++)i.sunShadowMatrix[w+xe]=q.getMatrix(xe),i.sunShadowCascade[w+xe]=q._cascadeData[xe];w+=Me,M++}i.sun[S]=J,S++}else if(U.isDirectionalLight){const J=n.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const q=U.shadow,te=t.get(U);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,i.directionalShadow[p]=te,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=U.shadow.matrix,L++}i.directional[p]=J,p++}else if(U.isSpotLight){const J=n.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(W).multiplyScalar(Q),J.distance=j,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,i.spot[R]=J;const q=U.shadow;if(U.map&&(i.spotLightMap[E]=U.map,E++,q.updateMatrices(U),U.castShadow&&H++),i.spotLightMatrix[R]=q.matrix,U.castShadow){const te=t.get(U);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,i.spotShadow[R]=te,i.spotShadowMap[R]=G,s++}R++}else if(U.isRectAreaLight){const J=n.get(U);J.color.copy(W).multiplyScalar(Q),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),i.rectArea[N]=J,N++}else if(U.isPointLight){const J=n.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){const q=U.shadow,te=t.get(U);te.shadowIntensity=q.intensity,te.shadowBias=q.bias,te.shadowNormalBias=q.normalBias,te.shadowRadius=q.radius,te.shadowMapSize=q.mapSize,te.shadowCameraNear=q.camera.near,te.shadowCameraFar=q.camera.far,i.pointShadow[d]=te,i.pointShadowMap[d]=G,i.pointShadowMatrix[d]=U.shadow.matrix,x++}i.point[d]=J,d++}else if(U.isHemisphereLight){const J=n.get(U);J.skyColor.copy(U.color).multiplyScalar(Q),J.groundColor.copy(U.groundColor).multiplyScalar(Q),i.hemi[b]=J,b++}}N>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=g,i.ambient[2]=_;const P=i.hash;(P.sunLength!==S||P.directionalLength!==p||P.pointLength!==d||P.spotLength!==R||P.rectAreaLength!==N||P.hemiLength!==b||P.numSunShadows!==M||P.numDirectionalShadows!==L||P.numPointShadows!==x||P.numSpotShadows!==s||P.numSpotMaps!==E)&&(i.sun.length=S,i.directional.length=p,i.spot.length=R,i.rectArea.length=N,i.point.length=d,i.hemi.length=b,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=s,i.spotShadowMap.length=s,i.spotLightMatrix.length=s+E-H,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=H,P.sunLength=S,P.directionalLength=p,P.pointLength=d,P.spotLength=R,P.rectAreaLength=N,P.hemiLength=b,P.numSunShadows=M,P.numDirectionalShadows=L,P.numPointShadows=x,P.numSpotShadows=s,P.numSpotMaps=E,i.version=ld++)}function l(h,m){let g=0,_=0,S=0,M=0,w=0,p=0;const d=m.matrixWorldInverse;for(let R=0,N=h.length;R<N;R++){const b=h[R];if(b.isSunLight){const L=i.sun[g];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(d),g++}else if(b.isDirectionalLight){const L=i.directional[_];L.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(d),_++}else if(b.isSpotLight){const L=i.spot[M];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(d),L.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(d),M++}else if(b.isRectAreaLight){const L=i.rectArea[w];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(d),o.identity(),a.copy(b.matrixWorld),a.premultiply(d),o.extractRotation(a),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),w++}else if(b.isPointLight){const L=i.point[S];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(d),S++}else if(b.isHemisphereLight){const L=i.hemi[p];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(d),p++}}}return{setup:u,setupView:l,state:i}}function Gr(e){const n=new fd(e),t=[],i=[],r=[];function a(g){m.camera=g,t.length=0,i.length=0,r.length=0}function o(g){g.isLightProbeGrid?r.push(g):t.push(g)}function u(g){i.push(g)}function l(){n.setup(t),r.sort((g,_)=>g.priority-_.priority||g.id-_.id)}function h(g){n.setupView(t,g)}const m={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:m,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:u}}function ud(e){let n=new WeakMap;function t(r,a=0){const o=n.get(r);let u;return o===void 0?(u=new Gr(e),n.set(r,[u])):a>=o.length?(u=new Gr(e),o.push(u)):u=o[a],u}function i(){n=new WeakMap}return{get:t,dispose:i}}const dd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hd=[new Ge(1,0,0),new Ge(-1,0,0),new Ge(0,1,0),new Ge(0,-1,0),new Ge(0,0,1),new Ge(0,0,-1)],md=[new Ge(0,-1,0),new Ge(0,-1,0),new Ge(0,0,1),new Ge(0,0,-1),new Ge(0,-1,0),new Ge(0,-1,0)],Hr=new kt,vn=new Ge,ti=new Ge;function _d(e,n,t){let i=new Yr;const r=new mt,a=new mt,o=new Et,u=new Mo,l=new xo,h={},m=t.maxTextureSize,g={[ln]:Tt,[Tt]:ln,[Gt]:Gt},_=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:dd,fragmentShader:pd}),S=_.clone();S.defines.HORIZONTAL_PASS=1;const M=new bn;M.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Zt(M,_),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dn;let d=this.type;this.render=function(x,s,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||x.length===0)return;this.type===To&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dn);const H=e.getRenderTarget(),P=e.getActiveCubeFace(),F=e.getActiveMipmapLevel(),K=e.state;K.setBlending(an),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const U=d!==this.type;U&&s.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(Q=>Q.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,Q=x.length;W<Q;W++){const j=x[W],G=j.shadow;if(G===void 0){ze("WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const J=G.getFrameExtents();r.multiply(J),a.copy(G.mapSize),(r.x>m||r.y>m)&&(r.x>m&&(a.x=Math.floor(m/J.x),r.x=a.x*J.x,G.mapSize.x=a.x),r.y>m&&(a.y=Math.floor(m/J.y),r.y=a.y*J.y,G.mapSize.y=a.y));const q=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===En){if(j.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Vt(r.x,r.y,{format:fn,type:zt,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),G.map.texture.name=j.name+".shadowMap",G.map.depthTexture=new An(r.x,r.y,Ht),G.map.depthTexture.name=j.name+".shadowMapDepth",G.map.depthTexture.format=un,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=St,G.map.depthTexture.magFilter=St}else j.isPointLight?(G.map=new gi(r.x),G.map.depthTexture=new ea(r.x,tn)):(G.map=new Vt(r.x,r.y),G.map.depthTexture=new An(r.x,r.y,tn)),G.map.depthTexture.name=j.name+".shadowMap",G.map.depthTexture.format=un,this.type===Dn?(G.map.depthTexture.compareFunction=q?jr:Qr,G.map.depthTexture.minFilter=Mt,G.map.depthTexture.magFilter=Mt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=St,G.map.depthTexture.magFilter=St);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const te=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();j.isPointLight!==!0&&G.updateMatrices(j,E);const Me=G.camera.layers.mask&4294967294?G.camera.layers:E.layers;for(let xe=0;xe<te;xe++){const We=G.getCamera(xe);if(j.isPointLight){const X=G.camera,pe=G.matrix,ve=j.distance||X.far;ve!==X.far&&(X.far=ve,X.updateProjectionMatrix()),vn.setFromMatrixPosition(j.matrixWorld),X.position.copy(vn),ti.copy(X.position),ti.add(hd[xe]),X.up.copy(md[xe]),X.lookAt(ti),X.updateMatrixWorld(),pe.makeTranslation(-vn.x,-vn.y,-vn.z),Hr.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Hr,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,xe),e.clear();else{xe===0&&(e.setRenderTarget(G.map),e.clear());const X=G.getViewport(xe);o.set(a.x*X.x,a.y*X.y,a.x*X.z,a.y*X.w),K.viewport(o)}i=G.getFrustum(xe),b(s,E,We,j,Me,this.type)}G.isPointLightShadow!==!0&&this.type===En&&R(G,E),G.needsUpdate=!1}d=this.type,p.needsUpdate=!1,e.setRenderTarget(H,P,F)};function R(x,s){const E=n.update(w);_.defines.VSM_SAMPLES!==x.blurSamples&&(_.defines.VSM_SAMPLES=x.blurSamples,S.defines.VSM_SAMPLES=x.blurSamples,_.needsUpdate=!0,S.needsUpdate=!0),x.mapPass===null?x.mapPass=new Vt(r.x,r.y,{format:fn,type:zt}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),_.uniforms.shadow_pass.value=x.map.depthTexture,_.uniforms.resolution.value.set(x.map.width,x.map.height),_.uniforms.radius.value=x.radius,e.setRenderTarget(x.mapPass),e.clear(),e.renderBufferDirect(s,null,E,_,w,null),S.uniforms.shadow_pass.value=x.mapPass.texture,S.uniforms.resolution.value.set(x.map.width,x.map.height),S.uniforms.radius.value=x.radius,e.setRenderTarget(x.map),e.clear(),e.renderBufferDirect(s,null,E,S,w,null)}function N(x,s,E,H){let P=null;const F=E.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(F!==void 0)P=F;else if(P=E.isPointLight===!0?l:u,e.localClippingEnabled&&s.clipShadows===!0&&Array.isArray(s.clippingPlanes)&&s.clippingPlanes.length!==0||s.displacementMap&&s.displacementScale!==0||s.alphaMap&&s.alphaTest>0||s.map&&s.alphaTest>0||s.alphaToCoverage===!0){const K=P.uuid,U=s.uuid;let W=h[K];W===void 0&&(W={},h[K]=W);let Q=W[U];Q===void 0&&(Q=P.clone(),W[U]=Q,s.addEventListener("dispose",L)),P=Q}if(P.visible=s.visible,P.wireframe=s.wireframe,H===En?P.side=s.shadowSide!==null?s.shadowSide:s.side:P.side=s.shadowSide!==null?s.shadowSide:g[s.side],P.alphaMap=s.alphaMap,P.alphaTest=s.alphaToCoverage===!0?.5:s.alphaTest,P.map=s.map,P.clipShadows=s.clipShadows,P.clippingPlanes=s.clippingPlanes,P.clipIntersection=s.clipIntersection,P.displacementMap=s.displacementMap,P.displacementScale=s.displacementScale,P.displacementBias=s.displacementBias,P.wireframeLinewidth=s.wireframeLinewidth,P.linewidth=s.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const K=e.properties.get(P);K.light=E}return P}function b(x,s,E,H,P,F){if(x.visible===!1)return;if(x.layers.test(P)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&F===En)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,x.matrixWorld);const W=n.update(x),Q=x.material;if(Array.isArray(Q)){const j=W.groups;for(let G=0,J=j.length;G<J;G++){const q=j[G],te=Q[q.materialIndex];if(te&&te.visible){const Me=N(x,te,H,F);x.onBeforeShadow(e,x,s,E,W,Me,q),e.renderBufferDirect(E,null,W,Me,x,q),x.onAfterShadow(e,x,s,E,W,Me,q)}}}else if(Q.visible){const j=N(x,Q,H,F);x.onBeforeShadow(e,x,s,E,W,j,null),e.renderBufferDirect(E,null,W,j,x,null),x.onAfterShadow(e,x,s,E,W,j,null)}}const U=x.children;for(let W=0,Q=U.length;W<Q;W++)b(U[W],s,E,H,P,F)}function L(x){x.target.removeEventListener("dispose",L);for(const E in h){const H=h[E],P=x.target.uuid;P in H&&(H[P].dispose(),delete H[P])}}}function gd(e,n){function t(){let T=!1;const B=new Et;let Z=null;const ee=new Et(0,0,0,0);return{setMask:function(le){Z!==le&&!T&&(e.colorMask(le,le,le,le),Z=le)},setLocked:function(le){T=le},setClear:function(le,ce,Ae,$,we){we===!0&&(le*=$,ce*=$,Ae*=$),B.set(le,ce,Ae,$),ee.equals(B)===!1&&(e.clearColor(le,ce,Ae,$),ee.copy(B))},reset:function(){T=!1,Z=null,ee.set(-1,0,0,0)}}}function i(){let T=!1,B=!1,Z=null,ee=null,le=null;return{setReversed:function(ce){if(B!==ce){const Ae=n.get("EXT_clip_control");ce?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),B=ce;const $=le;le=null,this.setClear($)}},getReversed:function(){return B},setTest:function(ce){ce?he(e.DEPTH_TEST):ye(e.DEPTH_TEST)},setMask:function(ce){Z!==ce&&!T&&(e.depthMask(ce),Z=ce)},setFunc:function(ce){if(B&&(ce=is[ce]),ee!==ce){switch(ce){case Oo:e.depthFunc(e.NEVER);break;case yo:e.depthFunc(e.ALWAYS);break;case Uo:e.depthFunc(e.LESS);break;case Ni:e.depthFunc(e.LEQUAL);break;case Io:e.depthFunc(e.EQUAL);break;case Do:e.depthFunc(e.GEQUAL);break;case No:e.depthFunc(e.GREATER);break;case wo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ee=ce}},setLocked:function(ce){T=ce},setClear:function(ce){le!==ce&&(le=ce,B&&(ce=1-ce),e.clearDepth(ce))},reset:function(){T=!1,Z=null,ee=null,le=null,B=!1}}}function r(){let T=!1,B=null,Z=null,ee=null,le=null,ce=null,Ae=null,$=null,we=null;return{setTest:function(Ee){T||(Ee?he(e.STENCIL_TEST):ye(e.STENCIL_TEST))},setMask:function(Ee){B!==Ee&&!T&&(e.stencilMask(Ee),B=Ee)},setFunc:function(Ee,fe,Ne){(Z!==Ee||ee!==fe||le!==Ne)&&(e.stencilFunc(Ee,fe,Ne),Z=Ee,ee=fe,le=Ne)},setOp:function(Ee,fe,Ne){(ce!==Ee||Ae!==fe||$!==Ne)&&(e.stencilOp(Ee,fe,Ne),ce=Ee,Ae=fe,$=Ne)},setLocked:function(Ee){T=Ee},setClear:function(Ee){we!==Ee&&(e.clearStencil(Ee),we=Ee)},reset:function(){T=!1,B=null,Z=null,ee=null,le=null,ce=null,Ae=null,$=null,we=null}}}const a=new t,o=new i,u=new r;let l={};const h=new WeakMap;let m={},g={},_={},S=new WeakMap,M=[],w=null,p=!1,d=null,R=null,N=null,b=null,L=null,x=null,s=null,E=new ke(0,0,0),H=0,P=!1,F=null,K=null,U=null,W=null,Q=null;const j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,J=0;const q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=J>=2);let te=null,Me={};const xe=e.getParameter(e.SCISSOR_BOX),We=e.getParameter(e.VIEWPORT),X=new Et().fromArray(xe),pe=new Et().fromArray(We);function ve(T,B,Z,ee){const le=new Uint8Array(4),ce=e.createTexture();e.bindTexture(T,ce),e.texParameteri(T,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(T,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<Z;Ae++)T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY?e.texImage3D(B,0,e.RGBA,1,1,ee,0,e.RGBA,e.UNSIGNED_BYTE,le):e.texImage2D(B+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,le);return ce}const be={};be[e.TEXTURE_2D]=ve(e.TEXTURE_2D,e.TEXTURE_2D,1),be[e.TEXTURE_CUBE_MAP]=ve(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[e.TEXTURE_2D_ARRAY]=ve(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),be[e.TEXTURE_3D]=ve(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),u.setClear(0),he(e.DEPTH_TEST),o.setFunc(Ni),Qe(!1),Pt(Ii),he(e.CULL_FACE),it(an);function he(T){m[T]!==!0&&(e.enable(T),m[T]=!0)}function ye(T){m[T]!==!1&&(e.disable(T),m[T]=!1)}function gt(T,B){return T===e.FRAMEBUFFER?_[e.DRAW_FRAMEBUFFER]===B&&_[e.READ_FRAMEBUFFER]===B?!1:(e.bindFramebuffer(e.FRAMEBUFFER,B),_[e.DRAW_FRAMEBUFFER]=B,_[e.READ_FRAMEBUFFER]=B,!0):_[T]===B?!1:(e.bindFramebuffer(T,B),_[T]=B,!0)}function Le(T){return T===e.FRAMEBUFFER&&(T=e.DRAW_FRAMEBUFFER),_[T]||null}function Ye(T,B){let Z=M,ee=!1;if(T){Z=S.get(B),Z===void 0&&(Z=[],S.set(B,Z));const le=T.textures;if(Z.length!==le.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let ce=0,Ae=le.length;ce<Ae;ce++)Z[ce]=e.COLOR_ATTACHMENT0+ce;Z.length=le.length,ee=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,ee=!0);ee&&e.drawBuffers(Z)}function je(T){return w!==T?(e.useProgram(T),w=T,!0):!1}const Oe={[gn]:e.FUNC_ADD,[Ja]:e.FUNC_SUBTRACT,[Qa]:e.FUNC_REVERSE_SUBTRACT};Oe[rs]=e.MIN,Oe[as]=e.MAX;const ut={[mo]:e.ZERO,[ho]:e.ONE,[po]:e.SRC_COLOR,[uo]:e.SRC_ALPHA,[fo]:e.SRC_ALPHA_SATURATE,[co]:e.DST_COLOR,[lo]:e.DST_ALPHA,[so]:e.ONE_MINUS_SRC_COLOR,[oo]:e.ONE_MINUS_SRC_ALPHA,[ao]:e.ONE_MINUS_DST_COLOR,[ro]:e.ONE_MINUS_DST_ALPHA,[io]:e.CONSTANT_COLOR,[no]:e.ONE_MINUS_CONSTANT_COLOR,[to]:e.CONSTANT_ALPHA,[eo]:e.ONE_MINUS_CONSTANT_ALPHA};function it(T,B,Z,ee,le,ce,Ae,$,we,Ee){if(T===an){p===!0&&(ye(e.BLEND),p=!1);return}if(p===!1&&(he(e.BLEND),p=!0),T!==Go){if(T!==d||Ee!==P){if((R!==gn||L!==gn)&&(e.blendEquation(e.FUNC_ADD),R=gn,L=gn),Ee)switch(T){case Un:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Oi:e.blendFunc(e.ONE,e.ONE);break;case yi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ui:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:tt("WebGLState: Invalid blending: ",T);break}else switch(T){case Un:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Oi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case yi:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ui:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",T);break}N=null,b=null,x=null,s=null,E.set(0,0,0),H=0,d=T,P=Ee}return}le=le||B,ce=ce||Z,Ae=Ae||ee,(B!==R||le!==L)&&(e.blendEquationSeparate(Oe[B],Oe[le]),R=B,L=le),(Z!==N||ee!==b||ce!==x||Ae!==s)&&(e.blendFuncSeparate(ut[Z],ut[ee],ut[ce],ut[Ae]),N=Z,b=ee,x=ce,s=Ae),($.equals(E)===!1||we!==H)&&(e.blendColor($.r,$.g,$.b,we),E.copy($),H=we),d=T,P=!1}function Rt(T,B){T.side===Gt?ye(e.CULL_FACE):he(e.CULL_FACE);let Z=T.side===Tt;B&&(Z=!Z),Qe(Z),T.blending===Un&&T.transparent===!1?it(an):it(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),a.setMask(T.colorWrite);const ee=T.stencilWrite;u.setTest(ee),ee&&(u.setMask(T.stencilWriteMask),u.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),u.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),xt(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):ye(e.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(T){F!==T&&(T?e.frontFace(e.CW):e.frontFace(e.CCW),F=T)}function Pt(T){T!==Fo?(he(e.CULL_FACE),T!==K&&(T===Ii?e.cullFace(e.BACK):T===Bo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ye(e.CULL_FACE),K=T}function dt(T){T!==U&&(G&&e.lineWidth(T),U=T)}function xt(T,B,Z){T?(he(e.POLYGON_OFFSET_FILL),(W!==B||Q!==Z)&&(W=B,Q=Z,o.getReversed()&&(B=-B,Z=-Z),e.polygonOffset(B,Z))):ye(e.POLYGON_OFFSET_FILL)}function At(T){T?he(e.SCISSOR_TEST):ye(e.SCISSOR_TEST)}function bt(T){T===void 0&&(T=e.TEXTURE0+j-1),te!==T&&(e.activeTexture(T),te=T)}function C(T,B,Z){Z===void 0&&(te===null?Z=e.TEXTURE0+j-1:Z=te);let ee=Me[Z];ee===void 0&&(ee={type:void 0,texture:void 0},Me[Z]=ee),(ee.type!==T||ee.texture!==B)&&(te!==Z&&(e.activeTexture(Z),te=Z),e.bindTexture(T,B||be[T]),ee.type=T,ee.texture=B)}function Ct(){const T=Me[te];T!==void 0&&T.type!==void 0&&(e.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Je(){try{e.compressedTexImage2D(...arguments)}catch(T){tt("WebGLState:",T)}}function et(){try{e.compressedTexImage3D(...arguments)}catch(T){tt("WebGLState:",T)}}function re(){try{e.texSubImage2D(...arguments)}catch(T){tt("WebGLState:",T)}}function ot(){try{e.texSubImage3D(...arguments)}catch(T){tt("WebGLState:",T)}}function Re(){try{e.compressedTexSubImage2D(...arguments)}catch(T){tt("WebGLState:",T)}}function Pe(){try{e.compressedTexSubImage3D(...arguments)}catch(T){tt("WebGLState:",T)}}function v(){try{e.texStorage2D(...arguments)}catch(T){tt("WebGLState:",T)}}function c(){try{e.texStorage3D(...arguments)}catch(T){tt("WebGLState:",T)}}function D(){try{e.texImage2D(...arguments)}catch(T){tt("WebGLState:",T)}}function Y(){try{e.texImage3D(...arguments)}catch(T){tt("WebGLState:",T)}}function z(T){return g[T]!==void 0?g[T]:e.getParameter(T)}function ne(T,B){g[T]!==B&&(e.pixelStorei(T,B),g[T]=B)}function ae(T){X.equals(T)===!1&&(e.scissor(T.x,T.y,T.z,T.w),X.copy(T))}function V(T){pe.equals(T)===!1&&(e.viewport(T.x,T.y,T.z,T.w),pe.copy(T))}function k(T,B){let Z=h.get(B);Z===void 0&&(Z=new WeakMap,h.set(B,Z));let ee=Z.get(T);ee===void 0&&(ee=e.getUniformBlockIndex(B,T.name),e.uniformBlockBinding(B,ee,ee),Z.set(T,ee))}function ie(T,B,Z){const le=h.get(B).get(T);l[le]!==Z&&(e.bindBufferBase(e.UNIFORM_BUFFER,le,Z),l[le]=Z)}function me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),m={},g={},te=null,Me={},_={},l={},S=new WeakMap,M=[],w=null,p=!1,d=null,R=null,N=null,b=null,L=null,x=null,s=null,E=new ke(0,0,0),H=0,P=!1,F=null,K=null,U=null,W=null,Q=null,X.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),u.reset()}return{buffers:{color:a,depth:o,stencil:u},enable:he,disable:ye,bindFramebuffer:gt,getBoundFramebuffer:Le,drawBuffers:Ye,useProgram:je,setBlending:it,setMaterial:Rt,setFlipSided:Qe,setCullFace:Pt,setLineWidth:dt,setPolygonOffset:xt,setScissorTest:At,activeTexture:bt,bindTexture:C,unbindTexture:Ct,compressedTexImage2D:Je,compressedTexImage3D:et,texImage2D:D,texImage3D:Y,pixelStorei:ne,getParameter:z,updateUBOMapping:k,uniformBlockBinding:ie,texStorage2D:v,texStorage3D:c,texSubImage2D:re,texSubImage3D:ot,compressedTexSubImage2D:Re,compressedTexSubImage3D:Pe,scissor:ae,viewport:V,reset:me}}function vd(e,n,t,i,r,a,o){const u=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new mt,m=new WeakMap,g=new Set;let _;const S=new WeakMap,M=new Set,w=new FinalizationRegistry(v=>M.delete(v));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(v,c){return p?new OffscreenCanvas(v,c):Qo("canvas")}function R(v,c,D){let Y=1;const z=Pe(v);if((z.width>D||z.height>D)&&(Y=D/Math.max(z.width,z.height)),Y<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){const ne=Math.floor(Y*z.width),ae=Math.floor(Y*z.height);_===void 0&&(_=d(ne,ae));const V=c?d(ne,ae):_;return V.width=ne,V.height=ae,V.getContext("2d").drawImage(v,0,0,ne,ae),ze("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+ne+"x"+ae+")."),V}else return"data"in v&&ze("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),v;return v}function N(v){return v.type===Ht&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:v.generateMipmaps}function b(v){e.generateMipmap(v)}function L(v){return v.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?e.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(v,c,D,Y,z,ne=!1){if(v!==null){if(e[v]!==void 0)return e[v];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let ae;Y&&(ae=n.get("EXT_texture_norm16"),ae||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=c;if(c===e.RED&&(D===e.FLOAT&&(V=e.R32F),D===e.HALF_FLOAT&&(V=e.R16F),D===e.UNSIGNED_BYTE&&(V=e.R8),D===e.UNSIGNED_SHORT&&ae&&(V=ae.R16_EXT),D===e.SHORT&&ae&&(V=ae.R16_SNORM_EXT)),c===e.RED_INTEGER&&(D===e.UNSIGNED_BYTE&&(V=e.R8UI),D===e.UNSIGNED_SHORT&&(V=e.R16UI),D===e.UNSIGNED_INT&&(V=e.R32UI),D===e.BYTE&&(V=e.R8I),D===e.SHORT&&(V=e.R16I),D===e.INT&&(V=e.R32I)),c===e.RG&&(D===e.FLOAT&&(V=e.RG32F),D===e.HALF_FLOAT&&(V=e.RG16F),D===e.UNSIGNED_BYTE&&(V=e.RG8),D===e.UNSIGNED_SHORT&&ae&&(V=ae.RG16_EXT),D===e.SHORT&&ae&&(V=ae.RG16_SNORM_EXT)),c===e.RG_INTEGER&&(D===e.UNSIGNED_BYTE&&(V=e.RG8UI),D===e.UNSIGNED_SHORT&&(V=e.RG16UI),D===e.UNSIGNED_INT&&(V=e.RG32UI),D===e.BYTE&&(V=e.RG8I),D===e.SHORT&&(V=e.RG16I),D===e.INT&&(V=e.RG32I)),c===e.RGB_INTEGER&&(D===e.UNSIGNED_BYTE&&(V=e.RGB8UI),D===e.UNSIGNED_SHORT&&(V=e.RGB16UI),D===e.UNSIGNED_INT&&(V=e.RGB32UI),D===e.BYTE&&(V=e.RGB8I),D===e.SHORT&&(V=e.RGB16I),D===e.INT&&(V=e.RGB32I)),c===e.RGBA_INTEGER&&(D===e.UNSIGNED_BYTE&&(V=e.RGBA8UI),D===e.UNSIGNED_SHORT&&(V=e.RGBA16UI),D===e.UNSIGNED_INT&&(V=e.RGBA32UI),D===e.BYTE&&(V=e.RGBA8I),D===e.SHORT&&(V=e.RGBA16I),D===e.INT&&(V=e.RGBA32I)),c===e.RGB&&(D===e.UNSIGNED_SHORT&&ae&&(V=ae.RGB16_EXT),D===e.SHORT&&ae&&(V=ae.RGB16_SNORM_EXT),D===e.UNSIGNED_INT_5_9_9_9_REV&&(V=e.RGB9_E5),D===e.UNSIGNED_INT_10F_11F_11F_REV&&(V=e.R11F_G11F_B10F)),c===e.RGBA){const k=ne?ha:$e.getTransfer(z);D===e.FLOAT&&(V=e.RGBA32F),D===e.HALF_FLOAT&&(V=e.RGBA16F),D===e.UNSIGNED_BYTE&&(V=k===qe?e.SRGB8_ALPHA8:e.RGBA8),D===e.UNSIGNED_SHORT&&ae&&(V=ae.RGBA16_EXT),D===e.SHORT&&ae&&(V=ae.RGBA16_SNORM_EXT),D===e.UNSIGNED_SHORT_4_4_4_4&&(V=e.RGBA4),D===e.UNSIGNED_SHORT_5_5_5_1&&(V=e.RGB5_A1)}return(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)&&n.get("EXT_color_buffer_float"),V}function s(v,c){let D;return v?c===null||c===tn||c===dn?D=e.DEPTH24_STENCIL8:c===Ht?D=e.DEPTH32F_STENCIL8:c===Hn&&(D=e.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):c===null||c===tn||c===dn?D=e.DEPTH_COMPONENT24:c===Ht?D=e.DEPTH_COMPONENT32F:c===Hn&&(D=e.DEPTH_COMPONENT16),D}function E(v,c){return N(v)===!0||v.isFramebufferTexture&&v.minFilter!==St&&v.minFilter!==Mt?Math.log2(Math.max(c.width,c.height))+1:v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?c.mipmaps.length:1}function H(v){const c=new WeakRef(v);i.get(v).__ref=c,M.add(c),w.register(v,c,c)}function P(v){const c=i.get(v).__ref;c!==void 0&&(M.delete(c),w.unregister(c))}function F(v){U(v.target)}function K(v){W(v.target)}function U(v){v.removeEventListener("dispose",F),P(v),j(v),v.isVideoTexture&&m.delete(v),v.isHTMLTexture&&g.delete(v)}function W(v){v.removeEventListener("dispose",K),P(v),J(v)}function Q(){for(const v of M){const c=v.deref();c!==void 0&&(c.isRenderTarget===!0?W(c):U(c))}M.clear(),g.clear()}function j(v){const c=i.get(v);if(c.__webglInit===void 0)return;const D=v.source,Y=S.get(D);if(Y){const z=Y[c.__cacheKey];z.usedTimes--,z.usedTimes===0&&G(v),Object.keys(Y).length===0&&S.delete(D)}i.remove(v)}function G(v){const c=i.get(v);e.deleteTexture(c.__webglTexture);const D=v.source,Y=S.get(D);delete Y[c.__cacheKey],o.memory.textures--}function J(v){const c=i.get(v);c.__depthDisposeCallback&&c.__depthDisposeCallback();const D=v.depthTexture;if(D&&D.renderTarget===v&&U(D),v.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(c.__webglFramebuffer[z]))for(let ne=0;ne<c.__webglFramebuffer[z].length;ne++)e.deleteFramebuffer(c.__webglFramebuffer[z][ne]);else e.deleteFramebuffer(c.__webglFramebuffer[z]);c.__webglDepthbuffer&&e.deleteRenderbuffer(c.__webglDepthbuffer[z])}else{if(Array.isArray(c.__webglFramebuffer))for(let z=0;z<c.__webglFramebuffer.length;z++)e.deleteFramebuffer(c.__webglFramebuffer[z]);else e.deleteFramebuffer(c.__webglFramebuffer);if(c.__webglDepthbuffer&&e.deleteRenderbuffer(c.__webglDepthbuffer),c.__webglMultisampledFramebuffer&&e.deleteFramebuffer(c.__webglMultisampledFramebuffer),c.__webglColorRenderbuffer)for(let z=0;z<c.__webglColorRenderbuffer.length;z++)c.__webglColorRenderbuffer[z]&&e.deleteRenderbuffer(c.__webglColorRenderbuffer[z]);c.__webglDepthRenderbuffer&&e.deleteRenderbuffer(c.__webglDepthRenderbuffer)}const Y=v.textures;for(let z=0,ne=Y.length;z<ne;z++){const ae=i.get(Y[z]);ae.__webglTexture&&(e.deleteTexture(ae.__webglTexture),o.memory.textures--),i.remove(Y[z])}i.remove(v)}let q=0;function te(){q=0}function Me(){return q}function xe(v){q=v}function We(){const v=q;return v>=r.maxTextures&&ze("WebGLTextures: Trying to use "+(v+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,v}function X(v){const c=[];return c.push(v.wrapS),c.push(v.wrapT),c.push(v.wrapR||0),c.push(v.magFilter),c.push(v.minFilter),c.push(v.anisotropy),c.push(v.internalFormat),c.push(v.format),c.push(v.type),c.push(v.generateMipmaps),c.push(v.mipmapsAutoUpdate),c.push(v.premultiplyAlpha),c.push(v.flipY),c.push(v.unpackAlignment),c.push(v.colorSpace),c.join()}function pe(v,c){const D=i.get(v);if(v.isVideoTexture&&ot(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&D.__version!==v.version){const Y=v.image;if(Y===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{it(D,v,c);return}}else v.isExternalTexture&&(D.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,D.__webglTexture,e.TEXTURE0+c)}function ve(v,c){const D=i.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&D.__version!==v.version){it(D,v,c);return}else v.isExternalTexture&&(D.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,D.__webglTexture,e.TEXTURE0+c)}function be(v,c){const D=i.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&D.__version!==v.version){it(D,v,c);return}t.bindTexture(e.TEXTURE_3D,D.__webglTexture,e.TEXTURE0+c)}function he(v,c){const D=i.get(v);if(v.version>0&&D.__version!==v.version){Rt(D,v,c);return}t.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+c)}const ye={[Gn]:e.REPEAT,[Bn]:e.CLAMP_TO_EDGE,[Zr]:e.MIRRORED_REPEAT},gt={[St]:e.NEAREST,[Nn]:e.NEAREST_MIPMAP_NEAREST,[ai]:e.NEAREST_MIPMAP_LINEAR,[Mt]:e.LINEAR,[$r]:e.LINEAR_MIPMAP_NEAREST,[en]:e.LINEAR_MIPMAP_LINEAR},Le={[Eo]:e.NEVER,[Jr]:e.ALWAYS,[So]:e.LESS,[Qr]:e.LEQUAL,[vo]:e.EQUAL,[jr]:e.GEQUAL,[go]:e.GREATER,[_o]:e.NOTEQUAL};function Ye(v,c){let D=c.magFilter,Y=c.minFilter;if(c.type===Ht&&c.format!==un&&c.format!==qt&&n.has("OES_texture_float_linear")===!1&&((D!==St||Y!==St&&Y!==Nn)&&na("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),D=St,Y=Y!==St&&Y!==Mt&&c.mipmaps.length>0?Nn:St),e.texParameteri(v,e.TEXTURE_WRAP_S,ye[c.wrapS]),e.texParameteri(v,e.TEXTURE_WRAP_T,ye[c.wrapT]),(v===e.TEXTURE_3D||v===e.TEXTURE_2D_ARRAY)&&e.texParameteri(v,e.TEXTURE_WRAP_R,ye[c.wrapR]),e.texParameteri(v,e.TEXTURE_MAG_FILTER,gt[D]),e.texParameteri(v,e.TEXTURE_MIN_FILTER,gt[Y]),c.compareFunction&&(e.texParameteri(v,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(v,e.TEXTURE_COMPARE_FUNC,Le[c.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(c.magFilter===St||c.minFilter!==ai&&c.minFilter!==en||c.type===Ht&&n.has("OES_texture_float_linear")===!1)return;if(c.anisotropy>1||i.get(c).__currentAnisotropy){const z=n.get("EXT_texture_filter_anisotropic");e.texParameterf(v,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(c.anisotropy,r.getMaxAnisotropy())),i.get(c).__currentAnisotropy=c.anisotropy}}}function je(v,c){let D=!1;v.__webglInit===void 0&&(v.__webglInit=!0,c.addEventListener("dispose",F),H(c));const Y=c.source;let z=S.get(Y);z===void 0&&(z={},S.set(Y,z));const ne=X(c);if(ne!==v.__cacheKey){z[ne]===void 0&&(z[ne]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,D=!0),z[ne].usedTimes++;const ae=z[v.__cacheKey];ae!==void 0&&(z[v.__cacheKey].usedTimes--,ae.usedTimes===0&&G(c)),v.__cacheKey=ne,v.__webglTexture=z[ne].texture}return D}function Oe(v,c,D){return Math.floor(Math.floor(v/D)/c)}function ut(v,c,D,Y){const ne=v.updateRanges;if(ne.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,c.width,c.height,D,Y,c.data);else{ne.sort((me,T)=>me.start-T.start);let ae=0;for(let me=1;me<ne.length;me++){const T=ne[ae],B=ne[me],Z=T.start+T.count,ee=Oe(B.start,c.width,4),le=Oe(T.start,c.width,4);B.start<=Z+1&&ee===le&&Oe(B.start+B.count-1,c.width,4)===ee?T.count=Math.max(T.count,B.start+B.count-T.start):(++ae,ne[ae]=B)}ne.length=ae+1;const V=t.getParameter(e.UNPACK_ROW_LENGTH),k=t.getParameter(e.UNPACK_SKIP_PIXELS),ie=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,c.width);for(let me=0,T=ne.length;me<T;me++){const B=ne[me],Z=Math.floor(B.start/4),ee=Math.ceil(B.count/4),le=Z%c.width,ce=Math.floor(Z/c.width),Ae=ee,$=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,le),t.pixelStorei(e.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(e.TEXTURE_2D,0,le,ce,Ae,$,D,Y,c.data)}v.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,V),t.pixelStorei(e.UNPACK_SKIP_PIXELS,k),t.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function it(v,c,D){let Y=e.TEXTURE_2D;(c.isDataArrayTexture||c.isCompressedArrayTexture)&&(Y=e.TEXTURE_2D_ARRAY),c.isData3DTexture&&(Y=e.TEXTURE_3D);const z=je(v,c),ne=c.source;t.bindTexture(Y,v.__webglTexture,e.TEXTURE0+D);const ae=i.get(ne);if(ne.version!==ae.__version||z===!0){if(t.activeTexture(e.TEXTURE0+D),(typeof ImageBitmap<"u"&&c.image instanceof ImageBitmap)===!1){const $=$e.getPrimaries($e.workingColorSpace),we=c.colorSpace===rn?null:$e.getPrimaries(c.colorSpace),Ee=c.colorSpace===rn||$===we?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(e.UNPACK_ALIGNMENT,c.unpackAlignment);let k=R(c.image,!1,r.maxTextureSize);k=Re(c,k);const ie=a.convert(c.format,c.colorSpace),me=a.convert(c.type);let T=x(c.internalFormat,ie,me,c.normalized,c.colorSpace,c.isVideoTexture);Ye(Y,c);let B;const Z=c.mipmaps,ee=c.isVideoTexture!==!0,le=ae.__version===void 0||z===!0,ce=ne.dataReady,Ae=E(c,k);if(c.isDepthTexture)T=s(c.format===qt,c.type),le&&(ee?t.texStorage2D(e.TEXTURE_2D,1,T,k.width,k.height):t.texImage2D(e.TEXTURE_2D,0,T,k.width,k.height,0,ie,me,null));else if(c.isDataTexture)if(Z.length>0){ee&&le&&t.texStorage2D(e.TEXTURE_2D,Ae,T,Z[0].width,Z[0].height);for(let $=0,we=Z.length;$<we;$++)B=Z[$],ee?ce&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,B.width,B.height,ie,me,B.data):t.texImage2D(e.TEXTURE_2D,$,T,B.width,B.height,0,ie,me,B.data);c.generateMipmaps=!1}else ee?(le&&t.texStorage2D(e.TEXTURE_2D,Ae,T,k.width,k.height),ce&&ut(c,k,ie,me)):t.texImage2D(e.TEXTURE_2D,0,T,k.width,k.height,0,ie,me,k.data);else if(c.isCompressedTexture)if(c.isCompressedArrayTexture){ee&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,T,Z[0].width,Z[0].height,k.depth);for(let $=0,we=Z.length;$<we;$++)if(B=Z[$],c.format!==Yt)if(ie!==null)if(ee){if(ce)if(c.layerUpdates.size>0){const Ee=hr(B.width,B.height,c.format,c.type);for(const fe of c.layerUpdates){const Ne=B.data.subarray(fe*Ee/B.data.BYTES_PER_ELEMENT,(fe+1)*Ee/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,fe,B.width,B.height,1,ie,Ne)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,B.width,B.height,k.depth,ie,B.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,$,T,B.width,B.height,k.depth,0,B.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?ce&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,B.width,B.height,k.depth,ie,me,B.data):t.texImage3D(e.TEXTURE_2D_ARRAY,$,T,B.width,B.height,k.depth,0,ie,me,B.data);c.layerUpdates.size>0&&c.clearLayerUpdates()}else{ee&&le&&t.texStorage2D(e.TEXTURE_2D,Ae,T,Z[0].width,Z[0].height);for(let $=0,we=Z.length;$<we;$++)B=Z[$],c.format!==Yt?ie!==null?ee?ce&&t.compressedTexSubImage2D(e.TEXTURE_2D,$,0,0,B.width,B.height,ie,B.data):t.compressedTexImage2D(e.TEXTURE_2D,$,T,B.width,B.height,0,B.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?ce&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,B.width,B.height,ie,me,B.data):t.texImage2D(e.TEXTURE_2D,$,T,B.width,B.height,0,ie,me,B.data)}else if(c.isDataArrayTexture)if(ee){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,T,k.width,k.height,k.depth),ce)if(c.layerUpdates.size>0){const $=hr(k.width,k.height,c.format,c.type);for(const we of c.layerUpdates){const Ee=k.data.subarray(we*$/k.data.BYTES_PER_ELEMENT,(we+1)*$/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,we,k.width,k.height,1,ie,me,Ee)}c.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,ie,me,k.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,T,k.width,k.height,k.depth,0,ie,me,k.data);else if(c.isData3DTexture)ee?(le&&t.texStorage3D(e.TEXTURE_3D,Ae,T,k.width,k.height,k.depth),ce&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,ie,me,k.data)):t.texImage3D(e.TEXTURE_3D,0,T,k.width,k.height,k.depth,0,ie,me,k.data);else if(c.isFramebufferTexture){if(le)if(ee)t.texStorage2D(e.TEXTURE_2D,Ae,T,k.width,k.height);else{let $=k.width,we=k.height;for(let Ee=0;Ee<Ae;Ee++)t.texImage2D(e.TEXTURE_2D,Ee,T,$,we,0,ie,me,null),$>>=1,we>>=1}}else if(c.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){const $=e.canvas;if($.getAttribute("content")!=="drawable"&&$.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==$){$.appendChild(k),g.add(c),$.onpaint=Ne=>{const at=Ne.changedElements;for(const wt of g)at.includes(wt.image)&&(wt.needsUpdate=!0)},$.requestPaint();return}let we;try{we=$.getElementImageDefaultSize(k)}catch(Ne){if(Ne.name!=="InvalidStateError")throw Ne;$.requestPaint();return}const Ee=Math.ceil(we.width),fe=Math.ceil(we.height);if(Ee===0||fe===0)return;(le||v.__width!==Ee||v.__height!==fe)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ee,fe,0,e.RGBA,e.UNSIGNED_BYTE,null),v.__width=Ee,v.__height=fe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,k,{width:Ee,height:fe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Z.length>0){if(ee&&le){const $=Pe(Z[0]);t.texStorage2D(e.TEXTURE_2D,Ae,T,$.width,$.height)}for(let $=0,we=Z.length;$<we;$++)B=Z[$],ee?ce&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,ie,me,B):t.texImage2D(e.TEXTURE_2D,$,T,ie,me,B);c.generateMipmaps=!1}else if(ee){if(le){const $=Pe(k);t.texStorage2D(e.TEXTURE_2D,Ae,T,$.width,$.height)}ce&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,me,k)}else t.texImage2D(e.TEXTURE_2D,0,T,ie,me,k);N(c)&&c.mipmapsAutoUpdate===!0&&b(Y),ae.__version=ne.version,c.onUpdate&&c.onUpdate(c)}v.__version=c.version}function Rt(v,c,D){if(c.image.length!==6)return;const Y=je(v,c),z=c.source;t.bindTexture(e.TEXTURE_CUBE_MAP,v.__webglTexture,e.TEXTURE0+D);const ne=i.get(z);if(z.version!==ne.__version||Y===!0){t.activeTexture(e.TEXTURE0+D);const ae=$e.getPrimaries($e.workingColorSpace),V=c.colorSpace===rn?null:$e.getPrimaries(c.colorSpace),k=c.colorSpace===rn||ae===V?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,c.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);const ie=c.isCompressedTexture||c.image[0].isCompressedTexture,me=c.image[0]&&c.image[0].isDataTexture,T=[];for(let fe=0;fe<6;fe++)!ie&&!me?T[fe]=R(c.image[fe],!0,r.maxCubemapSize):T[fe]=me?c.image[fe].image:c.image[fe],T[fe]=Re(c,T[fe]);const B=T[0],Z=a.convert(c.format,c.colorSpace),ee=a.convert(c.type);let le=x(c.internalFormat,Z,ee,c.normalized,c.colorSpace);const ce=c.isVideoTexture!==!0,Ae=ne.__version===void 0||Y===!0,$=z.dataReady;let we=E(c,B);Ye(e.TEXTURE_CUBE_MAP,c);let Ee;if(c.isDepthTexture){if(le=s(c.format===qt,c.type),Ae)if(ce)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,le,B.width,B.height);else for(let fe=0;fe<6;fe++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,B.width,B.height,0,Z,ee,null)}else if(ie){ce&&Ae&&t.texStorage2D(e.TEXTURE_CUBE_MAP,we,le,B.width,B.height);for(let fe=0;fe<6;fe++){Ee=T[fe].mipmaps;for(let Ne=0;Ne<Ee.length;Ne++){const at=Ee[Ne];c.format!==Yt?Z!==null?ce?$&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,0,0,at.width,at.height,Z,at.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,le,at.width,at.height,0,at.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,0,0,at.width,at.height,Z,ee,at.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,le,at.width,at.height,0,Z,ee,at.data)}}}else{if(Ee=c.mipmaps,ce&&Ae){Ee.length>0&&we++;const fe=Pe(T[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,we,le,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(me){ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,T[fe].width,T[fe].height,Z,ee,T[fe].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,T[fe].width,T[fe].height,0,Z,ee,T[fe].data);for(let Ne=0;Ne<Ee.length;Ne++){const wt=Ee[Ne].image[fe].image;ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,0,0,wt.width,wt.height,Z,ee,wt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,le,wt.width,wt.height,0,Z,ee,wt.data)}}else{ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Z,ee,T[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,Z,ee,T[fe]);for(let Ne=0;Ne<Ee.length;Ne++){const at=Ee[Ne];ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,0,0,Z,ee,at.image[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,le,Z,ee,at.image[fe])}}}N(c)&&c.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),ne.__version=z.version,c.onUpdate&&c.onUpdate(c)}v.__version=c.version}function Qe(v,c,D,Y,z,ne){const ae=a.convert(D.format,D.colorSpace),V=a.convert(D.type),k=x(D.internalFormat,ae,V,D.normalized,D.colorSpace),ie=i.get(c),me=i.get(D);if(me.__renderTarget=c,!ie.__hasExternalTextures){const T=Math.max(1,c.width>>ne),B=Math.max(1,c.height>>ne);z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY?t.texImage3D(z,ne,k,T,B,c.depth,0,ae,V,null):t.texImage2D(z,ne,k,T,B,0,ae,V,null)}t.bindFramebuffer(e.FRAMEBUFFER,v),re(c)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,z,me.__webglTexture,0,et(c)):(z===e.TEXTURE_2D||z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Y,z,me.__webglTexture,ne),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Pt(v,c,D){if(e.bindRenderbuffer(e.RENDERBUFFER,v),c.depthBuffer){const Y=c.depthTexture,z=Y&&Y.isDepthTexture?Y.type:null,ne=s(c.stencilBuffer,z),ae=c.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;re(c)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(c),ne,c.width,c.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(c),ne,c.width,c.height):e.renderbufferStorage(e.RENDERBUFFER,ne,c.width,c.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,v)}else{const Y=c.textures;for(let z=0;z<Y.length;z++){const ne=Y[z],ae=a.convert(ne.format,ne.colorSpace),V=a.convert(ne.type),k=x(ne.internalFormat,ae,V,ne.normalized,ne.colorSpace);re(c)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(c),k,c.width,c.height):D?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(c),k,c.width,c.height):e.renderbufferStorage(e.RENDERBUFFER,k,c.width,c.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function dt(v,c,D){const Y=c.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,v),!(c.depthTexture&&c.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const z=i.get(c.depthTexture);z.__renderTarget=c;const ne=Y?c.depthTexture.image[0]:c.depthTexture.image;(!z.__webglTexture||ne.width!==c.width||ne.height!==c.height)&&(ne.width=c.width,ne.height=c.height,c.depthTexture.needsUpdate=!0),Y?he(c.depthTexture,0):pe(c.depthTexture,0);const ae=z.__webglTexture,V=et(c),k=Y?e.TEXTURE_CUBE_MAP_POSITIVE_X+D:e.TEXTURE_2D,ie=c.depthTexture.format===qt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(c.depthTexture.format===un)re(c)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,k,ae,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,ie,k,ae,0);else if(c.depthTexture.format===qt)re(c)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,k,ae,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,ie,k,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(v){const c=i.get(v),D=v.isWebGLCubeRenderTarget===!0;if(c.__boundDepthTexture!==v.depthTexture){const Y=v.depthTexture;if(c.__depthDisposeCallback&&c.__depthDisposeCallback(),Y){const z=()=>{delete c.__boundDepthTexture,delete c.__depthDisposeCallback,Y.removeEventListener("dispose",z)};Y.addEventListener("dispose",z),c.__depthDisposeCallback=z}c.__boundDepthTexture=Y}if(v.depthTexture&&!c.__autoAllocateDepthBuffer)if(D)for(let Y=0;Y<6;Y++)dt(c.__webglFramebuffer[Y],v,Y);else v.texture.mipmaps.length>0?dt(c.__webglFramebuffer[0],v,0):dt(c.__webglFramebuffer,v,0);else if(D){c.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer[Y]),c.__webglDepthbuffer[Y]===void 0)c.__webglDepthbuffer[Y]=e.createRenderbuffer(),Pt(c.__webglDepthbuffer[Y],v,!1);else{const z=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=c.__webglDepthbuffer[Y];e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,ne)}}else if(v.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),c.__webglDepthbuffer===void 0)c.__webglDepthbuffer=e.createRenderbuffer(),Pt(c.__webglDepthbuffer,v,!1);else{const z=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=c.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,ne)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function At(v,c,D){const Y=i.get(v);c!==void 0&&Qe(Y.__webglFramebuffer,v,v.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),D!==void 0&&xt(v)}function bt(v){const c=v.texture,D=i.get(v),Y=i.get(c);v.addEventListener("dispose",K),H(v);const z=v.textures,ne=v.isWebGLCubeRenderTarget===!0,ae=z.length>1;if(ae||(Y.__webglTexture===void 0&&(Y.__webglTexture=e.createTexture()),Y.__version=c.version,o.memory.textures++),ne){D.__webglFramebuffer=[];for(let V=0;V<6;V++)if(c.mipmaps.length>0){D.__webglFramebuffer[V]=[];for(let k=0;k<c.mipmaps.length;k++)D.__webglFramebuffer[V][k]=e.createFramebuffer()}else D.__webglFramebuffer[V]=e.createFramebuffer()}else{if(c.mipmaps.length>0){D.__webglFramebuffer=[];for(let V=0;V<c.mipmaps.length;V++)D.__webglFramebuffer[V]=e.createFramebuffer()}else D.__webglFramebuffer=e.createFramebuffer();if(ae)for(let V=0,k=z.length;V<k;V++){const ie=i.get(z[V]);ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture(),o.memory.textures++)}if(v.samples>0&&re(v)===!1){D.__webglMultisampledFramebuffer=e.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let V=0;V<z.length;V++){const k=z[V];D.__webglColorRenderbuffer[V]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,D.__webglColorRenderbuffer[V]);const ie=a.convert(k.format,k.colorSpace),me=a.convert(k.type),T=x(k.internalFormat,ie,me,k.normalized,k.colorSpace,v.isXRRenderTarget===!0),B=et(v);e.renderbufferStorageMultisample(e.RENDERBUFFER,B,T,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+V,e.RENDERBUFFER,D.__webglColorRenderbuffer[V])}e.bindRenderbuffer(e.RENDERBUFFER,null),v.depthBuffer&&(D.__webglDepthRenderbuffer=e.createRenderbuffer(),Pt(D.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){t.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),Ye(e.TEXTURE_CUBE_MAP,c);for(let V=0;V<6;V++)if(c.mipmaps.length>0)for(let k=0;k<c.mipmaps.length;k++)Qe(D.__webglFramebuffer[V][k],v,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,k);else Qe(D.__webglFramebuffer[V],v,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);N(c)?b(e.TEXTURE_CUBE_MAP):c.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,c.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let V=0,k=z.length;V<k;V++){const ie=z[V],me=i.get(ie);let T=e.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(T=v.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(T,me.__webglTexture),Ye(T,ie),Qe(D.__webglFramebuffer,v,ie,e.COLOR_ATTACHMENT0+V,T,0),N(ie)&&b(T)}t.unbindTexture()}else{let V=e.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(V=v.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(V,Y.__webglTexture),Ye(V,c),c.mipmaps.length>0)for(let k=0;k<c.mipmaps.length;k++)Qe(D.__webglFramebuffer[k],v,c,e.COLOR_ATTACHMENT0,V,k);else Qe(D.__webglFramebuffer,v,c,e.COLOR_ATTACHMENT0,V,0);N(c)?b(V):c.mipmaps.length>0&&e.texParameteri(V,e.TEXTURE_MAX_LEVEL,c.mipmaps.length-1),t.unbindTexture()}v.depthBuffer&&xt(v)}function C(v){const c=v.textures;for(let D=0,Y=c.length;D<Y;D++){const z=c[D];if(N(z)&&z.mipmapsAutoUpdate===!0){const ne=L(v),ae=i.get(z).__webglTexture;t.bindTexture(ne,ae),b(ne),t.unbindTexture()}}}const Ct=[];function Je(v){if(v.samples>0){if(re(v)===!1){const c=v.textures,D=v.width,Y=v.height;let z=e.COLOR_BUFFER_BIT;const ne=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=i.get(v),V=c.length>1;if(V)for(let ie=0;ie<c.length;ie++)t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),v.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let ie=0;ie<c.length;ie++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(z|=e.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(z|=e.STENCIL_BUFFER_BIT)),V){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ae.__webglColorRenderbuffer[ie]);const me=i.get(c[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,me,0)}e.blitFramebuffer(0,0,D,Y,0,0,D,Y,z,e.NEAREST),l===!0&&(Ct.length=0,Ct.push(e.COLOR_ATTACHMENT0+ie),v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&Ct.push(ne),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),V)for(let ie=0;ie<c.length;ie++){t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,ae.__webglColorRenderbuffer[ie]);const me=i.get(c[ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,me,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&l){const c=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[c])}}}function et(v){return Math.min(r.maxSamples,v.samples)}function re(v){const c=i.get(v);return v.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&c.__useRenderToTexture!==!1}function ot(v){const c=o.render.frame;m.get(v)!==c&&(m.set(v,c),v.update())}function Re(v,c){const D=v.colorSpace,Y=v.format,z=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||D!==Dt&&D!==rn&&($e.getTransfer(D)===qe?(Y!==Yt||z!==Bt)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",D)),c}function Pe(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(h.width=v.naturalWidth||v.width,h.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(h.width=v.displayWidth,h.height=v.displayHeight):(h.width=v.width,h.height=v.height),h}this.allocateTextureUnit=We,this.resetTextureUnits=te,this.getTextureUnits=Me,this.setTextureUnits=xe,this.setTexture2D=pe,this.setTexture2DArray=ve,this.setTexture3D=be,this.setTextureCube=he,this.rebindTextures=At,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Qe,this.useMultisampledRTT=re,this.dispose=Q}function Sd(e,n){function t(i,r=rn){let a;const o=$e.getTransfer(r);if(i===Bt)return e.UNSIGNED_BYTE;if(i===oa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===sa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ko)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Wo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===zo)return e.BYTE;if(i===Xo)return e.SHORT;if(i===Hn)return e.UNSIGNED_SHORT;if(i===da)return e.INT;if(i===tn)return e.UNSIGNED_INT;if(i===Ht)return e.FLOAT;if(i===zt)return e.HALF_FLOAT;if(i===Ko)return e.ALPHA;if(i===qo)return e.RGB;if(i===Yt)return e.RGBA;if(i===un)return e.DEPTH_COMPONENT;if(i===qt)return e.DEPTH_STENCIL;if(i===Yo)return e.RED;if(i===aa)return e.RED_INTEGER;if(i===fn)return e.RG;if(i===ra)return e.RG_INTEGER;if(i===ia)return e.RGBA_INTEGER;if(i===Yn||i===Zn||i===$n||i===jn)if(o===qe)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Yn)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$n)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Yn)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zn)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$n)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jn)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bi||i===Gi||i===Hi||i===Vi)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Bi)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gi)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hi)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vi)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ki||i===Wi||i===zi||i===Xi||i===Ki||i===li||i===qi)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ki||i===Wi)return o===qe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===zi)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xi)return a.COMPRESSED_R11_EAC;if(i===Ki)return a.COMPRESSED_SIGNED_R11_EAC;if(i===li)return a.COMPRESSED_RG11_EAC;if(i===qi)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yi||i===Zi||i===$i||i===ji||i===Qi||i===Ji||i===er||i===tr||i===nr||i===ir||i===rr||i===ar||i===or||i===sr)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Yi)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zi)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$i)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ji)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qi)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ji)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===er)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tr)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nr)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ir)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rr)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ar)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===or)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sr)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lr||i===cr||i===fr)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===lr)return o===qe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ur||i===dr||i===ci||i===pr)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===ur)return a.COMPRESSED_RED_RGTC1_EXT;if(i===dr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ci)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Ed=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Md=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class xd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new ua(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new cn({vertexShader:Ed,fragmentShader:Md,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Zt(new la(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Td extends Ao{constructor(n,t){super();const i=this;let r=null,a=1,o=null,u="local-floor",l=1,h=null,m=null,g=null,_=null,S=null,M=null;const w=typeof XRWebGLBinding<"u",p=new xd,d={},R=t.getContextAttributes();let N=null,b=null;const L=[],x=[],s=new mt;let E=null,H=null;const P=new In;P.viewport=new Et;const F=new In;F.viewport=new Et;const K=[P,F],U=new bo;let W=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let pe=L[X];return pe===void 0&&(pe=new qn,L[X]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(X){let pe=L[X];return pe===void 0&&(pe=new qn,L[X]=pe),pe.getGripSpace()},this.getHand=function(X){let pe=L[X];return pe===void 0&&(pe=new qn,L[X]=pe),pe.getHandSpace()};function j(X){const pe=x.indexOf(X.inputSource);if(pe===-1)return;const ve=L[pe];ve!==void 0&&(ve.update(X.inputSource,X.frame,h||o),ve.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",J);for(let X=0;X<L.length;X++){const pe=x[X];pe!==null&&(x[X]=null,L[X].disconnect(pe))}W=null,Q=null,p.reset();for(const X in d)delete d[X];if(n.setRenderTarget(N),S=null,_=null,g=null,r=null,b=null,We.stop(),i.isPresenting=!1,n.setPixelRatio(E),n.setSize(s.width,s.height,!1),H!==null){const X=H.camera;X.fov=H.fov,X.zoom=H.zoom,X.updateProjectionMatrix(),H=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){u=X,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return _!==null?_:S},this.getBinding=function(){return g===null&&w&&(g=new XRWebGLBinding(r,t)),g},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(N=n.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",G),r.addEventListener("inputsourceschange",J),R.xrCompatible!==!0&&await t.makeXRCompatible(),E=n.getPixelRatio(),n.getSize(s),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,be=null,he=null;R.depth&&(he=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=R.stencil?qt:un,be=R.stencil?dn:tn);const ye={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:a};g=this.getBinding(),_=g.createProjectionLayer(ye),r.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),b=new Vt(_.textureWidth,_.textureHeight,{format:Yt,type:Bt,depthTexture:new An(_.textureWidth,_.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:R.stencil,colorSpace:n.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const ve={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:a};S=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:S}),n.setPixelRatio(1),n.setSize(S.framebufferWidth,S.framebufferHeight,!1),b=new Vt(S.framebufferWidth,S.framebufferHeight,{format:Yt,type:Bt,colorSpace:n.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await r.requestReferenceSpace(u),We.setContext(r),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(X){for(let pe=0;pe<X.removed.length;pe++){const ve=X.removed[pe],be=x.indexOf(ve);be>=0&&(x[be]=null,L[be].disconnect(ve))}for(let pe=0;pe<X.added.length;pe++){const ve=X.added[pe];let be=x.indexOf(ve);if(be===-1){for(let ye=0;ye<L.length;ye++)if(ye>=x.length){x.push(ve),be=ye;break}else if(x[ye]===null){x[ye]=ve,be=ye;break}if(be===-1)break}const he=L[be];he&&he.connect(ve)}}function q(X,pe){pe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(pe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let pe=X.near,ve=X.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(ve=p.depthFar)),U.near=F.near=P.near=pe,U.far=F.far=P.far=ve,(W!==U.near||Q!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),W=U.near,Q=U.far),U.layers.mask=X.layers.mask|6,P.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;const be=X.parent,he=U.cameras;q(U,be);for(let ye=0;ye<he.length;ye++)q(he[ye],be);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),H===null&&X.isPerspectiveCamera&&(H={camera:X,fov:X.fov,zoom:X.zoom}),te(X,U,be)};function te(X,pe,ve){ve===null?X.matrix.copy(pe.matrixWorld):(X.matrix.copy(ve.matrixWorld),X.matrix.invert(),X.matrix.multiply(pe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(pe.projectionMatrix),X.projectionMatrixInverse.copy(pe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Co*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(_===null&&S===null))return l},this.setFoveation=function(X){l=X,_!==null&&(_.fixedFoveation=X),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(X){return d[X]};let Me=null;function xe(X,pe){if(m=pe.getViewerPose(h||o),M=pe,m!==null){const ve=m.views;S!==null&&(n.setRenderTargetFramebuffer(b,S.framebuffer),n.setRenderTarget(b));let be=!1;ve.length!==U.cameras.length&&(U.cameras.length=0,be=!0);for(let Le=0;Le<ve.length;Le++){const Ye=ve[Le];let je=null;if(S!==null)je=S.getViewport(Ye);else{const ut=g.getViewSubImage(_,Ye);je=ut.viewport,Le===0&&(n.setRenderTargetTextures(b,ut.colorTexture,ut.depthStencilTexture),n.setRenderTarget(b))}let Oe=K[Le];Oe===void 0&&(Oe=new In,Oe.layers.enable(Le),Oe.viewport=new Et,K[Le]=Oe),Oe.matrix.fromArray(Ye.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ye.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(je.x,je.y,je.width,je.height),Le===0&&(U.matrix.copy(Oe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),be===!0&&U.cameras.push(Oe)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){g=i.getBinding();const Le=g.getDepthInformation(ve[0]);Le&&Le.isValid&&Le.texture&&p.init(Le,r.renderState)}if(he&&he.includes("camera-access")&&w){n.state.unbindTexture(),g=i.getBinding();for(let Le=0;Le<ve.length;Le++){const Ye=ve[Le].camera;if(Ye){let je=d[Ye];je||(je=new ua,d[Ye]=je);const Oe=g.getCameraImage(Ye);je.sourceTexture=Oe}}}}for(let ve=0;ve<L.length;ve++){const be=x[ve],he=L[ve];be!==null&&he!==void 0&&he.update(be,pe,h||o)}Me&&Me(X,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),M=null}const We=new La;We.setAnimationLoop(xe),this.setAnimationLoop=function(X){Me=X},this.dispose=function(){}}}const Rd=new kt,Ga=new Be;Ga.set(-1,0,0,0,1,0,0,0,1);function Ad(e,n){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,ca(e)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,R,N,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(p,d):d.isMeshLambertMaterial?(a(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(p,d),g(p,d)):d.isMeshPhongMaterial?(a(p,d),m(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(p,d),_(p,d),d.isMeshPhysicalMaterial&&S(p,d,b)):d.isMeshMatcapMaterial?(a(p,d),M(p,d)):d.isMeshDepthMaterial?a(p,d):d.isMeshDistanceMaterial?(a(p,d),w(p,d)):d.isMeshNormalMaterial?a(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&u(p,d)):d.isPointsMaterial?l(p,d,R,N):d.isSpriteMaterial?h(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Tt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Tt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const R=n.get(d),N=R.envMap,b=R.envMapRotation;N&&(p.envMap.value=N,p.envMapRotation.value.setFromMatrix4(Rd.makeRotationFromEuler(b)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ga),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function u(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,R,N){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*R,p.scale.value=N*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function m(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function g(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function _(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function S(p,d,R){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Tt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=R.texture,p.transmissionSamplerSize.value.set(R.width,R.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function M(p,d){d.matcap&&(p.matcap.value=d.matcap)}function w(p,d){const R=n.get(d).light;p.referencePosition.value.setFromMatrixPosition(R.matrixWorld),p.nearDistance.value=R.shadow.camera.near,p.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function bd(e,n,t,i){let r={},a={};function o(R,N){const b=N.program;i.uniformBlockBinding(R,b,r[R.id])}function u(R,N){let b=r[R.id];b===void 0&&(M(R),b=l(R),r[R.id]=b,R.addEventListener("dispose",p));const L=N.program;i.updateUBOMapping(R,L);const x=n.render.frame;a[R.id]!==x&&(h(R),a[R.id]=x)}function l(R){const N=e.createBuffer(),b=R.__size,L=R.usage;return e.bindBuffer(e.UNIFORM_BUFFER,N),e.bufferData(e.UNIFORM_BUFFER,b,L),e.bindBuffer(e.UNIFORM_BUFFER,null),N}function h(R){const N=r[R.id],b=R.uniforms,L=R.__cache;e.bindBuffer(e.UNIFORM_BUFFER,N);for(let x=0,s=b.length;x<s;x++){const E=b[x];if(Array.isArray(E))for(let H=0,P=E.length;H<P;H++)m(E[H],x,H,L);else m(E,x,0,L)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(R,N,b,L){if(_(R,N,b,L)===!0){const x=R.__offset,s=R.value;if(Array.isArray(s)){let E=0;for(let H=0;H<s.length;H++){const P=s[H],F=w(P,!0);g(P,R.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else g(s,R.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,x,R.__data)}}function g(R,N,b){typeof R=="number"||typeof R=="boolean"?N[b]=R:R.isMatrix3?(N[b]=R.elements[0],N[b+1]=R.elements[1],N[b+2]=R.elements[2],N[b+3]=0,N[b+4]=R.elements[3],N[b+5]=R.elements[4],N[b+6]=R.elements[5],N[b+7]=0,N[b+8]=R.elements[6],N[b+9]=R.elements[7],N[b+10]=R.elements[8],N[b+11]=0):ArrayBuffer.isView(R)?N.set(R.subarray(0,N.length-b),b):R.toArray(N,b)}function _(R,N,b,L){const x=R.value,s=N+"_"+b;if(Array.isArray(x)){L[s]===void 0&&(L[s]=[]);const E=L[s];let H=!1;for(let P=0;P<x.length;P++)S(x[P],E,P)===!0&&(H=!0);return H}return S(x,L,s)}function S(R,N,b){if(N[b]===void 0)return typeof R=="number"||typeof R=="boolean"?N[b]=R:ArrayBuffer.isView(R)?N[b]=R.slice():N[b]=R.clone(),!0;{const L=N[b];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return N[b]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(L.equals(R)===!1)return L.copy(R),!0}}return!1}function M(R){const N=R.uniforms;let b=0;const L=16;for(let s=0,E=N.length;s<E;s++){const H=Array.isArray(N[s])?N[s]:[N[s]];for(let P=0,F=H.length;P<F;P++){const K=H[P],U=Array.isArray(K.value)?K.value:[K.value],W=Array.isArray(N[s])||Array.isArray(K.value);let Q=b;for(let G=0,J=U.length;G<J;G++){const q=U[G],te=w(q,W),Me=b%L,xe=Me%te.boundary,We=Me+xe;b+=xe,We!==0&&L-We<te.storage&&(b+=L-We),G===0&&(Q=b),b+=te.storage}const j=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new j((b-Q)/Float32Array.BYTES_PER_ELEMENT),K.__offset=Q}}const x=b%L;return x>0&&(b+=L-x),R.__size=b,R.__cache={},this}function w(R,N){const b={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(b.boundary=4,b.storage=4):R.isVector2?(b.boundary=8,b.storage=8):R.isVector3||R.isColor?(b.boundary=16,b.storage=12):R.isVector4?(b.boundary=16,b.storage=16):R.isMatrix3?(b.boundary=16,b.storage=48):R.isMatrix4?(b.boundary=16,b.storage=64):R.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(b.boundary=16,b.storage=R.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",R),N===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(R){const N=R.target;N.removeEventListener("dispose",p),e.deleteBuffer(r[N.id]),delete r[N.id],delete a[N.id]}function d(){for(const R in r)e.deleteBuffer(r[R]);r={},a={}}return{bind:o,update:u,dispose:d}}const Cd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yt=null;function Ld(){return yt===null&&(yt=new Lo(Cd,16,16,fn,zt),yt.name="DFG_LUT",yt.minFilter=Mt,yt.magFilter=Mt,yt.wrapS=Bn,yt.wrapT=Bn,yt.generateMipmaps=!1,yt.needsUpdate=!0),yt}class dp{constructor(n={}){const{canvas:t=Ya(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:u=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:S=Bt}=n;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=o;const w=S,p=new Set([ia,ra,aa]),d=new Set([Bt,tn,Hn,dn,oa,sa]),R=new Uint32Array(4),N=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let L=null,x=null;const s=[],E=[];let H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let F=!1,K=null,U=null,W=null,Q=null;this._outputColorSpace=sn;let j=0,G=0,J=null,q=-1,te=null;const Me=new Et,xe=new Et;let We=null;const X=new ke(0);let pe=0,ve=t.width,be=t.height,he=1,ye=null,gt=null;const Le=new Et(0,0,ve,be),Ye=new Et(0,0,ve,be);let je=!1;const Oe=new Yr,ut=new $a;let it=!1,Rt=!1;const Qe=new kt,Pt=new Ge,dt=new Et,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let At=!1;function bt(){return J===null?he:1}let C=i;function Ct(f,A){return t.getContext(f,A)}let Je,et,re,ot,Re,Pe,v,c,D,Y,z,ne,ae,V,k,ie,me,T,B,Z,ee,le,ce;try{const f={alpha:!0,depth:r,stencil:a,antialias:u,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Za}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",fe,!1),C===null){const A="webgl2";if(C=Ct(A,f),C===null)throw Ct(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(f){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),tt("WebGLRenderer: "+f.message),f}function Ae(){Je=new Df(C),Je.init(),ee=new Sd(C,Je),et=new Mf(C,Je,n,ee),re=new gd(C,Je),et.reversedDepthBuffer&&_&&re.buffers.depth.setReversed(!0),U=C.createFramebuffer(),W=C.createFramebuffer(),Q=C.createFramebuffer(),ot=new yf(C),Re=new id,Pe=new vd(C,Je,re,Re,et,ee,ot),v=new Nf(P),c=new Ds(C),le=new Sf(C,c),D=new If(C,c,ot,le),Y=new Ff(C,D,c,le,ot),T=new Of(C,et,Pe),k=new xf(Re),z=new nd(P,v,Je,et,le,k),ne=new Ad(P,Re),ae=new ad,V=new ud(Je),me=new vf(P,v,re,Y,M,l),ie=new _d(P,Y,et),ce=new bd(C,ot,et,re),B=new Ef(C,Je,ot),Z=new Uf(C,Je,ot),ot.programs=z.programs,P.capabilities=et,P.extensions=Je,P.properties=Re,P.renderLists=ae,P.shadowMap=ie,P.state=re,P.info=ot}w!==Bt&&(H=new Gf(w,t.width,t.height,u,r,a));const $=new Td(P,C);this.xr=$,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const f=Je.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){const f=Je.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(f){f===void 0||f===he||(he=f,this.setSize(ve,be,!1))},this.getSize=function(f){return f.set(ve,be)},this.setSize=function(f,A,O=!0){if($.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=f,be=A,t.width=Math.floor(f*he),t.height=Math.floor(A*he),O===!0&&(t.style.width=f+"px",t.style.height=A+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,f,A)},this.getDrawingBufferSize=function(f){return f.set(ve*he,be*he).floor()},this.setDrawingBufferSize=function(f,A,O){ve=f,be=A,he=O,t.width=Math.floor(f*O),t.height=Math.floor(A*O),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,f,A)},this.setEffects=function(f){if(w===Bt){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(f){for(let A=0;A<f.length;A++)if(f[A].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(f||[])},this.getCurrentViewport=function(f){return f.copy(Me)},this.getViewport=function(f){return f.copy(Le)},this.setViewport=function(f,A,O,I){f.isVector4?Le.set(f.x,f.y,f.z,f.w):Le.set(f,A,O,I),re.viewport(Me.copy(Le).multiplyScalar(bt()).round())},this.getScissor=function(f){return f.copy(Ye)},this.setScissor=function(f,A,O,I){f.isVector4?Ye.set(f.x,f.y,f.z,f.w):Ye.set(f,A,O,I),re.scissor(xe.copy(Ye).multiplyScalar(bt()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(f){re.setScissorTest(je=f)},this.setOpaqueSort=function(f){ye=f},this.setTransparentSort=function(f){gt=f},this.getClearColor=function(f){return f.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(f=!0,A=!0,O=!0){let I=0;if(f){let y=!1;if(J!==null){const oe=J.texture.format;y=p.has(oe)}if(y){const oe=J.texture.type,_e=d.has(oe),se=me.getClearColor(),de=me.getClearAlpha(),Te=se.r,Ce=se.g,Fe=se.b;_e?(R[0]=Te,R[1]=Ce,R[2]=Fe,R[3]=de,C.clearBufferuiv(C.COLOR,0,R)):(N[0]=Te,N[1]=Ce,N[2]=Fe,N[3]=de,C.clearBufferiv(C.COLOR,0,N))}else I|=C.COLOR_BUFFER_BIT}A&&(I|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),O&&(I|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I!==0&&C.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(f){f.setRenderer(this),K=f},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),H!==null&&H.dispose(),me.dispose(),ae.dispose(),V.dispose(),Pe.dispose(),Re.dispose(),v.dispose(),Y.dispose(),D.dispose(),le.dispose(),ce.dispose(),z.dispose(),$.dispose(),$.removeEventListener("sessionstart",Si),$.removeEventListener("sessionend",Ei),$t.stop()};function we(f){f.preventDefault(),Pi("WebGLRenderer: Context Lost."),F=!0}function Ee(){Pi("WebGLRenderer: Context Restored."),F=!1;const f=ot.autoReset,A=ie.enabled,O=ie.autoUpdate,I=ie.needsUpdate,y=ie.type;Ae(),ot.autoReset=f,ie.enabled=A,ie.autoUpdate=O,ie.needsUpdate=I,ie.type=y}function fe(f){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function Ne(f){const A=f.target;A.removeEventListener("dispose",Ne),at(A)}function at(f){wt(f),Re.remove(f)}function wt(f){const A=Re.get(f).programs;A!==void 0&&(A.forEach(function(O){z.releaseProgram(O)}),(f.isShaderMaterial||f.isNodeMaterial)&&z.releaseShaderCache(f))}this.renderBufferDirect=function(f,A,O,I,y,oe){A===null&&(A=xt);const _e=y.isMesh&&y.matrixWorld.determinantAffine()<0,se=Xa(f,A,O,I,y);re.setMaterial(I,_e);let de=O.index,Te=1;if(I.wireframe===!0){if(de=D.getWireframeAttribute(O),de===void 0)return;Te=2}const Ce=O.drawRange,Fe=O.attributes.position;let Se=Ce.start*Te,Ue=(Ce.start+Ce.count)*Te;oe!==null&&(Se=Math.max(Se,oe.start*Te),Ue=Math.min(Ue,(oe.start+oe.count)*Te)),de!==null?(Se=Math.max(Se,0),Ue=Math.min(Ue,de.count)):Fe!=null&&(Se=Math.max(Se,0),Ue=Math.min(Ue,Fe.count));const rt=Ue-Se;if(rt<0||rt===1/0)return;le.setup(y,I,se,O,de);let Ke,Xe=B;if(de!==null&&(Ke=c.get(de),Xe=Z,Xe.setIndex(Ke)),y.isMesh)I.wireframe===!0?(re.setLineWidth(I.wireframeLinewidth*bt()),Xe.setMode(C.LINES)):Xe.setMode(C.TRIANGLES);else if(y.isLine){let pt=I.linewidth;pt===void 0&&(pt=1),re.setLineWidth(pt*bt()),y.isLineSegments?Xe.setMode(C.LINES):y.isLineLoop?Xe.setMode(C.LINE_LOOP):Xe.setMode(C.LINE_STRIP)}else y.isPoints?Xe.setMode(C.POINTS):y.isSprite&&Xe.setMode(C.TRIANGLES);if(y.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))Xe.renderMultiDraw(y._multiDrawStarts,y._multiDrawCounts,y._multiDrawCount);else{const pt=y._multiDrawStarts,ge=y._multiDrawCounts,_t=y._multiDrawCount,Ve=de?c.get(de).bytesPerElement:1,jt=Re.get(I).currentProgram.getUniforms();for(let ht=0;ht<_t;ht++)jt.setValue(C,"_gl_DrawID",ht),Xe.render(pt[ht]/Ve,ge[ht])}else if(y.isInstancedMesh)Xe.renderInstances(Se,rt,y.count);else if(O.isInstancedBufferGeometry){const pt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ge=Math.min(O.instanceCount,pt);Xe.renderInstances(Se,rt,ge)}else Xe.render(Se,rt)};function vi(f,A,O,I){K!==null&&f.isNodeMaterial&&K.setObject(I,f),it===!0&&k.setState(f,O,!1),f.transparent===!0&&f.side===Gt&&f.forceSinglePass===!1?(f.side=Tt,f.needsUpdate=!0,_n(f,A,I),f.side=ln,f.needsUpdate=!0,_n(f,A,I),f.side=Gt):_n(f,A,I)}this.compile=function(f,A,O=null){O===null&&(O=f),K!==null&&K.renderStart(f,A,O),x=V.get(O),x.init(A),E.push(x),O.traverseVisible(function(y){y.isLight&&y.layers.test(A.layers)&&(x.pushLight(y),y.castShadow&&x.pushShadow(y))}),f!==O&&f.traverseVisible(function(y){y.isLight&&y.layers.test(A.layers)&&(x.pushLight(y),y.castShadow&&x.pushShadow(y))}),x.setupLights(),K!==null&&K.updateLights(x.state.lightsArray),Rt=this.localClippingEnabled,it=k.init(this.clippingPlanes,Rt),it===!0&&k.setGlobalState(this.clippingPlanes,A),K!==null&&ie.render(x.state.shadowsArray,O,A);const I=new Set;return f.traverse(function(y){if(!(y.isMesh||y.isPoints||y.isLine||y.isSprite))return;const oe=y.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){const se=oe[_e];vi(se,O,A,y),I.add(se)}else vi(oe,O,A,y),I.add(oe)}),x=E.pop(),K!==null&&K.renderEnd(),I},this.compileAsync=function(f,A,O=null){const I=this.compile(f,A,O);return new Promise(y=>{function oe(){if(I.forEach(function(_e){const de=Re.get(_e).currentProgram;(de===void 0||de.isReady())&&I.delete(_e)}),I.size===0){y(f);return}setTimeout(oe,10)}Je.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Xn=null;function Wa(f){Xn&&Xn(f)}function Si(){$t.stop()}function Ei(){$t.start()}const $t=new La;$t.setAnimationLoop(Wa),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(f){Xn=f,$.setAnimationLoop(f),f===null?$t.stop():$t.start()},$.addEventListener("sessionstart",Si),$.addEventListener("sessionend",Ei),this.render=function(f,A){if(A!==void 0&&A.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;K!==null&&K.renderStart(f,A);const O=$.enabled===!0&&$.isPresenting===!0,I=H!==null&&(J===null||O)&&H.begin(P,J);if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(A),A=$.getCamera()),f.isScene===!0&&f.onBeforeRender(P,f,A,J),x=V.get(f,E.length),x.init(A),x.state.textureUnits=Pe.getTextureUnits(),E.push(x),Qe.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?ut.setFromArrayCamera(A):Oe.setFromProjectionMatrix(Qe,wi,A.reversedDepth),Rt=this.localClippingEnabled,it=k.init(this.clippingPlanes,Rt),L=ae.get(f,s.length),L.init(),s.push(L),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const _e=P.xr.getDepthSensingMesh();_e!==null&&Kn(_e,A,-1/0,P.sortObjects)}Kn(f,A,0,P.sortObjects),L.finish(),K!==null&&K.updateLights(x.state.lightsArray),P.sortObjects===!0&&L.sort(ye,gt),At=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,At&&me.addToRenderList(L,f),this.info.autoReset===!0&&this.info.reset(),it===!0&&k.beginShadows();const y=x.state.shadowsArray;if(ie.render(y,f,A),it===!0&&k.endShadows(),(I&&H.hasRenderPass())===!1){const _e=L.opaque,se=L.transmissive;if(x.setupLights(),A.isArrayCamera){const de=A.cameras;if(se.length>0)for(let Te=0,Ce=de.length;Te<Ce;Te++){const Fe=de[Te];xi(_e,se,f,Fe)}At&&me.render(f);for(let Te=0,Ce=de.length;Te<Ce;Te++){const Fe=de[Te];Mi(L,f,Fe,Fe.viewport)}}else se.length>0&&xi(_e,se,f,A),At&&me.render(f),Mi(L,f,A)}J!==null&&G===0&&(Pe.updateMultisampleRenderTarget(J),Pe.updateRenderTargetMipmap(J)),I&&H.end(P),f.isScene===!0&&f.onAfterRender(P,f,A),le.resetDefaultState(),q=-1,te=null,E.pop(),E.length>0?(x=E[E.length-1],Pe.setTextureUnits(x.state.textureUnits),it===!0&&k.setGlobalState(P.clippingPlanes,x.state.camera)):x=null,s.pop(),s.length>0?L=s[s.length-1]:L=null,K!==null&&K.renderEnd()};function Kn(f,A,O,I){if(f.visible===!1)return;if(f.layers.test(A.layers)){if(f.isGroup)O=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(A);else if(f.isLight)x.pushLight(f),f.castShadow&&x.pushShadow(f);else if(f.isSprite){const _e=A.isArrayCamera?ut:Oe;if(!f.frustumCulled||f.intersectsFrustum(_e)){I&&dt.setFromMatrixPosition(f.matrixWorld).applyMatrix4(Qe);const se=Y.update(f),de=f.material;de.visible&&L.push(f,se,de,O,dt.z,null,A)}}else if(f.isMesh||f.isLine||f.isPoints){const _e=A.isArrayCamera?ut:Oe;if(!f.frustumCulled||f.intersectsFrustum(_e)){const se=Y.update(f),de=f.material;if(I&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),dt.copy(f.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),dt.copy(se.boundingSphere.center)),dt.applyMatrix4(f.matrixWorld).applyMatrix4(Qe)),Array.isArray(de)){const Te=se.groups;for(let Ce=0,Fe=Te.length;Ce<Fe;Ce++){const Se=Te[Ce],Ue=de[Se.materialIndex];Ue&&Ue.visible&&L.push(f,se,Ue,O,dt.z,Se,A)}}else de.visible&&L.push(f,se,de,O,dt.z,null,A)}}}const oe=f.children;for(let _e=0,se=oe.length;_e<se;_e++)Kn(oe[_e],A,O,I)}function Mi(f,A,O,I){const{opaque:y,transmissive:oe,transparent:_e}=f;x.setupLightsView(O),it===!0&&k.setGlobalState(P.clippingPlanes,O),I&&re.viewport(Me.copy(I)),y.length>0&&Cn(y,A,O),oe.length>0&&Cn(oe,A,O),_e.length>0&&Cn(_e,A,O),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function xi(f,A,O,I){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[I.id]===void 0){const Se=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[I.id]=new Vt(1,1,{generateMipmaps:!0,type:Se?zt:Bt,minFilter:en,samples:Math.max(4,et.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}const oe=x.state.transmissionRenderTarget[I.id],_e=I.viewport||Me;oe.setSize(_e.z*P.transmissionResolutionScale,_e.w*P.transmissionResolutionScale);const se=P.getRenderTarget(),de=P.getActiveCubeFace(),Te=P.getActiveMipmapLevel();P.setRenderTarget(oe),P.getClearColor(X),pe=P.getClearAlpha(),pe<1&&P.setClearColor(16777215,.5),P.clear(),At&&me.render(O);const Ce=P.toneMapping;P.toneMapping=Wt;const Fe=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),x.setupLightsView(I),it===!0&&k.setGlobalState(P.clippingPlanes,I),Cn(f,O,I),Pe.updateMultisampleRenderTarget(oe),Pe.updateRenderTargetMipmap(oe),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ue=0,rt=A.length;Ue<rt;Ue++){const Ke=A[Ue],{object:Xe,geometry:pt,material:ge,group:_t}=Ke;if(ge.side===Gt&&Xe.layers.test(I.layers)){const Ve=ge.side;ge.side=Tt,ge.needsUpdate=!0,Ti(Xe,O,I,pt,ge,_t),ge.side=Ve,ge.needsUpdate=!0,Se=!0}}Se===!0&&(Pe.updateMultisampleRenderTarget(oe),Pe.updateRenderTargetMipmap(oe))}P.setRenderTarget(se,de,Te),P.setClearColor(X,pe),Fe!==void 0&&(I.viewport=Fe),P.toneMapping=Ce}function Cn(f,A,O){const I=A.isScene===!0?A.overrideMaterial:null;for(let y=0,oe=f.length;y<oe;y++){const _e=f[y],{object:se,geometry:de,group:Te}=_e;let Ce=_e.material;Ce.allowOverride===!0&&I!==null&&(Ce=I),se.layers.test(O.layers)&&Ti(se,A,O,de,Ce,Te)}}function Ti(f,A,O,I,y,oe){K!==null&&y.isNodeMaterial&&K.setObject(f,y),f.onBeforeRender(P,A,O,I,y,oe),f.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),y.onBeforeRender(P,A,O,I,f,oe),y.transparent===!0&&y.side===Gt&&y.forceSinglePass===!1?(y.side=Tt,y.needsUpdate=!0,P.renderBufferDirect(O,A,I,y,f,oe),y.side=ln,y.needsUpdate=!0,P.renderBufferDirect(O,A,I,y,f,oe),y.side=Gt):P.renderBufferDirect(O,A,I,y,f,oe),f.onAfterRender(P,A,O,I,y,oe)}function Ri(f){let A=0;for(const O of f)O.texture!==null&&A++;return A}function _n(f,A,O){A.isScene!==!0&&(A=xt);const I=Re.get(f),y=x.state.lights,oe=x.state.shadowsArray,_e=y.state.version,se=z.getParameters(f,y.state,oe,A,O,x.state.lightProbeGridArray),de=z.getProgramCacheKey(se);let Te=I.programs;I.environment=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?A.environment:null,I.fog=A.fog;const Ce=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap;I.envMap=v.get(f.envMap||I.environment,Ce),I.envMapRotation=I.environment!==null&&f.envMap===null?A.environmentRotation:f.envMapRotation,Te===void 0&&(f.addEventListener("dispose",Ne),Te=new Map,I.programs=Te,I.programVariants=new Map);let Fe=Te.get(de);if(Fe!==void 0){if(I.currentProgram===Fe&&I.lightsStateVersion===_e)return bi(f,se),Fe}else se.uniforms=z.getUniforms(f),K!==null&&f.isNodeMaterial&&K.build(f,O,se),f.onBeforeCompile(se,P),Fe=z.acquireProgram(se,de),Te.set(de,Fe),I.uniforms=se.uniforms;const Se=I.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(Se.clippingPlanes=k.uniform),bi(f,se),I.needsLights=qa(f),I.lightsStateVersion=_e,I.needsLights&&(Se.ambientLightColor.value=y.state.ambient,Se.sunLights.value=y.state.sun,Se.sunLightShadows.value=y.state.sunShadow,Se.directionalLights.value=y.state.directional,Se.directionalLightShadows.value=y.state.directionalShadow,Se.spotLights.value=y.state.spot,Se.spotLightShadows.value=y.state.spotShadow,Se.rectAreaLights.value=y.state.rectArea,Se.ltc_1.value=y.state.rectAreaLTC1,Se.ltc_2.value=y.state.rectAreaLTC2,Se.pointLights.value=y.state.point,Se.pointLightShadows.value=y.state.pointShadow,Se.hemisphereLights.value=y.state.hemi,Se.sunShadowMatrix.value=y.state.sunShadowMatrix,Se.sunShadowCascade.value=y.state.sunShadowCascade,Se.directionalShadowMatrix.value=y.state.directionalShadowMatrix,Se.spotLightMatrix.value=y.state.spotLightMatrix,Se.spotLightMap.value=y.state.spotLightMap,Se.pointShadowMatrix.value=y.state.pointShadowMatrix),I.numLightProbeGrids=Ri(x.state.lightProbeGridArray),I.currentProgram=Fe,I.uniformsList=null,Fe}function za(f,A,O,I,y){const oe=Re.get(f),_e=oe.currentProgram.id+","+I+","+y;let se=oe.programVariants.get(_e);return se===void 0?(se=_n(f,A,O),oe.programVariants.set(_e,se)):(oe.currentProgram=se,oe.uniformsList=null,oe.outputColorSpace=I,oe.toneMapping=y),se}function Ai(f){if(f.uniformsList===null){const A=f.currentProgram.getUniforms();f.uniformsList=Fn.seqWithValue(A.seq,f.uniforms)}return f.uniformsList}function bi(f,A){const O=Re.get(f);O.outputColorSpace=A.outputColorSpace,O.batching=A.batching,O.batchingColor=A.batchingColor,O.instancing=A.instancing,O.instancingColor=A.instancingColor,O.instancingMorph=A.instancingMorph,O.skinning=A.skinning,O.morphTargets=A.morphTargets,O.morphNormals=A.morphNormals,O.morphColors=A.morphColors,O.morphTargetsCount=A.morphTargetsCount,O.numClippingPlanes=A.numClippingPlanes,O.numIntersection=A.numClipIntersection,O.vertexAlphas=A.vertexAlphas,O.vertexTangents=A.vertexTangents,O.toneMapping=A.toneMapping}function Xa(f,A,O,I,y){A.isScene!==!0&&(A=xt),Pe.resetTextureUnits();const oe=A.fog,_e=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?A.environment:null,se=J===null?P.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:$e.workingColorSpace,de=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,Te=v.get(I.envMap||_e,de),Ce=I.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Fe=!!O.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),Se=!!O.morphAttributes.position,Ue=!!O.morphAttributes.normal,rt=!!O.morphAttributes.color;let Ke=Wt;I.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ke=P.toneMapping);const Xe=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pt=Xe!==void 0?Xe.length:0,ge=Re.get(I),_t=x.state.lights;if(it===!0&&(Rt===!0||f!==te)){const Ze=f===te&&I.id===q;k.setState(I,f,Ze)}let Ve=!1,jt=!1;I.version===ge.__version?ge.needsLights&&ge.lightsStateVersion!==_t.state.version||y.isBatchedMesh&&ge.batching===!1||!y.isBatchedMesh&&ge.batching===!0||y.isBatchedMesh&&ge.batchingColor===!0&&y._colorsTexture===null||y.isBatchedMesh&&ge.batchingColor===!1&&y._colorsTexture!==null||y.isInstancedMesh&&ge.instancing===!1||!y.isInstancedMesh&&ge.instancing===!0||y.isSkinnedMesh&&ge.skinning===!1||!y.isSkinnedMesh&&ge.skinning===!0||y.isInstancedMesh&&ge.instancingColor===!0&&y.instanceColor===null||y.isInstancedMesh&&ge.instancingColor===!1&&y.instanceColor!==null||y.isInstancedMesh&&ge.instancingMorph===!0&&y.morphTexture===null||y.isInstancedMesh&&ge.instancingMorph===!1&&y.morphTexture!==null||ge.envMap!==Te||I.fog===!0&&ge.fog!==oe||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==k.numPlanes||ge.numIntersection!==k.numIntersection)||ge.vertexAlphas!==Ce||ge.vertexTangents!==Fe||ge.morphTargets!==Se||ge.morphNormals!==Ue||ge.morphColors!==rt||ge.morphTargetsCount!==pt||ge.numLightProbeGrids!==Ri(x.state.lightProbeGridArray)?Ve=!0:(ge.outputColorSpace!==se||ge.toneMapping!==Ke)&&(jt=!0):(Ve=!0,ge.__version=I.version);let ht=ge.currentProgram;(Ve===!0||jt===!0)&&(ht=jt===!0?za(I,A,y,se,Ke):_n(I,A,y),K&&I.isNodeMaterial&&K.onUpdateProgram(I,ht,ge));let Ln=!1,Xt=!1,Qt=!1;const He=ht.getUniforms(),ft=ge.uniforms;if(re.useProgram(ht.program)&&(Ln=!0,Xt=!0,Qt=!0),I.id!==q&&(q=I.id,Xt=!0),Ln||te!==f){re.buffers.depth.getReversed()&&f.reversedDepth!==!0&&(f._reversedDepth=!0,f.updateProjectionMatrix()),He.setValue(C,"projectionMatrix",f.projectionMatrix),He.setValue(C,"viewMatrix",f.matrixWorldInverse);const st=He.map.cameraPosition;st!==void 0&&st.setValue(C,Pt.setFromMatrixPosition(f.matrixWorld)),et.logarithmicDepthBuffer&&He.setValue(C,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&He.setValue(C,"isOrthographic",f.isOrthographicCamera===!0),te!==f&&(te=f,Xt=!0,Qt=!0)}if(ge.needsLights&&(_t.state.sunShadowMap.length>0&&He.setValue(C,"sunShadowMap",_t.state.sunShadowMap,Pe),_t.state.directionalShadowMap.length>0&&He.setValue(C,"directionalShadowMap",_t.state.directionalShadowMap,Pe),_t.state.spotShadowMap.length>0&&He.setValue(C,"spotShadowMap",_t.state.spotShadowMap,Pe),_t.state.pointShadowMap.length>0&&He.setValue(C,"pointShadowMap",_t.state.pointShadowMap,Pe)),y.isSkinnedMesh){He.setOptional(C,y,"bindMatrix"),He.setOptional(C,y,"bindMatrixInverse");const Ze=y.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),He.setValue(C,"boneTexture",Ze.boneTexture,Pe))}y.isBatchedMesh&&(He.setOptional(C,y,"batchingTexture"),He.setValue(C,"batchingTexture",y._matricesTexture,Pe),He.setOptional(C,y,"batchingIdTexture"),He.setValue(C,"batchingIdTexture",y._indirectTexture,Pe),He.setOptional(C,y,"batchingColorTexture"),y._colorsTexture!==null&&He.setValue(C,"batchingColorTexture",y._colorsTexture,Pe));const Nt=O.morphAttributes;if((Nt.position!==void 0||Nt.normal!==void 0||Nt.color!==void 0)&&T.update(y,O,ht),(Xt||ge.receiveShadow!==y.receiveShadow)&&(ge.receiveShadow=y.receiveShadow,He.setValue(C,"receiveShadow",y.receiveShadow)),(I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&A.environment!==null&&(ft.envMapIntensity.value=A.environmentIntensity),ft.dfgLUT!==void 0&&(ft.dfgLUT.value=Ld()),Xt){if(He.setValue(C,"toneMappingExposure",P.toneMappingExposure),ge.needsLights&&Ka(ft,Qt),oe&&I.fog===!0&&ne.refreshFogUniforms(ft,oe),ne.refreshMaterialUniforms(ft,I,he,be,x.state.transmissionRenderTarget[f.id]),ge.needsLights&&ge.numLightProbeGrids>0){const Ze=b;let st=0;for(const Ut of x.state.lightProbeGridArray)Ut.texture!==null&&(Ze.textures[st]=Ut.texture,Ze.min[st]=Ut.boundingBox.min,Ze.max[st]=Ut.boundingBox.max,Ze.resolution[st]=Ut.resolution,Ze.intensity[st]=Ut.intensity,st++);for(const Ut in Ze)Ze[Ut].length=st;ft.probesSH.value=Ze.textures,ft.probesMin.value=Ze.min,ft.probesMax.value=Ze.max,ft.probesResolution.value=Ze.resolution,ft.probesIntensity.value=Ze.intensity}Fn.upload(C,Ai(ge),ft,Pe)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(Fn.upload(C,Ai(ge),ft,Pe),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&He.setValue(C,"center",y.center),He.setValue(C,"modelViewMatrix",y.modelViewMatrix),He.setValue(C,"normalMatrix",y.normalMatrix),He.setValue(C,"modelMatrix",y.matrixWorld),I.uniformsGroups!==void 0){const Ze=I.uniformsGroups;for(let st=0,Ut=Ze.length;st<Ut;st++){const Li=Ze[st];ce.update(Li,ht),ce.bind(Li,ht)}}return ht}function Ka(f,A){f.ambientLightColor.needsUpdate=A,f.sunLights.needsUpdate=A,f.sunLightShadows.needsUpdate=A,f.directionalLights.needsUpdate=A,f.directionalLightShadows.needsUpdate=A,f.pointLights.needsUpdate=A,f.pointLightShadows.needsUpdate=A,f.spotLights.needsUpdate=A,f.spotLightShadows.needsUpdate=A,f.rectAreaLights.needsUpdate=A,f.hemisphereLights.needsUpdate=A}function qa(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(f,A,O){const I=Re.get(f);I.__autoAllocateDepthBuffer=f.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),Re.get(f.texture).__webglTexture=A,Re.get(f.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:O,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(f,A){const O=Re.get(f);O.__webglFramebuffer=A,O.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(f,A=0,O=0){J=f,j=A,G=O;let I=null,y=!1,oe=!1;if(f){const se=Re.get(f);if(se.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(C.FRAMEBUFFER,se.__webglFramebuffer),Me.copy(f.viewport),xe.copy(f.scissor),We=f.scissorTest,re.viewport(Me),re.scissor(xe),re.setScissorTest(We),q=-1;return}else if(se.__webglFramebuffer===void 0)Pe.setupRenderTarget(f);else if(se.__hasExternalTextures)Pe.rebindTextures(f,Re.get(f.texture).__webglTexture,Re.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){const Ce=f.depthTexture;if(se.__boundDepthTexture!==Ce){if(Ce!==null&&Re.has(Ce)&&(f.width!==Ce.image.width||f.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(f)}}const de=f.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(oe=!0);const Te=Re.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(Te[A])?I=Te[A][O]:I=Te[A],y=!0):f.samples>0&&Pe.useMultisampledRTT(f)===!1?I=Re.get(f).__webglMultisampledFramebuffer:Array.isArray(Te)?I=Te[O]:I=Te,Me.copy(f.viewport),xe.copy(f.scissor),We=f.scissorTest}else Me.copy(Le).multiplyScalar(he).round(),xe.copy(Ye).multiplyScalar(he).round(),We=je;if(O!==0&&(I=U),re.bindFramebuffer(C.FRAMEBUFFER,I)&&re.drawBuffers(f,I),re.viewport(Me),re.scissor(xe),re.setScissorTest(We),y){const se=Re.get(f.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+A,se.__webglTexture,O)}else if(oe){const se=A;for(let de=0;de<f.textures.length;de++){const Te=Re.get(f.textures[de]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+de,Te.__webglTexture,O,se)}}else if(f!==null&&O!==0){const se=Re.get(f.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,se.__webglTexture,O)}q=-1};function Ci(f){const A=Re.get(f);return(A.__readFormat!==f.format||A.__readType!==f.type)&&(A.__readFormat=f.format,A.__readType=f.type,A.__formatReadable=et.textureFormatReadable(f.format),A.__typeReadable=et.textureTypeReadable(f.type)),A}this.readRenderTargetPixels=function(f,A,O,I,y,oe,_e,se=0){if(!(f&&f.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=Re.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&_e!==void 0&&(de=de[_e]),Array.isArray(de)&&(de=de[0]),de){const Te=re.getBoundFramebuffer(C.READ_FRAMEBUFFER);re.bindFramebuffer(C.READ_FRAMEBUFFER,de);try{const Ce=f.textures[se],Fe=Ce.format,Se=Ce.type;f.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+se);const Ue=Ci(Ce);if(Ue.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=f.width-I&&O>=0&&O<=f.height-y&&C.readPixels(A,O,I,y,ee.convert(Fe),ee.convert(Se),oe)}finally{re.bindFramebuffer(C.READ_FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(f,A,O,I,y,oe,_e,se=0){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=Re.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&_e!==void 0&&(de=de[_e]),Array.isArray(de)&&(de=de[0]),de)if(A>=0&&A<=f.width-I&&O>=0&&O<=f.height-y){const Te=re.getBoundFramebuffer(C.READ_FRAMEBUFFER);re.bindFramebuffer(C.READ_FRAMEBUFFER,de);const Ce=f.textures[se],Fe=Ce.format,Se=Ce.type;f.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+se);const Ue=Ci(Ce);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,rt),C.bufferData(C.PIXEL_PACK_BUFFER,oe.byteLength,C.STREAM_READ),C.readPixels(A,O,I,y,ee.convert(Fe),ee.convert(Se),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(C.READ_FRAMEBUFFER,Te);const Ke=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await ja(C,Ke,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,rt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,oe),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(rt),C.deleteSync(Ke),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(f,A=null,O=0){const I=Math.pow(2,-O),y=Math.floor(f.image.width*I),oe=Math.floor(f.image.height*I),_e=A!==null?A.x:0,se=A!==null?A.y:0;Pe.setTexture2D(f,0),re.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,O,0,0,_e,se,y,oe),re.unbindTexture()},this.copyTextureToTexture=function(f,A,O=null,I=null,y=0,oe=0){let _e,se,de,Te,Ce,Fe,Se,Ue,rt;const Ke=f.isCompressedTexture?f.mipmaps[oe]:f.image;if(O!==null)_e=O.max.x-O.min.x,se=O.max.y-O.min.y,de=O.isBox3?O.max.z-O.min.z:1,Te=O.min.x,Ce=O.min.y,Fe=O.isBox3?O.min.z:0;else{const He=Math.pow(2,-y);_e=Math.floor(f.width*He),se=Math.floor(f.height*He),f.isDataArrayTexture?de=Ke.depth:f.isData3DTexture?de=Math.floor(Ke.depth*He):de=1,Te=0,Ce=0,Fe=0}I!==null?(Se=I.x,Ue=I.y,rt=I.z):(Se=0,Ue=0,rt=0);const Xe=ee.convert(A.format),pt=ee.convert(A.type);let ge;A.isData3DTexture?(Pe.setTexture3D(A,0),ge=C.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(Pe.setTexture2DArray(A,0),ge=C.TEXTURE_2D_ARRAY):(Pe.setTexture2D(A,0),ge=C.TEXTURE_2D),re.activeTexture(C.TEXTURE0),re.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,A.flipY),re.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),re.pixelStorei(C.UNPACK_ALIGNMENT,A.unpackAlignment);const _t=re.getParameter(C.UNPACK_ROW_LENGTH),Ve=re.getParameter(C.UNPACK_IMAGE_HEIGHT),jt=re.getParameter(C.UNPACK_SKIP_PIXELS),ht=re.getParameter(C.UNPACK_SKIP_ROWS),Ln=re.getParameter(C.UNPACK_SKIP_IMAGES);re.pixelStorei(C.UNPACK_ROW_LENGTH,Ke.width),re.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ke.height),re.pixelStorei(C.UNPACK_SKIP_PIXELS,Te),re.pixelStorei(C.UNPACK_SKIP_ROWS,Ce),re.pixelStorei(C.UNPACK_SKIP_IMAGES,Fe);const Xt=f.isDataArrayTexture||f.isData3DTexture,Qt=A.isDataArrayTexture||A.isData3DTexture;if(f.isDepthTexture){const He=Re.get(f),ft=Re.get(A),Nt=Re.get(He.__renderTarget),Ze=Re.get(ft.__renderTarget);re.bindFramebuffer(C.READ_FRAMEBUFFER,Nt.__webglFramebuffer),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let st=0;st<de;st++)Xt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(f).__webglTexture,y,Fe+st),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(A).__webglTexture,oe,rt+st)),C.blitFramebuffer(Te,Ce,Te+_e,Ce+se,Se,Ue,Se+_e,Ue+se,C.DEPTH_BUFFER_BIT,C.NEAREST);re.bindFramebuffer(C.READ_FRAMEBUFFER,null),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(y!==0||f.isRenderTargetTexture||Re.has(f)){const He=Re.get(f),ft=Re.get(A);re.bindFramebuffer(C.READ_FRAMEBUFFER,W),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,Q);for(let Nt=0;Nt<de;Nt++)Xt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,He.__webglTexture,y,Fe+Nt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,He.__webglTexture,y),Qt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ft.__webglTexture,oe,rt+Nt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ft.__webglTexture,oe),y!==0?C.blitFramebuffer(Te,Ce,Te+_e,Ce+se,Se,Ue,Se+_e,Ue+se,C.COLOR_BUFFER_BIT,C.NEAREST):Qt?C.copyTexSubImage3D(ge,oe,Se,Ue,rt+Nt,Te,Ce,_e,se):C.copyTexSubImage2D(ge,oe,Se,Ue,Te,Ce,_e,se);re.bindFramebuffer(C.READ_FRAMEBUFFER,null),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Qt?f.isDataTexture||f.isData3DTexture?C.texSubImage3D(ge,oe,Se,Ue,rt,_e,se,de,Xe,pt,Ke.data):A.isCompressedArrayTexture?C.compressedTexSubImage3D(ge,oe,Se,Ue,rt,Ke.width,Ke.height,de,Xe,Ke.data):C.texSubImage3D(ge,oe,Se,Ue,rt,_e,se,de,Xe,pt,Ke):f.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,oe,Se,Ue,_e,se,Xe,pt,Ke.data):f.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,oe,Se,Ue,Ke.width,Ke.height,Xe,Ke.data):C.texSubImage2D(C.TEXTURE_2D,oe,Se,Ue,_e,se,Xe,pt,Ke);re.pixelStorei(C.UNPACK_ROW_LENGTH,_t),re.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ve),re.pixelStorei(C.UNPACK_SKIP_PIXELS,jt),re.pixelStorei(C.UNPACK_SKIP_ROWS,ht),re.pixelStorei(C.UNPACK_SKIP_IMAGES,Ln),oe===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&C.generateMipmap(ge),re.unbindTexture()},this.initRenderTarget=function(f){Re.get(f).__webglFramebuffer===void 0&&Pe.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?Pe.setTextureCube(f,0):f.isData3DTexture?Pe.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?Pe.setTexture2DArray(f,0):Pe.setTexture2D(f,0),re.unbindTexture()},this.resetState=function(){j=0,G=0,J=null,re.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(n),t.unpackColorSpace=$e._getUnpackColorSpace()}}function pp(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),a={},o={},u=e[0].morphTargetsRelative,l=new bn;l.morphTargetsRelative=u;let h=0;for(let m=0;m<e.length;++m){const g=e[m];let _=0,S=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const M in g.attributes){if(!i.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have compatible attributes; make sure "'+M+'" attribute exists among all geometries, or in none of them.'),null;a[M]===void 0&&(a[M]=[]),a[M].push(g.attributes[M]),_++}if(_!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of attributes."),null;if(u!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const M in g.morphAttributes){if(!r.has(M))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[M].length!==e[0].morphAttributes[M].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+'. All geometries must have the same number of morph targets for the "'+M+'" morph attribute.'),null;o[M]===void 0&&(o[M]=[]),o[M].push(g.morphAttributes[M]),S++}if(S!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". Make sure all geometries have the same number of morph attributes."),null;if(n){let M;if(t)M=g.index.count;else if(g.attributes.position!==void 0)M=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+m+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,M,m),h+=M}}if(t){let m=0;const g=[];for(let _=0;_<e.length;++_){const S=e[_].index;for(let M=0;M<S.count;++M)g.push(S.getX(M)+m);m+=e[_].attributes.position.count}l.setIndex(g)}for(const m in a){const g=Vr(a[m]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" attribute."),null;l.setAttribute(m,g)}for(const m in o){const g=o[m][0].length;if(g!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[m]=[];for(let _=0;_<g;++_){const S=[];for(let w=0;w<o[m].length;++w)S.push(o[m][w][_]);const M=Vr(S);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+m+" morphAttribute."),null;l.morphAttributes[m].push(M)}}}return l}function Vr(e){let n,t,i,r=-1,a=0;for(let h=0;h<e.length;++h){const m=e[h];if(n===void 0&&(n=m.array.constructor),n!==m.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=m.itemSize),t!==m.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=m.normalized),i!==m.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const g=m.isInterleavedBufferAttribute?Ht:m.gpuType;if(r===-1&&(r=g),r!==g)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=m.count*t}const o=new n(a),u=new Tn(o,t,i);let l=0;for(let h=0;h<e.length;++h){const m=e[h];if(m.isInterleavedBufferAttribute){const g=l/t;for(let _=0,S=m.count;_<S;_++)for(let M=0;M<t;M++){const w=m.getComponent(_,M);u.setComponent(_+g,M,w)}}else o.set(m.array,l);l+=m.count*t}return r!==void 0&&(u.gpuType=r),u}const Pd=new Float64Array(1);new Int32Array(Pd.buffer);function kr(e,n){if(n===os)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===ui||n===xa){let t=e.getIndex();if(t===null){const a=[],o=e.getAttribute("position");if(o!==void 0){for(let u=0;u<o.count;u++)a.push(u);e.setIndex(a),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,r=[];if(n===ui)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),e.setIndex(r),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function wd(e){const n=new Map,t=new Map,i=e.clone();return Ha(e,i,function(r,a){n.set(a,r),t.set(r,a)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;const a=r,o=n.get(r),u=o.skeleton.bones;a.skeleton=o.skeleton.clone(),a.bindMatrix.copy(o.bindMatrix),a.skeleton.bones=u.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),i}function Ha(e,n,t){t(e,n);for(let i=0;i<e.children.length;i++)Ha(e.children[i],n.children[i],t)}class hp extends ss{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Wr(t,Ie.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wr(t,Ie.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zd(t)})}load(n,t,i,r){const a=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const h=Rn.extractUrlBase(n);o=Rn.resolveURL(h,this.path)}else o=Rn.extractUrlBase(n);this.manager.itemStart(n);const u=function(h){r?r(h):console.error(h),a.manager.itemError(n),a.manager.itemEnd(n)},l=new Ta(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(n,function(h){try{a.parse(h,o,function(m){t(m),a.manager.itemEnd(n)},u)}catch(m){u(m)}},i,u)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,r){let a;const o={},u={},l=new TextDecoder;if(typeof n=="string")a=JSON.parse(n);else if(n instanceof ArrayBuffer)if(l.decode(new Uint8Array(n,0,4))===Va){try{o[Ie.KHR_BINARY_GLTF]=new $d(n)}catch(g){r&&r(g);return}a=JSON.parse(o[Ie.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(n));else a=n;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new cp(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let m=0;m<this.pluginCallbacks.length;m++){const g=this.pluginCallbacks[m](h);g.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),u[g.name]=g,o[g.name]=!0}if(a.extensionsUsed)for(let m=0;m<a.extensionsUsed.length;++m){const g=a.extensionsUsed[m],_=a.extensionsRequired||[];switch(g){case Ie.KHR_MATERIALS_UNLIT:o[g]=new Id;break;case Ie.KHR_DRACO_MESH_COMPRESSION:o[g]=new jd(a,this.dracoLoader);break;case Ie.KHR_TEXTURE_TRANSFORM:o[g]=new Qd;break;case Ie.KHR_MESH_QUANTIZATION:o[g]=new Jd;break;default:_.indexOf(g)>=0&&u[g]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+g+'".')}}h.setExtensions(o),h.setPlugins(u),h.parse(i,r)}parseAsync(n,t){const i=this;return new Promise(function(r,a){i.parse(n,t,r,a)})}}function Nd(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}function nt(e,n,t){const i=e.json.materials[n];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ie={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Dd{constructor(n){this.parser=n,this.name=Ie.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let r=t.cache.get(i);if(r)return r;const a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[n];let h;const m=new ke(16777215);l.color!==void 0&&m.setRGB(l.color[0],l.color[1],l.color[2],Dt);const g=l.range!==void 0?l.range:0;switch(l.type){case"directional":h=new fs(m),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new cs(m),h.distance=g;break;case"spot":h=new ls(m),h.distance=g,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,h.angle=l.spot.outerConeAngle,h.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return h.position.set(0,0,0),Ot(h,l),l.intensity!==void 0&&(h.intensity=l.intensity),h.name=t.createUniqueName(l.name||"light_"+n),r=Promise.resolve(h),t.cache.add(i,r),r}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,a=i.json.nodes[n],u=(a.extensions&&a.extensions[this.name]||{}).light;return u===void 0?null:this._loadLight(u).then(function(l){return i._getNodeRef(t.cache,u,l)})}}class Id{constructor(){this.name=Ie.KHR_MATERIALS_UNLIT}getMaterialType(){return Mn}extendParams(n,t,i){const r=[];n.color=new ke(1,1,1),n.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const o=a.baseColorFactor;n.color.setRGB(o[0],o[1],o[2],Dt),n.opacity=o[3]}a.baseColorTexture!==void 0&&r.push(i.assignTexture(n,"map",a.baseColorTexture,sn))}return Promise.all(r)}}class Ud{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class yd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){return nt(this.parser,n,this.name)!==null?It:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new mt(a,a)}return Promise.all(r)}}class Od{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(n){return nt(this.parser,n,this.name)!==null?It:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}}class Fd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_DISPERSION}getMaterialType(n){return nt(this.parser,n,this.name)!==null?It:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class Bd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){return nt(this.parser,n,this.name)!==null?It:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}}class Gd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_SHEEN}getMaterialType(n){return nt(this.parser,n,this.name)!==null?It:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];if(t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Dt)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,sn)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}}class Hd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){return nt(this.parser,n,this.name)!==null?It:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}}class Vd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_VOLUME}getMaterialType(n){return nt(this.parser,n,this.name)!==null?It:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const a=i.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],Dt),Promise.all(r)}}class kd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_IOR}getMaterialType(n){return nt(this.parser,n,this.name)!==null?It:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Wd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_SPECULAR}getMaterialType(n){return nt(this.parser,n,this.name)!==null?It:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const a=i.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],Dt),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,sn)),Promise.all(r)}}class zd{constructor(n){this.parser=n,this.name=Ie.EXT_MATERIALS_BUMP}getMaterialType(n){return nt(this.parser,n,this.name)!==null?It:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}}class Xd{constructor(n){this.parser=n,this.name=Ie.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){return nt(this.parser,n,this.name)!==null?It:null}extendMaterialParams(n,t){const i=nt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}}class Kd{constructor(n){this.parser=n,this.name=Ie.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,r=i.textures[n];if(!r.extensions||!r.extensions[this.name])return null;const a=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,a.source,o)}}class qd{constructor(n){this.parser=n,this.name=Ie.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,r=i.json,a=r.textures[n];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],u=r.images[o.source];let l=i.textureLoader;if(u.uri){const h=i.options.manager.getHandler(u.uri);h!==null&&(l=h)}return i.loadTextureImage(n,o.source,l)}}class Yd{constructor(n){this.parser=n,this.name=Ie.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,r=i.json,a=r.textures[n];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],u=r.images[o.source];let l=i.textureLoader;if(u.uri){const h=i.options.manager.getHandler(u.uri);h!==null&&(l=h)}return i.loadTextureImage(n,o.source,l)}}class Wr{constructor(n,t){this.name=t,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(u){const l=r.byteOffset||0,h=r.byteLength||0,m=r.count,g=r.byteStride,_=new Uint8Array(u,l,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(m,g,_,r.mode,r.filter).then(function(S){return S.buffer}):o.ready.then(function(){const S=new ArrayBuffer(m*g);return o.decodeGltfBuffer(new Uint8Array(S),m,g,_,r.mode,r.filter),S})})}else return null}}class Zd{constructor(n){this.name=Ie.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const h of r.primitives)if(h.mode!==Lt.TRIANGLES&&h.mode!==Lt.TRIANGLE_STRIP&&h.mode!==Lt.TRIANGLE_FAN&&h.mode!==void 0)return null;const o=i.extensions[this.name].attributes,u=[],l={};for(const h in o)u.push(this.parser.getDependency("accessor",o[h]).then(m=>(l[h]=m,l[h])));return u.length<1?null:(u.push(this.parser.createNodeMesh(n)),Promise.all(u).then(h=>{const m=h.pop(),g=m.isGroup?m.children:[m],_=h[0].count,S=[];for(const M of g){const w=new kt,p=new Ge,d=new Ra,R=new Ge(1,1,1),N=new us(M.geometry,M.material,_);for(let L=0;L<_;L++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,L),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,L),l.SCALE&&R.fromBufferAttribute(l.SCALE,L),N.setMatrixAt(L,w.compose(p,d,R));let b=null;for(const L in l)if(L==="_COLOR_0"){const x=l[L];N.instanceColor=new _r(x.array,x.itemSize,x.normalized)}else if(L!=="TRANSLATION"&&L!=="ROTATION"&&L!=="SCALE"){if(b===null){const s=N.geometry;b=new bn,b.name=s.name;for(const E in s.attributes)b.setAttribute(E,s.attributes[E]);for(const E in s.morphAttributes)b.morphAttributes[E]=s.morphAttributes[E];s.index!==null&&b.setIndex(s.index),b.morphTargetsRelative=s.morphTargetsRelative;for(const E of s.groups)b.addGroup(E.start,E.count,E.materialIndex);s.boundingBox!==null&&(b.boundingBox=s.boundingBox.clone()),s.boundingSphere!==null&&(b.boundingSphere=s.boundingSphere.clone()),b.drawRange.start=s.drawRange.start,b.drawRange.count=s.drawRange.count,b.userData=Object.assign({},s.userData),N.geometry=b}const x=l[L];b.setAttribute(L,new _r(x.array,x.itemSize,x.normalized))}Aa.prototype.copy.call(N,M),this.parser.assignFinalMaterial(N),S.push(N)}return m.isGroup?(m.clear(),m.add(...S),m):S[0]}))}}const Va="glTF",Sn=12,zr={JSON:1313821514,BIN:5130562};class $d{constructor(n){this.name=Ie.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,Sn),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Va)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Sn,a=new DataView(n,Sn);let o=0;for(;o<r;){const u=a.getUint32(o,!0);o+=4;const l=a.getUint32(o,!0);if(o+=4,l===zr.JSON){const h=new Uint8Array(n,Sn+o,u);this.content=i.decode(h)}else if(l===zr.BIN){const h=Sn+o;this.body=n.slice(h,h+u)}o+=u}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class jd{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ie.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,r=this.dracoLoader,a=n.extensions[this.name].bufferView,o=n.extensions[this.name].attributes,u={},l={},h={};for(const m in o){const g=pi[m]||m.toLowerCase();u[g]=o[m]}for(const m in n.attributes){const g=pi[m]||m.toLowerCase();if(o[m]!==void 0){const _=i.accessors[n.attributes[m]],S=on[_.componentType];h[g]=S.name,l[g]=_.normalized===!0}}return t.getDependency("bufferView",a).then(function(m){return new Promise(function(g,_){r.decodeDracoFile(m,function(S){for(const M in S.attributes){const w=S.attributes[M],p=l[M];p!==void 0&&(w.normalized=p)}g(S)},u,h,Dt,_)})})}}class Qd{constructor(){this.name=Ie.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){if((t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return n;if(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(n.rotation),r=Math.sin(n.rotation);n.matrix.set(n.repeat.x*i,n.repeat.y*r,n.offset.x,-n.repeat.x*r,n.repeat.y*i,n.offset.y,0,0,1),n.matrixAutoUpdate=!1}return n.needsUpdate=!0,n}}class Jd{constructor(){this.name=Ie.KHR_MESH_QUANTIZATION}}class ka extends Ps{constructor(n,t,i,r){super(n,t,i,r)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=n*r*3+r;for(let o=0;o!==r;o++)t[o]=i[a+o];return t}interpolate_(n,t,i,r){const a=this.resultBuffer,o=this.sampleValues,u=this.valueSize,l=u*2,h=u*3,m=r-t,g=(i-t)/m,_=g*g,S=_*g,M=n*h,w=M-h,p=-2*S+3*_,d=S-_,R=1-p,N=d-_+g;for(let b=0;b!==u;b++){const L=o[w+b+u],x=o[w+b+l]*m,s=o[M+b+u],E=o[M+b]*m;a[b]=R*L+N*x+p*s+d*E}return a}}const ep=new Ra;class tp extends ka{interpolate_(n,t,i,r){const a=super.interpolate_(n,t,i,r);return ep.fromArray(a).normalize().toArray(a),a}}const Lt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},on={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xr={9728:St,9729:Mt,9984:Nn,9985:$r,9986:ai,9987:en},Kr={33071:Bn,33648:Zr,10497:Gn},ni={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pi={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Kt={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},np={CUBICSPLINE:void 0,LINEAR:Ca,STEP:Ls},ii={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ip(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ba({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ln})),e.DefaultMaterial}function Jt(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Ot(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function rp(e,n,t){let i=!1,r=!1,a=!1;for(let h=0,m=n.length;h<m;h++){const g=n[h];if(g.POSITION!==void 0&&(i=!0),g.NORMAL!==void 0&&(r=!0),g.COLOR_0!==void 0&&(a=!0),i&&r&&a)break}if(!i&&!r&&!a)return Promise.resolve(e);const o=[],u=[],l=[];for(let h=0,m=n.length;h<m;h++){const g=n[h];if(i){const _=g.POSITION!==void 0?t.getDependency("accessor",g.POSITION):e.attributes.position;o.push(_)}if(r){const _=g.NORMAL!==void 0?t.getDependency("accessor",g.NORMAL):e.attributes.normal;u.push(_)}if(a){const _=g.COLOR_0!==void 0?t.getDependency("accessor",g.COLOR_0):e.attributes.color;l.push(_)}}return Promise.all([Promise.all(o),Promise.all(u),Promise.all(l)]).then(function(h){const m=h[0],g=h[1],_=h[2];return i&&(e.morphAttributes.position=m),r&&(e.morphAttributes.normal=g),a&&(e.morphAttributes.color=_),e.morphTargetsRelative=!0,e})}function ap(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function op(e){let n;const t=e.extensions&&e.extensions[Ie.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+ri(t.attributes):n=e.indices+":"+ri(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,r=e.targets.length;i<r;i++)n+=":"+ri(e.targets[i]);return n}function ri(e){let n="";const t=Object.keys(e).sort();for(let i=0,r=t.length;i<r;i++)n+=t[i]+":"+e[t[i]]+";";return n}function hi(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sp(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const lp=new kt;class cp{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new Nd,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,r=-1,a=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const u=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(u)===!0;const l=u.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,a=u.indexOf("Firefox")>-1,o=a?u.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||a&&o<98?(this.textureLoader=new ds(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ps(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ta(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const u={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return Jt(a,u,r),Ot(u,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(u)})).then(function(){for(const l of u.scenes)l.updateMatrixWorld();n(u)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){const o=t[r].joints;for(let u=0,l=o.length;u<l;u++)n[o[u]].isBone=!0}for(let r=0,a=n.length;r<a;r++){const o=n[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const r=i.clone(),a=(o,u)=>{const l=this.associations.get(o);l!=null&&this.associations.set(u,l);for(const[h,m]of o.children.entries())a(m,u.children[h])};return a(i,r),r.name+="_instance_"+n.uses[t]++,r}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=n(t[i]);if(r)return r}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const a=n(t[r]);a&&i.push(a)}return i}getDependency(n,t){const i=n+":"+t;let r=this.cache.get(i);if(!r){switch(n){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(n,t)}),!r)throw new Error("Unknown type: "+n);break}this.cache.add(i,r)}return r}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,r=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,o){return i.getDependency(n,o)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Ie.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(a,o){i.load(Rn.resolveURL(t.uri,r.path),a,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+r)})}loadAccessor(n){const t=this,i=this.json,r=this.json.accessors[n];if(r.bufferView===void 0&&r.sparse===void 0){const o=ni[r.type],u=on[r.componentType],l=r.normalized===!0,h=new u(r.count*o);return Promise.resolve(new Tn(h,o,l))}const a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(o){const u=o[0],l=ni[r.type],h=on[r.componentType],m=h.BYTES_PER_ELEMENT,g=m*l,_=r.byteOffset||0,S=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,M=r.normalized===!0;let w,p;if(S&&S!==g){const d=Math.floor(_/S),R="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count;let N=t.cache.get(R);N||(w=new h(u,d*S,r.count*S/m),N=new hs(w,S/m),t.cache.add(R,N)),p=new ms(N,l,_%S/m,M)}else u===null?w=new h(r.count*l):w=new h(u,_,r.count*l),p=new Tn(w,l,M);if(r.sparse!==void 0){const d=ni.SCALAR,R=on[r.sparse.indices.componentType],N=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,L=new R(o[1],N,r.sparse.count*d),x=new h(o[2],b,r.sparse.count*l);u!==null&&(p=new Tn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let s=0,E=L.length;s<E;s++){const H=L[s];if(p.setX(H,x[s*l]),l>=2&&p.setY(H,x[s*l+1]),l>=3&&p.setZ(H,x[s*l+2]),l>=4&&p.setW(H,x[s*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=M}return p})}loadTexture(n){const t=this.json,i=this.options,a=t.textures[n].source,o=t.images[a];let u=this.textureLoader;if(o.uri){const l=i.manager.getHandler(o.uri);l!==null&&(u=l)}return this.loadTextureImage(n,a,u)}loadTextureImage(n,t,i){const r=this,a=this.json,o=a.textures[n],u=a.images[t],l=(u.uri||u.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const h=this.loadImageSource(t,i).then(function(m){m.flipY=!1,m.name=o.name||u.name||"",m.name===""&&typeof u.uri=="string"&&u.uri.startsWith("data:image/")===!1&&(m.name=u.uri);const _=(a.samplers||{})[o.sampler]||{};return m.magFilter=Xr[_.magFilter]||Mt,m.minFilter=Xr[_.minFilter]||en,m.wrapS=Kr[_.wrapS]||Gn,m.wrapT=Kr[_.wrapT]||Gn,m.generateMipmaps=!m.isCompressedTexture&&m.minFilter!==St&&m.minFilter!==Mt,r.associations.set(m,{textures:n}),m}).catch(function(){return null});return this.textureCache[l]=h,h}loadImageSource(n,t){const i=this,r=this.json,a=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(_=>_.clone());const o=r.images[n],u=self.URL||self.webkitURL;let l=o.uri||"",h=!1,m;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)m=i.getDependency("bufferView",o.bufferView).then(function(_){return new Promise(function(S,M){t.parse(_,S,M)})});else{if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(_){h=!0;const S=new Blob([_],{type:o.mimeType});return l=u.createObjectURL(S),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");m=Promise.resolve(l).then(function(_){return new Promise(function(S,M){let w=S;t.isImageBitmapLoader===!0&&(w=function(p){const d=new fi(p);d.needsUpdate=!0,S(d)}),t.load(Rn.resolveURL(_,a.path),w,void 0,M)})})}const g=m.then(function(_){return h===!0&&u.revokeObjectURL(l),Ot(_,o),_.userData.mimeType=o.mimeType||sp(o.uri),_}).catch(function(_){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),_});return this.sourceCache[n]=g,g}assignTexture(n,t,i,r){const a=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),a.extensions[Ie.KHR_TEXTURE_TRANSFORM]){const u=i.extensions!==void 0?i.extensions[Ie.KHR_TEXTURE_TRANSFORM]:void 0;if(u){const l=a.associations.get(o);o=a.extensions[Ie.KHR_TEXTURE_TRANSFORM].extendTexture(o,u),a.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),n[t]=o,o})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(n.isPoints){const u="PointsMaterial:"+i.uuid;let l=this.cache.get(u);l||(l=new _s,Qn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(u,l)),i=l}else if(n.isLine){const u="LineBasicMaterial:"+i.uuid;let l=this.cache.get(u);l||(l=new gs,Qn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(u,l)),i=l}if(r||a||o){let u="ClonedMaterial:"+i.uuid+":";r&&(u+="derivative-tangents:"),a&&(u+="vertex-colors:"),o&&(u+="flat-shading:");let l=this.cache.get(u);l||(l=i.clone(),a&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(u,l),this.associations.set(l,this.associations.get(i))),i=l}n.material=i}getMaterialType(){return ba}loadMaterial(n){const t=this,i=this.json,r=this.extensions,a=i.materials[n];let o;const u={},l=a.extensions||{},h=[];if(l[Ie.KHR_MATERIALS_UNLIT]){const g=r[Ie.KHR_MATERIALS_UNLIT];o=g.getMaterialType(),h.push(g.extendParams(u,a,t))}else{const g=a.pbrMetallicRoughness||{};if(u.color=new ke(1,1,1),u.opacity=1,Array.isArray(g.baseColorFactor)){const _=g.baseColorFactor;u.color.setRGB(_[0],_[1],_[2],Dt),u.opacity=_[3]}g.baseColorTexture!==void 0&&h.push(t.assignTexture(u,"map",g.baseColorTexture,sn)),u.metalness=g.metallicFactor!==void 0?g.metallicFactor:1,u.roughness=g.roughnessFactor!==void 0?g.roughnessFactor:1,g.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(u,"metalnessMap",g.metallicRoughnessTexture)),h.push(t.assignTexture(u,"roughnessMap",g.metallicRoughnessTexture))),o=this._invokeOne(function(_){return _.getMaterialType&&_.getMaterialType(n)}),h.push(Promise.all(this._invokeAll(function(_){return _.extendMaterialParams&&_.extendMaterialParams(n,u)})))}a.doubleSided===!0&&(u.side=Gt);const m=a.alphaMode||ii.OPAQUE;if(m===ii.BLEND?(u.transparent=!0,u.depthWrite=!1):(u.transparent=!1,m===ii.MASK&&(u.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&o!==Mn&&(h.push(t.assignTexture(u,"normalMap",a.normalTexture)),u.normalScale=new mt(1,1),a.normalTexture.scale!==void 0)){const g=a.normalTexture.scale;u.normalScale.set(g,g)}if(a.occlusionTexture!==void 0&&o!==Mn&&(h.push(t.assignTexture(u,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(u.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==Mn){const g=a.emissiveFactor;u.emissive=new ke().setRGB(g[0],g[1],g[2],Dt)}return a.emissiveTexture!==void 0&&o!==Mn&&h.push(t.assignTexture(u,"emissiveMap",a.emissiveTexture,sn)),Promise.all(h).then(function(){const g=new o(u);return a.name&&(g.name=a.name),Ot(g,a),t.associations.set(g,{materials:n}),a.extensions&&Jt(r,g,a),g})}createUniqueName(n){const t=vs.sanitizeNodeName(n||"");if(this.nodeNamesUsed.has(t)){const i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(n){const t=this,i=this.extensions,r=this.primitiveCache;function a(u){return i[Ie.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(u,t).then(function(l){return qr(l,u,t)})}const o=[];for(let u=0,l=n.length;u<l;u++){const h=n[u],m=op(h),g=r[m];if(g)o.push(g.promise);else{let _;h.extensions&&h.extensions[Ie.KHR_DRACO_MESH_COMPRESSION]?_=a(h):_=qr(new bn,h,t),h.mode===Lt.TRIANGLE_STRIP?_=_.then(S=>kr(S,xa)):h.mode===Lt.TRIANGLE_FAN&&(_=_.then(S=>kr(S,ui))),r[m]={primitive:h,promise:_},o.push(_)}}return Promise.all(o)}loadMesh(n){const t=this,i=this.json,r=this.extensions,a=i.meshes[n],o=a.primitives,u=[];for(let l=0,h=o.length;l<h;l++){const m=o[l].material===void 0?ip(this.cache):this.getDependency("material",o[l].material);u.push(m)}return u.push(t.loadGeometries(o)),Promise.all(u).then(async function(l){const h=l.slice(0,l.length-1),m=l[l.length-1],g=[];for(let S=0,M=m.length;S<M;S++){const w=m[S],p=o[S];let d;const R=h[S];if(p.mode===Lt.TRIANGLES||p.mode===Lt.TRIANGLE_STRIP||p.mode===Lt.TRIANGLE_FAN||p.mode===void 0){const N=a.isSkinnedMesh===!0,b=w.hasAttribute("skinIndex")&&w.hasAttribute("skinWeight");N&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),d=N&&b?new Ss(w,R):new Zt(w,R),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(p.mode===Lt.LINES)d=new Es(w,R);else if(p.mode===Lt.LINE_STRIP)d=new Ms(w,R);else if(p.mode===Lt.LINE_LOOP)d=new xs(w,R);else if(p.mode===Lt.POINTS)d=new Ts(w,R);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(d.geometry.morphAttributes).length>0&&ap(d,a),d.name=t.createUniqueName(a.name||"mesh_"+n),Ot(d,a),p.extensions&&Jt(r,d,p),t.assignFinalMaterial(d),g.push(d)}for(let S=0,M=g.length;S<M;S++)t.associations.set(g[S],{meshes:n,primitives:S});if(g.length===1)return a.extensions&&Jt(r,g[0],a),g[0];const _=new Jn;a.extensions&&Jt(r,_,a),t.associations.set(_,{meshes:n});for(let S=0,M=g.length;S<M;S++)_.add(g[S]);return _})}loadCamera(n){let t;const i=this.json.cameras[n],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new In(Rs.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new ta(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ot(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let r=0,a=t.joints.length;r<a;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const a=r.pop(),o=r,u=[],l=[];for(let h=0,m=o.length;h<m;h++){const g=o[h];if(g){u.push(g);const _=new kt;a!==null&&_.fromArray(a.array,h*16),l.push(_)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new As(u,l)})}loadAnimation(n){const t=this.json,i=this,r=t.animations[n],a=r.name?r.name:"animation_"+n,o=[],u=[],l=[],h=[],m=[];for(let g=0,_=r.channels.length;g<_;g++){const S=r.channels[g],M=r.samplers[S.sampler],w=S.target,p=w.node,d=r.parameters!==void 0?r.parameters[M.input]:M.input,R=r.parameters!==void 0?r.parameters[M.output]:M.output;w.node!==void 0&&(o.push(this.getDependency("node",p)),u.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",R)),h.push(M),m.push(w))}return Promise.all([Promise.all(o),Promise.all(u),Promise.all(l),Promise.all(h),Promise.all(m)]).then(function(g){const _=g[0],S=g[1],M=g[2],w=g[3],p=g[4],d=[];for(let N=0,b=_.length;N<b;N++){const L=_[N],x=S[N],s=M[N],E=w[N],H=p[N];if(L===void 0)continue;L.updateMatrix&&L.updateMatrix();const P=i._createAnimationTracks(L,x,s,E,H);if(P)for(let F=0;F<P.length;F++)d.push(P[F])}const R=new bs(a,void 0,d);return Ot(R,r),R})}createNodeMesh(n){const t=this.json,i=this,r=t.nodes[n];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(a){const o=i._getNodeRef(i.meshCache,r.mesh,a);return r.weights!==void 0&&o.traverse(function(u){if(u.isMesh)for(let l=0,h=r.weights.length;l<h;l++)u.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(n){const t=this.json,i=this,r=t.nodes[n],a=i._loadNodeShallow(n),o=[],u=r.children||[];for(let h=0,m=u.length;h<m;h++)o.push(i.getDependency("node",u[h]));const l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([a,Promise.all(o),l]).then(function(h){const m=h[0],g=h[1],_=h[2];_!==null&&m.traverse(function(S){S.isSkinnedMesh&&S.bind(_,lp)});for(let S=0,M=g.length;S<M;S++)m.add(g[S]);if(m.userData.pivot!==void 0&&g.length>0){const S=m.userData.pivot,M=g[0];m.pivot=new Ge().fromArray(S),m.position.x-=S[0],m.position.y-=S[1],m.position.z-=S[2],M.position.set(0,0,0),delete m.userData.pivot}return m})}_loadNodeShallow(n){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const a=t.nodes[n],o=a.name?r.createUniqueName(a.name):"",u=[],l=r._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(n)});return l&&u.push(l),a.camera!==void 0&&u.push(r.getDependency("camera",a.camera).then(function(h){return r._getNodeRef(r.cameraCache,a.camera,h)})),r._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(n)}).forEach(function(h){u.push(h)}),this.nodeCache[n]=Promise.all(u).then(function(h){let m;if(a.isBone===!0?m=new Cs:h.length>1?m=new Jn:h.length===1?m=h[0]:m=new Aa,m!==h[0])for(let g=0,_=h.length;g<_;g++)m.add(h[g]);if(a.name&&(m.userData.name=a.name,m.name=o),Ot(m,a),a.extensions&&Jt(i,m,a),a.matrix!==void 0){const g=new kt;g.fromArray(a.matrix),m.applyMatrix4(g)}else a.translation!==void 0&&m.position.fromArray(a.translation),a.rotation!==void 0&&m.quaternion.fromArray(a.rotation),a.scale!==void 0&&m.scale.fromArray(a.scale);if(!r.associations.has(m))r.associations.set(m,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){const g=r.associations.get(m);r.associations.set(m,{...g})}return r.associations.get(m).nodes=n,m}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],r=this,a=new Jn;i.name&&(a.name=r.createUniqueName(i.name)),Ot(a,i),i.extensions&&Jt(t,a,i);const o=i.nodes||[],u=[];for(let l=0,h=o.length;l<h;l++)u.push(r.getDependency("node",o[l]));return Promise.all(u).then(function(l){for(let m=0,g=l.length;m<g;m++){const _=l[m];_.parent!==null?a.add(wd(_)):a.add(_)}const h=m=>{const g=new Map;for(const[_,S]of r.associations)(_ instanceof Qn||_ instanceof fi)&&g.set(_,S);return m.traverse(_=>{const S=r.associations.get(_);S!=null&&g.set(_,S)}),g};return r.associations=h(a),a})}_createAnimationTracks(n,t,i,r,a){const o=[],u=n.name?n.name:n.uuid,l=[];function h(S){S.morphTargetInfluences&&l.push(S.name?S.name:S.uuid)}Kt[a.path]===Kt.weights?(h(n),n.isGroup&&n.children.forEach(h)):l.push(u);let m;switch(Kt[a.path]){case Kt.weights:m=vr;break;case Kt.rotation:m=Sr;break;case Kt.translation:case Kt.scale:m=gr;break;default:switch(i.itemSize){case 1:m=vr;break;case 2:case 3:default:m=gr;break}break}const g=r.interpolation!==void 0?np[r.interpolation]:Ca,_=this._getArrayFromAccessor(i);for(let S=0,M=l.length;S<M;S++){const w=new m(l[S]+"."+Kt[a.path],t.array,_,g);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(w),o.push(w)}return o}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=hi(t.constructor),r=new Float32Array(t.length);for(let a=0,o=t.length;a<o;a++)r[a]=t[a]*i;t=r}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const r=this instanceof Sr?tp:ka;return new r(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function fp(e,n,t){const i=n.attributes,r=new ws;if(i.POSITION!==void 0){const u=t.json.accessors[i.POSITION],l=u.min,h=u.max;if(l!==void 0&&h!==void 0){if(r.set(new Ge(l[0],l[1],l[2]),new Ge(h[0],h[1],h[2])),u.normalized){const m=hi(on[u.componentType]);r.min.multiplyScalar(m),r.max.multiplyScalar(m)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=n.targets;if(a!==void 0){const u=new Ge,l=new Ge;for(let h=0,m=a.length;h<m;h++){const g=a[h];if(g.POSITION!==void 0){const _=t.json.accessors[g.POSITION],S=_.min,M=_.max;if(S!==void 0&&M!==void 0){if(l.setX(Math.max(Math.abs(S[0]),Math.abs(M[0]))),l.setY(Math.max(Math.abs(S[1]),Math.abs(M[1]))),l.setZ(Math.max(Math.abs(S[2]),Math.abs(M[2]))),_.normalized){const w=hi(on[_.componentType]);l.multiplyScalar(w)}u.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(u)}e.boundingBox=r;const o=new Ns;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,e.boundingSphere=o}function qr(e,n,t){const i=n.attributes,r=[];function a(o,u){return t.getDependency("accessor",o).then(function(l){e.setAttribute(u,l)})}for(const o in i){const u=pi[o]||o.toLowerCase();u in e.attributes||r.push(a(i[o],u))}if(n.indices!==void 0&&!e.index){const o=t.getDependency("accessor",n.indices).then(function(u){e.setIndex(u)});r.push(o)}return $e.workingColorSpace!==Dt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),Ot(e,n),fp(e,n,t),Promise.all(r).then(function(){return n.targets!==void 0?rp(e,n.targets,t):e})}export{hp as G,kn as P,dp as W,pp as m};
