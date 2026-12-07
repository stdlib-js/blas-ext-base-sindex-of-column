"use strict";var O=function(n,a){return function(){try{return a||n((a={exports:{}}).exports,a),a.exports}catch(v){throw (a=0, v)}};};var b=O(function(L,p){
var k=require('@stdlib/ndarray-base-assert-is-column-major/dist');function z(n,a,v,x,e,g,d,j,y,f,l,o){var s,h,i,C,m,u,q,r,t;if(n<=0||a<=0)return-1;if(k([x,e])){for(i=n,C=a,t=0;t<C;t++){for(m=g+t*e,q=y,r=0;r<i&&v[m]===d[q];r++)m+=x,q+=j;if(r===i)return t}return-1}for(i=a,C=n,s=e,h=x-i*e,u=o,r=0;r<i;r++)f[u]=1,u+=l;for(m=g,q=y,t=0;t<C;t++){for(u=o,r=0;r<i;r++)v[m]!==d[q]&&(f[u]=0),m+=s,u+=l;m+=h,q+=j}for(u=o,r=0;r<i&&f[u]!==1;r++)u+=l;return r===i?-1:r}p.exports=z
});var F=O(function(M,E){
var B=require('@stdlib/blas-base-layout-resolve-str/dist'),G=require('@stdlib/ndarray-base-assert-is-row-major-string/dist'),w=require('@stdlib/strided-base-stride2offset/dist'),H=require('@stdlib/math-base-special-fast-max/dist'),R=require('@stdlib/error-tools-fmtprodmsg/dist'),I=b();function J(n,a,v,x,e,g,d,j,y){var f,l,o,s;if(s=B(n),s===null)throw new TypeError(R('2iRFx',n));if(G(s)?(o=v,f=e,l=1):(o=a,f=1,l=e),e<H(1,o))throw new RangeError(R('2iRIR',o,e));return I(a,v,x,f,l,0,g,d,w(a,d),j,y,w(v,y))}E.exports=J
});var _=O(function(D,V){
var K=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),S=F(),P=b();K(S,"ndarray",P);V.exports=S
});var Q=require("path").join,U=require('@stdlib/utils-try-require/dist'),Y=require('@stdlib/assert-is-error/dist'),Z=_(),c,T=U(Q(__dirname,"./native.js"));Y(T)?c=Z:c=T;module.exports=c;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
