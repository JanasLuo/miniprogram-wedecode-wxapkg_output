var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/bus/book/book',{"backgroundColor":"#efefef","enablePullDownRefresh":false,"usingComponents":{"nav-bar":"../cwx/component/navbar/navbar","passenger-modal":"./components/passengerModal/passengerModal","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"navigationStyle":"custom"});__wxCodeSpace__.addComponentStaticConfig('pages/bus/book/components/passengerModal/passengerModal',{"component":true,"usingComponents":{"nav-bar":"../../../cwx/component/navbar/navbar","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/book/x',{"backgroundColor":"#efefef","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/city/components/city-list/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/city/components/city-search/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/city/index',{"backgroundTextStyle":"dark","usingComponents":{"city-list":"./components/city-list/index","city-search":"./components/city-search/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","authorizationFloat":"/cwx/component/authorizationFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/common/template/expirationCoupon',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/coupon/coupon',{"navigationBarTitleText":"选择优惠券","backgroundColor":"#f2f2f2","enablePullDownRefresh":true,"usingComponents":{"nav-bar":"../cwx/component/navbar/navbar","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"navigationStyle":"custom"});__wxCodeSpace__.addComponentStaticConfig('pages/bus/cwx/component/navbar/navbar',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/index/components/AtmosphereBanner/index',{"component":true,"usingComponents":{"countDown":"../CountDown/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/index/components/AtmospherePop/atmospherePop',{"component":true,"usingComponents":{"countDown":"../CountDown/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/index/components/BookModal/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/index/components/CountDown/index',{"component":true,"multipleSlots":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/index/components/ShipRecommend/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/index/index',{"backgroundColor":"#f2f2f2","navigationBarTitleText":"汽车票 • 船票","enablePullDownRefresh":true,"backgroundTextStyle":"dark","navigationBarTextStyle":"black","usingComponents":{"nav-bar":"../cwx/component/navbar/navbar","ship-recommend":"./components/ShipRecommend/index","book-modal":"./components/BookModal/index","ad-sdk":"/pages/market/advertiseNew/ad-sdk","expiration-coupon":"../common/template/expirationCoupon","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","authorizationFloat":"/cwx/component/authorizationFloat/index","atmospherePop":"./components/AtmospherePop/atmospherePop","atmosphereBanner":"./components/AtmosphereBanner/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","captcha_min":"/commonComponent/captcha_min/captcha"},"navigationStyle":"custom"});__wxCodeSpace__.addComponentStaticConfig('pages/bus/list/list',{"backgroundColor":"#f2f2f2","enablePullDownRefresh":false,"usingComponents":{"nav-bar":"../cwx/component/navbar/navbar","coupon-float":"/cwx/component/couponFloat/couponFloat","expiration-coupon":"../common/template/expirationCoupon","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","authorizationFloat":"/cwx/component/authorizationFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","captcha_min":"/commonComponent/captcha_min/captcha"},"navigationStyle":"custom"});__wxCodeSpace__.addComponentStaticConfig('pages/bus/obook/obook',{"backgroundColor":"#efefef","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/orderdetail/orderdetail',{"backgroundTextStyle":"light","navigationBarTitleText":"","enablePullDownRefresh":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/passenger/passenger',{"navigationBarTitleText":"新增乘客","backgroundColor":"#f2f2f2","enablePullDownRefresh":false,"usingComponents":{"nav-bar":"../cwx/component/navbar/navbar","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"navigationStyle":"custom"});__wxCodeSpace__.addComponentStaticConfig('pages/bus/router/index',{"backgroundColor":"#f5f5f5","enablePullDownRefresh":false,"usingComponents":{"nav-bar":"../cwx/component/navbar/navbar","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","authorizationFloat":"/cwx/component/authorizationFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","captcha_min":"/commonComponent/captcha_min/captcha"},"navigationStyle":"custom","navigationBarTitleText":"汽车票扫码购票"});__wxCodeSpace__.addComponentStaticConfig('pages/bus/taro/book/index',{"navigationStyle":"custom","navigationBarTitleText":"班次详情","enablePullDownRefresh":false,"backgroundColor":"#f4f4f4","navigationBarTextStyle":"black","backgroundTextStyle":"dark","navigationBarBackgroundColor":"#ffffff","usingComponents":{"custom-wrapper":"../../../../taroBase/custom-wrapper","comp":"../../../../taroBase/comp","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/taro/coffeebean/index',{"navigationBarTitleText":"回放","usingComponents":{"custom-wrapper":"../../../../taroBase/custom-wrapper","comp":"../../../../taroBase/comp","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/taro/list/index',{"usingComponents":{"perinfo-protect-float":"../../../../cwx/component/perInfoProtectFloat/index","custom-wrapper":"../../../../taroBase/custom-wrapper","comp":"../../../../taroBase/comp","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"navigationStyle":"custom","navigationBarTitleText":"班次列表","enablePullDownRefresh":false,"backgroundColor":"#f4f4f4","navigationBarTextStyle":"white","backgroundTextStyle":"light"});__wxCodeSpace__.addComponentStaticConfig('pages/bus/taro/passenger/index',{"navigationStyle":"custom","navigationBarTitleText":"编辑乘客","enablePullDownRefresh":false,"backgroundColor":"#f4f4f4","navigationBarTextStyle":"black","backgroundTextStyle":"dark","navigationBarBackgroundColor":"#ffffff","usingComponents":{"perinfo-protect-float":"../../../../cwx/component/perInfoProtectFloat/index","custom-wrapper":"../../../../taroBase/custom-wrapper","comp":"../../../../taroBase/comp","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/web/index',{"backgroundColor":"#0086F6","enablePullDownRefresh":false,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/bus/webview/index',{"navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","enablePullDownRefresh":false,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addTemplateDependencies("pages/bus/book/book",["pages/bus/book/book.skeleton","pages/bus/book/instantDeductionCard","pages/bus/book/packageItem","pages/bus/book/packageRow","pages/bus/book/priceDetail","pages/bus/book/priceDetailModal","pages/bus/common/template/CustomModal","pages/bus/common/template/Modal","pages/bus/common/template/bookExplain","pages/bus/common/template/busInfo","pages/bus/common/template/busNotice","pages/bus/common/template/newUserCoupon","pages/bus/common/template/passengerView","pages/bus/common/template/xPackageItem"]);__wxCodeSpace__.addTemplateDependencies("pages/bus/index/index",["pages/bus/common/template/Debug","pages/bus/common/template/Modal","pages/bus/common/template/busNotice","pages/bus/common/template/newUserCoupon","pages/bus/common/template/tipMask"]);__wxCodeSpace__.addTemplateDependencies("pages/bus/list/list",["pages/bus/common/template/CustomModal","pages/bus/common/template/busNotice","pages/bus/common/template/newUserCoupon","pages/bus/list/list.skeleton"]);__wxCodeSpace__.addTemplateDependencies("pages/bus/taro/book/index",["taroBase/base"]);__wxCodeSpace__.addTemplateDependencies("pages/bus/taro/coffeebean/index",["taroBase/base"]);__wxCodeSpace__.addTemplateDependencies("pages/bus/taro/list/index",["taroBase/base"]);__wxCodeSpace__.addTemplateDependencies("pages/bus/taro/passenger/index",["taroBase/base"]);__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("__COMMON__",["pages/bus/book/book.skeleton","pages/bus/book/instantDeductionCard","pages/bus/book/packageItem","pages/bus/book/packageRow","pages/bus/book/priceDetail","pages/bus/book/priceDetailModal","pages/bus/common/template/CustomModal","pages/bus/common/template/Debug","pages/bus/common/template/Modal","pages/bus/common/template/bookExplain","pages/bus/common/template/busInfo","pages/bus/common/template/busNotice","pages/bus/common/template/newUserCoupon","pages/bus/common/template/passengerView","pages/bus/common/template/tipMask","pages/bus/common/template/xPackageItem","pages/bus/list/list.skeleton"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_0",["pages/bus/book/book","pages/bus/book/components/passengerModal/passengerModal"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_1",["pages/bus/book/x"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_10",["pages/bus/passenger/passenger"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_11",["pages/bus/router/index"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_12",["pages/bus/taro/book/index"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_13",["pages/bus/taro/coffeebean/index"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_14",["pages/bus/taro/list/index"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_15",["pages/bus/taro/passenger/index"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_16",["pages/bus/web/index"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_17",["pages/bus/webview/index"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_2",["pages/bus/city/components/city-list/index","pages/bus/city/components/city-search/index","pages/bus/city/index"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_3",["pages/bus/common/template/expirationCoupon"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_4",["pages/bus/coupon/coupon"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_5",["pages/bus/cwx/component/navbar/navbar"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_6",["pages/bus/index/components/AtmosphereBanner/index","pages/bus/index/components/AtmospherePop/atmospherePop","pages/bus/index/components/BookModal/index","pages/bus/index/components/CountDown/index","pages/bus/index/components/ShipRecommend/index","pages/bus/index/index"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_7",["pages/bus/list/list"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_8",["pages/bus/obook/obook"]);__wxCodeSpace__.initializeCodeChunk("pages/bus/chunk_9",["pages/bus/orderdetail/orderdetail"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13 || [];
function gz$gwx13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_1)return __WXML_GLOBAL__.ops_cached.$gwx13_1
__WXML_GLOBAL__.ops_cached.$gwx13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skeleton'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_1);return __WXML_GLOBAL__.ops_cached.$gwx13_1
}
function gz$gwx13_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_2)return __WXML_GLOBAL__.ops_cached.$gwx13_2
__WXML_GLOBAL__.ops_cached.$gwx13_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'instantDeductionCard'])
Z([[7],[3,'showInstantDeductionModal']])
Z([[2,'?:'],[[7],[3,'showInstantDeductionModal']],[1,'instantDeductionCardAnimationShow instantDeductionCard '],[1,'instantDeductionCard']])
Z([[2,'||'],[[2,'&&'],[[7],[3,'showInstantDeductionModal']],[[6],[[7],[3,'reductionCardInfo']],[3,'checked']]],[[2,'&&'],[[7],[3,'isShowDeductionCard']],[[7],[3,'canShowDeductionCard']]]])
Z(z[1])
Z([3,'deduction-modal-content'])
Z([[2,'&&'],[[6],[[7],[3,'reductionCardInfo']],[3,'discountTag']],[[2,'!'],[[6],[[7],[3,'reductionCardInfo']],[3,'checked']]]])
Z([3,'deduction-desc'])
Z([[2,'!'],[[6],[[7],[3,'reductionCardInfo']],[3,'checked']]])
Z([[6],[[7],[3,'reductionCardInfo']],[3,'rule']])
Z([[7],[3,'showInstantDeductionRule']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_2);return __WXML_GLOBAL__.ops_cached.$gwx13_2
}
function gz$gwx13_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_3)return __WXML_GLOBAL__.ops_cached.$gwx13_3
__WXML_GLOBAL__.ops_cached.$gwx13_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'insuranceItem'])
Z([[7],[3,'onSelect']])
Z([a,[3,'insuranceItem '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'open']],[[6],[[7],[3,'classConfig']],[3,'borderColor']],[1,'grayborder']]])
Z([[7],[3,'index']])
Z([[7],[3,'mutil']])
Z([a,[3,'block '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'open']],[[6],[[7],[3,'classConfig']],[3,'veryLightBakColor']],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'descUrl']])
Z([3,'flex-row place'])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'giveProduct']],[[6],[[6],[[7],[3,'item']],[3,'giveProduct']],[3,'title']]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_3);return __WXML_GLOBAL__.ops_cached.$gwx13_3
}
function gz$gwx13_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_4)return __WXML_GLOBAL__.ops_cached.$gwx13_4
__WXML_GLOBAL__.ops_cached.$gwx13_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'salepackagerow'])
Z([3,'packagerow-insurance'])
Z([[2,'=='],[[7],[3,'type']],[1,'left']])
Z([[7],[3,'onExplain']])
Z([3,'flex-row big-hot'])
Z([[6],[[7],[3,'item']],[3,'descUrl']])
Z(z[5])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'giveProduct']],[[6],[[6],[[7],[3,'item']],[3,'giveProduct']],[3,'title']]])
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'item']],[3,'price']],[1,0]],[[2,'>'],[[6],[[7],[3,'item']],[3,'showPrice']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'sellType']],[1,1]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'item']],[3,'showPrice']],[[6],[[7],[3,'item']],[3,'price']]],[[6],[[7],[3,'item']],[3,'isDiscount']]])
Z(z[10])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'right']],[[2,'!'],[[6],[[7],[3,'item']],[3,'hasOneFreeServiceFee']]]])
Z([[6],[[7],[3,'item']],[3,'hasOneFreeServiceFee']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_4);return __WXML_GLOBAL__.ops_cached.$gwx13_4
}
function gz$gwx13_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_5)return __WXML_GLOBAL__.ops_cached.$gwx13_5
__WXML_GLOBAL__.ops_cached.$gwx13_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pricedetail'])
Z([3,'empty'])
Z([3,'price-detail'])
Z([[7],[3,'priceList']])
Z([[7],[3,'index']])
Z([[2,'||'],[[7],[3,'showHidden']],[[2,'!'],[[6],[[7],[3,'item']],[3,'hidden']]]])
Z([3,'margin'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'discount']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'hasGive']])
Z([3,'priceItem'])
Z([[7],[3,'priceListExtra']])
Z(z[4])
Z(z[5])
Z([[7],[3,'showServiceInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_5);return __WXML_GLOBAL__.ops_cached.$gwx13_5
}
function gz$gwx13_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_6)return __WXML_GLOBAL__.ops_cached.$gwx13_6
__WXML_GLOBAL__.ops_cached.$gwx13_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price-detail-modal'])
Z([3,'empty'])
Z(z[1])
Z(z[0])
Z(z[1])
Z([3,'price-detail-content'])
Z([3,'price-detail'])
Z([[7],[3,'priceList']])
Z([[7],[3,'index']])
Z([[2,'||'],[[7],[3,'showHidden']],[[2,'!'],[[6],[[7],[3,'item']],[3,'hidden']]]])
Z([3,'margin'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'discount']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'hasGive']])
Z([3,'priceItem'])
Z([[7],[3,'priceListExtra']])
Z(z[8])
Z(z[9])
Z([[7],[3,'showServiceInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_6);return __WXML_GLOBAL__.ops_cached.$gwx13_6
}
function gz$gwx13_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_7)return __WXML_GLOBAL__.ops_cached.$gwx13_7
__WXML_GLOBAL__.ops_cached.$gwx13_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custommodal'])
Z([[7],[3,'visible']])
Z([3,'empty'])
Z(z[2])
Z([3,'custom-modal-container'])
Z([a,[3,'box '],[[2,'?:'],[[7],[3,'bottomModal']],[1,'bottomModal-box'],[1,'']]])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'isIPhoneX']],[[7],[3,'bottomModal']]],[1,'padding-bottom:68rpx'],[1,'']])
Z([[7],[3,'extraBackgroundTop']])
Z([[7],[3,'extraBackgroundBottom']])
Z([[7],[3,'icon']])
Z([[7],[3,'modalHeadImage']])
Z([[7],[3,'richTextTitle']])
Z([[7],[3,'title']])
Z([3,'block'])
Z([[7],[3,'richTextMessage']])
Z([[7],[3,'message']])
Z([[7],[3,'inputs']])
Z([[7],[3,'others']])
Z([3,'other'])
Z(z[17])
Z([3,'custom_info'])
Z([3,'flex-column'])
Z([[6],[[7],[3,'other']],[3,'isInsuranceTip']])
Z([3,'onCustomModalOther'])
Z([3,'insurance-tip-content'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'other']],[3,'id']])
Z([[6],[[7],[3,'other']],[3,'needAction']])
Z(z[23])
Z([a,[3,'info flex-row '],[[2,'?:'],[[6],[[7],[3,'other']],[3,'needAction']],[1,'needactions'],[1,'']]])
Z(z[25])
Z(z[26])
Z([[2,'?:'],[[6],[[7],[3,'other']],[3,'style']],[[6],[[7],[3,'other']],[3,'style']],[1,'']])
Z(z[27])
Z([[7],[3,'richTextDesc']])
Z([[2,'=='],[[6],[[7],[3,'buttons']],[3,'length']],[1,1]])
Z([[7],[3,'showClose']])
Z(z[36])
})(__WXML_GLOBAL__.ops_cached.$gwx13_7);return __WXML_GLOBAL__.ops_cached.$gwx13_7
}
function gz$gwx13_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_8)return __WXML_GLOBAL__.ops_cached.$gwx13_8
__WXML_GLOBAL__.ops_cached.$gwx13_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'debugwindow'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_8);return __WXML_GLOBAL__.ops_cached.$gwx13_8
}
function gz$gwx13_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_9)return __WXML_GLOBAL__.ops_cached.$gwx13_9
__WXML_GLOBAL__.ops_cached.$gwx13_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'Bus-Modal'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_9);return __WXML_GLOBAL__.ops_cached.$gwx13_9
}
function gz$gwx13_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_10)return __WXML_GLOBAL__.ops_cached.$gwx13_10
__WXML_GLOBAL__.ops_cached.$gwx13_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'explain'])
Z([3,'empty'])
Z([3,'explain-modal'])
Z(z[1])
Z([3,'explain-scroll'])
Z([1,true])
Z([[6],[[6],[[7],[3,'explains']],[[7],[3,'showExplainIndex']]],[3,'content']])
Z([[6],[[7],[3,'item']],[3,'_list']])
Z([3,'info-item'])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([[6],[[7],[3,'item']],[3,'desc']])
Z([3,'onClickExplainShowMap'])
Z([a,[3,'info-item-desc '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'station']],[1,'station-color'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'station']])
Z(z[13])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'table']],[[6],[[6],[[7],[3,'item']],[3,'table']],[3,'data']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'item']],[3,'table']],[3,'data']],[3,'length']],[1,0]]])
Z([3,'desccontent'])
Z(z[1])
Z(z[2])
Z([[6],[[7],[3,'item']],[3,'hallwayDesc']])
Z([3,'offerdesc'])
Z(z[1])
Z(z[2])
Z(z[4])
Z([[2,'!'],[[2,'!'],[[7],[3,'carrierInfo']]]])
Z([[2,'!'],[[2,'!'],[[7],[3,'sellerName']]]])
Z([[2,'!'],[[2,'!'],[[7],[3,'licenseCode']]]])
Z([[2,'!'],[[2,'!'],[[7],[3,'note']]]])
Z([[7],[3,'businessLicense']])
Z([3,'servicefee-modal'])
Z(z[1])
Z(z[2])
Z([3,'content'])
Z([[6],[[7],[3,'serviceFeeExplainData']],[3,'content']])
Z([[6],[[7],[3,'content']],[3,'desc']])
Z([[2,'>'],[[6],[[6],[[7],[3,'content']],[3,'desc']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_10);return __WXML_GLOBAL__.ops_cached.$gwx13_10
}
function gz$gwx13_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_11)return __WXML_GLOBAL__.ops_cached.$gwx13_11
__WXML_GLOBAL__.ops_cached.$gwx13_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'businfo'])
Z([3,'headerInfo'])
Z([a,[3,'border-radius: '],[[2,'?:'],[[2,'&&'],[[7],[3,'lotteryCouponPrice']],[[7],[3,'effectiveTime']]],[1,'10rpx 10rpx 0 0'],[1,'10rpx']]])
Z([3,'info'])
Z([[6],[[7],[3,'detail']],[3,'busTagName']])
Z([3,'importantInfo'])
Z([3,'sub'])
Z([[2,'=='],[[6],[[7],[3,'detail']],[3,'shiftType']],[1,1]])
Z([[6],[[7],[3,'detail']],[3,'costTime']])
Z([[2,'&&'],[[6],[[7],[3,'detail']],[3,'fromStation']],[[6],[[7],[3,'detail']],[3,'toStation']]])
Z([3,'bottom-padding  flex-row flex1'])
Z([3,'showExplain'])
Z([3,'checktag color-darkgray'])
Z([[7],[3,'showExplainIndex']])
Z([[6],[[7],[3,'detail']],[3,'tagList']])
Z([[2,'!=='],[[7],[3,'index']],[1,0]])
Z([[7],[3,'showServiceTip']])
Z([3,'bustip'])
Z([[2,'&&'],[[7],[3,'detail']],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'detail']],[3,'isPresale']],[[6],[[6],[[7],[3,'detail']],[3,'tempFields']],[3,'presaleBuyTicketDesc']]],[[2,'!'],[[6],[[7],[3,'detail']],[3,'isPresale']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_11);return __WXML_GLOBAL__.ops_cached.$gwx13_11
}
function gz$gwx13_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_12)return __WXML_GLOBAL__.ops_cached.$gwx13_12
__WXML_GLOBAL__.ops_cached.$gwx13_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'busnotice'])
Z([3,'busnoticemodal'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_12);return __WXML_GLOBAL__.ops_cached.$gwx13_12
}
function gz$gwx13_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_13)return __WXML_GLOBAL__.ops_cached.$gwx13_13
__WXML_GLOBAL__.ops_cached.$gwx13_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'newUserCoupon'])
Z([3,'empty'])
Z(z[0])
Z([3,'couponwindow'])
Z([[6],[[7],[3,'coupon']],[3,'rule']])
Z([[6],[[7],[3,'coupon']],[3,'subTitle']])
Z([3,'newUserBanner'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_13);return __WXML_GLOBAL__.ops_cached.$gwx13_13
}
function gz$gwx13_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_14)return __WXML_GLOBAL__.ops_cached.$gwx13_14
__WXML_GLOBAL__.ops_cached.$gwx13_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'commonPassenger'])
Z([3,'cui-bg tip-addpas'])
Z([[2,'?:'],[[7],[3,'isIPhoneX']],[1,'padding-bottom:68rpx'],[1,'']])
Z([[2,'=='],[[7],[3,'showType']],[1,'pas']])
Z([[7],[3,'passengerList']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'isChild']],[[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'idcard']],[3,'text']],[[6],[[6],[[7],[3,'item']],[3,'idcard']],[3,'no']]]])
Z([3,'choosePas'])
Z([a,[3,'item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'chosen']],[[2,'+'],[1,'current '],[[6],[[7],[3,'classConfig']],[3,'mainColor']]],[1,'']],[3,' '],[[2,'?:'],[[2,'=='],[[7],[3,'showType']],[1,'pick']],[1,'item-noedit'],[1,'item-edit']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z(z[8])
Z(z[3])
Z([[2,'!'],[[6],[[7],[3,'passengerList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_14);return __WXML_GLOBAL__.ops_cached.$gwx13_14
}
function gz$gwx13_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_15)return __WXML_GLOBAL__.ops_cached.$gwx13_15
__WXML_GLOBAL__.ops_cached.$gwx13_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'desktipmask'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_15);return __WXML_GLOBAL__.ops_cached.$gwx13_15
}
function gz$gwx13_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_16)return __WXML_GLOBAL__.ops_cached.$gwx13_16
__WXML_GLOBAL__.ops_cached.$gwx13_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'xlistitem'])
Z([a,[3,'item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'recommendTitle']],[1,'item-background'],[1,'']]])
Z([a,[3,'color:'],[[6],[[7],[3,'item']],[3,'channelLastColor']]])
Z([3,'label-content'])
Z([[6],[[7],[3,'item']],[3,'recommendTitle']])
Z([[6],[[7],[3,'item']],[3,'channelMainTitle']])
Z([[6],[[7],[3,'item']],[3,'channelIcon']])
Z([3,'item-row'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'payShowPrice']],[1,0]])
Z([[7],[3,'bindTap']])
Z([3,'buy-button'])
Z([[7],[3,'item']])
Z([3,'onBook'])
Z([3,'x'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'rewardFee']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_16);return __WXML_GLOBAL__.ops_cached.$gwx13_16
}
function gz$gwx13_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_17)return __WXML_GLOBAL__.ops_cached.$gwx13_17
__WXML_GLOBAL__.ops_cached.$gwx13_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skeleton'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_17);return __WXML_GLOBAL__.ops_cached.$gwx13_17
}
__WXML_GLOBAL__.ops_set.$gwx13=z;
__WXML_GLOBAL__.ops_init.$gwx13=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/bus/book/book.skeleton.wxml','./pages/bus/book/instantDeductionCard.wxml','./pages/bus/book/packageItem.wxml','./pages/bus/book/packageRow.wxml','./pages/bus/book/priceDetail.wxml','./pages/bus/book/priceDetailModal.wxml','./pages/bus/common/template/CustomModal.wxml','./pages/bus/common/template/Debug.wxml','./pages/bus/common/template/Modal.wxml','./pages/bus/common/template/bookExplain.wxml','./pages/bus/common/template/busInfo.wxml','./pages/bus/common/template/busNotice.wxml','./pages/bus/common/template/newUserCoupon.wxml','./pages/bus/common/template/passengerView.wxml','./pages/bus/common/template/tipMask.wxml','./pages/bus/common/template/xPackageItem.wxml','./pages/bus/list/list.skeleton.wxml'];d_[x[0]]={}
d_[x[0]]["skeleton"]=function(e,s,r,gg){
var z=gz$gwx13_1()
var b=x[0]+':skeleton'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/book/book.skeleton.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["instantDeductionCard"]=function(e,s,r,gg){
var z=gz$gwx13_2()
var b=x[1]+':instantDeductionCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/book/instantDeductionCard.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',5,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
}
var cI=_n('view')
_rz(z,cI,'class',7,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,8,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,9,e,s,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(cF,cI)
var oH=_v()
_(cF,oH)
if(_oz(z,10,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(fE,cF)
}
oD.wxXCkey=1
fE.wxXCkey=1
_(r,xC)
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx13_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["insuranceItem"]=function(e,s,r,gg){
var z=gz$gwx13_3()
var b=x[2]+':insuranceItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/book/packageItem.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-index',2,'data-mutil',3],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',5,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
}
var fE=_n('view')
_rz(z,fE,'class',7,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,8,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,9,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,fE)
oD.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx13_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["salepackagerow"]=function(e,s,r,gg){
var z=gz$gwx13_4()
var b=x[3]+':salepackagerow'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/book/packageRow.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var hG=_mz(z,'view',['bindtap',3,'class',1,'data-url',2],[],e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,6,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,7,e,s,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(oB,hG)
var oD=_v()
_(oB,oD)
if(_oz(z,8,e,s,gg)){oD.wxVkey=1
var oJ=_v()
_(oD,oJ)
if(_oz(z,9,e,s,gg)){oJ.wxVkey=1
var lK=_v()
_(oJ,lK)
if(_oz(z,10,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
}
else{oJ.wxVkey=2
var aL=_v()
_(oJ,aL)
if(_oz(z,11,e,s,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
}
oJ.wxXCkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,12,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oB,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx13_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["pricedetail"]=function(e,s,r,gg){
var z=gz$gwx13_5()
var b=x[4]+':pricedetail'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/book/priceDetail.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oD=_v()
_(oB,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,5,hG,cF,gg)){oJ.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',6,hG,cF,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,7,hG,cF,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,8,hG,cF,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
_(oJ,lK)
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,3,fE,e,s,gg,oD,'item','index','{{index}}')
var eN=_v()
_(oB,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
if(_oz(z,12,xQ,oP,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
return oR
}
eN.wxXCkey=2
_2z(z,10,bO,e,s,gg,eN,'priceItem','index','{{index}}')
var xC=_v()
_(oB,xC)
if(_oz(z,13,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx13_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["price-detail-modal"]=function(e,s,r,gg){
var z=gz$gwx13_6()
var b=x[5]+':price-detail-modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/book/priceDetailModal.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var xC=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',6,e,s,gg)
var cF=_v()
_(oD,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,9,cI,oH,gg)){aL.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',10,cI,oH,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,11,cI,oH,gg)){eN.wxVkey=1
}
var bO=_v()
_(tM,bO)
if(_oz(z,12,cI,oH,gg)){bO.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
_(aL,tM)
}
aL.wxXCkey=1
return oJ
}
cF.wxXCkey=2
_2z(z,7,hG,e,s,gg,cF,'item','index','{{index}}')
var oP=_v()
_(oD,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_v()
_(cT,oV)
if(_oz(z,16,fS,oR,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
return cT
}
oP.wxXCkey=2
_2z(z,14,xQ,e,s,gg,oP,'priceItem','index','{{index}}')
var fE=_v()
_(oD,fE)
if(_oz(z,17,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(xC,oD)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx13_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["custommodal"]=function(e,s,r,gg){
var z=gz$gwx13_7()
var b=x[6]+':custommodal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/CustomModal.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtouchmove',2,'catchlongtap',1,'class',2],[],e,s,gg)
var cF=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,7,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,8,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(cF,cI)
if(_oz(z,9,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(cF,oJ)
if(_oz(z,10,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cF,lK)
if(_oz(z,11,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cF,aL)
if(_oz(z,12,e,s,gg)){aL.wxVkey=1
}
var eN=_n('view')
_rz(z,eN,'class',13,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,14,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,15,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(eN,xQ)
if(_oz(z,16,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(eN,oR)
if(_oz(z,17,e,s,gg)){oR.wxVkey=1
var cT=_v()
_(oR,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_n('view')
_rz(z,aZ,'class',21,cW,oV,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,22,cW,oV,gg)){t1.wxVkey=1
var e2=_mz(z,'view',['bindtap',23,'class',1,'data-index',2,'id',3],[],cW,oV,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,27,cW,oV,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
_(t1,e2)
}
else{t1.wxVkey=2
var o4=_mz(z,'view',['bindtap',28,'class',1,'data-index',2,'id',3,'style',4],[],cW,oV,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,33,cW,oV,gg)){x5.wxVkey=1
}
x5.wxXCkey=1
_(t1,o4)
}
t1.wxXCkey=1
_(oX,aZ)
return oX
}
cT.wxXCkey=2
_2z(z,19,hU,e,s,gg,cT,'other','index','custom_info')
}
var fS=_v()
_(eN,fS)
if(_oz(z,34,e,s,gg)){fS.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
_(cF,eN)
var tM=_v()
_(cF,tM)
if(_oz(z,35,e,s,gg)){tM.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(xC,cF)
var oD=_v()
_(xC,oD)
if(_oz(z,36,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,37,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx13_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
d_[x[7]]["debugwindow"]=function(e,s,r,gg){
var z=gz$gwx13_8()
var b=x[7]+':debugwindow'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/Debug.wxml"],"",1)
if(p_[b]){_wl(b,x[7]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m7=function(e,s,r,gg){
var z=gz$gwx13_8()
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
d_[x[8]]["Bus-Modal"]=function(e,s,r,gg){
var z=gz$gwx13_9()
var b=x[8]+':Bus-Modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/Modal.wxml"],"",1)
if(p_[b]){_wl(b,x[8]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m8=function(e,s,r,gg){
var z=gz$gwx13_9()
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
d_[x[9]]["explain"]=function(e,s,r,gg){
var z=gz$gwx13_10()
var b=x[9]+':explain'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/bookExplain.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var xC=_mz(z,'scroll-view',['catchtouchmove',3,'class',1,'scrollY',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_n('view')
_rz(z,oP,'class',8,tM,aL,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,9,tM,aL,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,10,tM,aL,gg)){oR.wxVkey=1
var cT=_mz(z,'view',['bindtap',11,'class',1,'data-station',2],[],tM,aL,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,14,tM,aL,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
_(oR,cT)
}
var fS=_v()
_(oP,fS)
if(_oz(z,15,tM,aL,gg)){fS.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
_(eN,oP)
return eN
}
oJ.wxXCkey=2
_2z(z,7,lK,hG,cF,gg,oJ,'item','index','')
return oH
}
oD.wxXCkey=2
_2z(z,6,fE,e,s,gg,oD,'item','index','')
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[9]]["desccontent"]=function(e,s,r,gg){
var z=gz$gwx13_10()
var b=x[9]+':desccontent'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/bookExplain.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtouchmove',17,'class',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,19,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[9]]["offerdesc"]=function(e,s,r,gg){
var z=gz$gwx13_10()
var b=x[9]+':offerdesc'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/bookExplain.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtouchmove',21,'class',1],[],e,s,gg)
var xC=_mz(z,'scroll-view',['scrollY',-1,'class',23],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,24,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,25,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,26,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(xC,hG)
if(_oz(z,27,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(xC,oH)
if(_oz(z,28,e,s,gg)){oH.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[9]]["servicefee-modal"]=function(e,s,r,gg){
var z=gz$gwx13_10()
var b=x[9]+':servicefee-modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/bookExplain.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtouchmove',30,'class',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_v()
_(tM,bO)
if(_oz(z,35,aL,lK,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
return tM
}
cI.wxXCkey=2
_2z(z,34,oJ,cF,fE,gg,cI,'item','index','')
return hG
}
xC.wxXCkey=2
_2z(z,33,oD,e,s,gg,xC,'content','index','')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx13_10()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
d_[x[10]]["businfo"]=function(e,s,r,gg){
var z=gz$gwx13_11()
var b=x[10]+':businfo'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/busInfo.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
var fE=_n('view')
_rz(z,fE,'class',5,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',6,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,7,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,8,e,s,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,9,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(xC,fE)
oD.wxXCkey=1
_(oB,xC)
var oJ=_n('view')
_rz(z,oJ,'class',10,e,s,gg)
var aL=_mz(z,'text',['bindtap',11,'class',1,'data-index',2],[],e,s,gg)
var tM=_v()
_(aL,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_v()
_(xQ,fS)
if(_oz(z,15,oP,bO,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
return xQ
}
tM.wxXCkey=2
_2z(z,14,eN,e,s,gg,tM,'item','index','')
_(oJ,aL)
var lK=_v()
_(oJ,lK)
if(_oz(z,16,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
_(oB,oJ)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[10]]["bustip"]=function(e,s,r,gg){
var z=gz$gwx13_11()
var b=x[10]+':bustip'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/busInfo.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,18,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx13_11()
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
d_[x[11]]["busnotice"]=function(e,s,r,gg){
var z=gz$gwx13_12()
var b=x[11]+':busnotice'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/busNotice.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[11]]["busnoticemodal"]=function(e,s,r,gg){
var z=gz$gwx13_12()
var b=x[11]+':busnoticemodal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/busNotice.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m11=function(e,s,r,gg){
var z=gz$gwx13_12()
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
d_[x[12]]["newUserCoupon"]=function(e,s,r,gg){
var z=gz$gwx13_13()
var b=x[12]+':newUserCoupon'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/newUserCoupon.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["newUserBanner"]=function(e,s,r,gg){
var z=gz$gwx13_13()
var b=x[12]+':newUserBanner'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/newUserCoupon.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m12=function(e,s,r,gg){
var z=gz$gwx13_13()
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
d_[x[13]]["commonPassenger"]=function(e,s,r,gg){
var z=gz$gwx13_14()
var b=x[13]+':commonPassenger'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/passengerView.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
}
var fE=_v()
_(oB,fE)
var cF=function(oH,hG,cI,gg){
var lK=_v()
_(cI,lK)
if(_oz(z,5,oH,hG,gg)){lK.wxVkey=1
var aL=_mz(z,'view',['bindtap',6,'class',1,'data-index',2,'data-item',3],[],oH,hG,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,11,oH,hG,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
_(lK,aL)
}
lK.wxXCkey=1
return cI
}
fE.wxXCkey=2
_2z(z,4,cF,e,s,gg,fE,'item','index','')
var oD=_v()
_(oB,oD)
if(_oz(z,12,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m13=function(e,s,r,gg){
var z=gz$gwx13_14()
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
d_[x[14]]["desktipmask"]=function(e,s,r,gg){
var z=gz$gwx13_15()
var b=x[14]+':desktipmask'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/tipMask.wxml"],"",1)
if(p_[b]){_wl(b,x[14]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m14=function(e,s,r,gg){
var z=gz$gwx13_15()
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
d_[x[15]]["xlistitem"]=function(e,s,r,gg){
var z=gz$gwx13_16()
var b=x[15]+':xlistitem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/common/template/xPackageItem.wxml"],"",1)
if(p_[b]){_wl(b,x[15]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
var cF=_v()
_(fE,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
var hG=_n('view')
_rz(z,hG,'class',7,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,8,e,s,gg)){oH.wxVkey=1
}
var cI=_mz(z,'button',['catchtap',9,'class',1,'data-item',2,'data-trace',3,'data-type',4],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,14,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(hG,cI)
oH.wxXCkey=1
_(oB,hG)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m15=function(e,s,r,gg){
var z=gz$gwx13_16()
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
d_[x[16]]["skeleton"]=function(e,s,r,gg){
var z=gz$gwx13_17()
var b=x[16]+':skeleton'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/list/list.skeleton.wxml"],"",1)
if(p_[b]){_wl(b,x[16]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m16=function(e,s,r,gg){
var z=gz$gwx13_17()
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/book/book.skeleton.wxml'] = [$gwx13, './pages/bus/book/book.skeleton.wxml'];else __wxAppCode__['pages/bus/book/book.skeleton.wxml'] = $gwx13( './pages/bus/book/book.skeleton.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/book/instantDeductionCard.wxml'] = [$gwx13, './pages/bus/book/instantDeductionCard.wxml'];else __wxAppCode__['pages/bus/book/instantDeductionCard.wxml'] = $gwx13( './pages/bus/book/instantDeductionCard.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/book/packageItem.wxml'] = [$gwx13, './pages/bus/book/packageItem.wxml'];else __wxAppCode__['pages/bus/book/packageItem.wxml'] = $gwx13( './pages/bus/book/packageItem.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/book/packageRow.wxml'] = [$gwx13, './pages/bus/book/packageRow.wxml'];else __wxAppCode__['pages/bus/book/packageRow.wxml'] = $gwx13( './pages/bus/book/packageRow.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/book/priceDetail.wxml'] = [$gwx13, './pages/bus/book/priceDetail.wxml'];else __wxAppCode__['pages/bus/book/priceDetail.wxml'] = $gwx13( './pages/bus/book/priceDetail.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/book/priceDetailModal.wxml'] = [$gwx13, './pages/bus/book/priceDetailModal.wxml'];else __wxAppCode__['pages/bus/book/priceDetailModal.wxml'] = $gwx13( './pages/bus/book/priceDetailModal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/common/template/CustomModal.wxml'] = [$gwx13, './pages/bus/common/template/CustomModal.wxml'];else __wxAppCode__['pages/bus/common/template/CustomModal.wxml'] = $gwx13( './pages/bus/common/template/CustomModal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/common/template/Debug.wxml'] = [$gwx13, './pages/bus/common/template/Debug.wxml'];else __wxAppCode__['pages/bus/common/template/Debug.wxml'] = $gwx13( './pages/bus/common/template/Debug.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/common/template/Modal.wxml'] = [$gwx13, './pages/bus/common/template/Modal.wxml'];else __wxAppCode__['pages/bus/common/template/Modal.wxml'] = $gwx13( './pages/bus/common/template/Modal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/common/template/bookExplain.wxml'] = [$gwx13, './pages/bus/common/template/bookExplain.wxml'];else __wxAppCode__['pages/bus/common/template/bookExplain.wxml'] = $gwx13( './pages/bus/common/template/bookExplain.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/common/template/busInfo.wxml'] = [$gwx13, './pages/bus/common/template/busInfo.wxml'];else __wxAppCode__['pages/bus/common/template/busInfo.wxml'] = $gwx13( './pages/bus/common/template/busInfo.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/common/template/busNotice.wxml'] = [$gwx13, './pages/bus/common/template/busNotice.wxml'];else __wxAppCode__['pages/bus/common/template/busNotice.wxml'] = $gwx13( './pages/bus/common/template/busNotice.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/common/template/newUserCoupon.wxml'] = [$gwx13, './pages/bus/common/template/newUserCoupon.wxml'];else __wxAppCode__['pages/bus/common/template/newUserCoupon.wxml'] = $gwx13( './pages/bus/common/template/newUserCoupon.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/common/template/passengerView.wxml'] = [$gwx13, './pages/bus/common/template/passengerView.wxml'];else __wxAppCode__['pages/bus/common/template/passengerView.wxml'] = $gwx13( './pages/bus/common/template/passengerView.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/common/template/tipMask.wxml'] = [$gwx13, './pages/bus/common/template/tipMask.wxml'];else __wxAppCode__['pages/bus/common/template/tipMask.wxml'] = $gwx13( './pages/bus/common/template/tipMask.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/common/template/xPackageItem.wxml'] = [$gwx13, './pages/bus/common/template/xPackageItem.wxml'];else __wxAppCode__['pages/bus/common/template/xPackageItem.wxml'] = $gwx13( './pages/bus/common/template/xPackageItem.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/list/list.skeleton.wxml'] = [$gwx13, './pages/bus/list/list.skeleton.wxml'];else __wxAppCode__['pages/bus/list/list.skeleton.wxml'] = $gwx13( './pages/bus/list/list.skeleton.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/city/components/common/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){wx.j("1YX");var t="";if(null===e)t="null";else if(void 0===e)t="undefined";else{var r=Object.prototype.toString.call(e),o=r.match(/^\[object (\w+?)\]$/);t=o?o[1].toLowerCase():r}return t}function t(r){var o;switch(wx.j("pHX"),e(r)){case"array":o=r.map(t);break;case"object":for(var a in o={},r)r.hasOwnProperty(a)&&(o[a]=t(r[a]));break;case"date":o=new Date(+r);break;default:o=r}return o}function r(e,t){wx.j("bzF");var r,o,a="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split(""),n=[];if(t=t||a.length,e)for(r=0;r<e;r++)n[r]=a[0|Math.random()*t];else for(n[8]=n[13]=n[18]=n[23]="-",n[14]="4",r=0;r<36;r++)n[r]||(o=0|16*Math.random(),n[r]=a[19==r?3&o|8:o]);return n.join("")}Object.defineProperty(exports,"__esModule",{value:!0}),exports.deepCopy=t,exports.default=void 0,exports.type=e,exports.uuid=r;exports.default={type:e,deepCopy:t,uuid:r};
},{isPage:false,isComponent:false,currentFile:'pages/bus/city/components/common/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/common/CityListDataUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.BUS_KEY_STATIONS_SAVETIME=exports.BUS_KEY_HISTORY_TO=exports.BUS_KEY_HISTORY_LIST=exports.BUS_KEY_HISTORY_FROM=exports.BUS_KEY_BUS_STATIONS=void 0,exports.deepCopy=o,exports.default=void 0,exports.type=c;var e=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("./index"),a=t(require("./debounce"));function c(t){wx.j("Hyt");var e="";if(null===t)e="null";else if(void 0===t)e="undefined";else{var r=Object.prototype.toString.call(t),n=r.match(/^\[object (\w+?)\]$/);e=n?n[1].toLowerCase():r}return e}function o(t){var e;switch(wx.j("CeZ"),c(t)){case"array":e=t.map(o);break;case"object":for(var r in e={},t)t.hasOwnProperty(r)&&(e[r]=o(t[r]));break;case"date":e=new Date(+t);break;default:e=t}return e}var s=exports.BUS_KEY_HISTORY_TO="BUS_HISTORY_TO",u=exports.BUS_KEY_HISTORY_FROM="BUS_HISTORY_FROM",y=exports.BUS_KEY_STATIONS_SAVETIME="BUS_STATIONS_SAVETIME",f=exports.BUS_KEY_BUS_STATIONS="BUS_STATIONS",p=exports.BUS_KEY_HISTORY_LIST="BUS_HISTORY_LIST",l=function(t){if(wx.j("5SK"),t)return"九龙"==t||"香港西九龙"==t||"香港红磡"==t||"香港"==t?"中国 - "+t:t};function m(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";if(wx.j("4rM"),e&&e.length>0){var r=new RegExp("".concat(e),"g"),n=t.replace(r,(function(t){return"|".concat(t,"|")})),i=n.split("|"),a=i.filter((function(t){return wx.j("GXb"),t.length>0})).map((function(t){return{text:t,style:e.indexOf(t)>=0?"highlight":"normal"}}));return a}return[{text:t,style:"normal"}]}function S(){return x.apply(this,arguments)}function x(){return(x=n(r().mark((function t(){var e,n,a=arguments;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e=a.length>0&&void 0!==a[0]?a[0]:{cityName:""},wx.j("CLd"),(n=C())&&0!=n.length){t.next=8;break}return t.next=6,i.Pservice.getFromCityListSOA(e).then((function(t){return wx.j("KeX"),t.return||[]})).catch((function(t){return wx.j("Qpr"),[]}));case 6:(n=t.sent).length>0&&j(n);case 8:return t.abrupt("return",n);case 9:case"end":return t.stop()}}),t)})))).apply(this,arguments)}function w(){return d.apply(this,arguments)}function d(){return(d=n(r().mark((function t(){var e,n,a=arguments;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e=a.length>0&&void 0!==a[0]?a[0]:{fromCity:"",fromStation:""},wx.j("tWK"),t.next=4,i.Pservice.getToCityListSOA(e).then((function(t){return wx.j("ODv"),(t.return||[]).map((function(t){return wx.j("aw6"),{cs:t.citySort,gd:t.grade,nm:t.spotName||t.name,py:t.pinyin,sp:t.shortPinyin,ct:t.cityType||"",id:t.id||"",pn:t.province}}))})).catch((function(t){return wx.j("wHY"),[]}));case 4:return n=t.sent,t.abrupt("return",n);case 6:case"end":return t.stop()}}),t)})))).apply(this,arguments)}function g(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";if(wx.j("216"),0==t.length)return[{cityName:e,srcCity:e,srcStation:"",forceSearch:!0}];var r=[];return t.forEach((function(t){if(wx.j("hxs"),t.cityName){var e={dis:m(t.cityName,t.keyWord),cityName:l(t.cityName),province:t.pName||"",srcCity:t.cityName,keyWord:t.keyWord,srcStation:"",cityId:t.cityId};t.sl&&t.sl.length>0&&(e.stations=t.sl.map((function(e){return wx.j("6L4"),{dis:m(e.name,e.keyWord),cityName:l(e.name),srcCity:t.cityName,srcStation:e.name,tag:e.tag,bizType:e.bizType,cityType:2==e.bizType?"pointbus":"",tagList:e.tagList}}))),r.push(e)}})),r}function h(t){wx.j("bHE");var e=t?i.Pservice.fromCitySuggest:i.Pservice.toCitySuggest;return n(r().mark((function n(){var i,a=arguments;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i=a.length>0&&void 0!==a[0]?a[0]:{key:""},wx.j("239"),r.abrupt("return",e(i).then((function(e){return wx.j("2Wv"),g(e.data,i.key,t)})).catch((function(t){return wx.j("H2s"),[]})));case 3:case"end":return r.stop()}}),n)})))}function v(t,e){wx.j("6uz");var r=function(t){wx.j("qIz");for(var e=[],r={},n=[],i=0,a=t.length;i<a;i++){var c=t[i];if(c.nm&&c.sp){1==c.gd&&e.push({province:c.pn||"",cityName:c.nm,cityID:c.id});var o=c.sp[0].toUpperCase();r[o]||(r[o]=[],n.push(o)),r[o].push({province:c.pn||"",cityName:c.nm,cityID:c.id})}}n=n.sort((function(t,e){return wx.j("L62"),t<e?-1:t==e?0:1}));var s={};return n.forEach((function(t){wx.j("xcn"),s[t]=r[t]})),s["*"]=[],{inlandCities:{hotCities:e,cityMainList:s},interCities:{}}}(t),n=function(t){wx.j("kSE");var e=i.cwx.getStorageSync(t)||[],r=[];return e.forEach((function(t){wx.j("212"),r.push({cityName:t})})),r}(e);return r.inlandCities.historyCities=n,r}function C(){wx.j("wiE");var t=i.cwx.getStorageSync(y),e=(new Date).getTime(),r=i.cwx.getStorageSync(f);return e-t<3e5&&r?r:null}function j(t){wx.j("wT2"),i.cwx.setStorage({key:f,data:t}),i.cwx.setStorage({key:y,data:(new Date).getTime()})}var T=function(){wx.j("LfH");var t=this;t=t.replace(/^\s\s*/,"");for(var e=/[`\s\n\t ~!@#$%^&*()+=|{}:;[\].<>/?~！@#￥%……&*（）——+|{}【】‘；：”“’。，、？'\u00a0\u0020\u3000\u2002\u2003\u8198]/g,r="",n=0;n<t.length;n++)r+=t.substr(n,1).replace(e,"");return r};var _=(0,a.default)((function(t,e){var i;wx.j("kIc");var a=!1,c=setTimeout((function(){wx.j("orG"),i=t.isFrom?function(t,e){wx.j("B7g"),e=e||[];var r=[];if(!t)return r;e.forEach((function(e){if(wx.j("htd"),function(t,e){wx.j("DOg"),e=e||{};var r=null;try{r=new RegExp("(^"+t+"|\\|"+t+")","i")}catch(t){return!1}if((e.nm||"").indexOf(t)>=0)return!0;if(r.test((e.py||"")+"|"+(e.sp||"")))return!0;return!1}(t,e=e||{}))r.push(o(e));else{var n=e.sl||[],i=function(t,e){wx.j("I4E"),e=e||[];var r=[];if(!t||!e||e.length<=0)return r;var n=null;try{n=new RegExp("(^"+t+"|\\|"+t+")","i")}catch(t){return r}return e.forEach((function(e){wx.j("2Gw"),(((e=e||{}).nm||"").indexOf(t)>=0||n.test((e.py||"")+"|"+(e.sp||"")))&&r.push(o(e))})),r}(t,n);if(i&&i.length>0){var a=o(e);a.sl=i,r.push(a)}}}));var n=function(t){wx.j("85V"),t=(t=t||[]).sort((function(t,e){return wx.j("3oD"),t.cs*t.gd<e.cs*e.gd?-1:1}));var e=[];return t.forEach((function(t){wx.j("yUm");var r={cityName:l(t.nm),province:t.pn,srcCity:t.nm,cityID:t.id||"",srcStation:""},n=t.sl||[];n=n.sort((function(t,e){return wx.j("Oq4"),t.gd-e.gd})),r.stations=n.map((function(e){return wx.j("cNW"),{cityName:l(e.nm),srcCity:t.nm,cityID:t.id||"",srcStation:e.nm}})),e.push(r)})),e}(r);0==n.length&&n.push({cityName:t,srcCity:t,tag:"仍然搜索",srcStation:"",forceSearch:!0});return n}(t.key,t.cityList):function(t,e){wx.j("Oow");var r=e.filter((function(e){wx.j("o7v");var r=e.nm.indexOf(t)>-1,n=0==e.py.indexOf(t)||0==e.sp.indexOf(t);return r||n}));r=r?r.sort((function(t,e){return wx.j("8tb"),t.cs*t.gd<e.cs*e.gd?-1:1})):[];var n=[];r.forEach((function(t){wx.j("jRh"),n.push({cityName:l(t.nm)+(t.ct?"-旅游专线":""),cityID:t.id||"",srcCity:t.nm,cityType:t.ct,province:t.pn,srcStation:""})})),0==n.length&&n.push({cityName:t,srcCity:t,srcStation:"",forceSearch:!0});return n}(t.key,t.cityList),a=!0,e(i)}),500);(function(){var o=n(r().mark((function n(){return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return wx.j("CpB"),r.next=3,h(t.isFrom)({key:t.key||"",fromCity:t.fromCity||""});case 3:(i=r.sent).length>0&&!a&&(clearTimeout(c),e(i));case 5:case"end":return r.stop()}}),n)})));return function(){return o.apply(this,arguments)}})()()}),100);function E(t){var r=t.mode,n=void 0===r?"from":r,a=t.page,c=t.params,o=t.selectedCallback;wx.j("asj");var y=[],f=function(t){wx.j("e57");var e={name:102667,tag:{key:t.cityName,cityType:t.cityType,searchType:t.forceSearch?"forceSearch":"selected"},value:1};a.ubtMetric(e)},p={loadData:function(t){wx.j("ccz"),function(t){wx.j("qs1"),"from"===n?S(c).then((function(e){wx.j("ebb");var r=v(y=e,u);a.hideLoading(),t(r)})):w(c).then((function(e){wx.j("nKm");var r=v(y=e,s);a.hideLoading(),0==y.length&&a.showToast({message:"暂无到达列表,换个出发城市试试",icon:"none"}),t(r)}))}(t)},handleSearch:function(t,e,r){wx.j("SMM"),(t=""+(t||""))&&(t=t.toLowerCase()),0!==(t=T.call(t)).length?_({isFrom:"from"===n,key:t||"",cityList:y,fromCity:c.fromCity||""},(function(t){wx.j("ta2"),r(t)})):r([])},selectedCityName:c.currentCity};"from"!==n?p.isShowCurrentPosition=!1:p.handleCurrentPosition=function(t,e){wx.j("dHn"),I().then((function(t){return r=(e=t).cityName,n=void 0===r?"":r,a=e.geo,wx.j("JAd"),n?i.Pservice.locationCityList({cityName:n,longitude:a.longitude,latitude:a.latitude,coordType:a.coordType}).then((function(t){wx.j("okA"),console.log(t);var e=t.data;return{cityName:l(e.nm),srcCity:e.nm,cityID:e.id,hot:(e.hot||[]).map((function(t){return wx.j("dQI"),{cityName:l(t.nm),secCity:t.nm}})),stations:(e.sl||[]).map((function(t){return wx.j("sVE"),{cityName:l(t.nm),distance:t.distanceString||"",srcCity:e.nm,srcStation:t.nm,tag:t.tag}}))}})).catch((function(t){return wx.j("fP7"),{cityName:n}})):Promise.resolve(null);var e,r,n,a})).then((function(t){wx.j("NrL"),e(t)}))},i.cwx.getCurrentPage().navigateTo({url:"/pages/bus/city/index",data:p,immediateCallback:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("9U3");var r="from"===n?{from:t.srcCity||t.cityName||"",fromCity:t.srcCity||t.cityName||"",fromStation:t.srcStation||"",fromCityID:t.cityID||t.cityId||"",fromCityType:t.cityType||"",BUS_SEARCH_KEY:c.BUS_SEARCH_KEY||"BUS_SEARCH"}:{to:t.srcCity||t.cityName||"",toCity:t.srcCity||t.cityName||"",toStation:t.srcStation||"",toCityID:t.cityID||t.cityId||"",toCityType:t.cityType||"",BUS_SEARCH_KEY:c.BUS_SEARCH_KEY||"BUS_SEARCH"};N(r),f(e(e({},t),{},{cityType:t.cityType||n})),o.call(a,r)}})}function I(){return wx.j("cI6"),new Promise((function(t,e){wx.j("faC"),i.cwx.locate.startGetCtripCity((function(e){if(wx.j("CDa"),e.error)t({cityName:""});else if(e.data&&e.data.CityEntities&&e.data.CityEntities.length>0){var r=e.data.CityEntities[0].CityName,n=e.data.gpsInfo;t({cityName:r,geo:n})}else t({cityName:""})}),"Bus-wx-lbs")}))}var O=function(t,e){return wx.j("JQ4"),!!e.find((function(e){return wx.j("k1H"),e==t}))};function N(t){wx.j("rkG");var e=t.BUS_SEARCH_KEY||"BUS_SEARCH",r=i.cwx.getStorageSync(e)||{};if(r=Object.assign({},r,t),i.cwx.setStorage({key:e,data:r}),"BUS_SEARCH"===e){if(t.fromCity){var n=i.cwx.getStorageSync("BUS_HISTORY_FROM")||[];O(t.fromCity,n)||(n.unshift(t.fromCity),n.length>3&&(n=n.slice(0,3)),i.cwx.setStorage({key:"BUS_HISTORY_FROM",data:n}))}if(t.toCity){var a=i.cwx.getStorageSync("BUS_HISTORY_TO")||[];O(t.toCity,a)||(a.unshift(t.toCity),a.length>3&&(a=a.slice(0,3)),i.cwx.setStorage({key:"BUS_HISTORY_TO",data:a}))}}}exports.default={getFromCityList:S,getToCityList:w,searchCity:function(t,e){},showFromCityPage:function(t){var e=t.page,r=t.params,n=t.callback;wx.j("rB0"),E({mode:"from",page:e,params:r,selectedCallback:n})},showToCityPage:function(t){var e=t.page,r=t.params,n=t.callback;wx.j("lR0"),E({mode:"to",page:e,params:r,selectedCallback:n})},saveSInfo:N,saveHistoryList:function(t,e){wx.j("o8q");var r=t.BUS_HISTORY_LIST_KEY||p,n=i.cwx.getStorageSync(r)||[],a=-1;n.forEach((function(e,r){wx.j("0nJ"),e.fromCity==t.fromCity&&e.toCity==t.toCity&&(a=r)})),a>=0&&(console.log(a),n.splice(a,1)),n.unshift(t),n.length>5&&(n=n.slice(0,5)),i.cwx.setStorage({key:r,data:n}),e(n)},locateCity:I};
},{isPage:false,isComponent:false,currentFile:'pages/bus/common/CityListDataUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/common/debounce.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/typeof");function n(){return wx.j("Mkw"),(new Date).getTime()}function r(n){wx.j("xrG");var r=t(n);return null!=n&&("object"==r||"function"==r)}function i(t){if(wx.j("lD1"),"number"==typeof t)return t;if(r(t)){var n="function"==typeof t.valueOf?t.valueOf():t;t=r(n)?n+"":n}return"string"==typeof t?+t:NAN}var e=Math.max,u=Math.min;module.exports=function(t,o,f){wx.j("gRp");var a,c,v,x,w,j,l=0,d=!1,m=!1,s=!0;if("function"!=typeof t)throw new TypeError("Expected a function");function p(n){wx.j("Qus");var r=a,i=c;return a=c=void 0,l=n,x=t.apply(i,r)}function T(t){return wx.j("zUB"),l=t,w=setTimeout(y,o),d?p(t):x}function h(t){wx.j("dNs");var n=t-j;return void 0===j||n>=o||n<0||m&&t-l>=v}function y(){wx.j("o3Y");var t=n();if(h(t))return b(t);w=setTimeout(y,function(t){wx.j("eqT");var n=o-(t-j);return m?u(n,v-(t-l)):n}(t))}function b(t){return wx.j("xjX"),w=void 0,s&&a?p(t):(a=c=void 0,x)}function g(){wx.j("bij");var t=n(),r=h(t);if(a=arguments,c=this,j=t,r){if(void 0===w)return T(j);if(m)return w=setTimeout(y,o),p(j)}return void 0===w&&(w=setTimeout(y,o)),x}return o=i(o)||0,r(f)&&(d=!!f.leading,v=(m="maxWait"in f)?e(i(f.maxWait)||0,o):v,s="trailing"in f?!!f.trailing:s),g.cancel=function(){wx.j("hI0"),void 0!==w&&clearTimeout(w),l=0,a=j=c=w=void 0},g.flush=function(){return wx.j("EGb"),void 0===w?x:b(n())},g};
},{isPage:false,isComponent:false,currentFile:'pages/bus/common/debounce.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/common/extend.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../@babel/runtime/helpers/typeof"),n=require("./index"),a=e(require("./mixin.js")),o=["load","ready","show","hide","unload"],i=o.map((function(e){return"on".concat(e.replace(/\w/,(function(e){return e.toUpperCase()})))})),s=function(e){return"function"==typeof e},r=function(e){return Array.prototype.slice.call(e)},c=wx.getSystemInfoSync();var u=function(e){for(var t in wx.j("lCB"),a.default)Object.hasOwnProperty.call(e,t)||(e[t]=a.default[t]);o.forEach((function(t,n){wx.j("41N");var a=i[n];e[a]||(e[a]=function(e){})})),function(e){wx.j("Kwb");var t=function(){wx.j("beD"),n.EventManager.emit.apply(n.EventManager,arguments),this.EventManager&&this.EventManager.$emit.apply(this.EventManager,arguments)};Object.keys(e).forEach((function(a){wx.j("VHJ");var c=e[a];if(!n.originCPage.__isComponent&&s(e[a]))if(i.indexOf(a)>-1){var u=o[i.indexOf(a)];e[a]=function(e){return wx.j("9VW"),t.call(this,"page.".concat(u),{page:this,params:e}),c.call(this,e)}}else e[a]=function(e){if(wx.j("oKs"),1===arguments.length){var n=arguments[0];n&&n.currentTarget&&t.call(this,n.type,{page:this,bind:a,event:n})}this.$emit&&this.$emit("page.".concat(a),{page:this,bind:a,arguments:arguments});var o=c.apply(this,r(arguments));if(1===arguments.length){var i=arguments[0];i&&i&&i.currentTarget&&t.call(this,"after."+i.type,{page:this,bind:a,event:i})}return this.$emit&&this.$emit("page.after.".concat(a),{page:this,bind:a,arguments:arguments}),o}})),Object.keys(n.EventManager).forEach((function(t){wx.j("kQN"),s(n.EventManager[t])&&(e["$"+t]=function(){wx.j("psQ"),this.EventManager&&this.EventManager["$"+t].apply(this.EventManager,arguments)})}))}(e),e.checkPerformance=!0,e.autoExpose=2,e.exposeThreshold=.5,e.exposeDuration=2e3,(0,n.originCPage)(e||{})};function l(e){wx.j("UO7");var t=this.__cpage;return function(a){wx.j("HIO"),t.__ubt_isEvent(arguments)&&t.__ubt_logTap(a,e.name);var o,i=Array.prototype.slice.call(arguments,0);if(e)try{o=e.apply(this,i)}catch(e){try{"string"==typeof e&&(e=new Error(e));var s={message:e&&e.message,file:0,category:"inner-error",framework:"normal",time:0,line:0,column:0,stack:e&&e.stack&&e.stack.split("\n"),repeat:1};t.__ubt_instance.send("error",s)}catch(e){}if(!n.cwx.util.isDevice())throw e;setTimeout((function(){throw wx.j("U8m"),e}),0)}return o}}function g(e,t){wx.j("AiG"),function(e,t){if(wx.j("nn8"),"2017081708237081"==n.__global.appId)return void(t&&t({can:!0}));wx.getSetting({withSubscriptions:!0,success:function(a){wx.j("oPx");var o=a.subscriptionsSetting;if(o){var i=!o.mainSwitch;if(a.subscriptionsSetting&&a.subscriptionsSetting.itemSettings){var s=!1,r=!0,c=!1;e.forEach((function(e){wx.j("1Aw"),"accept"===a.subscriptionsSetting.itemSettings[e]?c=!0:("reject"===a.subscriptionsSetting.itemSettings[e]||"ban"===a.subscriptionsSetting.itemSettings[e])&&(s=!0,r=!1),a.subscriptionsSetting.itemSettings[e]||(r=!1)})),i?(n.cwx.showModal({title:"提示",content:"检测到没有开启订阅消息的权限，是否去开启",success:function(e){wx.j("27a"),e.confirm&&wx.openSetting({success:function(e){wx.j("OrD"),console.log("设置权限完成")}})}}),t({can:!1})):r?(n.cwx.showModal({title:"提示",content:"已为您保持上次选择"}),t({can:!0,allAlwaysCheck:r})):s?(n.cwx.showModal({title:"提示",content:"检测到部分订阅消息的权限被禁用了，是否去开启",success:function(e){wx.j("2PM"),e.confirm&&wx.openSetting({success:function(e){wx.j("BCf"),console.log("设置权限完成")}})}}),t({can:!0,allAlwaysCheck:r,haveReject:s})):t({can:!0,allAlwaysCheck:r,haveReject:s,hasAlwaysCheck:c})}else i&&n.cwx.showModal({title:"提示",content:"检测到没有开启订阅消息的权限，是否去开启",success:function(e){wx.j("h74"),e.confirm&&wx.openSetting({success:function(e){wx.j("Ch5"),console.log("设置权限完成")}})}}),t({can:!i})}else n.cwx.showModal({title:"提示",content:"检测到没有开启订阅消息的权限，是否去开启",success:function(e){wx.j("t0k"),e.confirm&&wx.openSetting({success:function(e){wx.j("VdT"),console.log("设置权限完成")}})}}),t({can:!1})}})}(e,(function(a){var o=a.can;a.hasAlwaysCheck,a.allAlwaysCheck,a.haveReject;wx.j("Zqm"),o?n.cwx.mkt&&n.cwx.mkt.subscribeMsg&&n.cwx.mkt.subscribeMsg(e,(function(e){wx.j("HdM"),e.templateSubscribeStateInfos&&Array.isArray(e.templateSubscribeStateInfos)||e.subscribedEntityIds&&Array.isArray(e.subscribedEntityIds)?(n.cwx.showToast({title:"订阅成功",icon:"none",duration:2e3,mask:!1}),t&&t(!0)):t&&t(!1)}),(function(e){wx.j("aL9"),console.log("网络异常，请重试！"),t&&t(!1)})):t&&t(!1)}))}function f(e){wx.j("Dsk"),n.cwx.subscribeMsgTemplateIds=e}n.EventManager.on("page.load",(function(e){wx.j("Rih");var t=e.page;if(t){var a=(0,n.createEventManager)(t,!1);t.EventManager=a,t.UBT_eventWrapper=l.bind(t);var o=n.Utils.getUtmSource(e.params),i=!!e.params.bShow||o.indexOf("ctripwx")>=0;n.Utils.saveUtmSource(o),Object.defineProperty(t,"pageId",{get:function(){return wx.j("e75"),this.__pageId||(this.__pageId=n.BusRouter.pageId(this,i)),this.__pageId},set:function(e){wx.j("ulH"),this.__pageId=e,this.__cpage&&(this.__cpage.pageId=e)},enumerable:!0}),t.__cpage&&(t.__cpage.pageId=t.pageId),t.beforeOnLoad&&t.beforeOnLoad(e.params);var s=Object.hasOwnProperty.call(e.params,"showSlogan")?e.params.showSlogan:n.BusConfig.showSlogan||0,r=c.screenHeight/c.screenWidth*750,u=t.data.navbarData||{};u.navigationBarColor||(u.navigationBarColor=n.BusConfig.colorConfig.mainBackColor);var g="android"!==c.platform&&c.statusBarHeight>25;t&&t.setData({showSlogan:0!=s,reportSubmit:n.BusConfig.report_submit,isIPhoneX:g,utmSource:o,isPromotion:i,systemInfo:c,rScreenHeight:r,colorConfig:n.BusConfig.colorConfig,navbarData:u,classConfig:n.BusConfig.classConfig},(function(){wx.j("s9D"),"[object Object]"===Object.prototype.toString.call(t.customStyle)||(t.customStyle={}),t.customStyle.autoStyle&&wx.setNavigationBarColor({frontColor:t.customStyle.frontColor||t.data.colorConfig.titleColor||"#000000",backgroundColor:t.customStyle.backgroundColor||t.data.colorConfig.headerBgColor||t.data.colorConfig.mainBackColor||"#ffffff"})})),t.autoJump(e.params),n.cwx.Observer&&n.cwx.Observer.addObserverForKeyOnly&&n.cwx.Observer.addObserverForKeyOnly("__bus_cwebmesssage__",(function(e){if(wx.j("oFO"),console.log("==========webview observer=========",e),"message"===e.type){for(var t=e.options.detail.data,n=t.length,a=null,o=0;o<n;o++){var i=t[o];a||"oncouponmessage"!==i.type.toLowerCase()||(i.couponNotices&&i.couponNotices.length>0?a=i.couponNotices:i.couponNotice&&(a=[i.couponNotice]))}a&&f(a)}}))}})),n.EventManager.on("after.tap",(function(e){wx.j("LP4"),n.cwx.subscribeMsgTemplateIds&&g(n.cwx.subscribeMsgTemplateIds,(function(e){wx.j("9LM"),n.cwx.subscribeMsgTemplateIds=null}))}));u.extend=function(e,t){for(var n in wx.j("Rqa"),t)e[n]=t[n]},u.EventManager=n.EventManager,u.saveTemplateMessage=f,u.wxSubscribeMsg=function(e){wx.j("gfn");var a=n.cwx.getCurrentPage(),o=a&&(a.pageid||a.pageId)||"";return new Promise((function(i){wx.j("T8K");var s={success:function(e){wx.j("vzP"),console.log("success",e),a&&a.ubtTrace&&a.ubtTrace(129292,{actionCode:"wx.requestSubscribeMessage-success",openid:n.cwx.cwx_mkt.openid,clientid:n.cwx.clientId,pageid:o,data:JSON.stringify(e)}),i(e)},fail:function(e){wx.j("nJT"),console.log("fail",e),a&&a.ubtTrace&&a.ubtTrace(129293,{actionCode:"wx.requestSubscribeMessage-fail",openid:n.cwx.cwx_mkt.openid,clientid:n.cwx.clientId,pageid:o,data:JSON.stringify(e)}),i(e)}};"object"===("undefined"==typeof my?"undefined":t(my))?s.entityIds=e:s.tmplIds=e,wx.requestSubscribeMessage(s)}))},u.subscribeTemplateMessage=g;exports.default=u;
},{isPage:false,isComponent:false,currentFile:'pages/bus/common/extend.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/common/getInsuranceClause.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bus";if(wx.j("TiZ"),"ship"===t)return{insuranceNotice:{title:"投保须知",key:"insuranceNotice",url:e.descUrl},disclaimer:{title:"免责说明",key:"disclaimer",url:"https://pages.c-ctrip.com/bus-resource/SHIP_insurance/insuranceclause/%E5%85%8D%E8%B4%A3%E8%AF%B4%E6%98%8E.html"},insurancePolicy:{title:"保险条款",key:"insurancePolicy",url:"https://pages.c-ctrip.com/bus-resource/SHIP_insurance/insuranceclause/%E4%BF%9D%E9%99%A9%E6%9D%A1%E6%AC%BE.html"},insuranrantAgreeNote:{title:"被保险人同意声明",key:"insuranrantAgreeNote",url:"https://pages.c-ctrip.com/bus-resource/SHIP_insurance/Customer-notification/%E8%A2%AB%E4%BF%9D%E9%99%A9%E4%BA%BA%E5%90%8C%E6%84%8F%E5%A3%B0%E6%98%8E.pdf"},privacyPolicy:{title:"个人信息保护政策",key:"privacyPolicy",url:"https://pages.c-ctrip.com/bus-resource/SHIP_insurance/Customer-notification/%E9%9A%90%E7%A7%81%E6%94%BF%E7%AD%96.pdf"},userNotification:{title:"客户告知书",url:"https://pages.c-ctrip.com/bus-resource/SHIP_insurance/Customer-notification/%E5%AE%A2%E6%88%B7%E5%91%8A%E7%9F%A5%E4%B9%A6.pdf",key:"userNotification"}};var i=e.title,s=i.indexOf("基础")>-1;return{insuranceNotice:{title:"投保须知",key:"insuranceNotice",url:e.descUrl},disclaimer:{title:"免责说明",key:"disclaimer",url:s?"https://pages.c-ctrip.com/bus-images/busapp/%E6%B3%B0%E5%BA%B7.html":"https://pages.c-ctrip.com/bus-images/busapp/%E5%85%8D%E8%B4%A3%E8%AF%B4%E6%98%8E.html"},insurancePolicy:{title:"保险条款",key:"insurancePolicy",url:s?"https://pages.c-ctrip.com/bus-images/busapp/%E6%B3%B0%E5%BA%B7%E6%9D%A1%E6%AC%BE.html":"https://pages.c-ctrip.com/bus-images/busapp/%E4%BC%97%E5%AE%89%E4%BF%9D%E9%99%A9%E6%9D%A1%E6%AC%BE.html"},insuranrantAgreeNote:{title:"被保险人同意声明",key:"insuranrantAgreeNote",url:"https://pages.c-ctrip.com/bus-images/busapp/%E8%A2%AB%E4%BF%9D%E9%99%A9%E4%BA%BA%E5%90%8C%E6%84%8F%E5%A3%B0%E6%98%8E.html"},privacyPolicy:{title:"个人信息保护政策",key:"privacyPolicy",url:"https://pages.c-ctrip.com/bus-images/busapp/%E9%9A%90%E7%A7%81%E6%94%BF%E7%AD%96.html"},userNotification:{title:"客户告知书",url:"https://pages.c-ctrip.com/bus-images/busapp/%E5%AE%A2%E6%88%B7%E5%91%8A%E7%9F%A5%E4%B9%A6.pdf",key:"userNotification"}}};
},{isPage:false,isComponent:false,currentFile:'pages/bus/common/getInsuranceClause.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/common/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../@babel/runtime/helpers/defineProperty"),n=require("../commons/index"),t=(wx.j("R4A"),Object.create({},(r(e={_:{get:function(){return wx.j("zZF"),n._},enumerable:!0},__global:{get:function(){return wx.j("ORi"),n.__global},enumerable:!0},cwx:{get:function(){return wx.j("z1V"),n.cwx},enumerable:!0},originCPage:{get:function(){return wx.j("XG2"),n.originCPage},enumerable:!0},CPage:{get:function(){return wx.j("JSS"),require("./extend.js").default},enumerable:!0},Pservice:{get:function(){return wx.j("JW8"),n.Pservice},enumerable:!0,configurable:!0},BusRouter:{get:function(){return wx.j("DPO"),n.BusRouter},enumerable:!0},BusDetail:{get:function(){return wx.j("ZSz"),n.BusDetail},enumerable:!0},URLUtil:{get:function(){return wx.j("HqR"),n.URLUtil},enumerable:!0},Utils:{get:function(){return wx.j("rk9"),n.Utils},enumerable:!0},cDate:{get:function(){return wx.j("Qcg"),n.cDate},enumerable:!0},orderUtils:{get:function(){return wx.j("Mzw"),n.orderUtils},enumerable:!0},BusConfig:{get:function(){return wx.j("goW"),n.BusConfig},enumerable:!0},terminalBooking:{get:function(){return wx.j("TW8"),require("./terminalBooking.js").default},enumerable:!0},showCustomNaviBar:{get:function(){return wx.j("li9"),n.showCustomNaviBar},enumerable:!0},BusShared:{get:function(){return wx.j("Kwv"),n.BusShared},enumerable:!0,configurable:!0},PageConfig:{get:function(){return wx.j("pG3"),n.PageConfig},enumerable:!0},ubt:{get:function(){return wx.j("qL7"),n.ubt},enumerable:!0},Storage:{get:function(){return wx.j("1W5"),n.Storage},enumerable:!0},PromiseBuilder:{get:function(){return wx.j("OQZ"),n.PromiseBuilder},enumerable:!0},TaskScheduler:{get:function(){return wx.j("Ftt"),n.TaskScheduler},enumerable:!0},Scheduler:{get:function(){return wx.j("GcL"),n.Scheduler},enumerable:!0},createEventManager:{get:function(){return wx.j("zb0"),n.createEventManager},enumerable:!0},EventManager:{get:function(){return wx.j("QWj"),n.EventManager},enumerable:!0},CityListDataUtils:{get:function(){return wx.j("HaK"),require("./CityListDataUtils").default},enumerable:!0,configurable:!0}},"ubt",{get:function(){return wx.j("UPl"),n.ubt},enumerable:!0}),r(e,"traceStep",{get:function(){return wx.j("JWH"),n.traceStep},enumerable:!0}),e)));module.exports=t;
},{isPage:false,isComponent:false,currentFile:'pages/bus/common/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/common/mixin.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("./index"),e=null,o={onShareAppMessage:function(){var e=t.Utils.share.getParam({});return Object.assign({},e)},isLogin:function(e){return wx.j("jSj"),new Promise((function(o,i){wx.j("Cwo"),e?t.cwx.user.checkLoginStatusFromServer((function(t){wx.j("uVk"),o({isLogin:t})})):o({isLogin:t.cwx.user.isLogin()})}))},setNavigationBarTitle:function(t){var e=this,o=t.title;wx.j("UG8"),setTimeout((function(){wx.j("TXZ"),e.didUnload||wx.setNavigationBarTitle({title:o||"",success:function(){wx.j("bEX"),e.setData({"navbarData.title":o||""})}})}),0)},autoJump:function(e){wx.j("knB");var o=e.navigateTo,i=e.redirectTo,n=e.reLaunch,a=o||i||n;(a=decodeURIComponent(a))&&(o?this.navigateTo({url:a}):i?this.redirectTo({url:a}):n&&t.cwx.reLaunch({url:a}))},showMsg:function(e,o){var i=this;wx.j("HQM");var n=e,a="提示";"string"==typeof e?n=e:(n=e.message,a=e.title||"提示"),t.cwx.showModal({title:a,content:n,showCancel:!1,success:function(t){wx.j("o20"),o&&o.call(i)}})},empty:function(t){wx.j("XTM"),t.stopPropagation&&t.stopPropagation(),t.preventDefault&&t.preventDefault()},showToast:function(e,o){var i=this;wx.j("F7P");var n="成功",a="success",s=2e3;"string"==typeof e?n=e:(n=e.message||"成功",a=e.icon||"success",s=e.duration||2e3),t.cwx.showToast({title:n,icon:a,duration:s,mask:!1,complete:function(){wx.j("nOZ"),o&&o.call(i)}})},showLoading:function(o){var i=this;wx.j("KX9");try{t.cwx.showLoading({title:o||"加载中",mask:!0})}catch(e){t.cwx.showToast({title:o||"加载中",icon:"loading",duration:1e4,mask:!0})}clearTimeout(e),e=setTimeout((function(){wx.j("lnx"),i.hideLoading(!0)}),1e4)},hideLoading:function(t,o){wx.j("kGJ"),t&&this.setData&&this.setData({isTimeout:!0}),clearTimeout(e),Promise.resolve(wx.hideLoading()).catch((function(t){wx.j("lvB"),console.log(t),wx.hideToast()})),o&&o.call(this,t)},onUnload:function(){this.didUnload=!0},onHide:function(){this.hideLoading()},reportSubmitFromID:function(e){wx.j("Tbh");var o=e&&e.detail&&e.detail.formId;o&&t.cwx.mkt&&t.cwx.mkt.saveUserFormID&&t.cwx.mkt.saveUserFormID(o)}};exports.default=o;
},{isPage:false,isComponent:false,currentFile:'pages/bus/common/mixin.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/common/template/CustomModal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../@babel/runtime/helpers/classCallCheck"),e=require("../../../../@babel/runtime/helpers/createClass"),o=function(t){return"function"==typeof t};exports.default=function(){function i(t){a(this,i),wx.j("21y"),this.page=t,this.page.hiddenCustomModal=t.UBT_eventWrapper(this.hiddenCustomModal),this.page.showCustomModal=t.UBT_eventWrapper(this.showCustomModal),this.page.onCustomModalButton=t.UBT_eventWrapper(this.onCustomModalButton),this.page.onCustomModalInput=t.UBT_eventWrapper(this.onCustomModalInput),this.page.onCustomModalOther=t.UBT_eventWrapper(this.onCustomModalOther)}return e(i,[{key:"data",get:function(){return wx.j("BO0"),this.page&&this.page.data}},{key:"setData",value:function(){return wx.j("BFl"),this.page&&this.page.setData.apply(this.page,arguments)}},{key:"showCustomModal",value:function(a){var e=this;wx.j("v2D");var o=a.buttons||[];0==o.length&&o.push({buttonTitle:"确定",buttonColor:"#0086F6",buttonTextColor:"#ffffff"});var i=t(t({},a),{},{buttons:o,visible:!0,inHidden:!1});setTimeout((function(){wx.j("VQe"),e.setData({customModalData:i})}),100)}},{key:"hiddenCustomModal",value:function(t){var a=this;wx.j("ezL"),this.setData({inHidden:!0}),this.setData({"customModalData.inHidden":!0}),t&&o(t)&&t(),setTimeout((function(){wx.j("Rxr"),a.setData({visible:!1}),a.setData({"customModalData.visible":!1})}),10)}},{key:"onCustomModalEmpty",value:function(t){}},{key:"onCustomModalInput",value:function(t){wx.j("X7D");var a=t.currentTarget.dataset.index,e=this.data.customModalData.inputs[a]||{};e.action&&(o(e.action)?e.action.apply(this,arguments):this[e.action].apply(this,arguments));var i="customModalData.inputs[".concat(a,"].value"),s={};s[i]=t.detail.value,this.setData(s)}},{key:"onCustomModalOther",value:function(t){wx.j("TTc");var a=t.currentTarget.dataset.index,e=this.data.customModalData.others[a]||{};if(e.action){(o(e.action)?e.action.apply(this,arguments):this[e.action].apply(this,arguments))&&this.hiddenCustomModal()}else e.needHidden&&this.hiddenCustomModal()}},{key:"onCustomModalButton",value:function(t){var a=arguments,e=this;wx.j("kPi");var i=t.currentTarget.dataset.index,s=this.data.customModalData.buttons[i]||{};if(s.actionBeforeHidden)if(s.action){(o(s.action)?s.action.apply(this,arguments):this[s.action].apply(this,arguments))&&this.hiddenCustomModal()}else this.hiddenCustomModal();else this.hiddenCustomModal((function(){wx.j("316"),s.action&&(o(s.action)?s.action.apply(e,a):e[s.action].apply(e,a))}))}}]),i}();
},{isPage:false,isComponent:false,currentFile:'pages/bus/common/template/CustomModal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/common/template/Debug.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../@babel/runtime/helpers/createClass"),i=require("../../index.js"),o=function(){function o(t){e(this,o),wx.j("qBW"),this.page=t,this.page.debugIconMove=this.debugIconMove.bind(this),this.page.debugIconClicked=this.debugIconClicked.bind(this)}return t(o,[{key:"data",get:function(){return wx.j("S7L"),this.page&&this.page.data||{}}},{key:"debugIconMove",value:function(e){wx.j("egx"),console.log(e)}},{key:"debugIconClicked",value:function(e){wx.j("nb9"),console.log(e),i.BusRouter.navigateTo("router",{isDebug:!0})}}]),o}();o.prototype.setData=function(){wx.j("EXg"),this.page&&this.page.setData.apply(this.page,arguments)};exports.default=o;
},{isPage:false,isComponent:false,currentFile:'pages/bus/common/template/Debug.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/common/template/Modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../@babel/runtime/helpers/createClass"),a=function(){function a(t){e(this,a),wx.j("Ejv"),this.page=t,this.page.showModal=this.showModal.bind(this),this.page.hiddenModal=this.hiddenModal.bind(this)}return t(a,[{key:"data",get:function(){return wx.j("xfK"),this.page&&this.page.data}},{key:"showModal",value:function(e){wx.j("44v"),this.setData({didShowModal:!0,modalData:e})}},{key:"hiddenModal",value:function(){wx.j("XSr"),this.setData({didShowModal:!1})}}]),a}();a.prototype.setData=function(e){wx.j("BoS"),this.page&&this.page.setData.apply(this.page,arguments)};exports.default=a;
},{isPage:false,isComponent:false,currentFile:'pages/bus/common/template/Modal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/common/template/passengerModel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Objectentries"),require("../../../../@babel/runtime/helpers/Objectentries"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.CommonPassengerList=void 0,exports.GetPassengerList=C,exports.ObserverPassengerDataChange=y,exports.UpdatePassenger=exports.PassengerUtil=exports.PassengerData=void 0,exports.addUserSelf=u,exports.default=exports.cardTypesName=exports.cardTypes=void 0,exports.getPassengerInfo=v,exports.getPassengersFromStore=d,exports.resetChoosen=x,exports.savePassengersToStore=o;var e=require("../../../../@babel/runtime/helpers/typeof"),a=require("../../../../@babel/runtime/helpers/objectSpread2");require("../../../../@babel/runtime/helpers/Objectentries");var r=require("../../../../@babel/runtime/helpers/slicedToArray"),s=require("../../index.js"),n=exports.cardTypes={1:"身份证",2:"护照",7:"回乡证",8:"台胞证",4:"军官证"},t=exports.cardTypesName={"身份证":1,"护照":2,"回乡证":7,"台胞证":8,"军官证":4},i=function(e,a,r){wx.j("9wi");var s,n=[];return s={Key:"BizType",Value:"BUS"},n.push(s),s={Key:"BookingType",Value:"B"},n.push(s),n.push({Key:"CipherDataType",Value:"1"}),n.push({Key:"ResultDataType",Value:"1"}),{ParameterList:n}};function c(e,a){return wx.j("uLZ"),function(r,n,t,i){wx.j("NRz"),s.Pservice.soaFetch(e,r||a,n,t,i)}}function o(e,a){wx.j("inR"),s.cwx.setStorage({key:"BUS_SELECT_PASSENGETS",data:e}),a&&a()}function d(){return wx.j("UrU"),s.cwx.getStorageSync("BUS_SELECT_PASSENGETS")||[]}var p=exports.PassengerUtil={checkDeletable:function(e,a){wx.j("DmU");var r,n,t=a;if(1==e.isChild||1==e.isTakeChild)return!0;var i=[],c=[],o=[];return s._.each(t,(function(e){wx.j("jEJ"),"A"!=e.passengerType&&"A"!=e.PassengerType||c.push(e),"X"!=e.passengerType&&"X"!=e.PassengerType||i.push(e),"C"!=e.passengerType&&"C"!=e.PassengerType||o.push(e)})),r=o.length>0||i.length>0,n=(c=c.filter((function(a){wx.j("msr");var r=e.PassengerID||e.id;return r?r!=(a.PassengerID||a.id):a.cname&&a.cname!=e.cname&&a.idcard.CardNo!=e.idcard.CardNo}))).length>0,!r||n},isIdCard:function(e){wx.j("z0W");var a=e.toLowerCase().match(/\w/g);if(e.match(/^\d{17}[\dx]$/i)){for(var r=0,s=[7,9,10,5,8,4,2,1,6,3,7,9,10,5,8,4,2],n=0;n<17;n++)r+=parseInt(a[n],10)*s[n];return"10x98765432".charAt(r%11)==a[17]&&!!e.replace(/^\d{6}(\d{4})(\d{2})(\d{2}).+$/,"$1-$2-$3")}return!!e.match(/^\d{15}$/)&&!!e.replace(/^\d{6}(\d{2})(\d{2})(\d{2}).+$/,"19$1-$2-$3")},isChildPas:function(e){wx.j("XKm");var a=!1;try{(+new Date-+new Date(e))/864e5<5840&&(a=!0)}catch(e){}return a},handleMemPas:function(e,a){wx.j("3rX");var r=[];return s._.each(e,(function(e){wx.j("EaK");var t=e,i=e.CommonPassengerCard,c=a.supportPassengerTypes,o=[];s._.each(i,(function(e){wx.j("Dtf"),"1"===e.CardType?e.no=(e.CardNo||"").replace(/^(\d{4})(.{11})(\w{3})/g,(function(){wx.j("uxO");var e=arguments;return"".concat(e[1]).concat(e[2].replace(/./g,"*")).concat(e[3])})):"2"===e.CardType?e.no=(e.CardNo||"").replace(/^(\w{1})(.*)/g,(function(){wx.j("4t4");var e=arguments;return"".concat(e[1]).concat(e[2].replace(/./g,"*"))})):e.no=e.CardNo||"",e.text=n[e.CardType],e.type=e.CardType,c.indexOf(e.text)>=0&&e.CardNo&&n[e.CardType]&&o.push(e)})),i=o,i=s._.sortBy(i,"CardType"),t.CommonPassengerCard=i,t.idcards=i;var d=i[0]||{};if(t.idcard=d,(!t.PassengerType||"A"!=t.PassengerType&&"C"!=t.PassengerType&&"X"!=t.PassengerType)&&(t.PassengerType="A"),t.isChild="C"==t.PassengerType?1:0,t.isTakeChild="X"==t.PassengerType?1:0,t.birth=t.Birthday,t.id=t.PassengerID,t.ptypeText=t.isTakeChild?" 携童票 ":t.isChild?" 儿童票 ":" 成人票 ",t.cname=t.CNName,t.EName=t.ENFirstName+" "+t.ENLastName,t.name=2==t.idcard.type?t.EName||t.cname:t.cname||t.EName,e.EXT){var p=JSON.parse(e.EXT);t.isSelf=1==p.IsSelf}r.push(t)})),r},sortMemPas:function(e){wx.j("1Br");var a=e.filter((function(e){return wx.j("zmo"),e.idcard.text&&e.idcard.CardNo})),r=a.filter((function(e){return wx.j("Asz"),e.isSelf})),s=a.filter((function(e){return wx.j("8rF"),!e.isSelf})),n=e.filter((function(e){return wx.j("EsS"),!(e.idcard.text||e.idcard.CardNo)}));return{passengerList:[].concat(r).concat(s).concat(n),hasSelf:r.length>0}},checkAddable:function(e){return wx.j("SRZ"),s._.find(e,(function(e){return!e.isChild}))}},l=exports.UpdatePassenger=function(e,a,r,s){wx.j("ToC");var n=e.passenger,t=(n.cipherData,e.isNew,"");(n.pasID||n.PassengerID)&&(t+=n.pasID||n.PassengerID);var i={birthday:n.birth,cnName:n.cname,enFirstName:n.firstname||"",enLastName:n.lastname||"",id:t,passengerType:n.isTakeChild?"X":n.isChild?"C":"A"},o=n.idcard.CardNo;i.cards=[];var d={cardType:"".concat(n.idcard.type),cardNo:o||"",cardTimeLimit:""};i.cards.push(d);var p={data:i,type:0,confirmedChild:e.confirmedChild,version:0};c("/restapi/soa2/14338/savePassenger.json")(p,(function(e){wx.j("cLn"),1===(e=e||{}).code?a&&a.call(s||self,e):r&&r.call(s||self,e||"更新乘客信息失败")}),(function(e){wx.j("Hia"),r&&r.call(s||self,e||"更新乘客信息失败")}))};function u(e){var a=e.name,r=(e.cardType,e.idnocipher);wx.j("D26");var s={takeChild:0,isChild:0,PassengerID:0,cipherData:"1",isSelf:!0,cname:a,idcard:{type:1,text:"身份证",no:r},idcards:[]};return new Promise((function(e,a){wx.j("rgk"),l({passenger:s,isNew:!0},(function(a){wx.j("H7a"),e(a)}),(function(e){wx.j("Cs9"),a(e)}))}))}var h=exports.CommonPassengerList=function(e,a,s,n){wx.j("UZO"),c("/restapi/soa2/14606/GetCommonPassenger.json",i())(void 0,(function(t){if(wx.j("1eE"),t.commonPassengers){var i=t.commonPassengers.map((function(e){wx.j("YNX");for(var a={},s=function(){var s=r(t[n],2),i=s[0],c=s[1],o=i[0].toUpperCase()+i.substr(1);a[o]=c;var d=[],p=e.commonPassengerCardList;p&&p.length&&p.forEach((function(e){wx.j("C8z");for(var a={},s=0,n=Object.entries(e);s<n.length;s++){var t=r(n[s],2),i=t[0],c=t[1];a[i[0].toUpperCase()+i.substr(1)]=c}d.push(a)})),a.CommonPassengerCard=d},n=0,t=Object.entries(e);n<t.length;n++)s();return a})),c=p.handleMemPas(i,n),o=p.sortMemPas(c),d=o.passengerList,l=o.hasSelf;e.call(s||this,{passengerList:d,hasSelf:l})}else a.call(s||this,{code:-1,message:"no data"})}),(function(e){wx.j("jPV"),a.call(s||this,e)}),this)};function g(e,a){return wx.j("o80"),a[""+e]&&a[""+e].idcard&&a[""+e].idcard.text&&a[""+e].idcard.CardNo}function f(e){wx.j("txH");var a={};return e.forEach((function(e){wx.j("d31"),a[""+e.PassengerID]=e})),a}var m=function(e,a){wx.j("AYb");for(var r=e.length,s=[],n=0;n<r;n+=a)s.push(e.slice(n,n+a));return s};function x(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:4,n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:1;wx.j("PAn");var t=e.map((function(e){return""+e.id}));a.forEach((function(a){if(wx.j("YLW"),t.indexOf(a.id+"")>-1){var r=a.idcards.find((function(r){return wx.j("qxX"),r.CardNo==e[t.indexOf(a.id+"")].cardNum}));r&&(a.idcard=r),a.name=a.idcard&&2==a.idcard.type?a.EName||a.cname:a.cname||a.EName,a.chosen=!!r}else a.chosen=!1}));var i=m(a,r);if(i.length>0){var c=i[i.length-1];c.length<r?c.splice(c.length,0,{name:"mock"}):i.push([{name:"mock"}])}else i.push([{name:"mock"}]);var o=[];i.length<=n?o=i.slice():(o=s.cwx.util.copy(i.slice(0,n)))[n-1].splice(r-1,1,{name:"mock"});var d=null;e.forEach((function(e){wx.j("FTJ"),d||"A"!=e.passengerType||(d=e)}));var p=!1;return e.forEach((function(e){wx.j("o3o"),e.child&&(p=!0)})),{passengerMinSlice:o,passengerListSlice:i,passengerList:a,ticketPicker:d,isSelectChild:p}}function C(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1;return wx.j("eRE"),new Promise((function(a,r){wx.j("aXm"),h((function(e){wx.j("zpZ"),e&&a(e)}),(function(e){wx.j("AYM"),a({passengerList:[],passengerMinSlice:[],passengerListSlice:[],ticketPicker:null,isSelectChild:!1})}),this,{supportPassengerTypes:(null==e?void 0:e.supportPassengerIdentityTypes)||["身份证"]})})).then((function(e){var s=e.passengerList,n=e.hasSelf;wx.j("NXb");var t=d(),i=f(s);(t=t.filter((function(e){return wx.j("5K9"),g(e.id,i)}))).forEach((function(e,a){wx.j("7Gp");var r=i[""+e.id];t[a]=v(r)}));var c=x(t,s,4,r);return a({passList:t,hasSelf:n},c)}))}function v(e){wx.j("q8e");var a=e.idcard;return{birthDay:e.Birthday,type:e.ptypeText,passengerType:e.PassengerType,name:2==a.CardType?e.name:e.cname||e.name,id:e.PassengerID,cardName:a.text||"身份证",cardNum:a.CardNo||"",no:a.no||"",child:e.Child,eNLastName:e.ENLastName||"",eNFirstName:e.ENFirstName||"",cardType:a.CardType||"",countryCode:e.CountryCode||"",contactEmail:e.contactEmail||"",nationality:e.Nationality||"",cardTimelimit:a.CardTimelimit||"",idType:a.type||"",mobile:e.MobilePhone||""}}var j=exports.PassengerData=Object.create({setOptions:function(e){var a=e.rule,r=e.sliceLine;wx.j("KcY"),this.rule=a,this.sliceLine=r},data:{},update:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("xIr"),this.data=a({},e)},setNeedUpdate:function(){var e=this;wx.j("1NM"),C(this.rule,this.sliceLine).then((function(a){wx.j("kfM"),e.update(a),s.EventManager.emit("passengerDataChange",e)}))},ObserverPassengerDataChange:function(e){return wx.j("YLf"),y({rule:this.rule,sliceLine:this.sliceLine},e)},choosePassenger:function(a,r){if(wx.j("BqD"),"object"!==e(a)){for(var n=0;n<this.data.passengerList.length;n++)if(this.data.passengerList[n].id==a){a=this.data.passengerList[n];break}}else for(var t=0;t<this.data.passengerList.length;t++)if(this.data.passengerList[t].id==a.id){a=this.data.passengerList[t];break}var i=[],c=[],o=[],d=[];s._.each(this.data.passengerList,(function(e){wx.j("T4j"),e.chosen&&(i.push(e),"A"==e.PassengerType&&o.push(e),"X"==e.PassengerType&&c.push(e),"C"==e.PassengerType&&d.push(e))}));var l="";if(a.idcard&&a.idcard.text&&a.idcard.CardNo){var u=this.rule;a.chosen?p.checkDeletable(a,i)?"A"==a.PassengerType?o.length>c.length?a.chosen=!1:l="成人不能比携童数量少":a.chosen=!1:l="儿童不能单独出行，请先删除儿童。":a.isTakeChild?u.isSaleTakeChildTicket?c.length<u.supportTakeChildNumber?c.length<o.length?a.chosen=!0:l="携童数量不能超过成人":l="携童超过限定数量":l="该车次不支持免票携童":a.isChild&&!u.isSaleChildTicket?l="该车次不支持儿童票":a.isChild&&!p.checkAddable(i)?l="儿童不能单独出行，请先添加成人":i.length<u.maxSaleTicketNumber?a.chosen=!0:l="一个订单最多只能添加".concat(u.maxSaleTicketNumber,"名乘客，超过请分批购买"),s.EventManager.emit("passengerDataChange",this),l&&r&&r({errMessage:l,toEdit:!1})}else r&&r({errMessage:l,toEdit:!0})},resetChoosen:function(e){wx.j("TGA");var r=x(e,this.data&&this.data.passengerList||[],4,this.sliceLine);this.update(a({passList:e,hasSelf:this.data.hasSelf},r)),o(e),s.EventManager.emit("passengerDataChange",this)}},{});function y(e,a){e.rule,e.sliceLine;wx.j("rje");var r=function(e){wx.j("gZp"),a&&a(e)};return s.EventManager.on("passengerDataChange",r),function(){wx.j("GSj"),s.EventManager.off("passengerDataChange",r)}}exports.default={CommonPassengerList:h,GetPassengerList:C,PassengerData:j,ObserverPassengerDataChange:y,PassengerUtil:p,UpdatePassenger:l,addUserSelf:u,savePassengersToStore:o,getPassengersFromStore:d,resetChoosen:x,getPassengerInfo:v,cardTypes:n,cardTypesName:t};
},{isPage:false,isComponent:false,currentFile:'pages/bus/common/template/passengerModel.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/common/template/tipMask.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../@babel/runtime/helpers/createClass"),a=require("../../index.js"),s=function(){function s(t,i){var r=this;e(this,s),wx.j("d98"),this.page=t,this.page.hideTipMask=this.hideTipMask.bind(this);var n=a.Utils.getUtmSource(),c=a.cwx.scene;console.log("scene ----",c);var o=a.cwx.getStorageSync("BUS_MASK_TIP_DESK");"1023"==c&&n.indexOf("_desk")<0&&n.indexOf("ctripwx")>=0&&(a.Utils.saveUtmSource(n+"_desk"),this.setData({utmSource:n+"_desk"}));var p=wx.getSystemInfoSync().platform;n.indexOf("ctripwx")>=0&&(1011==c||1012==c||1013==c)&&"android"===p&&a.Pservice.homePrompt({utmsource:n,fromStationName:i||""}).then((function(e){wx.j("SXY");var t=o<2;r.setData({maskTip:t})})).catch((function(e){}))}return t(s,[{key:"data",get:function(){return wx.j("GBx"),this.page&&this.page.data},set:function(e){wx.j("cL4"),this.page&&this.page.setData.apply(this.page,arguments)}},{key:"hideTipMask",value:function(){wx.j("9Hs"),this.setData({maskTip:!1,didTip:!0},(function(){wx.j("tIF");var e=wx.getStorageSync("BUS_MASK_TIP_DESK"),t=parseInt(e||"0");a.cwx.setStorageSync("BUS_MASK_TIP_DESK",t+1),a.cwx.setStorageSync("BUS_MASK_TIP_CODE","1")}))}}]),s}();s.prototype.setData=function(e){wx.j("aIC"),this.page&&this.page.setData.apply(this.page,arguments)};exports.default=s;
},{isPage:false,isComponent:false,currentFile:'pages/bus/common/template/tipMask.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/common/terminalBooking.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("./index"),t=r.traceStep.stepTrace,o=r.traceStep.BUS_PAY_STEP,a=r.traceStep.point,i=function(e){wx.j("IOl"),t({step:o.beforeFetchData,apiName:"aiMiniAppUpdateOrderContent"}),r.Pservice.aiMiniAppUpdateOrderContent(e).then((function(e){wx.j("WRd"),t({step:o.afterFetchData,apiName:"aiMiniAppUpdateOrderContent"})})).catch((function(t){wx.j("i6x"),console.log(t),r.Pservice.aiMiniAppUpdateOrderContent(e).catch((function(e){return e}))}))},n=function(a,i,n){return wx.j("liy"),t({step:o.beforePay}),r.orderUtils.pay(e(e({},a),{},{isOfflinePay:!0}),i,n).then((function(r){return wx.j("4zc"),t({step:o.afterPay,payStatus:"success"}),e(e({},a),r)})).catch((function(r){throw wx.j("6iy"),t({step:o.afterPay,payStatus:"error"}),e(e({},a),r)}))},u=function(e,a,i){var n=e.orderNumber,u=e.productLine;wx.j("F2e"),t({step:o.beforeJump});var d=function(){wx.j("Bjx");var e=p(i),t="";t=a?e.sback:e.eback,r.BusRouter.redirectTo(t,{oid:n,bShow:!0},!0)};if("pointBus"==i)d();else if(2===u)r.BusRouter.redirectTo("/pages/ship/orderdetail/orderdetail?orderId="+n);else if(3===u)d();else{var c={oid:n,fromPage:a?"booking":""};r.BusRouter.redirectTo("orderdetail",c,!0,5)}},p=function(e){return wx.j("Hin"),"pointBus"==e?{islogin:1,from:"https://m.ctrip.com/webapp/tourbus/yueche/order?frompay=1",sback:"https://m.ctrip.com/webapp/tourbus/yueche/order",eback:"https://m.ctrip.com/webapp/tourbus/yueche/order?f=1",rback:""}:{islogin:1,from:"https://m.ctrip.com/webapp/bus/bus/orderdetail?frompay=1",sback:"https://m.ctrip.com/webapp/bus/bus/result",eback:"https://m.ctrip.com/webapp/bus/bus/result?f=1",rback:""}};function d(d,c){var s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",f=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{};wx.j("xpb");var b=parseInt(f.newapi||0),m=b?r.Pservice.offlineMiniAppSubOrderNew:r.Pservice.offlineMiniAppSubOrder,w=function(){wx.j("hZU");var i=r.cwx&&r.cwx.cwx_mkt&&r.cwx.cwx_mkt.openid;return t({step:o.beforeFetchData,apiName:b?"offlineMiniAppSubOrderNew":"offlineMiniAppSubOrder"}),a({pointName:"beforeAppSubOrder",result:1,ext:"携程下单前",orderNumber:c}),m(e(e({id:c,ordertype:s},f),{},{payParam:p(s),openid:i})).then((function(e){if(wx.j("XAw"),t({step:o.afterFetchData,apiName:b?"offlineMiniAppSubOrderNew":"offlineMiniAppSubOrder"}),b){if(e.data&&e.data.ctripOrderNumber)return a({pointName:"afterAppSubOrder",result:1,ext:"携程下单成功",orderNumber:e.data.ctripOrderNumber}),{orderNumber:e.data.ctripOrderNumber,productLine:e.data.productLine};throw e}if(e.OrderNumber)return a({pointName:"afterAppSubOrder",result:1,ext:"携程下单成功",orderNumber:e.OrderNumber}),{orderNumber:e.OrderNumber};throw{code:e.Code,message:e.Message,orderNumber:e.OrderNumber}})).catch((function(e){throw wx.j("SZA"),a({pointName:"afterAppSubOrder",result:0,ext:"携程下单失败",errMsg:JSON.stringify(e),orderNumber:e.orderNumber||e.OrderNumber||""}),{code:e.code||e.Code||-1001,message:e.message||e.Message||"支付失败",orderID:e.orderNumber||e.OrderNumber||"",data:e.data||{}}}))},O=function(e,t){return wx.j("L8a"),new Promise((function(o,a){wx.j("Ovm"),r.Pservice.aiMiniAppAddOrderInfo({Id:c}).then((function(n){if(wx.j("ZzO"),i({Id:c,BookingStatus:1}),r.cwx.user.isLogin()){i({Id:c,BookingStatus:2});addorder(JSON.parse(n.OrderInfo),!0).then((function(r){return function(r){wx.j("NZ4");var t={Id:c,OrderId:r.orderNumber,BookingStatus:4};i(t),e&&e(r),o(r)}(r.return)})).catch((function(e){return function(e){wx.j("1AO");var r={Id:c,BookingStatus:5,Msg:e.message||"下单失败"};i(r),t&&t(e),a(e)}(e)}))}else{var u={Id:c,BookingStatus:3,Msg:"登陆失败"};i(u),t&&t(u),a(u)}})).catch((function(e){wx.j("qQL"),t&&t(e),a(e)}))})).catch((function(e){if(wx.j("epv"),!t)throw e}))};return{start:O,pay:n,updateInfo:i,getPayParam:p,getOfflinePayParam:w,toOrder:u}}Object.setPrototypeOf(d,{pay:n,updateInfo:i,getPayParam:p,toOrder:u});exports.default=d;
},{isPage:false,isComponent:false,currentFile:'pages/bus/common/terminalBooking.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/BusDetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0,exports.discountNoticeBeforeBuy=g,exports.formatBusInfo=l,exports.getBookingActivity=m,exports.getBusDetail=d,exports.getPurseBalanceFee=f,exports.getXList=p,exports.packageDataPreFormat=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/defineProperty"),a=require("./productservice"),n=require("./utils/getBusTagName"),i=require("./utils/supportPassengerTypes"),r=require("../index"),o=["周日","周一","周二","周三","周四","周五","周六"],c=exports.packageDataPreFormat={isInurance:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("UlP");var t=(e.type||"").toLowerCase(),a=(e.extraMap.packageType||"").toLowerCase();return t.indexOf("insurance")>=0||a.indexOf("insurance")>=0},isFiveMin:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("rBw");var t=(e.extraMap.packageType||"").toLowerCase();return t.indexOf("fivemin")>=0||t.indexOf("superright")>=0},isEasyRefund:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("nLM");var t=(e.extraMap.packageType||"").toLowerCase();return t.indexOf("easyrefund")>=0},formatXList:function(e,t){wx.j("FXB");for(var a=t.rewardFee||0,n=(e||[]).filter((function(e){if(wx.j("OW0"),e.isX=!0,e.ticketUnitOriginalPrice=t.ticketUnitOriginalPrice,e.subTitleTag=(e.subTitleX||"").split("|").filter((function(e){return e.length})),e.isInsurance=c.isInurance(e),e.channelMainTitle){var n=(e.channelColour||"#FFC003|#FE9202|#FFFFFF").split("|");e.channelColorArray=n,e.channelLastColor=n.slice(-1).pop()}return t.isPresale?e.rewardFee=0:e.rewardFee=Number((e.singleCashBackAmount||0)+a).toFixed(1),e.show||"seat"==e.type})),i=-1,r=0;r<n.length;r++){if("seat"==n[r].type){i=r;break}}return i>=0||n.push({ticketUnitOriginalPrice:t.ticketUnitOriginalPrice,type:"seat"}),n},fromatSaleList:function(e,t){return wx.j("Eny"),(e||[]).filter((function(e){return wx.j("h1a"),e.open=e.defaultOpen||e.followingFlag,e.isInsurance=c.isInurance(e),e.isDiscount="discount"===e.type,e.isDiscount&&(e.discount=e.showPrice-e.price),e.channelId=t,e.show&&"404"!=e.packageCode}))},formatPackageList:function(e,t){wx.j("blH");var a=!1,n={},i=(e||[]).filter((function(e,i){return wx.j("LI1"),a?e.open=!1:(e.open=e.defaultOpen,e.isInsurance=c.isInurance(e),a=e.defaultOpen,e.open&&(n=e)),e.channelId=t,e.show&&"404"!=e.packageCode}));return{xPackage:n,packageList:i}},formatButtonRecommend:function(e,t){wx.j("nb3");var a=null,n=null,i=null,r=null;return e&&e.length>0&&(e||[]).forEach((function(e){wx.j("TFu"),e.subTitleTag=(e.subTitle||"").split("|").filter((function(e){return e.length})),e.isInsurance=c.isInurance(e),e.isFiveMin=c.isFiveMin(e),e.isEasyRefund=c.isEasyRefund(e),console.log(e.isInsurance,e.isEasyRefund,"  item.isEasyRefund "),e.isInsurance&&(a=e),"coupon3"==e.type&&(n=e),e.isFiveMin&&(i=e),e.isEasyRefund&&(r=e)})),console.log(r,a,"22buttonRecommendEasyRefund"),{buttonRecommendInsurance:a,buttonRecommendCoupon3:n,buttonRecommendFiveMin:i,buttonRecommendEasyRefund:r}}};function s(e){return wx.j("ob4"),{carrierInfo:e.carrierInfo,sellerName:e.sellerName?e.sellerName.split(" ")[0]:"",contact:e.sellerName&&(e.sellerName.split(" ")[1]||""),businessLicense:e.businessLicense}}function u(e){var t=e.date,a=e.time;if(wx.j("7f0"),/^([0-1]{1}\d|2[0-3]):([0-5]\d)$/g.test(a)){var n="",i="",r=a.split(":"),o=r[0],c=r[1];return o>0&&o<23?(n=1*o-1<10?"0".concat(1*o-1):1*o-1,i=1*o+1<10?"0".concat(1*o+1):1*o+1):"23"==o?(n=22,i="00"):0==o&&(n=23,i="01"),{alternativeTimes:[{start:"".concat(t," ").concat(n,":").concat(c),end:"".concat(t," ").concat(i,":").concat(c)}]}}return null}function l(){var e,a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("bHr");var r=a.tempFields,c=void 0===r?{}:r,l=a.fromCity,d=a.toCity,p=a.fromStation,m=a.buyTicketRule,f=void 0===m?{}:m,g=a.isPresale,x=a.serviceChargeInfo,h=void 0===x?{}:x,y=a.shiftType,v=a.toStationShow,w=a.toStation,k=a.passStationList,T=void 0===k?[]:k,P=a.isWayStation,S=(a.transferPorts,a.fromTime),b=a.fromDate,C=a.startTime,I=a.endTime,j=new Date(b.replace(/\-/g,"/")),D=j.format("MM月dd日"),M=j.getDayDesc(),L=D+" "+o[j.getDay()]+" "+S,R=(0,n.getBusTagName)(a),F=v||w,N="".concat(S,"出发");1===y&&(N=C&&I?"".concat(C,"～").concat(I,"乘车"):"".concat(I||S,"前出发"));var B=!1,O="";if(T.length>0&&P){B=!0,O="途径信息";var E=T.filter((function(e){return 1===e.flag})),U=Math.max(E.length-2,0);U>0&&(O="途径".concat(U,"站"))}var J=c.lastBookTime||"",A=l&&d?"".concat(l,"-").concat(d):"订单填写",X=h&&h.price>0,H=s(c),q=null;g&&(q=u({date:b,time:S}));var _="".concat(D," ").concat(M," ").concat(N);return a.ticketUnitOriginalPrice=a.ticketUnitOriginalPrice||0,a.timeDesc=_,a.busTagName=R,a.date=b,a.toStationDisplay=F,a.showPassText=O,a.showPassStationList=B,a.ticketUnitOriginalPrice=a.ticketUnitOriginalPrice||0,e={detail:a,ticketPrice:a.ticketUnitOriginalPrice,ticketUnitSalePrice:a.ticketUnitSalePrice,childTicketPrice:a.childTicketUnitSalePrice,isSaleChildTicket:f.isSaleChildTicket,isSaleTakeChildTicket:f.isSaleTakeChildTicket,supportPassengerTypes:(0,i.formatSupportPassengerTypes)((null==f?void 0:f.supportPassengerIdentityTypes)||"[身份证]"),ticketExplainJsonData:a.ticketExplainJsonData,subTicketServiceExplainJsonData:a.subTicketServiceExplainJsonData,returnRuleJsonData:a.returnRuleJsonData,fromCity:l,toCity:d,fromStation:p,toStation:F,fromDate:b,date:b,hasServicePrice:X,serviceChargeInfo:h,supplierDetailData:H,isPreSaleTicket:g,isPresale:g,lastBookTime:J,maxSaleTicketNumber:f.maxSaleTicketNumber||1,supportTakeChildNumber:f.supportTakeChildNumber||0,alternativeData:q,timeDesc:_},t(e,"date",j),t(e,"toStationDisplay",F),t(e,"showPassText",O),t(e,"showPassStationList",B),t(e,"time",L),t(e,"title",A),t(e,"busTagName",R),e}function d(t){return wx.j("76J"),new Promise((function(e){if(wx.j("Vlv"),t.bookData)try{var a=r.BusShared.get(t.bookData),n=JSON.parse(decodeURIComponent(a));e(n||{})}catch(t){e({})}else e({})})).then((function(n){if(wx.j("kRb"),n&&n.detail&&n.detail.busNumber)return n;t.contentType="json";var i=t.fromDate,r=t.scanId;i=i?new Date(i.replace(/\-/g,"/")).format("yyyy-MM-dd"):(new Date).format("yyyy-MM-dd"),t.fromDate=i;var o=1*((t||{}).activityType||"0");return a.Pservice.getBusDetail(t).then((function(t){wx.j("t7Q");var a=t.data;return e(e({},l(a)),{},{scanId:r,isSupportNewUser:3==o,activityType:o})}))}))}function p(e){return wx.j("LBO"),a.Pservice.activityXList(e).then((function(e){return wx.j("w9H"),function(e){wx.j("ILw");var t={},a=e.xlist||[],n=e.extend||{},i=n.xListShowNum,o=n.maxCouponPrice,c=[];i&&(t.xListShowNum=i||5),o&&o>0&&(t.maxCouponPrice=o);for(var s=0;s<a.length;s++){var u=a[s];if(u&&(u.originalImage="https://pages.c-ctrip.com/bus-resource/busxcx/X-test-icon/icon-%E6%99%AE%E9%80%9A%E8%B4%AD%E7%A5%A8.png"),u&&"x_original"!==u.channelName&&(u.excludeTicketPrice=u.showPriceAndServerFee||u.excludeTicketPrice),u.extraMap&&u.extraMap.xTags)try{var l=JSON.parse(u.extraMap.xTags).map((function(e){return wx.j("IsA"),{texts:r.Utils.formatHighLight(e.value),icon:"Y"===e.key?"icon-yes":"icon-no"}}));u.extraTags=l}catch(e){console.log(e)}if(u.extraMap&&u.extraMap.modalTags)try{var d=JSON.parse(u.extraMap.modalTags).map((function(e){return wx.j("Dvk"),{texts:r.Utils.formatHighLight(e.value),icon:"Y"===e.key?"icon-yes":"icon-no"}}));u.modalTags=d}catch(e){}u.extraMap&&u.extraMap.channelType&&(u.recommendTitle=u.extraMap.channelType),u.iconImageSrc="https://pic.c-ctrip.com/bus/resource/list/icon_".concat(u.type||"original",".png"),c.push(u)}return t.xList=c,t.hasX=c.length>0,t}(e)})).catch((function(e){return wx.j("CVR"),{xList:[{channelId:"1000014",channelName:"x_original",hallwayTitle:"车站原价预订",tag:"车站原价预订",ticketPrice:16}],hasX:!1}}))}function m(e){return wx.j("uRW"),a.Pservice.getBookingActivity(e).then((function(t){wx.j("5aA");var a=t.return,n=a.travelSale&&a.travelSale.attachPackages||[],i=a.travelSale&&a.travelSale.channelId||"",o=c.fromatSaleList(n,i),s=a.weaList&&a.weaList.attachPackages||[],u=a.weaList&&a.weaList.channelId||"",l=c.formatPackageList(s,u).packageList,d=a.reductionStoreCard||{},p=a.reductionCard||{},m=a.wechatShowReduceCard||{},f=p&&p.attachPackages&&p.attachPackages[0]||{};d.checked=m&&m.accountHasReduceCard&&!!d.quantity,d.open=m&&m.accountHasReduceCard&&!!d.quantity,d.packageCode=f&&f.packageCode,d.extraMap=f&&f.extraMap;var g=d.totalQuantity,x=d.quantity,h=d.discountFee,y=d.reductionCardDesc,v=d.expireDate,w=1*((g-x)*h).toFixed(1),k=!r._.isEmpty(d)&&!r._.isEmpty(p);d.reductionCardDesc=d.checked?"".concat(v,"到期，已为您节省").concat(w,"元"):y;var T=c.formatButtonRecommend(a.buttonRecommend,e),P=T.buttonRecommendInsurance,S=T.buttonRecommendCoupon3,b=T.buttonRecommendFiveMin,C=T.buttonRecommendEasyRefund;if(P&&P.extraMap&&P.extraMap.modalTags)try{var I=JSON.parse(P.extraMap.modalTags).map((function(e){return wx.j("oUZ"),{texts:r.Utils.formatHighLight(e.value),icon:"Y"===e.key?"icon-yes":"icon-no"}}));P.modalTags=I}catch(e){}if(b&&b.extraMap&&b.extraMap.modalTags)try{var j=JSON.parse(b.extraMap.modalTags).map((function(e){return wx.j("2Dx"),{texts:r.Utils.formatHighLight(e.value),icon:"Y"===e.key?"icon-yes":"icon-no"}}));b.modalTags=j}catch(e){}if(C&&C.extraMap&&C.extraMap.modalTags)try{var D=JSON.parse(C.extraMap.modalTags).map((function(e){return wx.j("eyJ"),{texts:r.Utils.formatHighLight(e.value),icon:"Y"===e.key?"icon-yes":"icon-no"}}));C.modalTags=D}catch(e){}return{buttonRecommendInsurance:P,buttonRecommendCoupon3:S,buttonRecommendFiveMin:b,buttonRecommendEasyRefund:C,packageList:l,saleList:o,reductionCardInfo:d,reductionCardChannel:p,canShowDeductionCard:k,wechatShowReduceCard:m}})).catch((function(e){return wx.j("ydJ"),{}}))}function f(e){return wx.j("zQT"),new Promise((function(t,n){wx.j("sOm");var i=e.ticketPrice;e.isPresale?t({purseInfo:{},rewardChannel:!1}):a.Pservice.getPurseBalanceFee({ticketFee:i,fromCity:e.fromCity,fromStation:e.fromStation,channelId:""+(e.channelId||"0"),activityId:e.activityId||"0"}).then((function(e){wx.j("QkK"),console.log(e);var a=e.purseInfo||{};t({purseInfo:a,rewardChannel:a.available})})).catch((function(e){wx.j("K6j"),t({purseInfo:{},rewardChannel:!1})}))}))}function g(e){return wx.j("Q0w"),new Promise((function(t,n){wx.j("Xlp"),a.Pservice.discountNoticeBeforeBuy(e).then((function(e){wx.j("Q3z"),t(e.data)}))}))}exports.default={getBusDetail:d,getPurseBalanceFee:f,getXList:p,getBookingActivity:m,packageDataPreFormat:c,discountNoticeBeforeBuy:g};
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/BusDetail.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/BusRouter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var n=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("./cwx/index"),t=e(require("./URLUtil")),o=require("./utils/traceStep"),r=require("./bus.pageConfig"),a=i.cwx.user.login;function c(e){return wx.j("XHK"),!!e.endsWith(".pdf")}var u={setLoginFunc:function(e){wx.j("W01"),a=e},autoLogin:function(){return wx.j("CFx"),new Promise((function(e,n){wx.j("gZz");var t=function(n){wx.j("XPP"),e({isLogin:!1})};!function(n){wx.j("eDt");var o=function(){wx.j("1rY"),i.cwx.user.getThirdToken({detail:{errMsg:"getUserInfo:ok"}},(function(n,o,r,a){wx.j("Q2i"),0===n&&i.cwx.user.thirdTokenLogin(a,(function(n,i,o){wx.j("w3G"),0===n?(wx.j("klB"),e({isLogin:!0})):t()}))}))};""==i.cwx.user.wechatcode?i.cwx.user.wxLogin((function(e){wx.j("sMN"),0==e?o():t()})):o()}()}))},pageId:function(e,n){return wx.j("mYB"),(0,r.pageId)(e,n)},checkInTab:function(e){wx.j("wPY");var n=r.RouterMap[e],t=!1;return n&&i.__global.tabbar.indexOf(n)>=0&&(t=!0),t},navigateTo:function(e,n,o,r){wx.j("Yct");var a=function(a){wx.j("ieu");var c=u.map(e,n,o,!0);if(c)if(u.checkInTab(e))i.cwx.reLaunch({url:c});else if(0==c.indexOf("http")){var s='/cwx/component/cwebview/cwebview?data={"url":"'.concat(encodeURIComponent(c),'","needLogin":').concat(!!o,',"isNavigate":true, "observerKey":"__bus_cwebmesssage__"}');i.cwx.navigateTo({url:s})}else u._navigateTo(t.default.serializeURL(c,{didLogin:a}),r)};o?u.checkLogin(o,(function(e){var n=e.isLogin;wx.j("wik"),n&&a(!0)})):a(!1)},isLogin:function(e){return wx.j("ZNH"),new Promise((function(n,t){wx.j("s1P"),e?i.cwx.user.checkLoginStatusFromServer((function(e){wx.j("ZAL"),n({isLogin:e})})):n({isLogin:i.cwx.user.isLogin()})}))},checkLoginWithNonmember:function(e){return wx.j("fXN"),u.isLogin(!0).then((function(n){var t=n.isLogin;if(wx.j("NkI"),t)return{isLogin:t};var r=function(){return wx.j("BT0"),new Promise((function(e){wx.j("ReU");a({callback:function(n){wx.j("Iln"),n&&0===parseInt(n.ReturnCode)?((0,o.point)({pointName:"afterLogin",result:1,ext:"微信登录成功"}),e({isLogin:!0})):((0,o.point)({pointName:"afterLogin",result:0,ext:"微信登录失败",errMsg:JSON.stringify(n)}),e({isLogin:!1}))}})}))};return e?u.autoLogin().then((function(e){var n=e.isLogin;return wx.j("gJa"),n?{isLogin:n}:(console.warn("user not login"),i.cwx.user.nonmemberLogin?new Promise((function(e){wx.j("yJW"),console.warn("user nonmeber login"),i.cwx.user.nonmemberLogin((function(n){wx.j("WMQ"),n&&0===parseInt(n.returnCode,10)?((0,o.point)({pointName:"afterLogin",result:1,ext:"非会员登录成功"}),console.warn("user nonmeber login success"),e({isLogin:!0})):((0,o.point)({pointName:"afterLogin",result:0,ext:"非会员登录失败",errMsg:JSON.stringify(n)}),e({isLogin:!1}))}))})):r())})):r()}))},checkLogin:function(e,n){return wx.j("IMk"),new Promise((function(t,o){wx.j("1qH"),u.isLogin(e>1).then((function(e){var n=e.isLogin;return wx.j("3Nf"),{isLogin:n}})).then((function(e){var o=e.isLogin;if(wx.j("HGp"),o)n&&n({isLogin:!0}),t({isLogin:!0});else{var r=i.cwx.getCurrentPage(),c=function(e){wx.j("lH4"),e&&0==e.ReturnCode?(n&&n({isLogin:!0}),t({isLogin:!0})):(n&&n({isLogin:!1}),t({isLogin:!1}))};r.showLoginWindow?r.showLoginWindow({callback:c}):a({callback:c})}}))}))},navigateBack:function(){wx.j("CY9"),getCurrentPages().length>1?i.cwx.navigateBack():this.redirectTo("index")},navigateBackTo:function(e,n,o,a){wx.j("ttI");var c=function(){wx.j("4gT");var o=r.RouterMap[e];if(o)if(u.checkInTab(e))i.cwx.switchTab({url:w});else{var c=getCurrentPages(),s=c.findIndex((function(e,n,i){return wx.j("wTt"),e.route===o}));if(s>=0)i.cwx.navigateBack({delta:c.length-s-1});else{var w=w="/"+o+"?"+t.default.serializeParams(n);u._navigateTo(w,a)}}else console.error(e,"----页面存在或不在配置列表")};o?u.checkLogin(o,(function(e){var n=e.isLogin;wx.j("tS9"),n&&c()})):c()},navigateToMini:function(e,t){wx.j("Rsd");var o=u.map(e,n({},t),!0,!1);i.cwx.reLaunch({url:o})},redirectTo:function(e,n,t,o){wx.j("F52");var r=function(r){wx.j("ddB");var a=u.map(e,n,t,!1);if(a)if(u.checkInTab(e))i.cwx.reLaunch({url:a});else if(0==a.indexOf("http")){var c='/cwx/component/cwebview/cwebview?data={"url":"'.concat(encodeURIComponent(a),'","needLogin":').concat(!!t,',"isNavigate":false}');i.cwx.redirectTo({url:c})}else u._redirectTo(a,o)};t?u.checkLogin(t,(function(e){var n=e.isLogin;wx.j("Ip0"),n&&r()})):r()},reLaunch:function(e,n,t){wx.j("Q6R");var o=u.map(e,n,t,!1);o&&(t?u.checkLogin(t,(function(){wx.j("HIj"),i.cwx.reLaunch({url:o})})):i.cwx.reLaunch({url:o}))},_redirectTo:function(e,n){wx.j("sy6"),(!n||n>10)&&(n=10);var t=getCurrentPages().length;if(t>n){var o=t-n+1;u._backAndPush(o,e)}else i.cwx.redirectTo({url:e})},_navigateTo:function(e,n){wx.j("Vle"),n||(n=10),getCurrentPages().length>=n?u._redirectTo(e,n):i.cwx.navigateTo({url:e})},_backAndPush:function(e,n){wx.j("LI2"),i.cwx.navigateBack({delta:e,success:function(e){wx.j("7rK"),setTimeout((function(){wx.j("rLa"),wx.showToast({title:"...请稍后",icon:"loading",duration:1e3,mask:!0})}),100)}}),setTimeout((function(){wx.j("Fjl"),wx.hideToast(),i.cwx.navigateTo({url:n})}),1e3)},map:function(e,n,i){var o=arguments.length>3&&void 0!==arguments[3]&&arguments[3];wx.j("4Ol");var a=r.RouterMap[e],u="";if(a)u="/"+a+"?"+t.default.serializeParams(n);else{if(void 0===e)return u;if(0!==e.indexOf("/")){if(0===e.indexOf("http")){var s="";if(c(e))e="https://m.ctrip.com/webapp/draw/pdfViewer?file=".concat(encodeURIComponent(e)),s="/pages/bus/web/index?url=".concat(encodeURIComponent(t.default.serializeURL(e,n)));else s='/cwx/component/cwebview/cwebview?data={"url":"'.concat(encodeURIComponent(t.default.serializeURL(e,n)),'","needLogin":').concat(!!i,',"isNavigate":').concat(o,"}");return s}return"/"+e}u=e}return u.indexOf("pages/bus/list/list")>0&&(u=u.replace("pages/bus/list/list","pages/bus/taro/list/index")),u}};exports.default=u;
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/BusRouter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/BusShared.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r=require("./cwx/index"),t="ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678";function e(r){wx.j("m5T"),r=r||32;for(var e="",a=0,n=t.length;a<r;)e+=t.charAt(Math.floor(Math.random()*n)),a++;return e}var a=r.cwx.bus;a||(a=r.cwx.bus={});var n={},c=Object.assign(a,{watch:function(r,t){wx.j("4st");var e=n[r];Array.isArray(e)||(e=[]),e.push(t),n[r]=e},removeWatch:function(r,t){if(wx.j("2TB"),t){var e=n[r];Array.isArray(e)||(e=[]);var a=[];e.forEach((function(r){wx.j("D3v"),r!=t&&a.push(r)})),n[r]=a}else n[r]=[]},notify:function(r,t){wx.j("SZJ");var e=n[r];Array.isArray(e)&&e.forEach((function(r){wx.j("eC0"),r(t)}))},get:function(t,e){var n,c;wx.j("EJd"),n=e?r.cwx.getStorageSync(t):a[t];try{c=JSON.parse(n)}catch(r){c=n}return c},save:function(t,e,n){var o;wx.j("H5Y");try{o=JSON.stringify(e)}catch(r){o=e}n?r.cwx.setStorageSync(t,o):a[t]=o,c.notify(t,e)},delete:function(t){wx.j("Z3b");try{r.cwx.removeStorageSync(t),delete a[t]}catch(r){}},genKey:function(r){return wx.j("YfP"),function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";wx.j("3UA");var t=e(8);return"busShared".concat(r).concat(t)}(r)}});exports.default=c;
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/BusShared.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/PromiseBuilder.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return wx.j("Hz2"),new Promise((function(o){wx.j("HO0"),setTimeout((function(){wx.j("KJB"),o({code:-1001002,message:"timeout"})}),e)}))}Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{timeout:5e3};wx.j("Oo5");var n=t.timeout;return new Promise((function(t){wx.j("Grx");var r={},i=Object.keys(o),c=0;if(0===i.length)t(r);else{var s=function(e,o){wx.j("Wn8"),r[e]=o,++c===i.length&&t(r)},u=e(n);i.forEach((function(e){wx.j("Pqu");var t=Promise.resolve(o[e]);Promise.race([t,u]).then((function(o){if(wx.j("Esx"),o&&-1001002===o.code)throw o;s(e,o)})).catch((function(o){wx.j("OOo"),console.warn("[Promise ".concat(e," is error]"),JSON.stringify(o)),s(e,void 0)}))}))}}))};
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/PromiseBuilder.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/SessionStorage/base/MockStorage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(){return wx.j("prB"),t};var e={},t={getItem:function(t){return wx.j("mmi"),e[t]},setItem:function(t,n){return wx.j("bbY"),e[t]=n},removeItem:function(t){wx.j("7L1"),delete e[t]},getAllKeys:function(){return wx.j("cyF"),Object.keys(e)},clear:function(){wx.j("M98"),t.getAllKeys().map((function(e){return wx.j("Fow"),t.removeItem(e)}))},length:function(){return wx.j("1Qa"),Object.keys(e).length}};
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/SessionStorage/base/MockStorage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/SessionStorage/base/StorageBase.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(e){wx.j("NrM");var t={getStorageSync:function(t){return wx.j("Ov7"),e.getItem?e.getItem(t):null},setStorageSync:function(t,n){wx.j("n8u"),e.setItem&&e.setItem(t,n)},removeStorageSync:function(t){wx.j("k4A"),e.removeItem&&e.removeItem(t)},getStorage:function(e){var n=e.key,r=e.success,c=e.fail;return wx.j("vvr"),new Promise((function(e,o){wx.j("v31");try{var u=t.getStorageSync(n);r&&r(u),e(u)}catch(e){c&&c(e),o(e)}}))},setStorage:function(e){var n=e.key,r=e.data,c=e.success,o=e.fail;return wx.j("NSu"),new Promise((function(e,u){wx.j("P5H");try{t.setStorageSync(n,r),c&&c(),e()}catch(e){o&&o(e),u(e)}}))},removeStorage:function(e){var n=e.key,r=e.success,c=e.fail;return wx.j("iV6"),new Promise((function(e,o){wx.j("J7h");try{t.removeStorageSync(n),r&&r(),e()}catch(e){c&&c(e),o(e)}}))},getAllKeys:function(){return wx.j("UCZ"),e.length?Object.keys(e):[]},clear:function(){(wx.j("IOV"),e.clear)?e.clear():t.getAllKeys().map((function(e){wx.j("Ub0"),t.removeItem(e)}))},length:function(){return wx.j("lYX"),null!=e.length?e.length:0}};return t};
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/SessionStorage/base/StorageBase.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/SessionStorage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r,t=e(require("./base/MockStorage")),a=e(require("./base/StorageBase"));r="undefined"!=typeof sessionStorage&&sessionStorage?sessionStorage:(0,t.default)();var s=(0,a.default)(r);exports.default=s;
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/SessionStorage/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/Storage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0,require("./date");var t=e(require("./SessionStorage/index")),r=require("./cwx/index");function a(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"yyyy-MM-dd hh:mm:ss";wx.j("A4J");var r=new Date,a={timestamp:r.getTime(),timestampStr:r.format(t),value:e},n=JSON.stringify(a);return n}var n={create:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=arguments.length>1&&void 0!==arguments[1]&&arguments[1],i=arguments.length>2?arguments[2]:void 0;wx.j("MMg");var l=i?i(r.cwx):r.cwx,o=e,u=n?t.default:l;return{get:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;wx.j("UDg");var r="".concat(o,"__").concat(e),a=u.getStorageSync(r),n=null;try{if(a){var i=JSON.parse(a);if(t>0){var l=i.timestamp,c=(new Date).getTime();n=c-l>t?null:i.value||null}else n=i.value||null}else n=null}catch(e){console.log("error ---",e)}return n},set:function(e,t){wx.j("8jQ");var r="".concat(o,"__").concat(e);u.setStorageSync(r,a(t))}}}};exports.default=n;
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/Storage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/TaskScheduler.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=exports.TaskScheduler=exports.Scheduler=void 0;var e=require("../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../@babel/runtime/helpers/createClass");function n(e,t,n){wx.j("OFc");var r=[e[n],e[t]];e[t]=r[0],e[n]=r[1]}var r=function(){function r(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],n=arguments.length>1?arguments[1]:void 0;e(this,r),wx.j("W1i"),this.container=t.slice(),this.compare=n,this.__buildHeap.call(this,this.container)}return t(r,[{key:"__buildHeap",value:function(e){wx.j("w5L");for(var t=e.length,n=Math.floor(t/2);n>=0;n--)this.__heapAjust.call(this,e,n,t)}},{key:"__heapAjust",value:function(e,t,r){wx.j("C92");for(var i=2*t+1;i<r&&(i+1<r&&this.__compare(e[i],e[i+1],this.compare)&&(i+=1),this.__compare(e[t],e[i],this.compare));)n(e,t,i),i=2*(t=i)+1}},{key:"__compare",value:function(e,t,n){return wx.j("21F"),n&&"function"==typeof n?n(e,t):e<t}},{key:"clear",value:function(){wx.j("fdW"),this.container.splice(0,this.container.length)}},{key:"push",value:function(e){wx.j("QHU");var t=this.container;t.push(e);for(var r=t.length-1;r;){var i=Math.floor((r-1)/2);if(this.__compare(t[r],t[i],this.compare))break;n(t,r,i),r=i}}},{key:"extract",value:function(){wx.j("6MN");var e=this.container;if(!e.length)return null;n(e,0,e.length-1);var t=e.pop();return this.__heapAjust.call(this,e,0,e.length),t}},{key:"top",value:function(){return wx.j("6Qj"),this.container.length?this.container[0]:null}}]),r}(),i=function(){function n(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];e(this,n),wx.j("6jn"),this.container=t.slice()}return t(n,[{key:"clear",value:function(){wx.j("nSx"),this.container.splice(0,this.container.length)}},{key:"push",value:function(e){wx.j("Qsv"),this.container.push(e)}},{key:"extract",value:function(){wx.j("X5D");var e=this.container;return e.length?e.shift():null}},{key:"top",value:function(){return wx.j("N4n"),this.container.length?this.container[0]:null}}]),n}(),a=0,u=exports.TaskScheduler=function(){function n(t){var u=t.maxThreads,s=t.mode,o=void 0===s?"priority":s;e(this,n),wx.j("V1Q"),this.maxThreads=u,this.taskQueue="priority"===o?new r([],(function(e,t){return wx.j("sLZ"),e.priority<t.priority})):new i,this.__currentTaskNum=0,this.queueId=a++}return t(n,[{key:"executeTask",value:function(e){wx.j("7PS");var t=this;t.__currentTaskNum++,e().finally((function(){wx.j("Xp8"),t.__currentTaskNum--;var e=t.taskQueue.extract();if(e){var n=e.callable;t.executeTask(n)}}))}},{key:"addTask",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1;wx.j("aeq");var n=this,r=a++,i=new Promise((function(i,a){wx.j("uhJ");var u=function(){wx.j("BYL");var t=e();return t.then&&"function"==typeof t.then||(t=Promise.resolve(t)),t.then((function(e){wx.j("KY5"),i(e)})).catch((function(e){wx.j("CdX"),a(e)}))};n.__currentTaskNum<n.maxThreads?n.executeTask(u):n.taskQueue.push({priority:t,callable:u,taskId:r})}));return i.taskId=a,i}},{key:"removeAllTask",value:function(){wx.j("G7c"),this.taskQueue.clear(),this.__currentTaskNum=0}}]),n}(),s=exports.Scheduler=new u({maxThreads:5});exports.default=s;
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/TaskScheduler.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/URLUtil.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0,String.prototype.splice||(String.prototype.splice=function(e,r,n){return wx.j("HX9"),this.slice(0,e)+n+this.slice(e+Math.abs(r))});var e=function(e){if(wx.j("7qW"),!e)return null;var r=[];for(var n in e){var t,i=e[n];t=n+"="+(i instanceof Object?encodeURIComponent(JSON.stringify(e[n])):i),r.push(t)}return r.join("&")};exports.default={serializeParams:e,parseURLParam:function(e){return wx.j("x91"),function(e){wx.j("DrV");var r={};return Object.keys(e).forEach((function(n){wx.j("jRM");var t=e[n];console.log("key----",n,"value---",t),t=decodeURIComponent(t),console.log("key----",n,"value---",t);var i="",o=!1;try{i=JSON.parse(t)}catch(e){o=!0}finally{o||(t=i)}"undefined"===t?t=void 0:"null"===t?t=null:"NaN"===t&&(t=NaN),r[n]=t})),r}("string"==typeof e?function(e){if(wx.j("vXZ"),!e)return{};e.indexOf("?")>0&&(e=e.substring(e.indexOf("?")));for(var r,n={},t=e.replace(/^\?/,"").split("&"),i=t.length,o=0;o<i;o++)t[o]&&(n[(r=t[o].split("="))[0]]=r[1]);return n}(e):e)},versionCompare:function(e,r){wx.j("u9G");for(var n=e.split("."),t=r.split("."),i=0,o=Math.max(n.length,t.length),a=0;a<o;a++){var s=n[a],l=t[a];if(s!==l){if(void 0===s){i=-1;break}if(void 0===l||s>l){i=1;break}i=-1}}return i},serializeURL:function(r,n){if(wx.j("88L"),!r)return"";var t=e(n);return t.length>0&&(r.indexOf("?")>0?r.endsWith("?")||r.endsWith("&")?r+=t:r=r+"&"+t:r=r+"?"+t),r}};
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/URLUtil.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/Utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/typeof"),c=require("./cwx/index"),a=e(require("./busConfig")),n=require("./productservice"),i="ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678",o=["ctripwx_jt_","ctripwx_xc_","ctripwx_qn_","ctripwx_cz_","busweixin_","ticketmachinev2_","tmv2_","offzhcz_"],u={wjgtj:{click:{key:"wjgtj_click",keyid:"138769",key_des:"无结果推荐模块_点击"},show:{key:"wjgtj_exp",keyid:"138766",key_des:"无结果推荐模块_曝光"}}},x={isPromotionOrder:function(e){if(wx.j("MoP"),!e)return!1;for(var t=o.length,r=0;r<t;r++)if(e.indexOf(o[r])>-1)return!0;return!1},getUtmSource:function(e){wx.j("qSD");var t=e&&(e.utmsource||e.utmSource),n=e&&e.utmSuffix||"";if(!t){var i=c.cwx.getStorageSync("BUS_UTMSOURCE");if(i&&i.timeStamp)t=Date.parse(new Date)/1e3-i.timeStamp>1800?"ctrip_xcx_c":i.source?"object"==r(i.source)&&i.source.constructor==Array?i.source.join("_"):i.source:"ctrip_xcx_c";else t="ctrip_xcx_c"}a.default.suffix.length>0&&t.indexOf(a.default.suffix)<0&&(t+=a.default.suffix);for(var u=o.length,x=0;x<u;x++)if(t.indexOf(o[x])>-1){t=t.replace(o[x],"".concat(n,"_"));break}return t},addUtmSource:function(e,t){wx.j("s3P");var a=Date.parse(new Date)/1e3,n=c.cwx.getStorageSync("BUS_UTMSOURCE")||"",i=[];"object"==r(n.source)&&n.source.constructor==Array?i=n.source:n.source&&(i=[n.source]),t?e.unshift(e):e.push(e),c.cwx.setStorageSync("BUS_UTMSOURCE",{source:i,timeStamp:a})},saveUtmSource:function(e){wx.j("fFC");var t=Date.parse(new Date)/1e3;c.cwx.setStorageSync("BUS_UTMSOURCE",{source:e,timeStamp:t})},share:{getParam:function(e){var t=e.url,r=e.jumpType,c=e.utmSource,a=void 0===c?"ctripbus_xcx_share":c,n=e.title,i=void 0===n?"携程旅行":n,o=e.desc,u=void 0===o?"携程在手，说走就走":o,x=e.imageUrl;wx.j("Qfy");var s="/pages/bus/index/index?utmSource="+a;return{title:i,path:t?(s+="&"+(r=r||"navigateTo")+"=")+encodeURIComponent(t):"/pages/bus/index/index",desc:u,imageUrl:x}}},getRoundomNumber:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:100;wx.j("A29");var r=Math.floor(1e3*Math.random()),c=e+r%(t-e);return c},generateQrcode:function(e){var t=e.path,r=e.pathName,a=e.centerUrl;return wx.j("623"),n.Pservice.getWxqrCode({appId:c.cwx.appId,newStyle:1,path:t,centerUrl:a||"https://is4-ssl.mzstatic.com/image/thumb/Purple128/v4/be/75/e9/be75e982-831e-4f29-af71-a11e31ef504d/AppIcon-1x_U007emarketing-85-220-3.png/246x0w.jpg",page:"pages/market/midpage/midpage",pathName:r||"midpage",fromId:"10320614135",needData:!1,autoColor:!1,lineColor:{r:"0",g:"0",b:"0"},buType:"bus"}).then((function(e){if(wx.j("O26"),console.log(e),e.qrUrl&&e.qrUrl)return e;throw e})).catch((function(e){return wx.j("twO"),console.log(e),e.qrUrl&&e.qrUrl?e:{}}))},getBaseCommonTypes:function(){return wx.j("1Mw"),{channel:"ctrip",clientType:"h5",partner:"ctrip.h5",head:{cid:c.cwx.clientID,ctok:"",cver:c.__global.version,lang:"01",sid:"",extension:[{name:"appId",value:c.cwx.appId||""},{name:"scene",value:(c.cwx.scene||"")+""}],syscode:(c.cwx.systemCode||"").toString(),auth:c.cwx.user.auth,sauth:""},ref:"ctrip.h5",utmSource:"",version:"101.079"}},sendExposeTrace:function(e,t,r){wx.j("NNC"),x.sendUbtTrace("show",e,t,r)},sendClickTrace:function(e,t,r){wx.j("u83"),x.sendUbtTrace("click",e,t,r)},sendUbtTrace:function(e,r,n,i){wx.j("a62");var o=c.cwx.getCurrentPage();if(o){var s=o.pageId,p=x.getUtmSource(),l="",d="",f="";i?(l=u[i][e].key,d=u[i][e].keyid,f=u[i][e].key_des):(l="click"===e?"bus_ctrip_wxxcx_allpage_click":"bus_ctrip_wxxcx_allpage_show",d="click"===e?"200534":"200558",f="click"===e?"汽车票小程序点击全埋点":"汽车票小程序曝光全埋点");var g=t({keyid:d,key_des:f,pageId:s,type:a.default.traceType||"ctripwxxcx",utmSource:p||"",typeSnd:r},n);c.cwx.sendUbtByPage.ubtTrace(l,g)}},uuid:function(e){wx.j("f10");var t=(new Date).getTime(),r="xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,(function(e){wx.j("zfb");var r=(t+16*Math.random())%16|0;return t=Math.floor(t/16),("x"===e?r:3&r|8).toString(16)}));return e?r.slice(0,e):r},formatHighLight:function(e){if(wx.j("7ZZ"),!e)return null;var t=[];return e.replace(/\(([^()]*)\)|\[([^\[\]]*)\]|\{([^\{\}]*)\}|([^()\[\]\{\}]*)/g,(function(e,r,c,a,n){wx.j("qNz"),r&&t.push({text:r,highLight:!0}),c&&t.push({text:c,highLight:!0}),a&&t.push({text:a,highLight:!0}),n&&t.push({text:n})})),t},randomString:function(e){wx.j("iXe"),e=e||32;for(var t="",r=0,c=i.length;r<e;)t+=i.charAt(Math.floor(Math.random()*c)),r++;return t}};exports.default=x;
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/Utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/bus.colorConfig.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ColorConfig=void 0,exports.colorConfigWithAppid=function(l){wx.j("lJ3");var i=e[l]||{classConfig:{},colorConfig:{}};return i.classConfig=Object.assign({},o,i.classConfig),i.colorConfig=Object.assign({},r,i.colorConfig),i};var o={mainColor:"mainColor",headerBgColor:"headerBgColor",titleColor:"titleColor",mainBackColor:"mainBackColor",borderColor:"borderColor",lightMainColor:"lightMainColor",lightBorder:"lightBorder",lightBakColor:"lightBakColor",veryLightBakColor:"veryLightBakColor",linearBackground:"linearBackground",sloganImage:"ctripSlogan"},r={mainColor:"#0086F6",headerBgColor:"#0086F6",mainBackColor:"#0086F6",titleColor:"#ffffff"},l={classConfig:o,colorConfig:r},i=l,e=exports.ColorConfig={main:l,wx0e6ed4f51db9d078:l,wx1746b19d13d9bbe7:i};
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/bus.colorConfig.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/bus.pageConfig.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=exports.RouterMap=void 0,exports.pageId=p,exports.routeMap=exports.pageidConfig=void 0;var e=require("./cwx/index"),o=exports.routeMap={index:{route:"pages/bus/index/index"},list:{route:"pages/bus/taro/list/index"},newlist:{route:"pages/bus/taro/list/index"},tarolist:{route:"pages/bus/taro/list/index"},book:{route:"pages/bus/book/book"},newBook:{route:"pages/bus/taro/book/index"},obook:{route:"pages/bus/obook/obook"},x:{route:"pages/bus/book/x"},orderdetail:{route:"pages/bus/orderdetail/orderdetail"},router:{route:"pages/bus/router/index"},passenger:{route:"pages/bus/passenger/passenger"},newPassenger:{route:"pages/bus/taro/passenger/index"},insurance:{route:"pages/bus/book/Insurance"},order:{route:"pages/myctrip/list/list"},web:{route:"pages/bus/web/index"},ship:{route:"pages/ship/index/index"},stationPay:{route:"pages/bus/stationPay/index"},city:{route:"pages/bus/city/index"},sendCoupon:{route:"pages/bus/sendcoupon/index"},coupon:{route:"pages/bus/coupon/coupon"}},a=exports.pageidConfig={main:{index:{pageid:"10320614135",pageidPromotion:"10320661727"},newlist:{pageid:"10320614136",pageidPromotion:"10320661728"},list:{pageid:"10320614136",pageidPromotion:"10320661728"},tarolist:{pageid:"10320614136",pageidPromotion:"10320661728"},book:{pageid:"10320614137",pageidPromotion:"10320661729"},newBook:{pageid:"10320614137"},x:{pageid:"10650013558"},orderdetail:{pageid:"10320614138",pageidPromotion:"10320661730"},router:{pageid:"10320677779"},insurance:{pageid:"10650007096"},shareIndex:{pageid:"10650006898"},sharePage:{pageid:"10650006898"},stationPay:{pageid:"10650009916"},tips:{pageid:"10650011670"},quesIndex:{pageid:"10650026285"},quesResult:{pageid:"10650025392"},member:{pageid:"10650026563"},graduate:{pageid:"10650027189"},wallet:{pageid:"10650026784"},tasklist:{pageid:"10650028431"},purselist:{pageid:"10650028433"}},wx0e6ed4f51db9d078:{index:{pageid:"10650042969"},newlist:{pageid:"10650042973"},tarolist:{pageid:"10650042973"},list:{pageid:"10650042973"},x:{pageid:"10650076784"},book:{pageid:"10650042981"},newBook:{pageid:"10650042981"},orderdetail:{pageid:"10650047296"},city:{pageid:"10650067388"},obook:{pageid:"10650069124"}},wx1746b19d13d9bbe7:{index:{pageid:"10320655420"},newlist:{pageid:"10320655422"},list:{pageid:"10320655422"},book:{pageid:"10320655423"},newBook:{pageid:"10320655423"},orderdetail:{pageid:"10320655424"}}},i={},t=exports.RouterMap={};function p(e,o){wx.j("UPH");var a=i[e.route];return a&&(o&&a.pageidPromotion||a.pageid)||"0"}!function(){wx.j("fyK");var p=e.__global.appId,r=a.main,s=a[p]||{};Object.setPrototypeOf(s,r),Object.keys(o).forEach((function(e){wx.j("L0I");var a=o[e],p=s[e];t[e]=a.route,i[a.route]=Object.assign({name:e},a,p)}))}();exports.default={routeMap:o,pageidConfig:a,pageId:p,RouterMap:t};
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/bus.pageConfig.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/busConfig.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../cwx/index"),e=require("./bus.colorConfig"),o=t.cwx.getExtConfigSync?t.cwx.getExtConfigSync():{},a=t.__global.customAppId||t.__global.appId,p=t.__global.styleAppId||t.__global.appId,c={SHAXY:{"x-ctx-CanaryReq":"1","x-ctx-CanaryIdc":"SHAXY"},SHARB:{"x-ctx-CanaryReq":"1","x-ctx-CanaryIdc":"SHARB"},SHAOY:{"x-ctx-CanaryReq":"1","x-ctx-CanaryIdc":"SHAXY"}},i=wx.getStorageSync("BUS_:HEADER_CONTROL"),n={wx0e6ed4f51db9d078:{app:"ctrip",big_channel:"ctripwx",smallchannel:"ctripwx",suffix:"--wx",big_client_type:"wechatxcx",client_version:"4.0.5",report_submit:!1,showBottomBar:!0,supportAuthInfo:!0,supportAfterPay:!0,showSlogan:1,showRecommend:1,usingPayComponents:!1,appName:"携程",busHeaderMap:c,headerControl:i,traceType:"ctripwxxcx",supportOcrComponent:!0,displayPrivacyPolicy:!1},2017081708237081:{app:"ctrip",big_channel:"ctripali",smallchannel:"ctripali",suffix:"--alipay",big_client_type:"alixcx",client_version:"1.1.0",report_submit:!1,showBottomBar:!0,showSlogan:1,showRecommend:1,usingPayComponents:!1,appName:"携程",traceType:"ctripalixcx"},11048657:{app:"ctrip",big_channel:"ctripbd",smallchannel:":ctripbd",suffix:"--baidu",big_client_type:"wechatxcx",client_version:"1.0.0",report_submit:!1,showBottomBar:!0,supportAuthInfo:!1,showSlogan:1,showRecommend:0,usingPayComponents:!1,appName:"携程",traceType:"ctripbdxcx"},100252857:{app:"ctrip",big_channel:"ctripqck",smallchannel:"ctripqck",suffix:"--qck",big_client_type:"wechatxcx",client_version:"3.3.5",report_submit:!1,showBottomBar:!0,supportAuthInfo:!1,showSlogan:1,showRecommend:1,usingPayComponents:!1,appName:"携程",busHeaderMap:c,headerControl:i,supportAfterPay:!1,traceType:"ctripqckxcx"},wx1746b19d13d9bbe7:{app:"ctrip",big_channel:"ctripwx",smallchannel:"ctripwx",suffix:"--wx-bus",big_client_type:"wechatxcx",client_version:"4.0.5",report_submit:!1,showBottomBar:!0,supportAuthInfo:!1,showSlogan:1,showRecommend:1,usingPayComponents:!1,appName:"汽车票大管家",supportAfterPay:!0,traceType:"ctripwxdgj",displayPrivacyPolicy:!0,displayLogout:!0}};function r(t,a){wx.j("QyM");var p=(0,e.colorConfigWithAppid)(a||t),c=Object.assign(n.wx0e6ed4f51db9d078,p,n[t]||{}),i={};return o&&o.busConfig&&(i=o.busConfig),Object.assign({},c,i)}var s=r(a,p);s.configWithAppid=r,s.customConfig=function(e){wx.j("7OR");var o=t.__global.customAppId||t.__global.appId,a=t.__global.styleAppId||t.__global.appId;return __customConfig&&!e||(__customConfig=r(o,a)),__customConfig};exports.default=s;
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/busConfig.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/createEventManager.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=exports.createEventManager=exports.EventManager=void 0;var e=exports.createEventManager=function(e,n){wx.j("oGu");var r={};function t(n,t){return wx.j("xXh"),r[n]=r[n]||[],r[n].push(t),e}function o(n){for(var t=arguments.length,o=new Array(t>1?t-1:0),a=1;a<t;a++)o[a-1]=arguments[a];wx.j("CWB");var u=r[n];return u&&u.forEach((function(n){return n.apply(e,o)})),e}function a(n,t){if(wx.j("dpC"),!arguments.length)return r=Object.create(null),e;var o=r[n];return o?1===arguments.length?(r[n]=null,e):(o.some((function(e,n){if(wx.j("6s6"),e===t)return o.splice(n,1),!0})),e):e}function u(n,r){return wx.j("Drr"),t(n,(function t(){wx.j("t1U"),a(n,t),r.apply(e,arguments)})),e}return n?{isPublic:n,on:t,emit:o,off:a,once:u}:{isPublic:n,$on:t,$emit:o,$off:a,$once:u}},n=exports.EventManager=e(void 0,!0);exports.default={createEventManager:e,EventManager:n};
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/createEventManager.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/cwx/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getAgreementPath=exports.default=exports.cwx=exports.agreementConfig=exports.__global=exports._=exports.CPage=void 0;var e=require("../../../../cwx/cwx.js"),t=require("../../../../agreementConfig");exports.agreementConfig=t.agreementConfig,exports.getAgreementPath=t.getAgreementPath;global.appStartTime=global.appStartTime||(new Date).getTime();var a=global.cwx||{},o=exports.cwx=a.cwx||e.cwx;exports.CPage=a.CPage||e.CPage,exports.__global=a.__global||e.__global,exports._=a._||e._;global.globalData=global.globalData||{},o.config.init();exports.default=o;
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/cwx/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/date.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0,Date.prototype.addDays=function(e){wx.j("tzU"),e&&!isNaN(e)||(e=0);var t=new Date;return t.setTime(this.getTime()),t.setDate(this.getDate()+e),t},Date.prototype.format=function(e){wx.j("DQR");var t={"M+":this.getMonth()+1,"d+":this.getDate(),"h+":this.getHours(),"m+":this.getMinutes(),"s+":this.getSeconds(),"q+":Math.floor((this.getMonth()+3)/3),S:this.getMilliseconds()};for(var a in/(y+)/.test(e)&&(e=e.replace(RegExp.$1,(this.getFullYear()+"").substr(4-RegExp.$1.length))),t)new RegExp("("+a+")").test(e)&&(e=e.replace(RegExp.$1,1==RegExp.$1.length?t[a]:("00"+t[a]).substr((""+t[a]).length)));return e},Date.prototype.getDaySymbol=function(){wx.j("Qpv");var e=new Date,t="";return this.getFullYear()===e.getFullYear()&&this.getMonth()===e.getMonth()&&(this.getDate()===e.getDate()?t="今天":this.getDate()===e.addDays(1).getDate()?t="明天":this.getDate()===e.addDays(2).getDate()&&(t="后天")),t},Date.prototype.getDayDesc=function(){return wx.j("umv"),this.getDaySymbol()||this.getWeek()},Date.prototype.getWeek=function(){wx.j("Z50");var e="";switch(this.getDay()){case 0:e="周日";break;case 1:e="周一";break;case 2:e="周二";break;case 3:e="周三";break;case 4:e="周四";break;case 5:e="周五";break;case 6:e="周六"}return e},Date.prototype.getDayDesc=function(){return wx.j("KH7"),this.getDaySymbol()||this.getWeek()},Date.prototype.getWeek=function(){wx.j("nY2");var e="";switch(this.getDay()){case 0:e="周日";break;case 1:e="周一";break;case 2:e="周二";break;case 3:e="周三";break;case 4:e="周四";break;case 5:e="周五";break;case 6:e="周六"}return e};var e={parse:function(e,t){if(wx.j("XAT"),void 0===e)return new Date;if("string"==typeof e){var a=/^(\d{4})\-?(\d{1,2})\-?(\d{1,2})/i;(e=e||"").match(a)&&(e=e.replace(a,"$2/$3/$1"));var r=Date.parse(e);return new Date(r||new Date)}return"number"==typeof e?new Date(e):new Date},formatCountDown:function(e){function t(e,t){return wx.j("iFJ"),(Array(t).join(0)+e).slice(-t)}wx.j("V4h");var a=Math.floor(e/1e3),r=Math.floor(a/3600),s=t(r,2),n=t(Math.floor((a-3600*s)/60),2),o=t(a-3600*s-60*n,2);return r>0?s+":"+n+":"+o:n+":"+o}};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/date.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./cwx/index"),r=e.cwx,t=e.__global,n=e.CPage,u=e._,a=e.agreementConfig,i=e.getAgreementPath,l=require("./date").default,o=(wx.j("8HM"),Object.create({},{_:{get:function(){return wx.j("ThL"),u},enumerable:!0},__global:{get:function(){return wx.j("svg"),t},enumerable:!0},cwx:{get:function(){return wx.j("NKj"),r},enumerable:!0},agreementConfig:{get:function(){return wx.j("Gh4"),a},enumerable:!0},getAgreementPath:{get:function(){return wx.j("w4L"),i},enumerable:!0},originCPage:{get:function(){return wx.j("EjD"),n},enumerable:!0},Pservice:{get:function(){return wx.j("2RF"),require("./productservice.js").default},enumerable:!0,configurable:!0},BusRouter:{get:function(){return wx.j("QFg"),require("./BusRouter.js").default},enumerable:!0},PageConfig:{get:function(){return wx.j("LzH"),require("./bus.pageConfig")},enumerable:!0},BusDetail:{get:function(){return wx.j("E9r"),require("./BusDetail.js").default},enumerable:!0},URLUtil:{get:function(){return wx.j("zT1"),require("./URLUtil.js").default},enumerable:!0},Utils:{get:function(){return wx.j("QOs"),require("./Utils.js").default},enumerable:!0},cDate:{get:function(){return wx.j("Nmv"),l},enumerable:!0},orderUtils:{get:function(){return wx.j("YIo"),require("./orderUtils.js").default},enumerable:!0},BusConfig:{get:function(){return wx.j("dJA"),require("./busConfig.js").default},enumerable:!0},showCustomNaviBar:{get:function(){return wx.j("dpp"),g},enumerable:!0},BusShared:{get:function(){return wx.j("8dd"),require("./BusShared").default},enumerable:!0,configurable:!0},Storage:{get:function(){return wx.j("4uQ"),require("./Storage.js").default},enumerable:!0},PromiseBuilder:{get:function(){return wx.j("ePZ"),require("./PromiseBuilder").default},enumerable:!0},TaskScheduler:{get:function(){return wx.j("GFI"),require("./TaskScheduler").TaskScheduler},enumerable:!0},Scheduler:{get:function(){return wx.j("KFd"),require("./TaskScheduler").Scheduler},enumerable:!0},createEventManager:{get:function(){return wx.j("El1"),require("./createEventManager").createEventManager},enumerable:!0},EventManager:{get:function(){return wx.j("pRg"),require("./createEventManager").EventManager},enumerable:!0},ubt:{get:function(){return wx.j("y2i"),require("./ubt")},enumerable:!0},traceStep:{get:function(){return wx.j("aD5"),require("./utils/traceStep")},enumerable:!0}}));function g(){return wx.j("9Yq"),-1!=(r.getSystemInfoSync().platform||"").toLowerCase().indexOf("devtools")||function(e,r){wx.j("c2U"),e=e.split("."),r=r.split(".");var t=Math.max(e.length,r.length);for(;e.length<t;)e.push("0");for(;r.length<t;)r.push("0");for(var n=0;n<t;n++){var u=parseInt(e[n]),a=parseInt(r[n]);if(u>a)return 1;if(u<a)return-1}return 0}(r.getSystemInfoSync().version,"7.0.0")>=0}r.busCommon=o,module.exports=o;
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/orderUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("./cwx/index"),t=require("./productservice"),a=require("./utils/traceStep"),o=function(t,o,n){return wx.j("vNF"),new Promise((function(i,u){wx.j("Oox");var c={sbackCallback:function(e){wx.j("2tV");var r={pointName:"afterPayToken",result:1,ext:"收银台支付成功",orderNumber:n};(0,a.point)(r),i(e)},fromCallback:function(r){wx.j("RHc"),console.log(r);var t={pointName:"afterPayToken",result:0,ext:"收银台支付失败",errMsg:JSON.stringify(o),orderNumber:n},o=e(e({},r),{},{type:1});(0,a.point)(t),u(o)},ebackCallback:function(r){wx.j("R61");var t={pointName:"afterPayToken",result:0,ext:"收银台支付失败",errMsg:JSON.stringify(o),orderNumber:n},o=e(e({},r),{},{type:1});(0,a.point)(t),u(o)},rbackCallback:function(r){wx.j("Nv4"),console.log(r);var t=e(e({},r),{},{type:0}),o={pointName:"afterPayToken",result:0,ext:"收银台支付失败",errMsg:JSON.stringify(t),orderNumber:n};(0,a.point)(o),u(t)}};t?c.data=t:o&&(c.serverData=o),r.cwx.payment.callPay2(c)}))},n=function(r){return wx.j("MD4"),t.Pservice.getLaunchPay({orderNumber:r.orderNumber,disableRealNameGuid:!!r.disableRealNameGuid,postPay:"QAPAY"===r.payment||!1,optWrap:r.optWrap}).then((function(r){wx.j("0Hm");var t=r.data&&r.data.evokeCashier||{};if(t.payToken)return e(e({},t),{},{busType:t.busType||14});throw{error:"no pay token"}})).catch((function(e){throw wx.j("UPS"),console.log("get pay param error"),e}))},i=function(r){return wx.j("oM3"),t.Pservice.offlineGetPayParams({orderNumber:r.orderNumber,optWrap:r.optWrap}).then((function(t){wx.j("7hJ"),(0,a.point)({pointName:"afterFetchOfflinePayParams",result:1,ext:"获取支付参数成功",orderNumber:r.orderNumber});var o=t.data&&t.data.payParams||{};if(o.payToken)return e(e({},o),{},{busType:o.busType||14});throw{error:"no pay token"}})).catch((function(e){return wx.j("3hs"),(0,a.point)({pointName:"afterFetchOfflinePayParams",result:1,ext:"获取支付参数失败",errMsg:JSON.stringify(e),orderNumber:r.orderNumber}),n(r)}))},u=function(e){return wx.j("gCL"),e.isOfflinePay?i(e):n(e)};exports.default={pay:function(t,n,i){wx.j("UeH"),r.cwx.showLoading({title:"正在支付..."});var c=r.cwx.getCurrentPage().pageId;return(0,a.stepTrace)({step:a.BUS_PAY_STEP.beforeFetchData,apiName:"getPayParam",pageId:c}),(0,a.point)({pointName:"beforeFetchOfflinePayParams",result:1,ext:"获取支付参数前",orderNumber:t.orderNumber}),u(t).then((function(n){return wx.j("09t"),(0,a.stepTrace)({step:a.BUS_PAY_STEP.afterFetchData,apiName:"getPayParam",pageId:c}),(0,a.point)({pointName:"beforePayToken",result:1,ext:"收银台支付调起前",orderNumber:t.orderNumber}),"QAPAY"===t.payment?(i=n,u=t.orderNumber,wx.j("ZEe"),new Promise((function(t,o){wx.j("Ucx"),r.cwx.payment.withholdPay2({token:i||{},sbackCallback:function(e){wx.j("8TZ");var r={pointName:"afterPayToken",result:1,ext:"收银台支付成功",orderNumber:u};(0,a.point)(r),t(e)},fromCallback:function(r){wx.j("PFs"),console.log(r);var t=e(e({},r),{},{type:1}),n={pointName:"afterPayToken",result:10,ext:"收银台支付失败",errMsg:JSON.stringify(t),orderNumber:u};(0,a.point)(n),o(t)},ebackCallback:function(r){wx.j("voC");var t=e(e({},r),{},{type:1}),n={pointName:"afterPayToken",result:0,ext:"收银台支付失败",errMsg:JSON.stringify(t),orderNumber:u};(0,a.point)(n),o(t)},rbackCallback:function(r){wx.j("1oy"),console.log(r);var t=e(e({},r),{},{type:0}),n={pointName:"afterPayToken",result:0,ext:"收银台支付失败",errMsg:JSON.stringify(t),orderNumber:u};(0,a.point)(n),o(t)}})}))):o(null,n,t.orderNumber);var i,u})).then((function(e){return wx.j("TNk"),r.cwx.hideLoading(),e})).catch((function(e){throw wx.j("IRK"),r.cwx.hideLoading(),e}))},realPay:o,getPayParam:u,getOfflinePayParams:i,addOrder:function(e){wx.j("eQE");var o=e;return r.cwx.showLoading({title:"正在下单..."}),o.isSocket=!1,(0,a.stepTrace)({step:a.BUS_PAY_STEP.beforeFetchData,apiName:"newAddorder"}),t.Pservice.createBookingOrder(o).then((function(e){wx.j("ixh"),(0,a.stepTrace)({step:a.BUS_PAY_STEP.afterFetchData,apiName:"newAddorder"});var t=e.data;if(t.orderNumber){r.cwx.hideLoading();var o=r.cwx.getCurrentPage();return r.cwx.mkt.sendUnionTrace(o,t.orderNumber,"BUS"),t}throw e})).catch((function(e){return wx.j("7VT"),r.cwx.hideLoading(),{message:e.message||"下单失败",code:e.code||"-1001"}}))}};
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/orderUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/productservice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),Object.defineProperty(exports,"Pservice",{enumerable:!0,get:function(){return r.Pservice}}),exports.default=void 0;var r=require("./request"),s=e(require("./busConfig")),o=require("./cwx/index"),n="/restapi/soa2/",a="/restapi/buscommon/index.php?param=/api/home&method=",i=r.Pservice.requestRegister,l={getFromCityList:{baseUrl:"/restapi/busbooking/bus/",url:"getFromCityList.json",noUrlBase:!0,isNew:!0},getToCityList:{baseUrl:"/restapi/busbooking/bus/",url:"getToCityList.json",noUrlBase:!0,isNew:!0},getAtmospherePop:{url:"18734/json/userActivity",baseUrl:n,noUrlBase:!0,isNew:!0},getFromCityListSOA:{baseUrl:n,url:"13906/json/getFromCityList",noUrlBase:!0,isNew:!0},getToCityListSOA:{baseUrl:n,url:"13906/json/getToCityList",noUrlBase:!0,isNew:!0},locationCityList:{baseUrl:n,url:"13025/json/locationCityList",noUrlBase:!0,isNew:!0},fromCitySuggest:{url:"13025/json/fromCitySuggest",isNew:!0,baseUrl:n,noUrlBase:!0},toCitySuggest:{url:"13025/json/toCitySuggest",isNew:!0,baseUrl:n,noUrlBase:!0},getHomeOrder:{baseUrl:n,url:"13025/json/getHomeOrder",noUrlBase:!0,isNew:!0},receSendCoupon:{url:"receivable.sendCoupon",baseUrl:a,extraParam:{ref:"ctrip.h5"}},sendCouponAfterWxOrder:{url:"14338/json/SendCouponAfterWxOrder",noUrlBase:!0,baseUrl:n,isNew:!0},receiveCouponInfoQuery:{url:"20920/json/receiveCouponInfoQuery",noUrlBase:!0,isNew:!0,baseUrl:n},receiveCouponCallBack:{url:"20920/json/receiveCouponCallBack",noUrlBase:!0,isNew:!0,baseUrl:n},machineSendCoupon:{baseUrl:n,url:"13025/json/machineSendCoupon",noUrlBase:!0,isNew:!0},homeCouponNotice:{baseUrl:n,url:"13025/json/homeCouponNotice",noUrlBase:!0,isNew:!0},getWxqrCode:{baseUrl:n,url:"13242/getWxqrCode",noUrlBase:!0,isNew:!0},exchangeAppPath:{url:"12673/exchangeAppPath",baseUrl:n,isNew:!0,baseParam:"",noUrlBase:!0},getShipRecommend:{url:"15123/getIndexRecommend",baseUrl:n,isNew:!0,noUrlBase:!0},getShipNotice:{url:"13025/json/getBusNotice",baseUrl:n,isNew:!0,noUrlBase:!0},getShipCouponData:{url:"15123/getCouponList",baseUrl:n,isNew:!0,noUrlBase:!0},getCouponList:{url:"18734/json/getCoupon",baseUrl:n,isNew:!0,noUrlBase:!0},getNewGuestActivity:{url:"18734/json/newGuestActivity",baseUrl:n,isNew:!0,noUrlBase:!0},getCouponExpireNotice:{url:"13025/json/couponExpireNotice",baseUrl:n,isNew:!0,noUrlBase:!0},getSearchButtonUrl:{url:"13025/json/getSearchButtonUrl",baseUrl:n,isNew:!0,noUrlBase:!0},getOldGuestActivity:{url:"18734/json/oldGuestActivity",baseUrl:n,isNew:!0,noUrlBase:!0}},t={getLaunchPay:{url:"14338/getLaunchPay",baseUrl:n,isNew:!0,noUrlBase:!0},applyRefundNote:{baseUrl:n,url:"14338/json/applyRefundNote",noUrlBase:!0,baseParam:"",isNew:!0},applyRefundProduct:{baseUrl:n,url:"14338/json/applyRefundProduct",noUrlBase:!0,baseParam:"",isNew:!0},orderCancel2:{baseUrl:n,url:"14338/json/cancelOrder?fake=0",noUrlBase:!0,baseParam:"",isNew:!0},orderRefund2:{baseUrl:n,url:"14338/json/applyRefundTicket?fake=0",noUrlBase:!0,baseParam:"",isNew:!0},createBookingOrder:{url:"13906/json/createBookingOrder",baseUrl:n,isNew:!0,noUrlBase:!0},newAddorder:{url:"13906/json/addOrder",baseUrl:n,isNew:!0,noUrlBase:!0,baseParam:"",extraParam:{clientInfo:function(){wx.j("dLG");var e=o.cwx.util.systemInfo||{};return{clientType:e.platform+s.default.suffix,clientDesc:(""+e.model).replace(/<[^>]*>/g,"")+"--"+e.version,clientVersion:s.default.client_version||e.version}}()}},orderDetail:{url:"14338/orderDetail",baseUrl:n,isNew:!0,noUrlBase:!0}},u={busListV2:{url:"13906/json/busListV2",baseUrl:n,isNew:!0,noUrlBase:!0},checkBook:{url:"13906/json/checkTicketBook",baseUrl:n,isNew:!0,noUrlBase:!0},checkBookDate:{url:"20872/json/checkBookDates",isNew:!0,noUrlBase:!0,baseUrl:n},getNoResultRecommend:{url:"20872/json/getNoResultRecommend",isNew:!0,noUrlBase:!0,baseUrl:n},lineRecoverSubscribeStatus:{url:"13906/json/lineRecoverSubscribeStatus",isNew:!0,noUrlBase:!0,baseUrl:n},lineRecoverSubscribe:{url:"13906/json/lineRecover",isNew:!0,noUrlBase:!0,baseUrl:n},confirmPromise:{baseUrl:n,url:"13025/json/confirmPromise",noUrlBase:!0,baseParam:"",isNew:!0},submitConfirmPromise:{baseUrl:n,url:"13025/json/submitConfirmPromise",noUrlBase:!0,baseParam:"",isNew:!0}},U={getCommonPassengers:{url:"14606/GetCommonPassenger.json",baseUrl:n,soa:!0,noUrlBase:!0,extraParam:{ParameterList:[{Key:"BizType",Value:"BUS"},{Key:"BookingType",Value:"B"},{Key:"CipherDataType",Value:"1"},{Key:"ResultDataType",Value:"1"}]}},savePassenger:{url:"14338/savePassenger.json",baseUrl:n,isNew:!0,noUrlBase:!0}},c={getBusDetail:{baseUrl:n,url:"13906/json/getBusDetail",noUrlBase:!0,baseParam:"",isNew:!0},activityXList:{url:"17387/json/activityXList",baseUrl:n,isNew:!0,noUrlBase:!0},getBookingActivity:{url:"17387/json/activityBookingList",baseUrl:n,isNew:!0,noUrlBase:!0},getBookActivityList:{url:"17387/json/activityBookingListV2",baseUrl:n,isNew:!0,noUrlBase:!0},getServiceFeeExplain:{baseUrl:n,url:"13025/json/getServiceFeeExplain",noUrlBase:!0,isNew:!0}},p={point:{baseUrl:n,url:"22044/json/point",isNew:!0,noUrlBase:!0},getRealNamePacket:{domain:"https://gateway.secure.ctrip.com",baseUrl:"/restful/soa2/",url:"14523/sendPacket",soa:!0,noUrlBase:!0},getChildTicketDescription:{baseUrl:n,url:"13025/json/getChildTicketDescription",isNew:!0,noUrlBase:!0},getPurseBalanceFee:{url:"13025/json/getPurseBalanceFee",isNew:!0,baseUrl:n,noUrlBase:!0},getPurseList:{baseUrl:n,url:"13025/json/getPurseList",isNew:!0,noUrlBase:!0},getBusListType:{baseUrl:n,url:"13025/json/getBusListType",noUrlBase:!0,isNew:!0},discountNoticeBeforeBuy:{url:"17387/json/discountNoticeBeforeBuy",baseUrl:n,isNew:!0,noUrlBase:!0}},b={checkIsNewUser:{isNew:!0,baseUrl:n,url:"13025/json/lotterySendCoupon?aparam=1"},getLotteryCouponMsg:{isNew:!0,baseUrl:n,url:"13025/json/getLotteryCouponMsg?aparam=1"},checkBusNewUser:{baseUrl:n,url:"13025/json/checkBusNewUser",isNew:!0,noUrlBase:!0},filteredCouponQuery:{url:"20920/json/filteredCouponQuery",isNew:!0,baseUrl:n,noUrlBase:!0},getMobileByAuth:{url:"user.getBindMobile",baseUrl:a,baseParam:"ref=ctrip.h5&partner=ctrip.app&clientType=wx&version="},getNewGuestActivity:{url:"18734/json/newGuestActivity",baseUrl:n,isNew:!0,noUrlBase:!0},getOldGuestActivity:{url:"18734/json/oldGuestActivity",baseUrl:n,isNew:!0,noUrlBase:!0},newUserSaveCoupon:{url:"13025/json/NewUserSaveCoupon?t=1",isNew:!0,baseUrl:n}},B={getConfigInfo:{url:"13025/json/getConfigInfo",baseUrl:n,isNew:!0,noUrlBase:!0},getShipConfigInfo:{url:"15123/wechatBanner",baseUrl:n,isNew:!0,noUrlBase:!0}};i(l),i(t),i(u),i(U),i(c),i(p),i(b),i(B);var g="/restapi/terminalbooking/storemobile/api/json/";i({aiMiniAppBookingInfo:{baseUrl:g,url:"AIMiniAppBookingInfo",soa:!0,noUrlBase:!0},aiMiniAppAddOrderInfo:{baseUrl:g,url:"AIMiniAppAddOrderInfo",soa:!0,noUrlBase:!0},aiMiniAppUpdateOrderContent:{baseUrl:g,url:"AIMiniAppUpdateOrderContent",soa:!0,noUrlBase:!0},offlineMiniAppSubOrder:{baseUrl:g,url:"OfflineMiniAppSubOrder",soa:!0,noUrlBase:!0,extraParam:{clientType:(wx.j("A7I"),(o.cwx.util.systemInfo||{}).platform+s.default.suffix),clientInfo:function(){wx.j("o1W");var e=o.cwx.util.systemInfo||{};return(""+e.model).replace(/<[^>]*>/g,"")+"--"+e.version}()}},miniAppOrderInfo:{baseUrl:g,url:"MiNiAppOrderInfo",soa:!0,noUrlBase:!0},getLongUrl:{baseUrl:g,url:"GetLongUrl",soa:!0,noUrlBase:!0,extraParam:{clientType:(wx.j("3fU"),(o.cwx.util.systemInfo||{}).platform+s.default.suffix),clientInfo:function(){wx.j("cMo");var e=o.cwx.util.systemInfo||{};return(""+e.model).replace(/<[^>]*>/g,"")+"--"+e.version}()}},getLongUrlTrans:{url:"13025/json/GetLongUrl",baseUrl:n,isNew:!0,baseParam:"",noUrlBase:!0}}),i({offlineMiniAppSubOrderNew:{baseUrl:n,url:"22044/json/OfflineMiniAppSubOrder",isNew:!0,noUrlBase:!0,extraParam:{clientType:(wx.j("tCA"),(o.cwx.util.systemInfo||{}).platform+s.default.suffix),clientInfo:function(){wx.j("76o");var e=o.cwx.util.systemInfo||{};return(""+e.model).replace(/<[^>]*>/g,"")+"--"+e.version}()}},offlineGetPayParams:{baseUrl:n,url:"22044/json/payParams",isNew:!0,noUrlBase:!0},orderConfig:{baseUrl:n,url:"22044/json/orderConfig",isNew:!0,noUrlBase:!0},point:{baseUrl:n,url:"22044/json/point",isNew:!0,noUrlBase:!0}}),i({homePrompt:{url:"13025/ctripxcxHomePromptService",baseUrl:n,isNew:!0,noUrlBase:!0}}),r.Pservice.getBindedPhoneNumber=function(){return wx.j("6dJ"),new Promise((function(e,r){wx.j("utf"),o.cwx.user.getPhoneNumberByTicket?o.cwx.user.getPhoneNumberByTicket((function(r,s,o,n){wx.j("5mH"),0!=r&&(console.warn(o),e("")),console.info("getPhoneNumberByTicket, phoneNumber:"+n+", resCode:"+r+", errMsg:"+o),e(n||"")})):e("")}))};exports.default=r.Pservice;
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/productservice.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=exports.Pservice=void 0;var a=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/objectWithoutProperties"),r=require("./cwx/index"),n=e(require("./busConfig.js")),s=["optWrap"],i=["optWrap"],o=n.default,c=r.cwx.getSystemInfoSync(),l={};if(o.headerControl&&o.headerControl.length>0){var u=o.busHeaderMap[o.headerControl]||{};l=u}var p=exports.Pservice={},f=void 0,d=function(e,a,n,i,u,p,f){return wx.j("Dps"),new Promise((function(f,d){var g=this;wx.j("GCC"),a=a||{};var h=Object.assign({},a),v=h.optWrap,b=t(h,s);if("/restapi/soa2/14338/savePassenger.json"===e){var m={app:o.app,bigChannel:o.big_channel,smallChannel:o.smallchannel,operatSystem:c.platform+o.suffix,bigClientType:o.big_client_type,clientVersion:o.client_version||c.version};b.basicParams=m}else{var x={app:o.app,big_channel:o.big_channel,smallchannel:o.smallchannel,operat_system:c.platform+o.suffix,big_client_type:o.big_client_type,client_version:o.client_version||c.version};b.basic_params=JSON.stringify(x)}var j=function(e){wx.j("90a"),i&&i.call(u||g,e),d(e)},w=!0;b.hasOwnProperty("isSocket")&&(w=b.isSocket,delete b.isSocket);var P=Object.assign({},l);if(b.hasOwnProperty("header")){var S=b.header||{};P=Object.assign({},l,S),delete b.header}var y={url:e,isSocket:w,method:p||"POST",data:b,header:P,success:function(e){wx.j("lGY"),e&&e.data&&e.data.ResponseStatus&&"Success"==e.data.ResponseStatus.Ack?function(e){wx.j("1ae"),n&&n.call(u||g,e),f(e)}(e.data):j(e&&e.data||{messaage:"网络请求失败"})},fail:function(e){wx.j("rsR"),j(e&&e.data||{messaage:"网络请求失败"})}};v&&(y=v(y)),r.cwx.request(y)}))},g=function(e,n,s,u,p,f,d){return wx.j("jHj"),new Promise((function(d,g){var h=this;wx.j("RcZ"),n=n||{};var v=Object.assign({},n),b=v.optWrap,m=t(v,i),x={app:o.app,bigChannel:o.big_channel,smallChannel:o.smallchannel,operatSystem:c.platform+o.suffix,bigClientType:o.big_client_type,clientVersion:o.client_version||c.version};m.basicParams=a(a({},x),m.basicParams||{}),console.log("start request",e);var j=function(e){wx.j("oqc"),u&&u.call(p||h,e),g(e)},w=!0;m.hasOwnProperty("isSocket")&&(w=m.isSocket,delete m.isSocket);var P=Object.assign({},l);if(m.hasOwnProperty("header")){var S=m.header||{};P=Object.assign({},l,S),delete m.header}var y={url:e,isSocket:w,method:f||"POST",data:m,header:P,success:function(t){wx.j("TJI"),console.log("request complete ----",e),t&&t.data?1==t.data.code?function(e){wx.j("fqF"),s&&s.call(p||h,e),d(e)}(a(a({},t.data),{},{code:t.data.code,return:t.data.data,message:t.data.message||""})):j(t.data):j({messaage:"网络请求失败"})},fail:function(a){wx.j("1Qv"),console.log("request fail ----",e,"----",a),j(a&&a.data||{messaage:"网络请求失败"})}};b&&(y=b(y)),r.cwx.request(y)}))},h=function(e){return wx.j("US0"),function(a,t,r,n){var s=this;wx.j("sDW");var i=(e.domain||"")+(e.baseUrl||"/restapi/soa2/")+e.url;if(e.noUrlBase||(i=i.indexOf("?")>=0?i+"&"+(e.baseParam||""):i+"?"+(e.baseParam||"")),a=a||{},e.extraParam)for(var o in e.extraParam)a[o]||(a[o]=e.extraParam[o]);return(e.soa?d:g)(i,a,(function(e){}),(function(e){}),n,e.method,e.needOrigin||!1).then((function(r){return wx.j("u6o"),console.log(r),t&&t.call(n||s,r),e.needLog?v({url:i,params:a,config:e},JSON.stringify(r)):v({url:i,params:a,config:e},JSON.stringify(r).substr(0,100)),r})).catch((function(t){if(wx.j("i6o"),console.log(t),r&&r.call(n||s,t),b({url:i,params:a,config:e},JSON.stringify(t)),!r)throw t}))}},v=function(e,a){wx.j("CSU");var t=r.cwx.getCurrentPage(),n=t&&(t.pageid||t.pageId)||"";t&&t.ubtTrace&&t.ubtTrace(102601,{pageid:n,request:e,response:a})},b=function(e,a){wx.j("vXj");var t=r.cwx.getCurrentPage(),n=t&&(t.pageid||t.pageId)||"";t&&t.ubtTrace&&t.ubtTrace(102602,{pageid:n,request:e,response:"错误信息:"+a})};p.soaFetch=d,p.newFetch=g,p.fetch=g,p.requestContructor=h,p.requestRegister=function(e){for(var a in wx.j("rn7"),e){var t=e[a];p[a]=h(t)}},p.setWrap=function(e){wx.j("P22"),f=e},p.coffeeBeanWrap=function(e){return wx.j("Z3X"),function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments.length>1?arguments[1]:void 0,n=arguments.length>2?arguments[2]:void 0,s=arguments.length>3?arguments[3]:void 0;return wx.j("0GO"),e(a(a({},t),{},{optWrap:f}),r,n,s)}};exports.default=p;
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/ubt.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.completeExposeData=p,exports.default=void 0,exports.exposureElement=s,exports.exposureElementById=i,exports.getExposeData=d,exports.traceClick=x,exports.traceClickEvent=o,exports.ubtDevTrace=n,exports.ubtExposure=u,exports.ubtMetric=a,exports.ubtTrace=r,exports.withTrace=c;var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("./cwx/index");function r(e,r){return wx.j("rFk"),t.cwx.sendUbtByPage.ubtTrace(e,r)}function n(e,r){return wx.j("YZS"),t.cwx.sendUbtByPage.ubtDevTrace(e,r)}function a(e){return wx.j("PjD"),t.cwx.sendUbtByPage.ubtMetric(e)}function u(e,r){return wx.j("tg4"),t.cwx.sendUbtByPage.ubtExposure(e,r)}function c(e){return wx.j("5Yd"),function(t){return wx.j("EnW"),o(t),e(t)}}function o(t){wx.j("2rs");var r=null==t?void 0:t.currentTarget;if(r&&r.id){var n={},a=r.dataset.trace;a&&(n=e({},a));var u=(r.id||"").replace(/\.\_\_index\_.*/i,"");x("".concat(u,"_click"),n)}}function x(r){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};wx.j("trS");var a=t.cwx.getCurrentPage()||{},u=a.pageId;return t.cwx.sendUbtByPage.ubtTrace(r,e({PageId:u},n))}function i(e){wx.j("dfp");var t=d(e);return u(t.ubtName,t.exposeData)}function s(e,t){return wx.j("oxA"),u(e,p(t))}function p(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("BRk");var n=t.cwx.getCurrentPage();return e({PageId:n.pageId},r)}function d(e){wx.j("Z4J");var t=p(null==e?void 0:e.exposeData);return{ubtName:((null==e?void 0:e.id)||"").replace(/\.\_\_index\_.*/i,"")+"_exposure",exposeData:t}}exports.default={ubtDevTrace:n,ubtTrace:r,ubtMetric:a,ubtExposure:u,withTrace:c,traceClickEvent:o,traceClick:x,exposureElementById:i,exposureElement:s,getExposeData:d};
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/ubt.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/utils/getBusTagInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(e){wx.j("x5L");var x=e.shiftType,c=e.shiftTypeDesc,y=e.passStationList,T=e.busLineTypeInfo,f=e.overNightDesc,v=[];if(a(e)||o(e)||p(e)){var h=e.extraData,j=h.businessTypeName;h.fromTimeType,h.isMergePackage;v.push({title:j,desc:"专线特色：提供直达机场或景区线路，其他跨城线路可含免费上门接送、多上下车点、升级豪华车型等服务。"})}else t(x)?v.push({title:"流水班",desc:c||"多班次滚动发车，每班间隔一段时间发车/坐满发车"}):s(x)&&v.push({title:"加班车",desc:"该班次为节假日客流较大时，车站临时加开的班次。加班车退改签规则请以车站实际公示为准"});r(e,T)?v.push({title:"过路车",desc:"以下信息仅供参考，以实际行车路线为准。途径上下车点可能不在车站内，部分班次在服务区下车",passStationList:u(y)}):i(T)&&v.push({name:"中转车",desc:"".concat(T.typeDesc)});n(e)&&v.push({name:"过夜车",desc:f});return v},exports.formatPassStation=u,exports.isAirportType=a,exports.isCityType=o,exports.isFlowType=t,exports.isOverNight=n,exports.isOvertimeType=s,exports.isPassType=r,exports.isShowPointBusTypeDialog=function(e){if(wx.j("9rR"),e){var t=(e||{}).extraJsonData;if(t){var s=(t=JSON.parse(t)).businessType;return 1===s||0===s||4===s}}return!1},exports.isTransitType=i,exports.isTripType=p;var e=require("../../../../@babel/runtime/helpers/objectSpread2");function t(e){return wx.j("O47"),1===e}function s(e){return wx.j("e7p"),2===e}function r(e,t){return wx.j("U39"),t&&"1"===t.busType||e.isWayStation}function i(e){return wx.j("fE2"),e&&"2"===e.busType}function n(e){return wx.j("mr6"),!!e.overNight}function a(e){wx.j("b1z");var t=e.extraData;return!!t&&4===t.businessType}function p(e){wx.j("1hp");var t=e.extraData;if(t){var s=t.businessType;return 0===s||1===s||4===s}return!1}function o(e){wx.j("5YD");var t=e.extraData;return!!t&&1===t.businessType}function u(t){wx.j("kf2");var s=t.length;return t.map((function(t,r){wx.j("mW9");var i="";1===t.stationType&&(i="上车点"),2===t.stationType&&(i="下车点"),r===s-1&&(i="终点站"),0===r&&(i="始发站");var n=0===r||r===s-1,a=!!(t.flag||t.stationType&&n||t.stationType),p=e({},t);return p.stationTip=i,p.isActivity=a,p}))}
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/utils/getBusTagInfo.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/utils/getBusTagName.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getBusTagName=function(s){wx.j("Zrs");var p=s.shiftType,i=s.busLineTypeInfo,r=[];(0,e.isTripType)(s)?r.push("旅游专线"):(0,e.isAirportType)(s)?r.push("机场巴士"):(0,e.isCityType)(s)?r.push("城际专线"):(0,e.isFlowType)(p)?r.push("流水班"):(0,e.isOvertimeType)(p)&&r.push("加班车");(0,e.isPassType)(s,i)?r.push("过路车"):(0,e.isTransitType)(i)&&r.push("中转车");(0,e.isOverNight)(s)&&r.push("过夜车");return r.join("·")};var e=require("./getBusTagInfo");
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/utils/getBusTagName.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/utils/supportPassengerTypes.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.formatSupportPassengerTypes=function(e){return wx.j("vua"),(e||["身份证"]).join("|")};
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/utils/supportPassengerTypes.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/commons/utils/traceStep.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.BUS_PAY_STEP_TRACE_KEY=exports.BUS_PAY_STEP=void 0,exports.point=function(e){return wx.j("3cs"),e.pointTime=(new Date).format("yyyy-MM-dd hh:mm:ss"),t.Pservice.point(e).then((function(e){wx.j("BwJ"),console.log("res",e)}))},exports.stepTrace=x;var e=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../cwx/index"),t=require("../productservice"),a=require("../ubt");global.appStartTime=global.appStartTime||(new Date).getTime();var o=exports.BUS_PAY_STEP_TRACE_KEY="o_bus_pay_operation_step",n=exports.BUS_PAY_STEP={appLaunch:"appLaunch",pageLoad:"pageLoad",getParams:"getParams",beforeFetchData:"beforeFetchData",afterFetchData:"afterFetchData",beforeLogin:"beforeLogin",afterLogin:"afterLogin",beforeRetryLogin:"beforeRetryLogin",afterRetryLogin:"afterRetryLogin",unLogin:"unLogin",beforeJump:"beforeJump",beforePay:"beforePay",afterPay:"afterPay",error:"error",jsError:"jsError",end:"end"},i={appLaunch:"页面启动完成",pageLoad:"正在打开页面",getParams:"正在解析路径",beforeLogin:"正在登录",afterLogin:"登录成功",beforeRetryLogin:"重试登录",afterRetryLogin:"登录成功",unLogin:"登录失败",beforeJump:"正在跳转页面",beforeFetchData:"正在请求数据",afterFetchData:"请求数据成功",beforePay:"正在准备支付",afterPay:"支付完成",error:"啊哦，出错了",jsError:"啊哦，出错了呀",end:"扫码流程结束"},p=global.appStartTime,s=global.appStartTime,c=function(e,r,t){wx.j("Hag");try{t(e,JSON.stringify(r))}catch(e){console.log("error---")}};function f(e){wx.j("Bp0"),(0,a.ubtMetric)({name:"o_bus_pay_operation_step_metric",tag:{pageId:e.pageId||0,step:e.step||"unknown",appid:e.appid||"0"},value:e.durationFromLast})}var u,g=[],d=function(){wx.j("K8U"),g.splice(0,g.length)},m=function(e){wx.j("cpM"),g.push(e)},b=function(){return wx.j("VlO"),g};function x(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("8Fh");var g=(new Date).getTime(),x=g-p,l=g-s;p=g;var h=r.cwx.getCurrentPage()||{},y=h.pageId,_=e({stepTime:g,startTime:s,durationFromStart:l,durationFromLast:x,appid:r.__global.appId,pageId:y},t);m(_),_.step===n.pageLoad&&(u=w()),_.step===n.end?(c(o,{allTraceSteps:b()},a.ubtTrace),d(),u&&u()):(c(o,_,a.ubtTrace),f(_));var L={step:_.step,time:new Date(g).format("yyyy-MM-dd hh:mm:ss"),message:i[_.step]||"未知"};_.step===n.jsError&&(L.errorInfo=_.errorInfo),r.cwx.Observer.noti("o_bus_step_trace_print",L)}function w(){wx.j("KWt");var e=function(e,r){wx.j("3PW");try{var t=JSON.stringify(e);x({step:n.jsError,stepTime:(new Date).getTime(),errorInfo:t,inPromise:r}),console.log(t)}catch(e){console.log(e)}},t=function(r){wx.j("U2e"),e(r,!0)};return r.cwx.onError(e),r.cwx.canIUse("onUnhandledRejection")&&r.cwx.onUnhandledRejection(t),function(){wx.j("hz7"),r.cwx.offError(e),r.cwx.canIUse("offUnhandledRejection")&&r.cwx.offUnhandledRejection(t)}}!function(){if(wx.j("sJV"),r.cwx.canIUse("getPerformance")){var e=r.cwx.getPerformance().createObserver((function(r){wx.j("Ein");var t=r.getEntries()||[];t&&t.forEach((function(r){wx.j("nGU"),e.disconnect();var t=r.name,a=r.path,o=r.startTime;if(t===n.appLaunch&&"pages/bus/router/index"===a){var i=(new Date).getTime(),p=r.duration,s=i-o;x({step:n.appLaunch,startTime:o,stepTime:i,duration:r.duration,durationFromLast:p,durationFromStart:s})}}))}));e.observe({entryTypes:["navigation"]})}}();
},{isPage:false,isComponent:false,currentFile:'pages/bus/commons/utils/traceStep.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/cwx/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=exports.cwx=exports.__global=exports._=exports.CPage=void 0;var e=require("../../../cwx/cwx.js");global.appStartTime=global.appStartTime||(new Date).getTime();var a=global.cwx||{},l=exports.cwx=a.cwx||e.cwx;exports.CPage=a.CPage||e.CPage,exports.__global=a.__global||e.__global,exports._=a._||e._;global.globalData=global.globalData||{},l.config.init();exports.default=l;
},{isPage:false,isComponent:false,currentFile:'pages/bus/cwx/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./common/index");module.exports=e;
},{isPage:false,isComponent:false,currentFile:'pages/bus/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/index/mock.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.responseData=exports.atmosphereData=void 0;exports.atmosphereData={button:"立即使用",subTitle:"幸运用户专享补贴  抽免单返现",url:"https://contents.ctrip.com/activitysetupapp/mkt/index/shipnewman",jumpUrl:123,prizeList:[{prizeType:"coupon",price:"5",title:"船票限时立减券",desc:"无门槛通用",homePrizeTitle:"下单立减",homePrizeDesc:"5元",listPrizeTitle:"下单立减",listPrizeDesc:"5元"},{prizeType:"freeOrder",price:"免单",title:"船票限时立减券",desc:"无门槛通用",homePrizeTitle:"限时抽",homePrizeDesc:"免单",listPrizeTitle:"限时抽",listPrizeDesc:"100%"}],headUrl:"https://pages.c-ctrip.com/bus-images/2023/10/head2.png",titleUrl:"https://pages.c-ctrip.com/bus-images/2023/10/title.png",smallIconUrl:"https://pages.c-ctrip.com/bus-images/2023/10/small_gift.png",bigIconUrl:"https://pages.c-ctrip.com/bus-images/ship_newUser/%E7%A4%BC%E7%9B%92icon.gif",smallTitleUrl:"https://pages.c-ctrip.com/bus-images/2023/10/good_gift2.png",bigTitleUrl:"https://pages.c-ctrip.com/bus-images/2023/10/good_gift1.png",buttonUrl:"https://pages.c-ctrip.com/bus-images/2023/10/btn_bg.png",countDownUrl:"https://pages.c-ctrip.com/bus-images/2023/10/count_down.png",showCouponDialog:!0,prizeItemBg:"https://pages.c-ctrip.com/bus-images/2023/10/coupon_bg.png",expireUrl:"https://pages.c-ctrip.com/bus-images/2023/10/tag.png",homeBannerBg:"https://pages.c-ctrip.com/bus-images/2023/10/bannerBg1.png",listBannerBg:"https://pages.c-ctrip.com/bus-images/2023/10/bannerBg2.png",contentColorList:["#FFBECB","#FFE5DB"],bookHeadUrl:"https://pages.c-ctrip.com/bus-images/ship_newUser/%E5%A1%AB%E5%86%99%E9%A1%B5%E6%8C%BD%E7%95%99%E5%BC%B9%E7%AA%97%E6%A0%87%E9%A2%98.png",isNewGest:!0,expireTime:"2023-12-22 21:00:00"},exports.responseData={code:1,message:null,data:{activityName:"ship_new_user_2023",title:"新人出航礼包",subTitle:"首单享立减 抽免单返现",button:"立即使用",url:"https://contents.ctrip.com/activitysetupapp/mkt/index/shipnewman",jumpUrl:null,expireTime:"2023-12-22 23:59:59",prizeList:[{prizeType:"coupon",prizeCode:"487432332",price:"5",title:"船票限时立减券",desc:"无使用门槛",shortDesc:"下单立减5元",expireTime:"2023-12-22 23:59:59",jumpUrl:null,manualCollect:!1,extJson:null,homePrizeTitle:"下单立减",homePrizeDesc:"5元",listPrizeTitle:"下单立减",listPrizeDesc:"5元"},{prizeType:"freeOrder",prizeCode:"10QCLYMD000010001",price:"免单",title:"下单赢全额返现",desc:"限时24小时",shortDesc:"抽免单机会",expireTime:"2023-12-23 15:51:21",jumpUrl:null,manualCollect:!1,extJson:null,homePrizeTitle:null,homePrizeDesc:null,listPrizeTitle:null,listPrizeDesc:null}],couponABVersion:"D",headUrl:null,titleUrl:null,smallIconUrl:null,bigIconUrl:null,smallTitleUrl:null,bigTitleUrl:null,buttonUrl:null,countDownUrl:null,showCouponDialog:null,prizeItemBg:null,expireUrl:null,homeBannerBg:null,listBannerBg:null,contentColorList:null,bookHeadUrl:null,isNewGest:!0,lineDesc:null}};
},{isPage:false,isComponent:false,currentFile:'pages/bus/index/mock.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/taroCommon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[2655],{32253:function(e,t,n){var r=n(93212),o=(n(91780),n(32180).window);function a(){return wx.j("wkb"),(new o.Date).getTime()}function i(e){wx.j("RBF");var t=(0,r.Z)(e);return null!=e&&("object"==t||"function"==t)}function c(e){if(wx.j("Flz"),"number"==typeof e)return e;if(i(e)){var t="function"==typeof e.valueOf?e.valueOf():e;e=i(t)?t+"":t}return"string"==typeof e?+e:NAN}var s=Math.max,u=Math.min;t.Z=function(e,t,n){wx.j("RDq");var r,o,l,f,d,p,w=0,h=!1,x=!1,g=!0;if("function"!=typeof e)throw new TypeError("Expected a function");function v(t){wx.j("vWm");var n=r,a=o;return r=o=void 0,w=t,f=e.apply(a,n)}function m(e){return wx.j("jon"),w=e,d=setTimeout(y,t),h?v(e):f}function j(e){wx.j("AyG");var n=e-p;return void 0===p||n>=t||n<0||x&&e-w>=l}function y(){wx.j("7Zs");var e=a();if(j(e))return b(e);d=setTimeout(y,function(e){wx.j("A9q");var n=t-(e-p);return x?u(n,l-(e-w)):n}(e))}function b(e){return wx.j("7Cu"),d=void 0,g&&r?v(e):(r=o=void 0,f)}function S(){wx.j("KnY");var e=a(),n=j(e);if(r=arguments,o=this,p=e,n){if(void 0===d)return m(p);if(x)return d=setTimeout(y,t),v(p)}return void 0===d&&(d=setTimeout(y,t)),f}return t=c(t)||0,i(n)&&(h=!!n.leading,l=(x="maxWait"in n)?s(c(n.maxWait)||0,t):l,g="trailing"in n?!!n.trailing:g),S.cancel=function(){wx.j("yYs"),void 0!==d&&clearTimeout(d),w=0,r=p=o=d=void 0},S.flush=function(){return wx.j("yxo"),void 0===d?f:b(a())},S}},26875:function(e,t,n){n.d(t,{_:function(){return o._},z4:function(){return o.__global},Y8:function(){return o.cwx},N$:function(){return a.Pservice},cg:function(){return c.a},Pz:function(){return u.a},fz:function(){return f.a},WE:function(){return p.a},cQ:function(){return h.a},oG:function(){return g.a},zB:function(){return m.a},fd:function(){return y.a},rQ:function(){return S.a},Ke:function(){return C.a},Oh:function(){return P.TaskScheduler},u4:function(){return T.createEventManager},uM:function(){return L.a}});var r=n(91780),o=(n(57798),n(33675)),a=(n(39270),n(95524)),i=n(3609),c=n.n(i),s=n(44750),u=n.n(s),l=n(76678),f=n.n(l),d=n(23600),p=n.n(d),w=n(84231),h=n.n(w),x=n(93850),g=n.n(x),v=n(93125),m=n.n(v),j=n(91525),y=n.n(j),b=n(23946),S=n.n(b),k=n(93935),C=n.n(k),P=n(13044),T=n(87809),E=n(57897),L=n.n(E);n(62408),a.Pservice.setWrap(r.wrapOpt),c().setLoginFunc((0,r.wrapLogin)(o.cwx.user.login))},14020:function(e,t,n){function r(e){var t=e.selectX,n=e.detail;wx.j("6sc");var r=n||{},o=r.serviceChargeInfo,a={fromName:r.fromCity,toName:r.toCity},i={fromName:r.fromStation,toName:r.toStationShow},c="0",s=[],u=[],l=[];if(o&&o.price&&s.push({name:"serviceFee",price:o.price}),t){var f=t.type,d=t.attachPackages,p=t.payShowPrice;c=t.channelId;var w=function(e){var t=e.pkgType,n=e.price;wx.j("2jZ"),"insurance"===t?s.push({name:"insurance",price:n}):"fiveMin"===t&&s.push({name:"fiveMinute",price:n})};"group"===f?d&&d.forEach((function(e){wx.j("Gvv");var t=e.showPrice,n=e.extraMap,r=e.packageCode,o=(n||{}).packageType;w({pkgType:o,price:t}),exclusionProductList.includes(o)&&(u.push(r),0===e.showPrice&&l.push(o))})):w({pkgType:f,price:p})}return{couponParams:{products:s,city:a,station:i,level:1},channelId:c,exclusionPackageCode:u,exclusionProducts:l}}n.d(t,{Z:function(){return r}}),n(91780)},46097:function(e,t,n){n.d(t,{Sj:function(){return w},em:function(){return f},gW:function(){return p},NG:function(){return u}});var r=n(22276),o=n(298),a=(n(91780),n(26875)),i=n(22937);function c(e,t,n){wx.j("Nau"),e&&"x_original"!==e.channelName&&(e.excludeTicketPrice=e.showPriceAndServerFee||e.excludeTicketPrice),e.originalImage="https://pages.c-ctrip.com/bus-resource/busxcx/X-test-icon/icon-%E6%99%AE%E9%80%9A%E8%B4%AD%E7%A5%A8.png";var r=e||{},o=r.extraMap,i=void 0===o?{}:o,c=r.type,s=r.attachPackages,u=(r.tags||[]).map((function(e){return wx.j("rfT"),{icon:"",id:a.cQ.randomString(8),tagList:[{text:e.key},{text:e.value,highLight:!0}]}})),l=i||{},f=l.extraInfo,d=l.modalTags,p=l.xTags,w=l.fwbProductImage,h=l.fwbName,x=l.fwbSubTitle,g=l.fwbExtraInfo,v=l.fwbDesc;try{p=p?JSON.parse(p):[],d=d?JSON.parse(d):[]}catch(e){p=[],d=[]}var m=a.cQ.formatHighLight(f),j=p&&p.map((function(e){wx.j("4RI");var t=a.cQ.formatHighLight(e.value);return{icon:"Y"===e.key?"icon-yes":"icon-no",id:a.cQ.randomString(8),tagList:t}})),y=d&&d.map((function(e){wx.j("h2M");var t=a.cQ.formatHighLight(e.value);return{icon:"Y"===e.key?"icon-yes":"icon-no",id:a.cQ.randomString(8),tagList:t}})),b=[];"group"===c&&(s&&s.forEach((function(e){wx.j("I4Q");var t=e||{},n=t.extraMap,r=t.title,o=n||{},a=o.fwbProductImage,i=o.fwbSubTitle,c=o.fwbDesc,s=o.fwbExtraInfo,u=o.packageType;a&&r&&"allRound"!==u&&b.push({productImage:a,productTitle:r,productSubTitle:i,productExtraInfo:s,productDesc:c?JSON.parse(c):[]})})),b.push({productImage:w,productTitle:h,productSubTitle:x,productExtraInfo:g,productDesc:v?JSON.parse(v):[]})),e.extraMap&&e.extraMap.channelType&&(e.recommendTitle=e.extraMap.channelType),e.iconImageSrc="https://pic.c-ctrip.com/bus/resource/list/icon_".concat(e.type||"original",".png");var S=e.priceDetails&&e.priceDetails.reduce((function(e,t){return e+t.price}),0);e.xListSavePrice=S,e.tagList=u,e.xTagList=j,e.modalTagList=y,e.bannerTag=m,e.productList=b,e.isInsurance=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("eEX");var t=(e.type||"").toLowerCase(),n=(e.extraMap.packageType||"").toLowerCase();return t.indexOf("insurance")>=0||n.indexOf("insurance")>=0}(e),t&&(e.xPosition=t),n&&(e.channelId=n),function(e){if(wx.j("a0M"),e.extraInfo=e.extraMap||{},e.extraInfo){var t=e.extraInfo,n=t.member,r=t.grade,o=t.newGuest,a=t.ali,i=t.marketing;o&&o.quality?(e.extraInfo.newGuestQuality=o.quality,e.extraInfo.newGuestPackageCode=o.packageCode,e.extraInfo.displayQuality=o.quality):(n&&n.quality&&(e.extraInfo.memberQuality=n.quality,e.extraInfo.memberPackageCode=n.packageCode),r&&r.quality&&(e.extraInfo.gradeQuality=r.quality,e.extraInfo.gradePackageCode=r.packageCode),a&&a.quality&&(e.extraInfo.aliQuality=a.quality,e.extraInfo.aliPackageCode=a.packageCode),i&&i.quality&&(e.extraInfo.marketingQuality=i.quality,e.extraInfo.marketingPackageCode=i.packageCode),e.extraInfo.displayQuality=(e.extraInfo.gradeQuality||0)+(e.extraInfo.memberQuality||0)+(e.extraInfo.aliQuality||0)+(e.extraInfo.marketingQuality||0))}}(e)}function s(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"book",n=arguments.length>2?arguments[2]:void 0;return wx.j("5Vw"),(e||[]).forEach((function(e){wx.j("5wJ"),c(e,t,n)})),e}function u(e){wx.j("kEA");var t={},n=e.xlist||[],r=e.extend||{},o=r.xListShowNum,a=r.maxCouponPrice,i=r.serviceFee;return o&&(t.xListShowNum=o||5),a&&a>0&&(t.maxCouponPrice=a),t.serviceFee=i||0,t.xList=s(n,"list"),t.hasX=t.xList.length>0,t}function l(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"bus";wx.j("bQA");var r=null,a=0;e.forEach((function(e,t){wx.j("Icv"),e.tagList&&e.tagList.length>a&&(a=e.tagList.length)}));var c=new Array(a).fill(0).map((function(e,t){return t})),s=[{id:0,channelId:"0",packageCode:"0",tag:"",title:"无保障",packageName:"无保障",payShowPrice:0,selected:!0,tagList:[],showTagsLength:c,extraMap:r}];return e.forEach((function(e,r){wx.j("Xik");var a,u=(e.extraMap||{}).insuranceLink,l=void 0===u?"":u;if(l)try{a=JSON.parse(l)}catch(t){a=(0,i.Z)(e,n)}else a=(0,i.Z)(e,n);s.push((0,o.Z)((0,o.Z)({},e),{},{channelId:t,id:e.packageCode+"_"+r,localClause:a,showTagsLength:c}))})),s}function f(e,t){wx.j("UQC");var n=e||{},r=n.channelId,o=n.attachPackages,a=n.channelMainTitle,i=n.channelSubTitle,c=n.channelDesc,u=void 0===c?"本模块为投保页面，由携程保险代理有限公司管理并运营。请仔细阅读投保须知等内容，并知晓承保保险公司和产品条款内容。为确保您的投保权益，您的投保信息轨迹将被记录。":c,f=d(l(s(o,"book",null==t?void 0:t.channelId),null==t?void 0:t.channelId),t);return e?{insuranceChannelId:r,insuranceChannelMainTitle:a,insuranceChannelSubTitle:i,insuranceChannelDesc:u,insuranceList:f}:{insuranceChannelId:"0",insuranceChannelMainTitle:"",insuranceChannelSubTitle:"",insuranceChannelDesc:"",insuranceList:[]}}function d(e,t){wx.j("t7r");var n="0";return t&&t.isInsurance&&0!=t.packageCode&&(n=t.packageCode),e.forEach((function(e){wx.j("Etg"),e.packageCode===n||e.defaultOpen||e.packageCode===(t&&t.packageCode)?e.selected=!0:e.selected=!1})),e}function p(e,t){var n;wx.j("Rhm");var o=e.tollUpgradePriv||e.freeUpgradePriv||e.easyRefund||{};return{salePackageList:d((0,r.Z)(s((null===(n=e.easyRefund)||void 0===n?void 0:n.attachPackages)||[],"book",null==t?void 0:t.channelId)),t),salePackageChannelMainTitle:o.channelMainTitle,salePackageChannelSubTitle:o.channelSubTitle}}function w(e,t){return wx.j("Frf"),s(e||[],"book",null==t?void 0:t.channelId)}},28612:function(e,t,n){n.d(t,{IQ:function(){return o},Cq:function(){return a},_$:function(){return i},Vn:function(){return c},Cu:function(){return s},bX:function(){return u},ZP:function(){return f}});var r=n(298);function o(e){return wx.j("OLc"),1===e}function a(e){return wx.j("eY9"),2===e}function i(e,t){return wx.j("YQP"),t&&"1"===t.busType||e.isWayStation}function c(e){return wx.j("PHB"),e.transferPorts&&e.transferPorts.length>0}function s(e){return wx.j("web"),!!e.overNight}function u(e){wx.j("zwC");var t=e.extraData;if(t){var n=t.businessType;return 0===n||1===n||4===n}return!1}function l(e){wx.j("Rm7");var t=e.length;return e.map((function(e,n){wx.j("bGU");var o="";1===e.stationType&&(o="上车点"),2===e.stationType&&(o="下车点"),n===t-1&&(o="终点站"),0===n&&(o="始发站");var a=0===n||n===t-1,i=!!(e.flag||e.stationType&&a||e.stationType),c=(0,r.Z)({},e);return c.stationTip=o,c.isActivity=i,c}))}function f(e){wx.j("u7l");var t=e.shiftType,n=e.shiftTypeDesc,r=e.passStationList,f=e.busLineTypeInfo,d=e.overNightDesc,p=e.transferDesc,w=e.fromTimeDesc,h=[];if(o(t)?h.push({title:"流水班",desc:n||w||"多班次滚动发车，每班间隔一段时间发车/坐满发车"}):a(t)&&h.push({title:"加班车",desc:"该班次为节假日客流较大时，车站临时加开的班次。加班车退改签规则请以车站实际公示为准"}),i(e,f)?h.push({title:"过路车",desc:"以下信息仅供参考，以实际行车路线为准。途径上下车点可能不在车站内，部分班次在服务区下车",passStationList:l(r)}):c(e)&&h.push({title:"中转车",desc:p||"中转提醒：本次行程需在中途下车后换乘车辆。"}),s(e)&&h.push({title:"过夜车",desc:d}),h.length>0&&(function(e){wx.j("lIC");var t=e.extraData;return!!t&&4===t.businessType}(e)||function(e){wx.j("MTs");var t=e.extraData;return!!t&&1===t.businessType}(e)||u(e))){var x=e.extraData,g=x.businessTypeName;x.fromTimeType,x.isMergePackage,h=[{title:g,desc:"专线特色：提供直达机场或景区线路，其他跨城线路可含免费上门接送、多上下车点、升级豪华车型等服务。"}].concat(h)}return h}n(91780)},22937:function(e,t,n){function r(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bus";if(wx.j("KE3"),"ship"===t)return{leftClause:[{title:"投保须知",key:"insuranceNotice",url:e.descUrl},{title:"免责说明",key:"disclaimer",url:"https://pages.c-ctrip.com/bus-resource/SHIP_insurance/insuranceclause/%E5%85%8D%E8%B4%A3%E8%AF%B4%E6%98%8E.html"},{title:"保险条款",key:"insurancePolicy",url:"https://pages.c-ctrip.com/bus-resource/SHIP_insurance/insuranceclause/%E4%BF%9D%E9%99%A9%E6%9D%A1%E6%AC%BE.html"},{title:"被保险人同意声明",key:"insuranrantAgreeNote",url:"https://pages.c-ctrip.com/bus-resource/SHIP_insurance/Customer-notification/%E8%A2%AB%E4%BF%9D%E9%99%A9%E4%BA%BA%E5%90%8C%E6%84%8F%E5%A3%B0%E6%98%8E.pdf"}],rightClause:[{title:"个人信息保护政策",key:"privacyPolicy",url:"https://pages.c-ctrip.com/bus-resource/SHIP_insurance/Customer-notification/%E9%9A%90%E7%A7%81%E6%94%BF%E7%AD%96.pdf"},{title:"客户告知书",url:"https://pages.c-ctrip.com/bus-resource/SHIP_insurance/Customer-notification/%E5%AE%A2%E6%88%B7%E5%91%8A%E7%9F%A5%E4%B9%A6.pdf",key:"userNotification"}]};var n=e.title,r=n.indexOf("基础")>-1;return{leftClause:[{title:"投保须知",key:"insuranceNotice",url:e.descUrl},{title:"免责说明",key:"disclaimer",url:r?"https://pages.c-ctrip.com/bus-images/busapp/%E6%B3%B0%E5%BA%B7.html":"https://pages.c-ctrip.com/bus-images/busapp/%E5%85%8D%E8%B4%A3%E8%AF%B4%E6%98%8E.html"},{title:"保险条款",key:"insurancePolicy",url:r?"https://pages.c-ctrip.com/bus-images/busapp/%E6%B3%B0%E5%BA%B7%E6%9D%A1%E6%AC%BE.html":"https://pages.c-ctrip.com/bus-images/busapp/%E4%BC%97%E5%AE%89%E4%BF%9D%E9%99%A9%E6%9D%A1%E6%AC%BE.html"},{title:"被保险人同意声明",key:"insuranrantAgreeNote",url:"https://pages.c-ctrip.com/bus-images/busapp/%E8%A2%AB%E4%BF%9D%E9%99%A9%E4%BA%BA%E5%90%8C%E6%84%8F%E5%A3%B0%E6%98%8E.html"}],rightClause:[{title:"个人信息保护政策",key:"privacyPolicy",url:"https://pages.c-ctrip.com/bus-images/busapp/%E9%9A%90%E7%A7%81%E6%94%BF%E7%AD%96.html"},{title:"客户告知书",url:"https://pages.c-ctrip.com/bus-images/busapp/%E5%AE%A2%E6%88%B7%E5%91%8A%E7%9F%A5%E4%B9%A6.pdf",key:"userNotification"}]}}n.d(t,{Z:function(){return r}}),n(91780)},20132:function(e,t,n){n.d(t,{Do:function(){return f},hk:function(){return s},nE:function(){return d},tR:function(){return c}}),n(91780);var r=n(298),o=n(26875);function a(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];wx.j("3nu");var t=e.map((function(e,t){return(0,r.Z)((0,r.Z)({},e),{},{_choosetime:e.selected&&e._choosetime||e.updateTimeStamp})}));return t=o._.sortBy(t,(function(e){return-e._choosetime}))}var i=n(32180).window,c=function(e){if(wx.j("qDB"),!e||e.length<=0)return!1;var t=e.toLowerCase().match(/\w/g);if(e.match(/^\d{17}[\dx]$/i)){for(var n=0,r=[7,9,10,5,8,4,2,1,6,3,7,9,10,5,8,4,2],o=0;o<17;o++)n+=parseInt(t[o],10)*r[o];return"10x98765432".charAt(n%11)===t[17]&&!!e.replace(/^\d{6}(\d{4})(\d{2})(\d{2}).+$/,"$1-$2-$3")}return!!e.match(/^\d{15}$/)&&!!e.replace(/^\d{6}(\d{2})(\d{2})(\d{2}).+$/,"19$1-$2-$3")},s=function(e){if(wx.j("aO0"),!e||e.length<=0)return"";var t=e.substring(6,12),n=t.substring(0,4),r=t.substring(4,6),o=t.substring(6);return"".concat(n,"-").concat(r,"-").concat(o)},u=function(e){if(wx.j("Vzu"),!function(e){return wx.j("nU0"),/^[1-9]\d{5}[1-9]\d{3}((0[1-9])|(1[0-2]))((0[1-9])|([1-2][0-9])|(3[0-1]))\d{3}(\d|x|X)$/.test(e)}(e))return-1;var t,n=s(e).split("-"),r=n[0],o=n[1],a=n[2],c=new i.Date,u=c.getFullYear(),l=c.getMonth()+1,f=c.getDate();if(u===r)t=0;else{var d=u-r;if(d>0)if(l===o)t=f-a<0?d-1:d;else t=l-o<0?d-1:d;else t=-1}return t-0},l=function(e){if(wx.j("J85"),!e)return-1;var t,n=e.split("-"),r=n[0],o=n[1],a=n[2],c=new i.Date,s=c.getFullYear(),u=c.getMonth()+1,l=c.getDate();if(s===r)t=0;else{var f=s-r;if(f>0)if(u===o)t=l-a<0?f-1:f;else t=u-o<0?f-1:f;else t=-1}return t-0};function f(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];wx.j("Jdy");var t=[],n=0,r=0,o=0,i=0,c=!1;e.forEach((function(e){if(wx.j("M2F"),e.idcards&&e.idcards.length>0||(e.selected=!1),e.selected){if(t.push(e),e.birthday)l(e.birthday)>=18&&(c=!0);else e.commonPassengerCardList&&e.commonPassengerCardList.forEach((function(e){(wx.j("VWj"),"1"===e.cardType)&&(u(e.cardNo)>=18&&(c=!0))}));e.isChildTicket?r+=1:e.isTakeChildTicket?o+=1:n+=1,e.child&&(i+=1)}}));var s=t.filter((function(e){return e.isRealnamePassenger})),f=s.length>0?reaNamePassengners[0]:void 0,d=a(e);return{realNamePassenger:f,passengerList:d,allPassengerList:e,selPassengerList:t,childCount:r,takeChildCount:o,childIdCardCount:i,adultCount:n,isHasAdult:c}}function d(e,t){var n=t.isSaleChildTicket,r=t.isSaleTakeChildTicket;return wx.j("fes"),function(){wx.j("Prd");var t=e&&e.filter((function(e){return wx.j("9to"),!(!n&&"C"===e.passengerType||!r&&"T"===e.passengerType)}));return e&&t.length>2?t.length:2}()}},1772:function(e,t,n){n.d(t,{Z:function(){return ye},J:function(){return je}});var r=n(298),o=n(57042),a=n(24460),i=n(20597),c=n(21867),s=n(45023),u=n(91780),l=(n(90201),n(65542)),f=n(92954),d=n(26875),p=[];(0,u.initCoffeebeanTaro)({path:"pages/bus/taro/",code:"CB43b4a2245a14563ea2c1337123d1aa76",bizCode:"BUS",orderid:0,requestConfig:{getRootID:function(e,t){wx.j("3US");try{if("string"==typeof t.data.data&&p.some((function(t){return e.indexOf(t)>-1}))){var n=JSON.parse(t.data.data);return n.msgID?n.msgID:""}}catch(e){return""}}}},{cwx:d.Y8});var w=d.Pz.pageId,h=d.uM.getExposeData,x=function(e){function t(e){var n;(0,o.Z)(this,t),n=(0,i.Z)(this,t,[e]),(0,s.Z)(n,"pageQuery",{}),(0,s.Z)(n,"routerInfo",void 0),(0,s.Z)(n,"_pageId_","");var r=(0,f.getCurrentInstance)().router;return console.log(r),n.pageQuery=r.params,n.routerInfo=r,n.autoExpose=2,n.exposeThreshold=.5,n.exposeDuration=1e3,n.__page.autoExpose=2,n.__page.exposeThreshold=.5,n.__page.exposeDuration=1e3,n.getExposeData=h.bind(n),n.checkPerformance=!0,u.trackPage&&(0,u.trackPage)(),(0,u.trackInitData)("cwxBus",d.Y8.bus,(function(e){wx.j("9j2"),d.Y8.bus=e})),console.log("token-----",(0,u.getToken)()),n}return(0,c.Z)(t,e),(0,a.Z)(t,[{key:"pageId",get:function(){return this._pageId_||(this._pageId_=w(this.__page)),this._pageId_}},{key:"getPageId",value:function(){return wx.j("SA9"),this.pageId}}])}(l.Z),g=n(71515),v=n(68118),m=n(95308),j=d.Ke.create("BUS_BOOK_INPUT",!1,u.wrapCWXStorage),y="PARENT_INFO",b="BUS_PHONE_NUMBER",S="PSG_S",k={getSelectedPassengers:function(){wx.j("1ej");var e=j.get(S);return e&&e.length>0?e:[]},storeSelectedPassengers:function(e){return wx.j("xr0"),j.set(S,e)},getStoredPhoneNumber:function(){wx.j("eui");var e=j.get(b);return e&&e.length>0?e:""},storePhoneNumber:function(e){wx.j("DJJ"),j.set(b,e)},getParentInfo:function(){wx.j("V53");var e=j.get(y);return e&&e.parentName?e:{}},storeParentInfo:function(e){wx.j("gqC"),j.set(y,e)}};function C(e){return wx.j("DeU"),d.N$.coffeeBeanWrap(d.N$.getServiceFeeExplain)({website:e}).then((function(e){return wx.j("su7"),e.data})).catch((function(e){return wx.j("n8L"),{}}))}function P(){wx.j("sMW");return{busDetail:{},savePrice:0,totalPrice:0,totalOriginPrice:0,priceList:[],priceTicket:[],priceSale:[],priceDeCount:[],phoneNumber:"",policyHolder:{parentName:"",parentIdNumber:""},showPriceDetail:!1,showConfirmChildInfo:!1,confirmChildInfo:!1,confirmChildInfoMessage:"",enableBackupLine:!1}}var T={state:P(),effects:function(e){return{getBusDetail:function(t){return(0,m.Z)((0,v.Z)().m((function n(){return(0,v.Z)().w((function(n){for(;;)switch(n.n){case 0:return wx.j("2nS"),n.a(2,d.fz.getBusDetail(t).then((function(t){return wx.j("kKU"),t&&e.bookParams.update({busDetail:t}),t})))}}),n)})))()},getServiceFeeExplain:function(e,t){return(0,m.Z)((0,v.Z)().m((function e(){var n,r,o,a;return(0,v.Z)().w((function(e){for(;;)switch(e.n){case 0:return wx.j("J0p"),o=t.bookParams,a=(null==o||null===(n=o.busDetail)||void 0===n||null===(n=n.detail)||void 0===n||null===(n=n.tempFields)||void 0===n?void 0:n.website)||(null==o||null===(r=o.busDetail)||void 0===r||null===(r=r.detail)||void 0===r||null===(r=r.tempFields)||void 0===r?void 0:r.webiste),e.a(2,C(a))}}),e)})))()},getStoredPhoneNumber:function(){return(0,m.Z)((0,v.Z)().m((function t(){return(0,v.Z)().w((function(t){for(;;)switch(t.n){case 0:return wx.j("VTq"),t.a(2,(wx.j("7ru"),new Promise((function(e,t){wx.j("Ht2");var n=k.getStoredPhoneNumber();if(!n)return d.N$.coffeeBeanWrap(d.N$.getBindedPhoneNumber)().then((function(t){wx.j("iRN"),e(t)})).catch((function(t){wx.j("McC"),e("")}));e(n)}))).then((function(t){return wx.j("ZJR"),e.bookParams.update({phoneNumber:t}),t})))}}),t)})))()},storePhoneNumber:function(e,t){wx.j("Dzc");var n=t.bookParams.phoneNumber;k.storePhoneNumber(n)},storeParentInfo:function(e,t){wx.j("HxW");var n=t.bookParams.policyHolder;k.storeParentInfo(n)},getParentInfo:function(){return wx.j("yAr"),k.getParentInfo()},setParentInfo:function(t){return(0,m.Z)((0,v.Z)().m((function n(){var r,o,a;return(0,v.Z)().w((function(n){for(;;)switch(n.n){case 0:return r=t.idCardNo,o=t.name,wx.j("tNw"),a={parentName:o,parentIdNumber:r},n.n=1,e.bookParams.update({policyHolder:a});case 1:return n.n=2,e.bookParams.storeParentInfo(a);case 2:return n.a(2)}}),n)})))()}}},reducers:{clear:function(){return wx.j("90n"),P()},update:function(e,t){return wx.j("zSz"),(0,r.Z)((0,r.Z)({},e),t)},unselectInsurance:function(e){wx.j("zLh");var t=e.busDetail.selectX;t&&t.isInsurance&&(t.cancel=!0)},showConfirmChildInfo:function(e,t){return wx.j("XWn"),(0,r.Z)((0,r.Z)({},e),{},{showConfirmChildInfo:!0,confirmChildInfoMessage:t})},toggleCheckConfirmChildInfo:function(e){return wx.j("tNn"),(0,r.Z)((0,r.Z)({},e),{},{confirmChildInfo:!e.confirmChildInfo})},toggleXPackageSelected:function(e){wx.j("GNo");var t=e.busDetail.selectX;t&&(t.selected=!t.selected)},toggleShowPriceDetail:function(e){return wx.j("CCV"),(0,r.Z)((0,r.Z)({},e),{},{showPriceDetail:!e.showPriceDetail})},toggleBackupLine:function(e){return wx.j("J4B"),(0,r.Z)((0,r.Z)({},e),{},{enableBackupLine:!e.enableBackupLine})}}},E=n(32180).window,L=(0,s.Z)((0,s.Z)((0,s.Z)((0,s.Z)((0,s.Z)({},"1","身份证"),"2","护照"),"7","回乡证"),"8","台胞证"),"4","军官证");function I(e){return wx.j("oM8"),"C"===(e.passengerType||"A").toUpperCase()}function _(e){return wx.j("DWd"),"T"===(e.passengerType||"A").toUpperCase()||"TC"===(e.passengerType||"A").toUpperCase()||"X"===(e.passengerType||"A").toUpperCase()}function N(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"身份证",n=arguments.length>2?arguments[2]:void 0,r=arguments.length>3?arguments[3]:void 0;wx.j("qX0"),n||(n=e.updateTimeStamp?e.updateTimeStamp:(new E.Date).getTime()),e.passengerType=e.passengerType||"A";var o=[];(e.commonPassengerCardList||[]).forEach((function(e){wx.j("Kv5"),"1"===e.cardType?e.no=(e.cardNo||"").replace(/^(\d{4})(.{11})(\w{3})/g,(function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return"".concat(t[1]).concat(t[2].replace(/./g,"*")).concat(t[3])})):"2"===e.cardType?e.no=(e.cardNo||"").replace(/^(\w{1})(.*)/g,(function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return"".concat(t[1]).concat(t[2].replace(/./g,"*"))})):e.no=e.cardNo||"",e.text=L[e.cardType],e.type=e.cardType,t.indexOf(e.text)>=0&&e.cardNo&&L[e.cardType]&&o.push(e)}));var a=o=o.sort((function(e,t){return e.cardType<t.cardType?-1:0}));if(!e.confirmType||"1"!==e.confirmType&&"2"!==e.confirmType)for(var i=e.commonPassengerCardList,c=void 0===i?[]:i,s=0;s<c.length;s++){var u=c[s];if(u.cardType&&u.cardNo){e.confirmType=u.cardType;break}}r&&t.indexOf(L[e.confirmType])<0&&(e.confirmType="1");var l=d._.find(o,(function(t){return t.cardType===e.confirmType}))||{},f=I(e),p=_(e),w=e.birthday,h=e.passengerID,x=p?"携童票":f?"儿童票":"成人票",g=e.cNName,v="".concat(e.eNFirstName,"/").concat(e.eNLastName),m="2"===l.type?v:g;m||(m=g||v);var j={};return Object.assign(j,e,{updateTimeStamp:a.length?n:0,idcards:a,idcard:l,isChildTicket:f,isTakeChildTicket:p,birth:w,id:h,ptypeText:x,cname:g,EName:v,name:m}),j}function O(e){var t=e.passengerList,n=void 0===t?[]:t,r=e.selPassengerList,o=void 0===r?[]:r,a=e.supportPassengerTypes,i=e.isSaleChildTicket,c=(e.isSaleTakeChildTicket,e.maxSaleTicketNumber);wx.j("glH");var s=[],u=[],l=(new E.Date).getTime(),f={};o&&o.length>0&&o.forEach((function(e){wx.j("Uki"),e.selected&&(I(e)&&!i&&(e.selected=!1),_(e)&&(e.selected=!1)),f[e.passengerID]=e.selected}));var d=0;return n.forEach((function(e,t){wx.j("lZp");var n=N(e,a,l,!0),r=!1;d<c&&f[n.passengerID]&&n.idcards.length>0&&(r=!0,d+=1),n.selected=r,n.selected&&(n.updateTimeStamp=l+1e3-t),n.idcards.length>0?s.push(n):(n.selected=!1,u.push(n))})),s.concat(u)}var D=n(20132);function B(){wx.j("uyA");return{realNamePassenger:{},allPassengerList:[],passengerList:[],selPassengerList:[],isSaleChildTicket:!1,isSaleTakeChildTicket:!1,supportPassengerTypes:"身份证",showPsgLength:2,maxSaleTicketNumber:5,adultCount:0,childCount:0,takeChildCount:0,isHasAdult:!1}}var A=d.Ke.create("BUS_BOOK_INPUT",!1,u.wrapCWXStorage),R="PSG_S",Z={state:(0,r.Z)({},B()),effects:function(e){return{useCommonPassenger:function(t,n){var o=this;return(0,m.Z)((0,v.Z)().m((function t(){var a,i,c,s,u,l,f,d,p,w,h,x,g,m,j,y;return(0,v.Z)().w((function(t){for(;;)switch(t.n){case 0:return wx.j("KiI"),t.n=1,o.getCommonPassengers();case 1:return a=t.v,t.n=2,o.getStoredSelectedPassengers();case 2:return i=t.v,c=n.bookParams,s=c.busDetail||{},u=s.supportPassengerTypes,l=void 0===u?"身份证":u,f=s.isSaleChildTicket,d=void 0!==f&&f,p=s.isSaleTakeChildTicket,w=void 0!==p&&p,h=s.maxSaleTicketNumber,g=O({passengerList:a,selPassengerList:i,supportPassengerTypes:l,isSaleChildTicket:d,isSaleTakeChildTicket:w,maxSaleTicketNumber:x=void 0===h?5:h}),m=(0,D.Do)(g),j=m.selPassengerList,y=(0,D.nE)(j,{isSaleChildTicket:d,isSaleTakeChildTicket:w}),e.passengers.update((0,r.Z)((0,r.Z)({},m),{},{showPsgLength:y,isSaleChildTicket:d,isSaleTakeChildTicket:w,supportPassengerTypes:l,maxSaleTicketNumber:x})),t.a(2,g)}}),t)})))()},getCommonPassengers:function(){return(0,m.Z)((0,v.Z)().m((function e(){return(0,v.Z)().w((function(e){for(;;)switch(e.n){case 0:return wx.j("1fI"),e.a(2,d.N$.coffeeBeanWrap(d.N$.getCommonPassengers)({}).then((function(e){if(wx.j("PQv"),e.commonPassengers&&e.commonPassengers.length>0)return e.commonPassengers;throw e})).catch((function(e){return wx.j("qc0"),[]})).then((function(e){return wx.j("k3N"),e})))}}),e)})))()},getStoredSelectedPassengers:function(){return(0,m.Z)((0,v.Z)().m((function e(){return(0,v.Z)().w((function(e){for(;;)switch(e.n){case 0:return wx.j("lWf"),e.a(2,k.getSelectedPassengers())}}),e)})))()},storeSelectedPassengers:function(){var e=arguments;return(0,m.Z)((0,v.Z)().m((function t(){var n;return(0,v.Z)().w((function(t){for(;;)switch(t.n){case 0:return n=e.length>0&&void 0!==e[0]?e[0]:[],wx.j("d2b"),t.a(2,A.set(R,n))}}),t)})))()},resetSelectedPassengers:function(){var t=arguments,n=this;return(0,m.Z)((0,v.Z)().m((function o(){var a,i,c,s,u,l,f,d;return(0,v.Z)().w((function(o){for(;;)switch(o.n){case 0:a=t.length>0&&void 0!==t[0]?t[0]:[],i=t.length>1?t[1]:void 0,wx.j("oQd"),c=i.passengers,s=c.isSaleChildTicket,u=c.isSaleTakeChildTicket,l=(0,D.Do)(a),f=l.selPassengerList,d=(0,D.nE)(f,{isSaleChildTicket:s,isSaleTakeChildTicket:u}),e.passengers.update((0,r.Z)((0,r.Z)({},l),{},{showPsgLength:d})),n.storeSelectedPassengers(f);case 1:return o.a(2)}}),o)})))()},togglePassengerSelected:function(t,n){var o=this;return(0,m.Z)((0,v.Z)().m((function a(){var i,c,s,u,l;return(0,v.Z)().w((function(a){for(;;)switch(a.n){case 0:wx.j("qJe"),i=n.passengers,c=i.passengerList,(s=c.map((function(e){return wx.j("rvR"),(0,r.Z)({},e)})))[t].selected=!s[t].selected,u=(0,D.Do)(s),l=u.selPassengerList,e.passengers.update(u),o.storeSelectedPassengers(l);case 1:return a.a(2)}}),a)})))()}}},reducers:{clear:function(){return wx.j("AZ1"),B()},update:function(e,t){return wx.j("90I"),(0,r.Z)((0,r.Z)({},e),t)}}},M=n(68277),W=n(28612);function F(e){wx.j("5FD");var t=e||[];return t.forEach((function(e){wx.j("NOV"),e._show=!0,e.id=d.cQ.randomString(8);var t=e.ticketUnitOriginalPrice||e.ticketUnitSalePrice,n=e.ticketUnitReducedPrice,r=e.discountTagList&&e.discountTagList.length?e.discountTagList[0]:"";if(e.showPrice=t,e.reducePrice=n,e.discountTagList=r,e.businessType,e.toStationList&&e.toStationList.length){var o=e.toStationList.length;e._toStationName=e.toStationList[o-1].stationAddress}else e._toStationName=e.toStationShow||e.toStation;try{if(e.tempFields.extraJsonData){var a=JSON.parse(e.tempFields.extraJsonData);if(e.isFloatTime="3"==a.fromTimeType,e.passStationDesc=a.pathStation||"",a.tag&&a.tag.length>0){var i=a.tag.map((function(e){return wx.j("tia"),e.tagName})).join(" ");e.extraTag=i,e.extraData=a}}}catch(e){console.log(e)}e.tagName=function(e){wx.j("waV");var t=e.shiftType,n=e.busLineTypeInfo,r=[];if((0,W.bX)(e)){var o=e.extraData.businessTypeName;r.push(o)}return(0,W.IQ)(t)?r.push("流水班"):(0,W.Cq)(t)&&r.push("加班车"),(0,W._$)(e,n)?r.push("过路车"):(0,W.Vn)(e)&&r.push("中转车"),(0,W.Cu)(e)&&r.push("过夜车"),r.join("·")}(e)})),t}var U=["bizType"];function V(e){wx.j("y2j");var t=e.bizType,n=(0,M.Z)(e,U);return d.N$.coffeeBeanWrap(d.N$.busListV2)(n).then((function(e){return wx.j("vEW"),function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bus";wx.j("VvQ");var n=e.data||{},r=n[t]||{},o=r.data,a={data:o,message:e.message};if(!o.busList||Array.isArray(o.busList)&&0===o.busList.length)return a.loadFailed=!0,a;a.loadFailed=!1;var i=F(o.busList),c=i.filter((function(e){return e.isBookable})),s=i.filter((function(e){return!e.isBookable}));return s.length,c.length>0&&s.length>0?c[c.length-1].isShowExpendunable=!0:s.length>0&&(s[0].isShowExpendunable=!0),a.data.busList=c.concat(s),a.data.ableList=c,a.data.unableList=s,a}(e,t)})).catch((function(){return wx.j("LXa"),{loadFailed:!0,data:{resultType:4,loadFailed:!0,ableList:[],unableList:[],busList:[]}}}))}var Q=n(32180).window,H=["周日","周一","周二","周三","周四","周五","周六"];function X(e,t){wx.j("ey4");var n=t.data||{},o=!n.extraInfo||n.extraInfo.needBookDates;return n.ableList&&n.ableList.length>0||!o?Promise.resolve(t):d.N$.coffeeBeanWrap(d.N$.checkBookDate)({fromCity:e.fromCity,toCity:e.toCity,fromDate:e.fromDate}).then((function(e){var t;return wx.j("5OG"),console.log(e),e.data&&e.data.forEach((function(e){wx.j("VyK"),e.date=new Q.Date(e.fromDate.replace(/\-/g,"/")).format("MM-dd"),e.price=e&&e.lowerPrice&&e.lowerPrice.length>0?"".concat(1*(e.lowerPrice-0)):"";var n=new Q.Date(e.fromDate).getDaySymbol();n||(n=H[new Q.Date(e.fromDate).getDay()]),e.day=n,"无票"!==e.cnt&&e.canBook&&(t=!0)})),t?e.data:[]})).catch((function(e){return wx.j("Ubw"),[]})).then((function(e){wx.j("pQ8");var n=(0,r.Z)({},t);return!n.message&&e.length>0&&(n.message="此线路为隔日发车，\n游游建议您选择以下有班次的日期"),n.recommendDate=e,n}))}function q(e,t){wx.j("EIV");var n=t.data||{},o=!n.extraInfo||n.extraInfo.hasPlanA;return n.ableList&&n.ableList.length>0||!o?Promise.resolve(t):d.N$.coffeeBeanWrap(d.N$.getNoResultRecommend)({fromCity:e.fromCity,fromCityId:e.fromCityID,toCity:e.toCity,toCityId:e.toCityID,date:e.date||e.fromDate}).then((function(e){wx.j("ngO"),console.log(e);var t=e.planA&&e.planA.planAList||[];return t.length>0?t:[]})).catch((function(e){return wx.j("rIA"),[]})).then((function(e){wx.j("zxc");var n=(0,r.Z)({},t);return!n.message&&e.length>0&&(n.message="为您推荐以下出行方式"),n.recommendData=e,n}))}function G(e){return wx.j("iTS"),d.N$.coffeeBeanWrap(d.N$.getShipNotice)(e).then((function(e){if(wx.j("M8H"),e&&1===e.code&&e.data){var t=e.data;return{content:t.content,title:t.title}}throw e})).catch((function(e){wx.j("qpV"),console.log(e)}))}var J=n(98482),Y=n(82021);function z(e){var t=e.fromCity,n=e.toCity,r=e.utmSource,o=e.website,a=e.bigChannel,i=e.pageType,c=void 0===i?0:i;wx.j("PBW");var s={fromCity:t,toCity:n,utmSource:r,fromStation:t,toStation:n,type:c,website:o};return a&&(s.basicParams={bigChannel:a}),d.N$.coffeeBeanWrap(d.N$.getShipCouponData)(s).then((function(e){if(wx.j("nLp"),console.log("res-----",e),e&&e.data&&e.data.couponList&&e.data.couponList.length>0)return e.data;throw e})).catch((function(e){return wx.j("MWK"),console.log("err-----",e),{}}))}var $=function(e){return e[e.Loading=0]="Loading",e[e.Success=1]="Success",e[e.Failed=2]="Failed",e[e.ReLoading=3]="ReLoading",e}($||{}),K=["00:00-06:00","06:00-12:00","12:00-18:00","18:00-24:00"];function ee(){return wx.j("2xI"),{busListData:{},pageParams:{selectFromStationList:[],selectToStationList:[],selectTimeRange:[],date:""},listData:[],loadingStatus:$.Loading,recommendData:[],recommendDate:[],selectTimeRange:[],message:"",loadFailed:!1,extraInfo:{},fromStationList:[],toStationList:[],timeRangeList:K,showUnableList:!1,scanId:"",showExpandItem:{},expandXList:[],reloadList:!0,busNotice:void 0}}var te=[],ne={state:(0,r.Z)({},ee()),effects:function(e){return{refreshData:function(e,t){var n=this;return(0,m.Z)((0,v.Z)().m((function o(){var a,i,c,s;return(0,v.Z)().w((function(o){for(;;)switch(o.n){case 0:return wx.j("xwl"),a=t.busList,i=a.pageParams,console.log("params----",i),c=d.cQ.getUtmSource(),s={fromCity:i.fromCity,fromCityId:i.fromCityID,toCity:i.toCity,toCityId:i.toCityID,fromStation:"",toStation:"",fromDate:i.date,utmsource:c,fromStationList:i.selectFromStationList||[],toStationList:i.selectToStationList||[],fromTimeList:(i.selectTimeRange||[]).map((function(e){return wx.j("Cc8"),K.indexOf(e)+1})),busListExtendParams:{busMixType:1},supportIntervalSch:!0,bizType:i.bizType||"bus",website:i.website||"",webSiteList:i.webSiteList?i.webSiteList.split(","):i.website},n.update({loadingStatus:e?$.ReLoading:$.Loading}),o.a(2,(0,d.rQ)({list:V(s),busNotice:G({location:2,fromCity:s.fromCity,toCity:s.toCity})}).then((function(e){wx.j("oJq");var t=e.list,n=e.busNotice;return(t=t||{}).busNotice=n,t})).then((function(e){return X(s,e)})).then((function(e){return q(s,e)})).then((function(e){var t;wx.j("vxU"),console.log("res----",e);var o=e.data||{},c=e.message||"",u=e.loadFailed||!1,l=(o.fromStationInfoList||[]).map((function(e){return e.name})),f=o.toStationList||[],p=o.extraInfo||{},w=e.busNotice;console.log("busNotice----",w);var h=i.selectTimeRange&&i.selectTimeRange.length>0||i.selectFromStationList&&(null===(t=i.selectFromStationList)||void 0===t?void 0:t.length)>0||i.selectToStationList&&i.selectToStationList.length>0;4==o.resultType||o.busList&&0!==o.busList.length||!h?p.showTrimFilter=!1:p.showTrimFilter=!0;var x=o.busList||[];h||l.length>1||f.length>1||x.length>1?p.showFilter=!0:p.showFilter=!1;var g=(0,r.Z)((0,r.Z)({},a),{},{busListData:o,fromStationList:l,toStationList:f,extraInfo:p,message:c,showUnableList:!1,loadFailed:u,loadingStatus:u?2:1,scanId:d.cQ.uuid(),recommendData:e.recommendData||[],recommendDate:e.recommendDate||[],reloadList:!0,busNotice:w});return(0,Y.Ww)({list:o.busList,ableList:o.ableList,unableList:o.unableList,recommendData:e.recommendData||[],recommendDate:e.recommendDate||[]},s,g.scanId),n.updateDisplay(g)})))}}),o)})))()},getCouponWindowData:function(e,t){return(0,m.Z)((0,v.Z)().m((function e(){var n,r,o,a;return(0,v.Z)().w((function(e){for(;;)switch(e.n){case 0:return wx.j("B3y"),n=t.busList,r=n.pageParams,console.log("params----",r),o=d.cQ.getUtmSource(),a={fromCity:r.fromCity,toCity:r.toCity,website:r.website,utmSource:o,pageType:3},r.bigChannel&&(a.bigChannel=r.bigChannel),e.a(2,z(a))}}),e)})))()},toggleShowUnableList:function(e,t){var n=this;return(0,m.Z)((0,v.Z)().m((function e(){var r;return(0,v.Z)().w((function(e){for(;;)switch(e.n){case 0:return wx.j("e7K"),r=t.busList,e.a(2,n.update({showUnableList:!r.showUnableList}))}}),e)})))()},confirmFilter:function(e,t){wx.j("pXH");var n=t.busList,o=n.pageParams;return this.update((0,r.Z)((0,r.Z)({},n),{},{pageParams:(0,r.Z)((0,r.Z)({},o),e)})),this.refreshData(!0)},nearByDataFilter:function(e){wx.j("TZF");var t=e.list,n=e.pageParams,r=n.selectFromStationList,o=n.selectToStationList,a=[],i=[];return r&&r.length&&!o?null==t||t.map((function(e){wx.j("sdp"),-1!==r.indexOf(e.fromStation)?a.push(e):i.push(e)})):o&&o.length&&!r?null==t||t.map((function(e){wx.j("sBB"),-1!==o.indexOf(e.toStation)?a.push(e):i.push(e)})):r&&r.length&&o&&o.length?null==t||t.map((function(e){wx.j("SH3"),r.includes(e.fromStation)&&o.includes(e.toStation)?a.push(e):i.push(e)})):a=t,{eligibleBus:a,nearByBus:i}},updateDisplay:function(e){var t=this;return(0,m.Z)((0,v.Z)().m((function n(){var o,a,i,c,s,u,l,f,d,p,w,h,x,g,m,j,y,b,S,k,C,P,T;return(0,v.Z)().w((function(n){for(;;)switch(n.n){case 0:if(wx.j("h5G"),o=e.busListData,e.fromStationList,e.toStationList,a=e.message,e.loadFailed,i=e.loadingStatus,c=void 0===i?0:i,s=e.recommendData,u=void 0===s?[]:s,l=e.recommendDate,f=void 0===l?[]:l,e.showUnableList,d=e.busNotice,p=e.pageParams,w=o.busList,h=void 0===w?[]:w,x=o.ableList,g=void 0===x?[]:x,m=o.unableList,j=void 0===m?[]:m,y=o.resultType,b=void 0===y?4:y,S=[],d&&d.title&&S.push({type:"top-notice",id:"top-notice-content"}),k="",0===h.length&&0===u.length&&0===f.length&&(k="noResult-center"),!(c>0&&1===b&&0===g.length)){n.n=1;break}S.push({type:"message",value:"该条件下无可售班次, 请重新搜索～",messageClass:k,id:"top-message-none"}),n.n=5;break;case 1:if(!(c>0)||2!==b&&3!==b){n.n=2;break}u.length>0||f.length>0?S.push({type:"message",value:"暂未查询到您搜索的班次，为您推荐如下出行方案：",messageClass:k,id:"top-message-recommend"}):S.push({type:"message",value:a,messageClass:k,id:"top-message-message"}),n.n=5;break;case 2:if(4!==b){n.n=3;break}S.push({type:"message",value:"很抱歉，暂未查到您搜索的班次",messageClass:k,id:"top-message-nodata"}),n.n=5;break;case 3:return console.log(p,"pageParams"),n.n=4,t.nearByDataFilter({list:g,pageParams:p});case 4:C=n.v,P=C.eligibleBus,T=C.nearByBus,P.length?T.length?((S=S.concat(P)).push({type:"nearBy",value:"".concat(p.fromCity,"-").concat(p.toCity)}),S=S.concat(T)):S=S.concat(g):(S.push({type:"message",value:"您搜索的线路暂无可订班次，为您推荐以下线路",messageClass:"",id:"top-message-recommend"}),S.push({type:"nearBy",value:"".concat(p.fromCity,"-").concat(p.toCity)}),S=S.concat(T));case 5:return j.length>0&&S.push({type:"showUnableList",id:"show-un-able-list-button"}),n.a(2,t.update((0,r.Z)((0,r.Z)({},e),{},{listData:S})))}}),n)})))()}}},reducers:{clear:function(e,t){return wx.j("QIB"),ee()},revert:function(e){if(wx.j("xeT"),console.log("pageParams revert----",e),te.length>0){var t=te.pop();return console.log("pageParams revert----",JSON.stringify(t)),t}return ee()},update:function(e,t){return wx.j("oQ7"),(0,r.Z)((0,r.Z)({},e),t)},updatePageParams:function(e,t){return wx.j("ptr"),(0,r.Z)((0,r.Z)({},e),{},{pageParams:(0,r.Z)((0,r.Z)({},e.pageParams),t)})},setPageParams:function(e,t){return wx.j("zLO"),te.push((0,J.Z)(e)),console.log("pageParams push----",JSON.stringify(e)),(0,r.Z)((0,r.Z)({},e),{},{pageParams:(0,r.Z)((0,r.Z)({},e.pageParams),t)})}}},re={showOcr:!1,fromScan:!1,title:"编辑乘客",name:"",firstName:"",lastName:"",cardNo:"",birthDay:"",startDateRange:"",endDateRange:"",ticketTypeList:[],passengerTypeIndex:0,supportPassengerTypes:["身份证"],selectedCardTypeIndex:0,cardType:1,childTicketTips:["1. 身高1.2米-1.5米的儿童，可购买儿童票","2. 身高1.5米以上的儿童，需购买全价票","3. 儿童不能独自乘车，须成人陪同","4. 请根据儿童实际身高购票，检票乘车时会测量身高，若因身身高不符无法进站，我司不承担责任"],takeChildTicketTips:["1. 根据规定，1.2米以下儿童乘车可购买携同票 (不提供座位)，身高1.2米至1.5米的儿童可购买半价儿童票，身高超过1.5米的儿童必须购买全票。","2. 请根据儿童实际身高购票，检票时会有相应的检查限制，不符合规定条件的，车站有权要求用户补购差价，我司不承担因儿童身高与所购车票不符而无法进展的责任。","3.一张全票限购一张儿童票，每位成人旅客携带免费儿童超过一人或要求提供座位的，请按规定购买儿童半价票或者全票。","4.实行携童票主要是控制超载的儿童人数，以免发生意外；如您有携带免票儿童出行计划时，请在网上购票过程中申报，我司不承担您不事前申报所造成的的所携带儿童不能同行的责任。","5.如所购班次免票儿童计划（班车核定载客人数的10%）已用完，请改乘其他班次或购买儿童票。"]},oe={state:(0,r.Z)({},re),effects:function(e){return{}},reducers:{update:function(e,t){return wx.j("XKl"),(0,r.Z)((0,r.Z)({},e),t)},clear:function(e){return wx.j("WfX"),(0,r.Z)((0,r.Z)({},re),{},{ticketTypeList:[],supportPassengerTypes:["身份证"]})}}};function ae(e){return wx.j("VDH"),d.N$.coffeeBeanWrap(d.N$.getBookActivityList)((0,r.Z)((0,r.Z)({},e),{},{basicParams:{bigChannel:"bus"}})).then((function(e){return wx.j("9rx"),console.log(e),e.data})).catch((function(e){return wx.j("q6X"),console.log(e),{}}))}var ie=n(46097);function ce(e,t,n){wx.j("NpW");var r;return(r=e.findIndex((function(e){return e.selected})))<=0?{selectedIndex:r,title:t||"添加保障",subTitle:n||"保险可以犹豫, 风险不可演习",color:"#FF7929",image:"http://pic.c-ctrip.com/pic/bus/resource/app/book_insurance_tip.png"}:{selectedIndex:r>=0?r:0,title:t||"出行保障",subTitle:"保障已领取，出行更安心",color:"#00B87A",image:"http://pic.c-ctrip.com/pic/bus/resource/app/book_insurance_tip_sel.png"}}function se(e,t,n){wx.j("GOA");var r=!1;return e.forEach((function(e){wx.j("KC9"),e.selected&&e.showPrice>=0&&(r=!0)})),r?{title:t||"出行保障",subTitle:"",color:"#00B87A",image:"http://pic.c-ctrip.com/pic/bus/resource/app/book_sale_tip_sel.png"}:{title:t||"添加保障",subTitle:"",color:"#FF7929",image:"http://pic.c-ctrip.com/pic/bus/resource/app/book_sale_tip.png"}}function ue(){wx.j("AOe");return{recommendList:[],insuranceChannelId:"0",insuranceChannelMainTitle:"",insuranceChannelSubTitle:"",insuranceChannelDesc:"",insuranceList:[],insuranceHeaderConfig:{selectedIndex:0,title:"  ",subTitle:" ",color:"",image:""},salePackageChannelId:"",salePackageChannelMainTitle:"",salePackageChannelSubTitle:"",salePackageList:[],salePackageHeaderConfig:{title:" ",subTitle:" ",color:"",image:""}}}var le={state:(0,r.Z)({},ue()),effects:function(e){return{getBookActivityList:function(t,n){return(0,m.Z)((0,v.Z)().m((function n(){var o,a,i,c,s,u,l,f,d,p,w,h,x,g,m,j,y,b,S,k,C,P,T,E,L,I;return(0,v.Z)().w((function(n){for(;;)switch(n.n){case 0:return wx.j("6xR"),o=t.busNumber,a=t.fromCity,i=t.fromDate,c=t.fromStation,s=t.fromTime,u=t.fullPrice,l=t.symbol,f=t.toCity,d=t.toStation,p=t.utmSource,w=t.exclusionPackageCode,h=t.channelId,x=t.selectX,g={busNumber:o,channelId:h,fromCity:a,fromDate:i,fromStation:c,fromTime:s,fullPrice:u,packageCodes:w,symbol:l,toCity:f,toStation:d,utmSource:p,exclusionPackageCode:w},n.n=1,ae(g);case 1:return m=n.v,j=(0,ie.em)(m.accidentInsurance,x),y=(0,ie.gW)(m,x),b=(0,ie.Sj)(m.buttonRecommend,x),S=y.salePackageChannelMainTitle,y.salePackageChannelSubtitle,k=y.salePackageList,C=j.insuranceList,P=j.insuranceChannelMainTitle,T=j.insuranceChannelSubTitle,E=ce(C||[],P,T),L=se(k||[],S),I=(0,r.Z)((0,r.Z)((0,r.Z)({},j),y),{},{salePackageHeaderConfig:L,insuranceHeaderConfig:E}),e.bookSale.update((0,r.Z)((0,r.Z)((0,r.Z)({},j),y),{},{recommendList:b,salePackageHeaderConfig:L,insuranceHeaderConfig:E})),n.a(2,I)}}),n)})))()},cancelAllInsurance:function(){return(0,m.Z)((0,v.Z)().m((function t(){return(0,v.Z)().w((function(t){for(;;)switch(t.n){case 0:return wx.j("XKL"),t.n=1,e.bookSale.unselectAllInsurance();case 1:return t.n=2,e.bookParams.unselectInsurance();case 2:return t.a(2)}}),t)})))()},addRecommendPackage:function(e){wx.j("6Qx"),this.toggleCheckItem(e)},toggleCheckItem:function(t,n){return(0,m.Z)((0,v.Z)().m((function r(){var o,a,i,c,s,u,l;return(0,v.Z)().w((function(r){for(;;)switch(r.n){case 0:wx.j("Lox"),o=n.bookSale,a=o.salePackageList,i=o.insuranceList,c=!1,s=a.concat(i),u=0;case 1:if(!(u<s.length)){r.n=4;break}if((l=s[u]).packageCode!==t.packageCode){r.n=3;break}return r.n=2,e.bookSale.toggleCheckPackage(l);case 2:c=!0;case 3:u++,r.n=1;break;case 4:if(c){r.n=5;break}return r.n=5,e.bookParams.toggleXPackageSelected();case 5:return r.a(2)}}),r)})))()}}},reducers:{clear:function(){return wx.j("WPU"),ue()},update:function(e,t){return wx.j("AEd"),(0,r.Z)((0,r.Z)({},e),t)},selectInsurance:function(e,t){wx.j("FVk");var n=e.insuranceList,r=e.insuranceChannelMainTitle,o=e.insuranceChannelSubTitle;n.forEach((function(e,n){wx.j("Tdk"),e.selected=n===t}));var a=ce(n||[],r,o);e.insuranceHeaderConfig=a},selectSalePackage:function(e,t){wx.j("vWZ");var n=e.salePackageList,r=e.salePackageChannelMainTitle;e.salePackageChannelSubTitle;n.forEach((function(e,n){wx.j("D5Y"),n===t&&(e.selected=!e.selected,e.open=e.selected,e.selected&&(e.cancel=!1))})),e.salePackageHeaderConfig=se(n,r)},toggleCheckPackage:function(e,t){wx.j("CVj");var n=e.salePackageList,r=e.insuranceList,o=e.salePackageChannelMainTitle,a=(e.salePackageChannelSubTitle,e.insuranceChannelMainTitle),i=e.insuranceChannelSubTitle;n.forEach((function(e){wx.j("Qjw"),e.packageCode===t.packageCode&&(e.selected=!e.selected)}));var c=!1;r.forEach((function(e){wx.j("ZMf"),e.packageCode===t.packageCode&&(c=!0)})),c&&r.forEach((function(e){wx.j("4J0"),e.selected=e.packageCode===t.packageCode})),e.insuranceHeaderConfig=ce(r||[],a,i),e.salePackageHeaderConfig=se(n,o)},unselectAllInsurance:function(e){wx.j("9m1");var t=e.salePackageList,n=e.insuranceList,r=e.salePackageChannelMainTitle,o=(e.salePackageChannelSubTitle,e.insuranceChannelMainTitle),a=e.insuranceChannelSubTitle;t.concat(n).forEach((function(e){wx.j("WqC"),e.isInsurance&&(e.selected=!1,e.open=!1)})),n.length>0&&(n[0].selected=!0),e.insuranceHeaderConfig=ce(n||[],o,a),e.salePackageHeaderConfig=se(t,r)}}};function fe(e){return wx.j("u6x"),d.N$.coffeeBeanWrap(d.N$.filteredCouponQuery)(e).then((function(e){wx.j("hCF");var t=e.data.availableCoupons||[],n=e.data.unavailableCoupons||[];return n.length>0&&n.forEach((function(e){wx.j("pOs"),e._unavailable=!0})),t.concat(n)})).catch((function(e){return wx.j("Wc9"),[]}))}var de=n(14020),pe=n(32180).window;function we(e){wx.j("0ZD");var t=ye.getModelState("bookParams"),n=ye.getModelState("coupon"),o=(t.busDetail||{}).serviceChargeInfo,a=void 0===o?{}:o,i=n.checkedCoupon,c=n.userCheckNotUseCoupon,s=n.userSelect,u=t.totalPrice,l=1*(new pe.Date).getTime(),f=void 0,d=0,p=0,w=!1;i&&(p=1*i.deductionAmount);var h=u+p,x=e.map((function(e){wx.j("oLw");var t=(0,r.Z)({},e),n=1*new pe.Date(t.couponStartDate.replace(/\-/g,"/")).getTime(),o=1*new pe.Date(t.couponEndDate.replace(/\-/g,"/")).getTime();t.available=n<=l&&l<=o,t.unavailable=t.unavailable||!t.available,t.canUse=!0,t.alertMessage=[],(h<t.limitPrice||h<=t.deductionAmount)&&(t.canUse=!1,t.alertMessage.push("订单金额不满足")),(a&&a.price||0)<t.limitServicePrice&&(t.canUse=!1,t.alertMessage.push("仅服务费线路可用")),t.showMessage=!1;var c=1*t.deductionAmount;return!t.unavailable&&t.available&&t.canUse&&(c>d&&(d=c,f=t),i&&t.couponCode===i.couponCode&&(w=!0,i=t)),t._aviable=t.available,t._canuse=t.canUse,t._unavailable=t.unavailable,t.alartMessage=t.alertMessage,t})),g=void 0,v=s;return s?w?g=i:(g=f,v=!1):c||(g=f),{userSelect:v,couponList:x,maxCouponPrice:d,maxCanUseCoupon:f,checkedCoupon:g}}function he(e){return wx.j("BLC"),d.N$.coffeeBeanWrap(d.N$.discountNoticeBeforeBuy)(e).then((function(e){if(wx.j("mMR"),1===e.code&&e.data&&e.data.title&&e.data.title.length>0){var t=d.cQ.formatHighLight(e.data.title);return(0,r.Z)({hotelCouponDesc:t},e.data)}return null})).catch((function(e){return wx.j("nPA"),null}))}var xe={state:(0,r.Z)({},{couponList:[],userCheckNotUseCoupon:!1,checkedCoupon:void 0,userSelect:!1,maxCanUseCoupon:void 0,maxCouponPrice:0,hotelCoupon:null}),effects:function(e){return{getCouponList:function(t,n){return(0,m.Z)((0,v.Z)().m((function r(){var o,a,i,c,s,u,l,f,d;return(0,v.Z)().w((function(r){for(;;)switch(r.n){case 0:return wx.j("TZ4"),t||(o=n.bookParams,a=o.busDetail,c=(i=a||{}).selectX,s=i.detail,u=(0,de.Z)({selectX:c,detail:s}),l=u.couponParams,u.exclusionPackageCode,u.exclusionProducts,u.channelId,t=l),r.n=1,fe(t);case 1:return f=r.v,d=we(f),r.n=2,e.coupon.update(d);case 2:return r.a(2)}}),r)})))()},updateCouponList:function(t,n){return(0,m.Z)((0,v.Z)().m((function r(){var o,a;return(0,v.Z)().w((function(r){for(;;)switch(r.n){case 0:return wx.j("u6Y"),t||(o=n.coupon,t=o.couponList),r.n=1,we(t);case 1:return a=r.v,r.n=2,e.coupon.update(a);case 2:return r.a(2)}}),r)})))()},getHotelCoupon:function(){return(0,m.Z)((0,v.Z)().m((function t(){return(0,v.Z)().w((function(t){for(;;)switch(t.n){case 0:return wx.j("I9o"),t.a(2,he({tag:"wechatxcx"}).then(function(){var t=(0,m.Z)((0,v.Z)().m((function t(n){return(0,v.Z)().w((function(t){for(;;)switch(t.n){case 0:return wx.j("QRc"),t.n=1,e.coupon.update({hotelCoupon:n});case 1:return t.a(2)}}),t)})));return function(e){return t.apply(this,arguments)}}()))}}),t)})))()},unSelectCoupon:function(){return(0,m.Z)((0,v.Z)().m((function t(){return(0,v.Z)().w((function(t){for(;;)switch(t.n){case 0:return wx.j("hfF"),t.n=1,e.coupon.update({userCheckNotUseCoupon:!0,userSelect:!1,checkedCoupon:void 0});case 1:return t.a(2)}}),t)})))()},onSelectCoupon:function(t,n){return(0,m.Z)((0,v.Z)().m((function r(){var o,a,i,c,s,u;return(0,v.Z)().w((function(r){for(;;)switch(r.n){case 0:wx.j("yCP"),o=n.coupon,a=o.couponList,i=void 0,c=0;case 1:if(!(c<a.length)){r.n=3;break}if((s=a[c]).couponCode!=t.couponCode){r.n=2;break}return i=s,r.a(3,3);case 2:c++,r.n=1;break;case 3:return u={},i&&(u.checkedCoupon=i,u.userSelect=!0,u.userCheckNotUseCoupon=!1),r.n=4,e.coupon.update(u);case 4:return r.a(2)}}),r)})))()}}},reducers:{update:function(e,t){return wx.j("5OJ"),(0,r.Z)((0,r.Z)({},e),t)},clear:function(e){return wx.j("Lp2"),(0,r.Z)((0,r.Z)({},e),{},{userCheckNotUseCoupon:!1,checkedCoupon:void 0,userSelect:!1})}}},ge=n(2269),ve=(0,u.createStore)({bookParams:T,passengers:Z,busList:ne,passengerEdit:oe,bookSale:le,coupon:xe}),me=ve.Provider;function je(e){wx.j("q6H"),console.log("withStore----");var t=function(t){function n(){return(0,o.Z)(this,n),(0,i.Z)(this,n,arguments)}return(0,c.Z)(n,t),(0,a.Z)(n,[{key:"render",value:function(){return wx.j("m26"),(0,ge.jsxs)(me,{children:[(0,ge.jsx)(e,(0,r.Z)({pageQuery:this.pageQuery,routerInfo:this.routerInfo},this.props)),(0,ge.jsx)(g.View,{className:"view-check"})]})}}])}(x);return(0,s.Z)(t,"displayName","StoreWrapped".concat(function(e){return wx.j("WZk"),e.displyName||e.name||"component"}(e))),t}var ye=ve},86308:function(e,t,n){n.d(t,{M:function(){return c}});var r=n(68277),o=(n(91780),n(92954)),a=["retry","delayTime"],i={retry:1,delayTime:100,id:!0,dataset:!1,mark:!0,rect:!0,size:!1,scrollOffset:!0,context:!1,node:!1,properties:[],computedStyle:[]};function c(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:i;wx.j("CwZ");var n=t.retry,c=void 0===n?0:n,s=t.delayTime,u=void 0===s?100:s,l=(0,r.Z)(t,a),f=c,d=function t(n,r){wx.j("Mee");try{(0,o.createSelectorQuery)().select(e).fields(l).exec((function(e){wx.j("CQ6");var o=e[0];o?n(o):f>0?setTimeout((function(){wx.j("zwf"),f--,t(n,r)}),u):n(null)}))}catch(e){n(null)}};return new Promise(d)}},67928:function(e,t,n){n.d(t,{tL:function(){return u},R2:function(){return s},So:function(){return c}});var r,o=n(298),a=(n(91780),n(92954)),i=function(){return wx.j("BQ0"),(0,a.getMenuButtonBoundingClientRect)()};function c(){if(wx.j("Cdw"),r)return r;var e=(0,a.getSystemInfoSync)(),t=e.statusBarHeight;return t&&!Number.isNaN(t)||(e=(0,o.Z)((0,o.Z)({},e),{},{statusBarHeight:20})),r=e}var s=function(){wx.j("gyZ");var e=c()||{},t=e.safeArea,n=e.screenHeight,r=e.statusBarHeight;if(t&&t.bottom>0){var o=n-t.bottom;return 0===o&&r>25&&(o=34),{top:t.top,bottom:o,left:0,right:0}}return{top:0,bottom:0,left:0,right:0}},u=function(){wx.j("8vK");var e=c(),t=e.statusBarHeight,n=void 0===t?0:t,r="android"===e.platform?58:50,o=i(),a=o.top,s=o.height;return a&&0!==a&&s&&0!==s?2*(a-n)+s+10:r}},71148:function(e,t,n){n(91780);var r=n(90201),o=n(71515),a=n(67928),i=n(2269),c=(0,a.R2)(),s=c.top,u={"--safe-padding-bottom":c.bottom+"px","--status-bar-height":s+"px","--nav-bar-height":(0,a.tL)()+"px"};t.Z=r.memo((function(e){var t=e.children,n=e.className,r=void 0===n?"":n,a=e.holdPlace,c=void 0!==a&&a;return wx.j("Zof"),(0,i.jsxs)(o.View,{className:"bottom-bar-container ",style:u,children:[c&&(0,i.jsx)(o.View,{className:"bottom-bar-placeholder safe-padding-bottom"}),(0,i.jsx)(o.View,{className:"bottom-bar safe-padding-bottom ".concat(r||""),children:t})]})}))},62234:function(e,t,n){n.d(t,{Z:function(){return u}});var r=n(90129),o=n(91780),a=n(90201),i=n(71515),c=n(81225),s=n(2269);var u=(0,c.LU)((function(e){var t=e.tagInfos;wx.j("uLS");var n=(0,a.useState)(0),c=(0,r.Z)(n,2),u=c[0],l=c[1],f=(0,a.useMemo)((function(){return wx.j("b2P"),t[u]}),[u,t]);return(0,s.jsxs)(i.View,{className:"list-type-bus-dialog-content",onClick:(0,o.trackFn)("onClick--90d72",(function(e){wx.j("Cn3"),e.stopPropagation()})),children:[(0,s.jsx)(i.View,{className:"top-bar",children:t.map((function(e,t){return(0,s.jsx)(i.View,{className:"top-bar-item ".concat(u===t?"select":""),onClick:(0,o.trackFn)(t+"--148a0",(function(e){wx.j("JB7"),l(t)})),children:(0,s.jsx)(i.Text,{className:"".concat(u===t?"select":""),children:e.title})},t)}))}),(0,s.jsxs)(i.View,{className:"desc-container",children:[(0,s.jsx)(i.View,{className:"".concat(f.passStationList?"desc-gray":""),children:f.desc}),f.passStationList&&f.passStationList.length>0&&(0,s.jsx)(i.View,{className:"pass-station-list-container",children:f.passStationList.map((function(e,t){wx.j("nhS");var n=0!==t&&f.passStationList[t-1].isActivity&&e.isActivity,r=t!==f.passStationList.length-1&&f.passStationList[t+1].isActivity&&e.isActivity;return(0,s.jsxs)(i.View,{className:"pass-station-item",children:[(0,s.jsxs)(i.View,{className:"pass-station-tip-container",children:[(1===e.stationType||2===e.stationType)&&(0,s.jsx)(i.Text,{className:"icon-font icon-bus-black"}),(0,s.jsx)(i.View,{className:"station-tip",children:e.stationTip})]}),(0,s.jsxs)(i.View,{className:"pass-station-item-line-container",children:[(0,s.jsx)(i.View,{className:"pass-station-item-dot-circle ".concat(e.isActivity?"activity":"")}),t!==f.passStationList.length-1&&(0,s.jsx)(i.View,{className:"pass-station-item-top-line ".concat(r?"top-line-activity":"")}),0!==t&&(0,s.jsx)(i.View,{className:"pass-station-item-bottom-line ".concat(n?"bottom-line-activity":"")})]}),(0,s.jsx)(i.View,{className:"pass-station-item-name",children:e.stationName})]},"pass_station_".concat(t))}))})]})]})}))},85169:function(e,t,n){n.d(t,{Z:function(){return i}}),n(91780);var r=n(90201),o=n(71515),a=n(2269);var i=r.memo((function(e){var t=e.title,n=e.children,r=e.className,i=void 0===r?"":r,c=e.id,s=void 0===c?void 0:c,u=e.childContainerClass,l=void 0===u?"":u,f=e.titleClass,d=void 0===f?"":f;return wx.j("OPd"),(0,a.jsxs)(o.View,{id:s,className:"cell-row ".concat(i," || ''"),children:[t&&(0,a.jsx)(o.View,{className:"cell-title skeleton-item skeleton-square skeleton-shimmer ".concat(d),children:t}),n&&(0,a.jsx)(o.View,{className:"cell-desc skeleton-item skeleton-square skeleton-shimmer ".concat(l),children:n})]})}))},81225:function(e,t,n){n.d(t,{_d:function(){return O},K4:function(){return h},LU:function(){return N}});var r,o=n(91780),a=n(298),i=n(68277),c=n(90201),s=n(71515),u=n(92954);function l(){var e,t,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";wx.j("QbY");var o=(0,u.getCurrentInstance)();return o.page&&(r=o.page),(null===(e=r)||void 0===e?void 0:e.path)||(null===(t=r)||void 0===t?void 0:t.route)||n}var f=(0,n(26875).u4)(void 0,!1),d=n(32180).window,p=function(){wx.j("oF5");var e=0;return function(){return wx.j("fKr"),(++e).toString()}}(),w=function(e){wx.j("ayM");var t=l(),n=function(e){return(0,a.Z)((0,a.Z)({createdAt:d.Date.now(),autoClose:!0},e),{},{id:(null==e?void 0:e.id)||p()})}(e);return f.$emit&&f.$emit("bus-modal-event-".concat(t),{type:"show",options:n,pageName:t}),n.id},h=function(e){return w(e)},x=function(e){wx.j("Ut3");var t=l();f.$emit&&f.$emit("bus-modal-event-".concat(t),{type:"close",modalId:e,pageName:t})},g=n(90129),v=n(45023),m=(0,n(67928).R2)(),j=function(e){switch(wx.j("UJC"),e){case"bottom":return{position:"absolute",bottom:0,left:0,width:"100vw",padding:0,borderBottomLeftRadius:0,borderBottomRightRadius:0,paddingBottom:"".concat(m.bottom?m.bottom:0,"px")};case"middle":return{position:"absolute",top:0,right:0,bottom:0,left:0,width:"100vw",padding:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",paddingTop:"".concat(m.top?m.top:0,"px"),paddingBottom:"".concat(m.bottom?m.bottom:0,"px")}}return null},y=n(2269);function b(e){var t=e.options,n=e.handlers;wx.j("mPR");var r=t.id,i=t.mask||{},c=i.enableClose,u=void 0===c||c,l=i.style,f=i.callback;return(0,y.jsx)(s.View,{className:"taro-modal-mask",style:(0,a.Z)({},l),onClick:(0,o.trackFn)("onClick--5df52",(function(){wx.j("KAI"),u&&n.close(r),f&&f()}))})}function S(e){var t=e.options,n=e.handlers;wx.j("ZYU");var r=t.close,i=t.id;if(r){if(r.hidden)return null;var c=r.style,u=r.position,l=void 0===u?"":u,f=r.callback,d=l.includes("top")?{top:0}:{bottom:0},p=l.includes("left")?{left:0}:{right:0};return(0,y.jsx)(s.View,{className:"modal-close",style:(0,a.Z)((0,a.Z)((0,a.Z)({},d),p),c),onClick:(0,o.trackFn)("onClick--2fe7d",(function(){wx.j("jdi"),n.close(i),f&&f()})),children:(0,y.jsx)(s.Text,{className:"iconfont icon-close"})})}return null}function k(e){var t=e.options;wx.j("P1j");var n=t.title;return n?"string"==typeof n?(0,y.jsx)(s.View,{className:"modal-title",children:(0,y.jsx)(s.Text,{children:n})}):n:null}function C(e){var t=e.options;wx.j("SKm");var n=t.content;return n?"string"!=typeof n?function(e,t){return function(e){return"function"==typeof e}(e)?e(t):e}(n,t):(0,y.jsx)(s.View,{className:"modal-content",children:(0,y.jsx)(s.Text,{children:n})}):null}function P(e){var t=e.options,n=e.handlers;wx.j("ELL");var r=t.buttons,i=t.autoClose,c=t.id;if(!r||r.length<=0)return null;return(0,y.jsx)(s.View,{className:"modal-btns",children:r.map((function(e){return wx.j("7fA"),(0,y.jsx)(s.Text,{className:"modal-btn ".concat(e.class?e.class:""),style:(0,a.Z)({},e.style),onClick:(0,o.trackFn)(e.text+"--8c32d",(function(){return function(e){wx.j("Id9"),i?(n.close(c),e&&e()):e&&e()}(e.callback)})),children:e.text},e.text)}))})}var T=function(e,t){wx.j("UCC");var n=(0,a.Z)({},e[t.pageName]||{});switch(t.type){case"show":var r;return n[(null===(r=t.options)||void 0===r?void 0:r.id)||""]=t.options,(0,a.Z)((0,a.Z)({},e),{},(0,v.Z)({},t.pageName,n));case"close":var o=t.modalId;return Reflect.deleteProperty(n,o),(0,a.Z)((0,a.Z)({},e),{},(0,v.Z)({},t.pageName,n));case"clear":return(0,a.Z)((0,a.Z)({},e),{},(0,v.Z)({},t.pageName,{}))}return{}},E=function(){wx.j("viv");var e=(0,c.useMemo)((function(){return l(Math.random().toString())}),[]),t=(0,c.useReducer)(T,{}),n=(0,g.Z)(t,2),r=n[0],o=n[1],i=function(e,t){wx.j("7mP");var n=t[e]||{};return{modals:(0,c.useMemo)((function(){return wx.j("HJg"),Object.keys(n).map((function(e){return wx.j("3bK"),n[e]}))}),[n]),handlers:(0,c.useMemo)((function(){return{close:function(t){wx.j("B7o"),f.$emit&&f.$emit("bus-modal-event-".concat(e),{type:"close",modalId:t,pageName:e})},clear:function(){wx.j("4jy"),f.$emit&&f.$emit("bus-modal-event-".concat(e),{type:"clear",pageName:e})}}}),[e])}}(e,r),u=i.modals,d=void 0===u?[]:u,p=i.handlers;return(0,c.useLayoutEffect)((function(){wx.j("tXA"),f.$on&&f.$on("bus-modal-event-".concat(e),(function(e){wx.j("hlS"),o(e)}))}),[e]),(0,y.jsx)(y.Fragment,{children:d&&d.reverse().map((function(e){wx.j("AdW");var t=e.animationClassName,n=void 0===t?"":t,r=e.position,o=e.style,i=e.id,c=n||("bottom"===r?"animate__animated animate__slideInUp animate__faster":"");return(0,y.jsx)(s.View,{className:"taro-modal-container ".concat(e&&e.className?e.className:""),children:(0,y.jsxs)(s.View,{className:"taro-modal-content",children:[(0,y.jsx)(b,{options:e,handlers:p}),(0,y.jsxs)(s.View,{className:"flex-content ".concat(c),style:(0,a.Z)((0,a.Z)({},j(r)),o),children:[(0,y.jsx)(S,{options:e,handlers:p}),(0,y.jsx)(k,{options:e}),(0,y.jsx)(C,{options:e}),(0,y.jsx)(P,{options:e,handlers:p})]})]})},i)}))})},L=["close"],I=["close"];function _(){return wx.j("VQ4"),(_=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(null,arguments)}function N(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};wx.j("IRF");var n=e;return n.hide=function(e){wx.j("tx8"),x(e)},n.show=function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};wx.j("uWk");var o=p(),s=function(){wx.j("08H"),x(o)},u=t.close,l=void 0===u?{}:u,f=(0,i.Z)(t,L),d=r.close,w=void 0===d?{}:d,g=(0,i.Z)(r,I);return h((0,a.Z)((0,a.Z)((0,a.Z)({close:(0,a.Z)((0,a.Z)({position:"top-left"},l),w),closeMethod:"close",position:"bottom"},f),g),{},{content:c.createElement(n,_({},e,{modalID:o,hide:s})),id:o})),o},n}function O(e){wx.j("yGd"),console.log("injectModal----");var t=function(t){return wx.j("ts2"),c.createElement(c.Fragment,null,c.createElement(e,t),c.createElement(s.View,{className:"modal-container",id:"modal-container-0789"},c.createElement(E,null)))};return t.displayName="ModalWrapped_".concat(function(e){return wx.j("0j0"),e.displyName||e.name||"component"}(e)),t}},13699:function(e,t,n){var r=n(93212),o=n(91780),a=n(90201),i=n(71515),c=n(92954),s=n.n(c),u=n(67928),l=n(70792),f=n(26875),d=n(2269),p="pages/home/homepage";function w(e){if(wx.j("Y29"),e=e.replace(/\/pages\/(.*)/i,"pages/$1"),"object"===("undefined"==typeof __wxConfig?"undefined":(0,r.Z)(__wxConfig))){if(e===__wxConfig.pages[0])return!0}else if(e===p)return!0;return!1}function h(){var e;wx.j("MjX"),e="object"===("undefined"==typeof __wxConfig?"undefined":(0,r.Z)(__wxConfig))?__wxConfig.pages[0]:p,f.Y8.reLaunch({url:"/"+e})}function x(){wx.j("PBI"),f.Y8.navigateBack().catch((function(){}))}function g(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";wx.j("jvL"),s().setNavigationBarTitle({title:e})}function v(e){var t=e.leftClickFn,n=e.hideNavbarBackBtn,r=e.showHome;wx.j("CCK");return(0,d.jsxs)(d.Fragment,{children:[!n&&(0,d.jsx)(i.View,{className:"btn-wrap btn-back",onClick:(0,o.trackFn)("leftClickFn--3a54c",t),children:(0,d.jsx)(i.Text,{className:"icon-font icon-arrow-back btn-icon"})}),r&&(0,d.jsx)(i.View,{className:"btn-wrap btn-home ".concat(""),onClick:(0,o.trackFn)("backHome--7acb3",h),children:(0,d.jsx)(i.Text,{className:"icon-font icon-home btn-icon"})})]})}t.Z=a.memo((function(e){var t=e.onBack,n=(e.children,e.left),r=e.title,o=e.titleText,s=e.className,f=e.hide,p=e.holdPlace,h=void 0===p||p;wx.j("t6n");var m=(0,c.useRouter)(),j=m.path,y=m.params,b=(0,a.useMemo)((function(){var e,t;return wx.j("0wS"),{hideNavbar:f||"YES"===y.isHideNavBar||"1"===y.hideNavbar,hideNavbarBackBtn:(null===(e=(0,c.getCurrentPages)())||void 0===e?void 0:e.length)<=1,showHome:(null===(t=(0,c.getCurrentPages)())||void 0===t?void 0:t.length)<=1&&!w(j)}}),[j,y,f]),S=b.hideNavbar,k=b.hideNavbarBackBtn,C=b.showHome;if((0,a.useEffect)((function(){wx.j("0wd"),g(o)}),[o]),S)return null;var P=(0,u.So)().statusBarHeight,T=void 0===P?0:P,E=(0,u.tL)(),L="function"==typeof t?t:x;return S?null:(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(i.View,{className:"navigation-container ".concat(s||""),children:(0,d.jsx)(l.Z,{title:r?"string"==typeof r?(0,d.jsx)(i.Text,{className:"navigation-title",children:r}):r:o,left:n||(0,d.jsx)(v,{leftClickFn:L,hideNavbarBackBtn:k,showHome:C})})}),h&&(0,d.jsx)(i.View,{style:"height:".concat(E+T,"px")})]})}))},70792:function(e,t,n){n.d(t,{Z:function(){return f}});var r=n(298),o=(n(91780),n(90201)),a=n(71515),i=n(67928),c=n(2269),s=(0,i.R2)(),u=s.top,l={"--safe-padding-bottom":s.bottom+"px","--status-bar-height":u+"px","--nav-bar-height":(0,i.tL)()+"px"};function f(e){var t=e.children,n=e.title,i=e.left,s=e.navbarHeight,u=e.statusBarHeight,f=e.background,d=e.className;wx.j("r04");var p=(0,o.useMemo)((function(){wx.j("4LY");var e=(0,r.Z)({},l);return f&&(e.background=f),e}),[f]),w=(0,o.useMemo)((function(){wx.j("nyO");var e={};return u&&(e.height=u+"px"),e}),[u]),h=(0,o.useMemo)((function(){wx.j("WLW");var e={};return s&&(e.height=s+"px"),e}),[s]);return(0,c.jsxs)(a.View,{className:"top-bar-container ".concat(d||""),style:p,children:[(0,c.jsx)(a.View,{className:"status-bar safe-padding-top",style:w}),(0,c.jsxs)(a.View,{className:"navigation-bar nav-bar-height",style:h,children:[t||(0,c.jsx)(a.View,{className:"navigation-middle",children:n}),(0,c.jsx)(a.View,{className:"home-btn-group-new",children:i})]})]})}},45130:function(e,t,n){n.d(t,{Z:function(){return f}});var r=n(91780),o=n(90201),a=n(71515),i=n(81225),c=n(26345),s=n(26875),u=n(2269),l=s.uM.withTrace;var f=(0,i.LU)((function(e){var t=e.onClose,n=e.linearColor,i=e.showCloseIcon,s=e.data,f=e.onConfirmClick,d=e.onPressDetail,p=e.customBottomView,w=e.fromPage,h=e.onClickModalOrder,x=e.onCancelClick;wx.j("jSK");var g=(0,o.useMemo)((function(){wx.j("9ar");var e=s,t=e.id,n=e.title,r=e.modalTagList,o=e.type,a=e.excludeTicketPrice,i=e.showPrice,c=e.sellType,u=e.extraMap,l=e.freeServiceFeeChannel,f=e.channelName,d=u||{},p=d.subModalTitle,h=d.savePrice,x=d.fwbSetDesc,g=d.packageType,v=d.modalTitle,m=u||{},j=m.modalHeaderImg,y=m.modalHeadImg;j=j||y||"";var b="insurance"===o||"insurance"===g;return{isInsurance:b,showInsuranceLogo:b,priceInfo:"¥".concat(l?a:i).concat(2===c?"/单":1===c?"/人":"/次"),desc:b?"本模块为投保页面，由携程保险代理有限公司管理并运营。请仔细阅读投保须知等内容，并知晓承保保险公司和产品条款内容。为确保您的投保权益，您的投保信息轨迹将被记录。":"",subTitle:p,modalHeaderImg:j,savePrice:h,fwbSetDesc:x,id:t,title:"book"===w?v:n,tagList:r,tipText:b?"投保须知":"",traceData:{ChannelName:f}}}),[s,w]),v=(g.isInsurance,g.showInsuranceLogo),m=g.priceInfo,j=g.desc,y=g.subTitle,b=g.modalHeaderImg,S=g.savePrice,k=(g.fwbSetDesc,g.id,g.title),C=g.tagList,P=g.tipText,T=g.traceData;return(0,u.jsxs)(a.View,{className:"x-modal-contaienr",children:[(0,u.jsx)(a.View,{className:"close-content",onClick:(0,r.trackFn)("onClick--aade0",(function(){wx.j("d49"),t&&t(s)}))}),(0,u.jsx)(a.View,{className:"inner-container",children:(0,u.jsxs)(a.View,{className:"linear-container ",style:{background:"linear-gradient(180deg, ".concat(n||"rgb(230, 251, 243)"," 0%, rgb(255, 255, 255) 100%)")},children:[!!i&&(0,u.jsx)(a.View,{className:"close-icon"}),(0,u.jsxs)(a.View,{className:"header-container",children:[(0,u.jsxs)(a.View,{className:"title-container",children:[(0,u.jsxs)(a.View,{className:"title-wrap",children:[(0,u.jsx)(a.Text,{style:{color:"freeOrder"===s.type?"#7C2400":"#333"},children:k}),!!S&&(0,u.jsxs)(a.View,{className:"banner-tag-container",children:[(0,u.jsx)(a.View,{className:"triangle-view "}),(0,u.jsx)(a.View,{className:"banner-tag-inner",children:(0,u.jsx)(a.Text,{children:S})})]})]}),(0,u.jsxs)(a.View,{className:"sub-title",children:[!!y&&(0,u.jsx)(a.Text,{className:"text",style:{color:"freeOrder"===s.type?"#7C2400":"#333"},children:y}),!!m&&(0,u.jsx)(a.Text,{style:{color:"freeOrder"===s.type?"#7C2400":"#333"},children:m})]})]}),!!b&&(0,u.jsx)(a.View,{className:"image-wrap",children:(0,u.jsx)(a.Image,{mode:"aspectFit",className:"header-icon",src:b})})]}),!!C&&C.length>0&&(0,u.jsx)(a.View,{className:"main-container",children:C&&C.map((function(e,t){wx.j("Ymw");var n=e.tagList;return(0,u.jsxs)(a.View,{className:"desc-item",children:[(0,u.jsx)(a.Image,{className:"tip-icon",src:"freeOrder"===s.type?"https://pages.c-ctrip.com/bus-images/ship/x/hong-gou.png":"https://pages.c-ctrip.com/bus-images/busapp/modalSlectedIcon.png"}),n&&n.map((function(e,n){wx.j("pkO");var r=e.fontWeight?"main-highlight-text":e.highLight?"main-desc-highlight":"main-desc",o={};return"main-desc-highlight"==r&&"freeOrder"===s.type&&(o={color:"#F5190A"}),(0,u.jsx)(a.Text,{className:r,style:o,children:e.text},n+t)}))]},t)}))}),(0,u.jsxs)(a.View,{onClick:(0,r.trackFn)("onClick--a23ea",(function(){wx.j("M53"),d&&d(s)})),className:"bottom-tip",children:[(0,u.jsxs)(a.View,{className:"tip-content",children:[(0,u.jsx)(a.Image,{className:"tip-icon",src:"https://pages.c-ctrip.com/bus-images/busapp/official.png"}),(0,u.jsx)(a.Text,{children:"官方合作·保障出行"})]}),(0,u.jsxs)(a.View,{className:"tip-content",children:[(0,u.jsx)(a.Text,{children:P||"详细说明"}),(0,u.jsx)(a.Image,{className:"desc-arrow",src:"https://pages.c-ctrip.com/bus-images/busapp/rightRow.png"})]})]}),!!j&&(0,u.jsx)(a.View,{className:"desc-container",children:(0,u.jsx)(a.Text,{children:j.split("").map((function(e,t){return wx.j("9qE"),(0,u.jsx)(a.Text,{className:"desc-text",children:e},t)}))})}),v&&(0,u.jsxs)(a.View,{className:"channel",children:[(0,u.jsx)(a.Image,{className:"img",src:"https://pages.c-ctrip.com/bus-images/ship/insurance/safe.png"}),(0,u.jsx)(a.Text,{children:"携程旗下保险代理自营平台"})]}),p||("book"===w?(0,u.jsxs)(a.View,{className:"btn-group  safe-padding-bottom",children:[(0,u.jsx)(a.View,{className:"button cancel",onClick:(0,r.trackFn)("onClick--bbebe",(function(){wx.j("aiu"),x&&x(s)})),children:(0,u.jsx)(a.Text,{children:"否"})}),(0,u.jsx)(a.View,{className:"button confirm",onClick:(0,r.trackFn)("onClick--2fcad",(function(){wx.j("DKb"),f&&f(s)})),children:(0,u.jsx)(a.Text,{children:"是"})})]}):(0,u.jsx)(a.View,{className:'order-button-wrap safe-padding-bottom"',id:c.Z.list.BCWList_Middle_XChannelPopReserve.value,"data-trace":T,onClick:(0,r.trackFn)(c.Z.list.BCWList_Middle_XChannelPopReserve.value,l((function(){wx.j("cE2"),h&&h(s)}))),children:(0,u.jsx)(a.View,{className:"order-button",children:(0,u.jsx)(a.Text,{children:"预订"})})}))]})})]})}))},91780:function(e,t,n){var r=n(32180).window,o=n(32180).document,a=n(66371).default;!function(){wx.j("91K");var t={786:function(e,t,n){wx.j("5oS"),e.exports=n(751)},121:function(e,t,n){wx.j("eTg");var r=n(469),o={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},a={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},i={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},c={};function s(e){return wx.j("E4n"),r.isMemo(e)?i:c[e.$$typeof]||o}c[r.ForwardRef]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},c[r.Memo]=i;var u=Object.defineProperty,l=Object.getOwnPropertyNames,f=Object.getOwnPropertySymbols,d=Object.getOwnPropertyDescriptor,p=Object.getPrototypeOf,w=Object.prototype;e.exports=function e(t,n,r){if(wx.j("x4F"),"string"!=typeof n){if(w){var o=p(n);o&&o!==w&&e(t,o,r)}var i=l(n);f&&(i=i.concat(f(n)));for(var c=s(t),h=s(n),x=0;x<i.length;++x){var g=i[x];if(!(a[g]||r&&r[g]||h&&h[g]||c&&c[g])){var v=d(n,g);try{u(t,g,v)}catch(e){}}}}return t}},29:function(e,t,n){wx.j("8Tr");var r=n(125).default,o="object"==(void 0===n.g?"undefined":r(n.g))&&n.g&&n.g.Object===Object&&n.g,a="object"==("undefined"==typeof self?"undefined":r(self))&&self&&self.Object===Object&&self,i=o||a||Function("return this")(),c=Object.prototype,s=c.hasOwnProperty,u=c.toString,l=i.Symbol,f=l?l.toStringTag:void 0;e.exports=function(e){if(wx.j("jaS"),!function(e){wx.j("wXv");var t=r(e);return null!=e&&("object"==t||"function"==t)}(e))return!1;var t=function(e){return wx.j("YDQ"),null==e?void 0===e?"[object Undefined]":"[object Null]":f&&f in Object(e)?function(e){wx.j("ZIu");var t=s.call(e,f),n=e[f];try{e[f]=void 0;var r=!0}catch(e){}var o=u.call(e);return r&&(t?e[f]=n:delete e[f]),o}(e):function(e){return wx.j("xS4"),u.call(e)}(e)}(e);return"[object Function]"==t||"[object GeneratorFunction]"==t||"[object AsyncFunction]"==t||"[object Proxy]"==t}},751:function(e,t,n){wx.j("JoF"),e=n.nmd(e);var r=n(125).default,o=function(e){wx.j("RYH");var t,n=Object.prototype,o=n.hasOwnProperty,a=Object.defineProperty||function(e,t,n){wx.j("ZXn"),e[t]=n.value},i="function"==typeof Symbol?Symbol:{},c=i.iterator||"@@iterator",s=i.asyncIterator||"@@asyncIterator",u=i.toStringTag||"@@toStringTag";function l(e,t,n){return wx.j("ae0"),Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}),e[t]}try{l({},"")}catch(e){l=function(e,t,n){return wx.j("by6"),e[t]=n}}function f(e,t,n,r){wx.j("lbL");var o=t&&t.prototype instanceof g?t:g,i=Object.create(o.prototype),c=new I(r||[]);return a(i,"_invoke",{value:P(e,n,c)}),i}function d(e,t,n){wx.j("n2D");try{return{type:"normal",arg:e.call(t,n)}}catch(e){return{type:"throw",arg:e}}}e.wrap=f;var p="suspendedStart",w="executing",h="completed",x={};function g(){}function v(){}function m(){}var j={};l(j,c,(function(){return wx.j("04V"),this}));var y=Object.getPrototypeOf,b=y&&y(y(_([])));b&&b!==n&&o.call(b,c)&&(j=b);var S=m.prototype=g.prototype=Object.create(j);function k(e){wx.j("p6F"),["next","throw","return"].forEach((function(t){wx.j("8TK"),l(e,t,(function(e){return wx.j("QjL"),this._invoke(t,e)}))}))}function C(e,t){function n(a,i,c,s){wx.j("iDf");var u=d(e[a],e,i);if("throw"!==u.type){var l=u.arg,f=l.value;return f&&"object"===r(f)&&o.call(f,"__await")?t.resolve(f.__await).then((function(e){wx.j("NnC"),n("next",e,c,s)}),(function(e){wx.j("R40"),n("throw",e,c,s)})):t.resolve(f).then((function(e){wx.j("IwN"),l.value=e,c(l)}),(function(e){return wx.j("t9G"),n("throw",e,c,s)}))}s(u.arg)}var i;wx.j("MlP"),a(this,"_invoke",{value:function(e,r){function o(){return wx.j("RcM"),new t((function(t,o){wx.j("okG"),n(e,r,t,o)}))}return wx.j("1Rp"),i=i?i.then(o,o):o()}})}function P(e,t,n){wx.j("pxd");var r=p;return function(o,a){if(wx.j("Any"),r===w)throw new Error("Generator is already running");if(r===h){if("throw"===o)throw a;return N()}for(n.method=o,n.arg=a;;){var i=n.delegate;if(i){var c=T(i,n);if(c){if(c===x)continue;return c}}if("next"===n.method)n.sent=n._sent=n.arg;else if("throw"===n.method){if(r===p)throw r=h,n.arg;n.dispatchException(n.arg)}else"return"===n.method&&n.abrupt("return",n.arg);r=w;var s=d(e,t,n);if("normal"===s.type){if(r=n.done?h:"suspendedYield",s.arg===x)continue;return{value:s.arg,done:n.done}}"throw"===s.type&&(r=h,n.method="throw",n.arg=s.arg)}}}function T(e,n){wx.j("pxZ");var r=n.method,o=e.iterator[r];if(o===t)return n.delegate=null,"throw"===r&&e.iterator.return&&(n.method="return",n.arg=t,T(e,n),"throw"===n.method)||"return"!==r&&(n.method="throw",n.arg=new TypeError("The iterator does not provide a '"+r+"' method")),x;var a=d(o,e.iterator,n.arg);if("throw"===a.type)return n.method="throw",n.arg=a.arg,n.delegate=null,x;var i=a.arg;return i?i.done?(n[e.resultName]=i.value,n.next=e.nextLoc,"return"!==n.method&&(n.method="next",n.arg=t),n.delegate=null,x):i:(n.method="throw",n.arg=new TypeError("iterator result is not an object"),n.delegate=null,x)}function E(e){wx.j("sHc");var t={tryLoc:e[0]};1 in e&&(t.catchLoc=e[1]),2 in e&&(t.finallyLoc=e[2],t.afterLoc=e[3]),this.tryEntries.push(t)}function L(e){wx.j("tkH");var t=e.completion||{};t.type="normal",delete t.arg,e.completion=t}function I(e){wx.j("89G"),this.tryEntries=[{tryLoc:"root"}],e.forEach(E,this),this.reset(!0)}function _(e){if(wx.j("FzZ"),e){var n=e[c];if(n)return n.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var r=-1,a=function n(){for(wx.j("o1V");++r<e.length;)if(o.call(e,r))return n.value=e[r],n.done=!1,n;return n.value=t,n.done=!0,n};return a.next=a}}return{next:N}}function N(){return wx.j("wib"),{value:t,done:!0}}return v.prototype=m,a(S,"constructor",{value:m,configurable:!0}),a(m,"constructor",{value:v,configurable:!0}),v.displayName=l(m,u,"GeneratorFunction"),e.isGeneratorFunction=function(e){wx.j("zff");var t="function"==typeof e&&e.constructor;return!!t&&(t===v||"GeneratorFunction"===(t.displayName||t.name))},e.mark=function(e){return wx.j("l5H"),Object.setPrototypeOf?Object.setPrototypeOf(e,m):(e.__proto__=m,l(e,u,"GeneratorFunction")),e.prototype=Object.create(S),e},e.awrap=function(e){return wx.j("lLl"),{__await:e}},k(C.prototype),l(C.prototype,s,(function(){return wx.j("jcK"),this})),e.AsyncIterator=C,e.async=function(t,n,r,o,a){wx.j("KQZ"),void 0===a&&(a=Promise);var i=new C(f(t,n,r,o),a);return e.isGeneratorFunction(n)?i:i.next().then((function(e){return wx.j("zDb"),e.done?e.value:i.next()}))},k(S),l(S,u,"Generator"),l(S,c,(function(){return wx.j("HLY"),this})),l(S,"toString",(function(){return wx.j("fEA"),"[object Generator]"})),e.keys=function(e){wx.j("8Y5");var t=Object(e),n=[];for(var r in t)n.push(r);return n.reverse(),function e(){for(wx.j("ks1");n.length;){var r=n.pop();if(r in t)return e.value=r,e.done=!1,e}return e.done=!0,e}},e.values=_,I.prototype={constructor:I,reset:function(e){if(wx.j("yKc"),this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(L),!e)for(var n in this)"t"===n.charAt(0)&&o.call(this,n)&&!isNaN(+n.slice(1))&&(this[n]=t)},stop:function(){wx.j("UvP"),this.done=!0;var e=this.tryEntries[0].completion;if("throw"===e.type)throw e.arg;return this.rval},dispatchException:function(e){if(wx.j("dV4"),this.done)throw e;var n=this;function r(r,o){return wx.j("Pzq"),c.type="throw",c.arg=e,n.next=r,o&&(n.method="next",n.arg=t),!!o}for(var a=this.tryEntries.length-1;a>=0;--a){var i=this.tryEntries[a],c=i.completion;if("root"===i.tryLoc)return r("end");if(i.tryLoc<=this.prev){var s=o.call(i,"catchLoc"),u=o.call(i,"finallyLoc");if(s&&u){if(this.prev<i.catchLoc)return r(i.catchLoc,!0);if(this.prev<i.finallyLoc)return r(i.finallyLoc)}else if(s){if(this.prev<i.catchLoc)return r(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return r(i.finallyLoc)}}}},abrupt:function(e,t){wx.j("pfW");for(var n=this.tryEntries.length-1;n>=0;--n){var r=this.tryEntries[n];if(r.tryLoc<=this.prev&&o.call(r,"finallyLoc")&&this.prev<r.finallyLoc){var a=r;break}}a&&("break"===e||"continue"===e)&&a.tryLoc<=t&&t<=a.finallyLoc&&(a=null);var i=a?a.completion:{};return i.type=e,i.arg=t,a?(this.method="next",this.next=a.finallyLoc,x):this.complete(i)},complete:function(e,t){if(wx.j("88K"),"throw"===e.type)throw e.arg;return"break"===e.type||"continue"===e.type?this.next=e.arg:"return"===e.type?(this.rval=this.arg=e.arg,this.method="return",this.next="end"):"normal"===e.type&&t&&(this.next=t),x},finish:function(e){wx.j("SQx");for(var t=this.tryEntries.length-1;t>=0;--t){var n=this.tryEntries[t];if(n.finallyLoc===e)return this.complete(n.completion,n.afterLoc),L(n),x}},catch:function(e){wx.j("w0u");for(var t=this.tryEntries.length-1;t>=0;--t){var n=this.tryEntries[t];if(n.tryLoc===e){var r=n.completion;if("throw"===r.type){var o=r.arg;L(n)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(e,n,r){return wx.j("RWd"),this.delegate={iterator:_(e),resultName:n,nextLoc:r},"next"===this.method&&(this.arg=t),x}},e}("object"===r(e)?e.exports:{});try{regeneratorRuntime=o}catch(e){"object"===("undefined"==typeof globalThis?"undefined":r(globalThis))?globalThis.regeneratorRuntime=o:Function("r","regeneratorRuntime = r")(o)}},469:function(e){wx.j("JNs"),e.exports=n(10668)},125:function(e){function t(n){return wx.j("DgH"),e.exports=t="function"==typeof Symbol&&"symbol"==a(Symbol.iterator)?function(e){return wx.j("QCj"),a(e)}:function(e){return wx.j("x3P"),e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":a(e)},e.exports.__esModule=!0,e.exports.default=e.exports,t(n)}wx.j("rKz"),e.exports=t,e.exports.__esModule=!0,e.exports.default=e.exports}},i={};function c(e){wx.j("xfm");var n=i[e];if(void 0!==n)return n.exports;var r=i[e]={id:e,loaded:!1,exports:{}};return t[e](r,r.exports,c),r.loaded=!0,r.exports}c.n=function(e){wx.j("gPi");var t=e&&e.__esModule?function(){return wx.j("qhQ"),e.default}:function(){return wx.j("8zn"),e};return c.d(t,{a:t}),t},c.d=function(e,t){for(var n in wx.j("YQC"),t)c.o(t,n)&&!c.o(e,n)&&Object.defineProperty(e,n,{enumerable:!0,get:t[n]})},c.g=function(){if(wx.j("esZ"),"object"==("undefined"==typeof globalThis?"undefined":a(globalThis)))return globalThis;try{return this||new Function("return this")()}catch(e){if("object"==(void 0===r?"undefined":a(r)))return r}}(),c.o=function(e,t){return wx.j("ZPt"),Object.prototype.hasOwnProperty.call(e,t)},c.r=function(e){wx.j("HR1"),"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},c.nmd=function(e){return wx.j("upC"),e.paths=[],e.children||(e.children=[]),e};var s={};!function(){wx.j("78C"),c.r(s),c.d(s,{createModel:function(){return wx.j("Xeh"),st},createReplayPage:function(){return wx.j("3MQ"),Bn},createStore:function(){return wx.j("6lI"),ht},getToken:function(){return wx.j("bh5"),Mn},initCoffeebeanTaro:function(){return wx.j("xMh"),An},trackFn:function(){return wx.j("74s"),Rn},trackInitData:function(){return wx.j("6ju"),Fn},trackPage:function(){return wx.j("JmA"),Wn},withModel:function(){return wx.j("shH"),xt},wrapCWXStorage:function(){return wx.j("knq"),Yt},wrapLogin:function(){return wx.j("NLQ"),Un},wrapOpt:function(){return wx.j("qic"),Zn},wrapRunOnlyUser:function(){return wx.j("6ja"),Vn}});var e={};c.r(e),c.d(e,{__DO_NOT_USE__ActionTypes:function(){return wx.j("MmU"),b},applyMiddleware:function(){return wx.j("B1u"),L},bindActionCreators:function(){return wx.j("DOC"),T},combineReducers:function(){return wx.j("nPz"),C},compose:function(){return wx.j("geg"),E},createStore:function(){return wx.j("ZJC"),S},legacy_createStore:function(){return wx.j("Xac"),k}});var t=n(90201),i=c.n(t);function u(e){return wx.j("Wtu"),function(t){wx.j("IhP");var n=t.dispatch,r=t.getState;return function(t){return wx.j("91P"),function(o){return wx.j("xJR"),"function"==typeof o?o(n,r,e):t(o)}}}}var l=u();l.withExtraArgument=u;var f=l,d=function(e){},p={exposed:{storeDispatch:function(e,t){wx.j("OuL"),console.warn("Warning: store not yet loaded")},storeGetState:function(){wx.j("LVI"),console.warn("Warning: store not yet loaded")},dispatch:function(e){return wx.j("lgS"),this.storeDispatch(e)},createDispatcher:function(e,t){wx.j("9CK");var n=this;return function(r,o){return wx.j("bhF"),function(e,t,n,r){return wx.j("pbW"),new(n||(n=Promise))((function(t,o){function a(e){wx.j("8cP");try{c(r.next(e))}catch(e){o(e)}}function i(e){wx.j("7U5");try{c(r.throw(e))}catch(e){o(e)}}function c(e){var r;wx.j("p0x"),e.done?t(e.value):(r=e.value,r instanceof n?r:new n((function(e){wx.j("NKn"),e(r)}))).then(a,i)}wx.j("RQn"),c((r=r.apply(e,[])).next())}))}(n,0,void 0,(function(){var n;return wx.j("fE1"),function(e,t){wx.j("0GJ");var n,r,o,a,i={label:0,sent:function(){if(wx.j("C3L"),1&o[0])throw o[1];return o[1]},trys:[],ops:[]};return a={next:c(0),throw:c(1),return:c(2)},"function"==typeof Symbol&&(a[Symbol.iterator]=function(){return wx.j("55j"),this}),a;function c(a){return wx.j("Ekv"),function(c){return wx.j("sQH"),function(a){if(wx.j("EYW"),n)throw new TypeError("Generator is already executing.");for(;i;)try{if(n=1,r&&(o=2&a[0]?r.return:a[0]?r.throw||((o=r.return)&&o.call(r),0):r.next)&&!(o=o.call(r,a[1])).done)return o;switch(r=0,o&&(a=[2&a[0],o.value]),a[0]){case 0:case 1:o=a;break;case 4:return i.label++,{value:a[1],done:!1};case 5:i.label++,r=a[1],a=[0];continue;case 7:a=i.ops.pop(),i.trys.pop();continue;default:if(!((o=(o=i.trys).length>0&&o[o.length-1])||6!==a[0]&&2!==a[0])){i=0;continue}if(3===a[0]&&(!o||a[1]>o[0]&&a[1]<o[3])){i.label=a[1];break}if(6===a[0]&&i.label<o[1]){i.label=o[1],o=a;break}if(o&&i.label<o[2]){i.label=o[2],i.ops.push(a);break}o[2]&&i.ops.pop(),i.trys.pop();continue}a=t.call(e,i)}catch(e){a=[6,e],r=0}finally{n=o=0}if(5&a[0])throw a[1];return{value:a[0]?a[1]:void 0,done:!0}}([a,c])}}}(this,(function(a){return wx.j("NJ6"),n={type:e+"/"+t},void 0!==r&&(n.payload=r),void 0!==o&&(n.meta=o),[2,this.dispatch(n)]}))}))}}},onStoreCreated:function(e){return wx.j("0ee"),this.storeDispatch=e.dispatch,this.storeGetState=e.getState,{dispatch:this.dispatch}},onModel:function(e){if(wx.j("PLh"),this.dispatch[e.name]={},e.reducers)for(var t=0,n=Object.keys(e.reducers);t<n.length;t++){var r=n[t];this.validate([[!!r.match(/\/.+\//),"Invalid reducer name ("+e.name+"/"+r+")"],["function"!=typeof e.reducers[r],"Invalid reducer ("+e.name+"/"+r+"). Must be a function"]]),this.dispatch[e.name][r]=this.createDispatcher.apply(this,[e.name,r])}}};function w(e){return wx.j("Uan"),(w="function"==typeof Symbol&&"symbol"==a(Symbol.iterator)?function(e){return wx.j("zn2"),a(e)}:function(e){return wx.j("1W4"),e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":a(e)})(e)}var h={exposed:{effects:{}},onModel:function(e){if(wx.j("Gh1"),e.effects){var t="function"==typeof e.effects?e.effects(this.dispatch):e.effects;this.validate([["object"!==w(t),"Invalid effects from Model("+e.name+"), effects should return an object"]]);for(var n=0,r=Object.keys(t);n<r.length;n++){var o=r[n];this.validate([[!!o.match(/\//),"Invalid effect name ("+e.name+"/"+o+")"],["function"!=typeof t[o],"Invalid effect ("+e.name+"/"+o+"). Must be a function"]]),this.effects[e.name+"/"+o]=t[o].bind(this.dispatch[e.name]),this.dispatch[e.name][o]=this.createDispatcher.apply(this,[e.name,o]),this.dispatch[e.name][o].isEffect=!0}}},middleware:function(e){wx.j("aC3");var t=this;return function(n){return wx.j("xZg"),function(r){return wx.j("Dcj"),function(e,t,n,r){return wx.j("7zx"),new(n||(n=Promise))((function(t,o){function a(e){wx.j("NxW");try{c(r.next(e))}catch(e){o(e)}}function i(e){wx.j("sh8");try{c(r.throw(e))}catch(e){o(e)}}function c(e){var r;wx.j("OR1"),e.done?t(e.value):(r=e.value,r instanceof n?r:new n((function(e){wx.j("uFl"),e(r)}))).then(a,i)}wx.j("c47"),c((r=r.apply(e,[])).next())}))}(t,0,void 0,(function(){return wx.j("MFh"),function(e,t){wx.j("fTk");var n,r,o,a,i={label:0,sent:function(){if(wx.j("6mb"),1&o[0])throw o[1];return o[1]},trys:[],ops:[]};return a={next:c(0),throw:c(1),return:c(2)},"function"==typeof Symbol&&(a[Symbol.iterator]=function(){return wx.j("YzS"),this}),a;function c(a){return wx.j("FC7"),function(c){return wx.j("UaZ"),function(a){if(wx.j("n6H"),n)throw new TypeError("Generator is already executing.");for(;i;)try{if(n=1,r&&(o=2&a[0]?r.return:a[0]?r.throw||((o=r.return)&&o.call(r),0):r.next)&&!(o=o.call(r,a[1])).done)return o;switch(r=0,o&&(a=[2&a[0],o.value]),a[0]){case 0:case 1:o=a;break;case 4:return i.label++,{value:a[1],done:!1};case 5:i.label++,r=a[1],a=[0];continue;case 7:a=i.ops.pop(),i.trys.pop();continue;default:if(!((o=(o=i.trys).length>0&&o[o.length-1])||6!==a[0]&&2!==a[0])){i=0;continue}if(3===a[0]&&(!o||a[1]>o[0]&&a[1]<o[3])){i.label=a[1];break}if(6===a[0]&&i.label<o[1]){i.label=o[1],o=a;break}if(o&&i.label<o[2]){i.label=o[2],i.ops.push(a);break}o[2]&&i.ops.pop(),i.trys.pop();continue}a=t.call(e,i)}catch(e){a=[6,e],r=0}finally{n=o=0}if(5&a[0])throw a[1];return{value:a[0]?a[1]:void 0,done:!0}}([a,c])}}}(this,(function(t){switch(wx.j("TYK"),t.label){case 0:return r.type in this.effects?[4,n(r)]:[3,2];case 1:return t.sent(),[2,this.effects[r.type](r.payload,e.getState(),r.meta)];case 2:return[2,n(r)]}}))}))}}}};function x(e,t,n){return wx.j("Rm4"),(t=function(e){wx.j("4Zx");var t=function(e){if(wx.j("nhj"),"object"!==w(e)||null===e)return e;var t=e[Symbol.toPrimitive];if(void 0!==t){var n=t.call(e,"string");if("object"!==w(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e);return"symbol"===w(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function g(e,t){wx.j("D9n");var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return wx.j("nBR"),Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function v(e){wx.j("dFo");for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?g(Object(n),!0).forEach((function(t){wx.j("3jx"),x(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):g(Object(n)).forEach((function(t){wx.j("OXw"),Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function m(e){return wx.j("bLi"),"Minified Redux error #"+e+"; visit https://redux.js.org/Errors?code="+e+" for the full message or use the non-minified dev environment for full errors. "}var j="function"==typeof Symbol&&Symbol.observable||"@@observable",y=function(){return wx.j("wrW"),Math.random().toString(36).substring(7).split("").join(".")},b={INIT:"@@redux/INIT"+y(),REPLACE:"@@redux/REPLACE"+y(),PROBE_UNKNOWN_ACTION:function(){return wx.j("6tv"),"@@redux/PROBE_UNKNOWN_ACTION"+y()}};function S(e,t,n){var r;if(wx.j("Q0H"),"function"==typeof t&&"function"==typeof n||"function"==typeof n&&"function"==typeof arguments[3])throw new Error(m(0));if("function"==typeof t&&void 0===n&&(n=t,t=void 0),void 0!==n){if("function"!=typeof n)throw new Error(m(1));return n(S)(e,t)}if("function"!=typeof e)throw new Error(m(2));var o=e,a=t,i=[],c=i,s=!1;function u(){wx.j("5ZM"),c===i&&(c=i.slice())}function l(){if(wx.j("ZXk"),s)throw new Error(m(3));return a}function f(e){if(wx.j("Z3n"),"function"!=typeof e)throw new Error(m(4));if(s)throw new Error(m(5));var t=!0;return u(),c.push(e),function(){if(wx.j("GKq"),t){if(s)throw new Error(m(6));t=!1,u();var n=c.indexOf(e);c.splice(n,1),i=null}}}function d(e){if(wx.j("kJz"),!function(e){if(wx.j("usz"),"object"!==w(e)||null===e)return!1;for(var t=e;null!==Object.getPrototypeOf(t);)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t}(e))throw new Error(m(7));if(void 0===e.type)throw new Error(m(8));if(s)throw new Error(m(9));try{s=!0,a=o(a,e)}finally{s=!1}for(var t=i=c,n=0;n<t.length;n++)(0,t[n])();return e}return d({type:b.INIT}),(r={dispatch:d,subscribe:f,getState:l,replaceReducer:function(e){if(wx.j("LFr"),"function"!=typeof e)throw new Error(m(10));o=e,d({type:b.REPLACE})}})[j]=function(){wx.j("ldG");var e,t=f;return(e={subscribe:function(e){if(wx.j("wGJ"),"object"!==w(e)||null===e)throw new Error(m(11));function n(){wx.j("Ewk"),e.next&&e.next(l())}return n(),{unsubscribe:t(n)}}})[j]=function(){return wx.j("lmQ"),this},e},r}var k=S;function C(e){wx.j("o9d");for(var t=Object.keys(e),n={},r=0;r<t.length;r++){var o=t[r];"function"==typeof e[o]&&(n[o]=e[o])}var a,i=Object.keys(n);try{!function(e){wx.j("NBy"),Object.keys(e).forEach((function(t){wx.j("8q6");var n=e[t];if(void 0===n(void 0,{type:b.INIT}))throw new Error(m(12));if(void 0===n(void 0,{type:b.PROBE_UNKNOWN_ACTION()}))throw new Error(m(13))}))}(n)}catch(e){a=e}return function(e,t){if(wx.j("u0L"),void 0===e&&(e={}),a)throw a;for(var r=!1,o={},c=0;c<i.length;c++){var s=i[c],u=n[s],l=e[s],f=u(l,t);if(void 0===f)throw t&&t.type,new Error(m(14));o[s]=f,r=r||f!==l}return(r=r||i.length!==Object.keys(e).length)?o:e}}function P(e,t){return wx.j("e3Y"),function(){return wx.j("gA1"),t(e.apply(this,arguments))}}function T(e,t){if(wx.j("37p"),"function"==typeof e)return P(e,t);if("object"!==w(e)||null===e)throw new Error(m(16));var n={};for(var r in e){var o=e[r];"function"==typeof o&&(n[r]=P(o,t))}return n}function E(){wx.j("Ax3");for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return 0===t.length?function(e){return wx.j("Ppd"),e}:1===t.length?t[0]:t.reduce((function(e,t){return wx.j("TLk"),function(){return wx.j("kGm"),e(t.apply(void 0,arguments))}}))}function L(){wx.j("cN4");for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(e){return wx.j("pUB"),function(){wx.j("OZk");var n=e.apply(void 0,arguments),r=function(){throw wx.j("VCt"),new Error(m(15))},o={getState:n.getState,dispatch:function(){return wx.j("Q4Q"),r.apply(void 0,arguments)}},a=t.map((function(e){return wx.j("r1z"),e(o)}));return r=E.apply(void 0,a)(n.dispatch),v(v({},n),{},{dispatch:r})}}}var I=function(){return wx.j("Elx"),(I=Object.assign||function(e){wx.j("VBT");for(var t,n=1,r=arguments.length;n<r;n++)for(var o in t=arguments[n])Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e}).apply(this,arguments)};function _(t){wx.j("eOU");var n=this,o=t.redux,a=t.models,i=o.combineReducers||C,c=o.createStore||S,s=void 0!==o.initialStates?o.initialStates:{};this.reducers=o.reducers,this.mergeReducers=function(e){return wx.j("obY"),void 0===e&&(e={}),n.reducers=I(I({},n.reducers),e),Object.keys(n.reducers).length?i(n.reducers):function(e){return wx.j("enQ"),e}},this.createModelReducer=function(e){wx.j("U4A");for(var t=e.baseReducer,r={},o=0,a=Object.keys(e.reducers||{});o<a.length;o++){var i=a[o],c=i.indexOf("/")>-1?i:e.name+"/"+i;r[c]=e.reducers[i]}var s=function(t,n){return wx.j("Sip"),void 0===t&&(t=e.state),"function"==typeof r[n.type]?r[n.type](t,n.payload,n.meta):t};n.reducers[e.name]=t?function(e,n){return wx.j("9T4"),s(t(e,n),n)}:s};for(var u=0,l=a;u<l.length;u++){var f=l[u];this.createModelReducer(f)}this.createRootReducer=function(e){wx.j("idi"),void 0===e&&(e={});var t=n.mergeReducers();return Object.keys(e).length?function(n,r){wx.j("sT0");var o=e[r.type];return t(o?o(n,r):n,r)}:t};var d=this.createRootReducer(o.rootReducers),p=L.apply(e,o.middlewares),h=function(e){wx.j("U1k"),void 0===e&&(e={});var t=e.disabled,n=function(e,t){wx.j("ABO");var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var o=0;for(r=Object.getOwnPropertySymbols(e);o<r.length;o++)t.indexOf(r[o])<0&&Object.prototype.propertyIsEnumerable.call(e,r[o])&&(n[r[o]]=e[r[o]])}return n}(e,["disabled"]);return!t&&"object"===(void 0===r?"undefined":w(r))&&r.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?r.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__(n):E}(o.devtoolOptions).apply(void 0,function(){wx.j("0xH");for(var e=0,t=0,n=arguments.length;t<n;t++)e+=arguments[t].length;var r=Array(e),o=0;for(t=0;t<n;t++)for(var a=arguments[t],i=0,c=a.length;i<c;i++,o++)r[o]=a[i];return r}(o.enhancers,[p]));return this.store=c(d,s,h),this}var N=function(){return wx.j("KX0"),(N=Object.assign||function(e){wx.j("NXC");for(var t,n=1,r=arguments.length;n<r;n++)for(var o in t=arguments[n])Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e}).apply(this,arguments)},O=[p,h],D=function(){function e(e){wx.j("Ejq");var t=this;this.plugins=[],this.getModels=function(e){return wx.j("ewe"),Object.keys(e).map((function(t){return wx.j("AKf"),N(N({name:t},e[t]),{reducers:e[t].reducers||{}})}))},this.config=e,this.pluginFactory=function(e){return wx.j("76v"),{config:e,validate:d,create:function(e){wx.j("LzE"),e.onStoreCreated&&e.onStoreCreated,e.onModel&&e.onModel,e.middleware&&e.middleware,e.onInit&&e.onInit.call(this);var t={};if(e.exposed)for(var n=0,r=Object.keys(e.exposed);n<r.length;n++){var o=r[n];this[o]="function"==typeof e.exposed[o]?e.exposed[o].bind(this):Object.create(e.exposed[o])}for(var a=0,i=["onModel","middleware","onStoreCreated"];a<i.length;a++){var c=i[a];e[c]&&(t[c]=e[c].bind(this))}return t}}}(e);for(var n=0,r=O.concat(this.config.plugins);n<r.length;n++){var o=r[n];this.plugins.push(this.pluginFactory.create(o))}this.forEachPlugin("middleware",(function(e){wx.j("4HR"),t.config.redux.middlewares.push(e)}))}return wx.j("H0I"),e.prototype.forEachPlugin=function(e,t){wx.j("bPZ");for(var n=0,r=this.plugins;n<r.length;n++){var o=r[n];o[e]&&t(o[e])}},e.prototype.addModel=function(e){wx.j("AeA"),e.name,void 0===e.state&&e.baseReducer,e.name,void 0!==e.baseReducer&&e.baseReducer,e.name,this.forEachPlugin("onModel",(function(t){return wx.j("q5k"),t(e)}))},e.prototype.init=function(){wx.j("HGa");var e=this;this.models=this.getModels(this.config.models);for(var t=0,n=this.models;t<n.length;t++){var r=n[t];this.addModel(r)}var o=_.call(this,{redux:this.config.redux,models:this.models}),a=N(N({name:this.config.name},o.store),{model:function(t){wx.j("1Ac"),e.addModel(t),o.mergeReducers(o.createModelReducer(t)),o.store.replaceReducer(o.createRootReducer(e.config.redux.rootReducers)),o.store.dispatch({type:"@@redux/REPLACE "})}});return this.forEachPlugin("onStoreCreated",(function(e){wx.j("7xa");var t=e(a);t&&Object.keys(t||{}).forEach((function(e){wx.j("iCH"),a[e]=t[e]}))})),a},e}(),B=function(){return wx.j("W4D"),(B=Object.assign||function(e){wx.j("r6J");for(var t,n=1,r=arguments.length;n<r;n++)for(var o in t=arguments[n])Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e}).apply(this,arguments)},A=function(){wx.j("p0I");for(var e=0,t=0,n=arguments.length;t<n;t++)e+=arguments[t].length;var r=Array(e),o=0;for(t=0;t<n;t++)for(var a=arguments[t],i=0,c=a.length;i<c;i++,o++)r[o]=a[i];return r},R=function(e,t){return wx.j("MWu"),t?B(B({},t),e||{}):e||{}},Z=i().createContext(null),M=function(e){wx.j("P1S"),e()},W={notify:function(){},get:function(){return wx.j("2Lg"),[]}};function F(e,t){wx.j("ZZB");var n,r=W;function o(){wx.j("Kjo"),i.onStateChange&&i.onStateChange()}function a(){wx.j("6R3"),n||(n=t?t.addNestedSub(o):e.subscribe(o),r=function(){wx.j("e4n");var e=(wx.j("hKS"),M),t=null,n=null;return{clear:function(){wx.j("QY6"),t=null,n=null},notify:function(){wx.j("MmX"),e((function(){wx.j("MLL");for(var e=t;e;)e.callback(),e=e.next}))},get:function(){wx.j("lm9");for(var e=[],n=t;n;)e.push(n),n=n.next;return e},subscribe:function(e){wx.j("4jc");var r=!0,o=n={callback:e,next:null,prev:n};return o.prev?o.prev.next=o:t=o,function(){wx.j("Own"),r&&null!==t&&(r=!1,o.next?o.next.prev=o.prev:n=o.prev,o.prev?o.prev.next=o.next:t=o.next)}}}}())}var i={addNestedSub:function(e){return wx.j("CIw"),a(),r.subscribe(e)},notifyNestedSubs:function(){wx.j("xVK"),r.notify()},handleChangeWrapper:o,isSubscribed:function(){return wx.j("pB3"),Boolean(n)},trySubscribe:a,tryUnsubscribe:function(){wx.j("OmH"),n&&(n(),n=void 0,r.clear(),r=W)},getListeners:function(){return wx.j("HKZ"),r}};return i}var U=void 0!==r&&void 0!==r.document&&void 0!==r.document.createElement?t.useLayoutEffect:t.useEffect,V=function(e){wx.j("QhA");var n=e.store,r=e.context,o=e.children,a=(0,t.useMemo)((function(){wx.j("qmN");var e=F(n);return{store:n,subscription:e}}),[n]),c=(0,t.useMemo)((function(){return wx.j("8iz"),n.getState()}),[n]);U((function(){wx.j("Pzp");var e=a.subscription;return e.onStateChange=e.notifyNestedSubs,e.trySubscribe(),c!==n.getState()&&e.notifyNestedSubs(),function(){wx.j("Tyv"),e.tryUnsubscribe(),e.onStateChange=null}}),[a,c]);var s=r||Z;return i().createElement(s.Provider,{value:a},o)};function Q(){return wx.j("T1T"),(0,t.useContext)(Z)}function H(e){wx.j("pOx"),void 0===e&&(e=Z);var n=e===Z?Q:function(){return wx.j("gIR"),(0,t.useContext)(e)};return function(){return wx.j("4PJ"),n().store}}c(121),c(469);var X,q=H(),G=function(e,t){return wx.j("HeC"),e===t};X=n(88967).unstable_batchedUpdates,M=X;var J={SET_STATE:"@@icestore_SET_STATE"+Math.random().toString(36).substring(7).split("").join(".")},Y=J.SET_STATE,z=function(){return wx.j("TMl"),(z=Object.assign||function(e){wx.j("Zwv");for(var t,n=1,r=arguments.length;n<r;n++)for(var o in t=arguments[n])Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e}).apply(this,arguments)};function $(e){wx.j("NGq");for(var t=arguments.length,n=Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];throw Error("[Immer] minified error nr: "+e+(n.length?" "+n.map((function(e){return wx.j("qa5"),"'"+e+"'"})).join(","):"")+". Find the full error at: https://bit.ly/3cXEKWf")}function K(e){return wx.j("7Ns"),!!e&&!!e[Ze]}function ee(e){var t;return wx.j("CUr"),!!e&&(function(e){if(wx.j("Hg1"),!e||"object"!=a(e))return!1;var t=Object.getPrototypeOf(e);if(null===t)return!0;var n=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;return n===Object||"function"==typeof n&&Function.toString.call(n)===Me}(e)||Array.isArray(e)||!!e[Re]||!!(null===(t=e.constructor)||void 0===t?void 0:t[Re])||ie(e)||ce(e))}function te(e,t,n){wx.j("Ocn"),void 0===n&&(n=!1),0===ne(e)?(n?Object.keys:We)(e).forEach((function(r){wx.j("NgJ"),n&&"symbol"==a(r)||t(r,e[r],e)})):e.forEach((function(n,r){return wx.j("FDG"),t(r,n,e)}))}function ne(e){wx.j("2rY");var t=e[Ze];return t?t.i>3?t.i-4:t.i:Array.isArray(e)?1:ie(e)?2:ce(e)?3:0}function re(e,t){return wx.j("u5X"),2===ne(e)?e.has(t):Object.prototype.hasOwnProperty.call(e,t)}function oe(e,t,n){wx.j("6PB");var r=ne(e);2===r?e.set(t,n):3===r?e.add(n):e[t]=n}function ae(e,t){return wx.j("ZpI"),e===t?0!==e||1/e==1/t:e!=e&&t!=t}function ie(e){return wx.j("5Qt"),Oe&&e instanceof Map}function ce(e){return wx.j("Usb"),De&&e instanceof Set}function se(e){return wx.j("gCE"),e.o||e.t}function ue(e){if(wx.j("5G2"),Array.isArray(e))return Array.prototype.slice.call(e);var t=Fe(e);delete t[Ze];for(var n=We(t),r=0;r<n.length;r++){var o=n[r],a=t[o];!1===a.writable&&(a.writable=!0,a.configurable=!0),(a.get||a.set)&&(t[o]={configurable:!0,writable:!0,enumerable:a.enumerable,value:e[o]})}return Object.create(Object.getPrototypeOf(e),t)}function le(e,t){return wx.j("I8d"),void 0===t&&(t=!1),de(e)||K(e)||!ee(e)||(ne(e)>1&&(e.set=e.add=e.clear=e.delete=fe),Object.freeze(e),t&&te(e,(function(e,t){return wx.j("wzX"),le(t,!0)}),!0)),e}function fe(){wx.j("zNw"),$(2)}function de(e){return wx.j("ZoF"),null==e||"object"!=a(e)||Object.isFrozen(e)}function pe(e){wx.j("1H0");var t=Ue[e];return t||$(18,e),t}function we(){return wx.j("B7y"),_e}function he(e,t){wx.j("fGo"),t&&(pe("Patches"),e.u=[],e.s=[],e.v=t)}function xe(e){wx.j("H3M"),ge(e),e.p.forEach(me),e.p=null}function ge(e){wx.j("s9u"),e===_e&&(_e=e.l)}function ve(e){return wx.j("BT9"),_e={p:[],l:_e,h:e,m:!0,_:0}}function me(e){wx.j("8of");var t=e[Ze];0===t.i||1===t.i?t.j():t.g=!0}function je(e,t){wx.j("AKx"),t._=t.p.length;var n=t.p[0],r=void 0!==e&&e!==n;return t.h.O||pe("ES5").S(t,e,r),r?(n[Ze].P&&(xe(t),$(4)),ee(e)&&(e=ye(t,e),t.l||Se(t,e)),t.u&&pe("Patches").M(n[Ze].t,e,t.u,t.s)):e=ye(t,n,[]),xe(t),t.u&&t.v(t.u,t.s),e!==Ae?e:void 0}function ye(e,t,n){if(wx.j("6S6"),de(t))return t;var r=t[Ze];if(!r)return te(t,(function(o,a){return wx.j("20t"),be(e,r,t,o,a,n)}),!0),t;if(r.A!==e)return t;if(!r.P)return Se(e,r.t,!0),r.t;if(!r.I){r.I=!0,r.A._--;var o=4===r.i||5===r.i?r.o=ue(r.k):r.o,a=o,i=!1;3===r.i&&(a=new Set(o),o.clear(),i=!0),te(a,(function(t,a){return wx.j("pzi"),be(e,r,o,t,a,n,i)})),Se(e,o,!1),n&&e.u&&pe("Patches").N(r,n,e.u,e.s)}return r.o}function be(e,t,n,r,o,a,i){if(wx.j("bsb"),K(o)){var c=ye(e,o,a&&t&&3!==t.i&&!re(t.R,r)?a.concat(r):void 0);if(oe(n,r,c),!K(c))return;e.m=!1}else i&&n.add(o);if(ee(o)&&!de(o)){if(!e.h.D&&e._<1)return;ye(e,o),t&&t.A.l||Se(e,o)}}function Se(e,t,n){wx.j("BpY"),void 0===n&&(n=!1),!e.l&&e.h.D&&e.m&&le(t,n)}function ke(e,t){wx.j("m9L");var n=e[Ze];return(n?se(n):e)[t]}function Ce(e,t){if(wx.j("1se"),t in e)for(var n=Object.getPrototypeOf(e);n;){var r=Object.getOwnPropertyDescriptor(n,t);if(r)return r;n=Object.getPrototypeOf(n)}}function Pe(e){wx.j("lJN"),e.P||(e.P=!0,e.l&&Pe(e.l))}function Te(e){wx.j("maI"),e.o||(e.o=ue(e.t))}function Ee(e,t,n){wx.j("sD7");var r=ie(t)?pe("MapSet").F(t,n):ce(t)?pe("MapSet").T(t,n):e.O?function(e,t){wx.j("MfJ");var n=Array.isArray(e),r={i:n?1:0,A:t?t.A:we(),P:!1,I:!1,R:{},l:t,t:e,k:null,o:null,j:null,C:!1},o=r,a=Ve;n&&(o=[r],a=Qe);var i=Proxy.revocable(o,a),c=i.revoke,s=i.proxy;return r.k=s,r.j=c,s}(t,n):pe("ES5").J(t,n);return(n?n.A:we()).p.push(r),r}function Le(e,t){switch(wx.j("oLp"),t){case 2:return new Map(e);case 3:return Array.from(e)}return ue(e)}var Ie,_e,Ne="undefined"!=typeof Symbol&&"symbol"==a(Symbol("x")),Oe="undefined"!=typeof Map,De="undefined"!=typeof Set,Be="undefined"!=typeof Proxy&&void 0!==Proxy.revocable&&"undefined"!=typeof Reflect,Ae=Ne?Symbol.for("immer-nothing"):((Ie={})["immer-nothing"]=!0,Ie),Re=Ne?Symbol.for("immer-draftable"):"__$immer_draftable",Ze=Ne?Symbol.for("immer-state"):"__$immer_state",Me=("undefined"!=typeof Symbol&&Symbol.iterator,""+Object.prototype.constructor),We="undefined"!=typeof Reflect&&Reflect.ownKeys?Reflect.ownKeys:void 0!==Object.getOwnPropertySymbols?function(e){return wx.j("txP"),Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e))}:Object.getOwnPropertyNames,Fe=Object.getOwnPropertyDescriptors||function(e){wx.j("efw");var t={};return We(e).forEach((function(n){wx.j("voE"),t[n]=Object.getOwnPropertyDescriptor(e,n)})),t},Ue={},Ve={get:function(e,t){if(wx.j("Pi4"),t===Ze)return e;var n=se(e);if(!re(n,t))return function(e,t,n){wx.j("nZq");var r,o=Ce(t,n);return o?"value"in o?o.value:null===(r=o.get)||void 0===r?void 0:r.call(e.k):void 0}(e,n,t);var r=n[t];return e.I||!ee(r)?r:r===ke(e.t,t)?(Te(e),e.o[t]=Ee(e.A.h,r,e)):r},has:function(e,t){return wx.j("8SK"),t in se(e)},ownKeys:function(e){return wx.j("hR2"),Reflect.ownKeys(se(e))},set:function(e,t,n){wx.j("mxu");var r=Ce(se(e),t);if(null==r?void 0:r.set)return r.set.call(e.k,n),!0;if(!e.P){var o=ke(se(e),t),a=null==o?void 0:o[Ze];if(a&&a.t===n)return e.o[t]=n,e.R[t]=!1,!0;if(ae(n,o)&&(void 0!==n||re(e.t,t)))return!0;Te(e),Pe(e)}return e.o[t]===n&&(void 0!==n||t in e.o)||Number.isNaN(n)&&Number.isNaN(e.o[t])||(e.o[t]=n,e.R[t]=!0),!0},deleteProperty:function(e,t){return wx.j("Bqm"),void 0!==ke(e.t,t)||t in e.t?(e.R[t]=!1,Te(e),Pe(e)):delete e.R[t],e.o&&delete e.o[t],!0},getOwnPropertyDescriptor:function(e,t){wx.j("lyi");var n=se(e),r=Reflect.getOwnPropertyDescriptor(n,t);return r?{writable:!0,configurable:1!==e.i||"length"!==t,enumerable:r.enumerable,value:n[t]}:r},defineProperty:function(){wx.j("AGi"),$(11)},getPrototypeOf:function(e){return wx.j("wpJ"),Object.getPrototypeOf(e.t)},setPrototypeOf:function(){wx.j("JYi"),$(12)}},Qe={};te(Ve,(function(e,t){wx.j("S00"),Qe[e]=function(){return wx.j("4EE"),arguments[0]=arguments[0][0],t.apply(this,arguments)}})),Qe.deleteProperty=function(e,t){return wx.j("IGN"),Qe.set.call(this,e,t,void 0)},Qe.set=function(e,t,n){return wx.j("tLu"),Ve.set.call(this,e[0],t,n,e[0])};var He=new(function(){function e(e){wx.j("k6g");var t=this;this.O=Be,this.D=!0,this.produce=function(e,n,r){if(wx.j("NWc"),"function"==typeof e&&"function"!=typeof n){var o=n;n=e;var i=t;return function(e){wx.j("Gbu");var t=this;void 0===e&&(e=o);for(var r=arguments.length,a=Array(r>1?r-1:0),c=1;c<r;c++)a[c-1]=arguments[c];return i.produce(e,(function(e){var r;return wx.j("HYI"),(r=n).call.apply(r,[t,e].concat(a))}))}}var c;if("function"!=typeof n&&$(6),void 0!==r&&"function"!=typeof r&&$(7),ee(e)){var s=ve(t),u=Ee(t,e,void 0),l=!0;try{c=n(u),l=!1}finally{l?xe(s):ge(s)}return"undefined"!=typeof Promise&&c instanceof Promise?c.then((function(e){return wx.j("9KA"),he(s,r),je(e,s)}),(function(e){throw wx.j("IRJ"),xe(s),e})):(he(s,r),je(c,s))}if(!e||"object"!=a(e)){if(void 0===(c=n(e))&&(c=e),c===Ae&&(c=void 0),t.D&&le(c,!0),r){var f=[],d=[];pe("Patches").M(e,c,f,d),r(f,d)}return c}$(21,e)},this.produceWithPatches=function(e,n){if(wx.j("O6x"),"function"==typeof e)return function(n){wx.j("jp6");for(var r=arguments.length,o=Array(r>1?r-1:0),a=1;a<r;a++)o[a-1]=arguments[a];return t.produceWithPatches(n,(function(t){return wx.j("WQM"),e.apply(void 0,[t].concat(o))}))};var r,o,a=t.produce(e,n,(function(e,t){wx.j("llb"),r=e,o=t}));return"undefined"!=typeof Promise&&a instanceof Promise?a.then((function(e){return wx.j("IG6"),[e,r,o]})):[a,r,o]},"boolean"==typeof(null==e?void 0:e.useProxies)&&this.setUseProxies(e.useProxies),"boolean"==typeof(null==e?void 0:e.autoFreeze)&&this.setAutoFreeze(e.autoFreeze)}wx.j("CxX");var t=e.prototype;return t.createDraft=function(e){wx.j("rOU"),ee(e)||$(8),K(e)&&(e=function(e){return wx.j("QtP"),K(e)||$(22,e),function e(t){if(wx.j("MMy"),!ee(t))return t;var n,r=t[Ze],o=ne(t);if(r){if(!r.P&&(r.i<4||!pe("ES5").K(r)))return r.t;r.I=!0,n=Le(t,o),r.I=!1}else n=Le(t,o);return te(n,(function(t,o){wx.j("LlN"),r&&function(e,t){return wx.j("tcd"),2===ne(e)?e.get(t):e[t]}(r.t,t)===o||oe(n,t,e(o))})),3===o?new Set(n):n}(e)}(e));var t=ve(this),n=Ee(this,e,void 0);return n[Ze].C=!0,ge(t),n},t.finishDraft=function(e,t){wx.j("uKN");var n=(e&&e[Ze]).A;return he(n,t),je(void 0,n)},t.setAutoFreeze=function(e){wx.j("sUN"),this.D=e},t.setUseProxies=function(e){wx.j("LXQ"),e&&!Be&&$(20),this.O=e},t.applyPatches=function(e,t){var n;for(wx.j("LbB"),n=t.length-1;n>=0;n--){var r=t[n];if(0===r.path.length&&"replace"===r.op){e=r.value;break}}n>-1&&(t=t.slice(n+1));var o=pe("Patches").$;return K(e)?o(e,t):this.produce(e,(function(e){return wx.j("uDK"),o(e,t)}))},e}()),Xe=He.produce,qe=(He.produceWithPatches.bind(He),He.setAutoFreeze.bind(He),He.setUseProxies.bind(He),He.applyPatches.bind(He),He.createDraft.bind(He),He.finishDraft.bind(He),Xe);!function(){function e(e,t){wx.j("Vy4");var n=o[e];return n?n.enumerable=t:o[e]=n={configurable:!0,enumerable:t,get:function(){wx.j("zih");var t=this[Ze];return Ve.get(t,e)},set:function(t){wx.j("LMS");var n=this[Ze];Ve.set(n,e,t)}},n}function t(e){wx.j("KA1");for(var t=e.length-1;t>=0;t--){var o=e[t][Ze];if(!o.P)switch(o.i){case 5:r(o)&&Pe(o);break;case 4:n(o)&&Pe(o)}}}function n(e){wx.j("8VT");for(var t=e.t,n=e.k,r=We(n),o=r.length-1;o>=0;o--){var a=r[o];if(a!==Ze){var i=t[a];if(void 0===i&&!re(t,a))return!0;var c=n[a],s=c&&c[Ze];if(s?s.t!==i:!ae(c,i))return!0}}var u=!!t[Ze];return r.length!==We(t).length+(u?0:1)}function r(e){wx.j("Yon");var t=e.k;if(t.length!==e.t.length)return!0;var n=Object.getOwnPropertyDescriptor(t,t.length-1);if(n&&!n.get)return!0;for(var r=0;r<t.length;r++)if(!t.hasOwnProperty(r))return!0;return!1}wx.j("4t7");var o={};!function(e,t){wx.j("MlH"),Ue.ES5||(Ue.ES5=t)}(0,{J:function(t,n){wx.j("R5y");var r=Array.isArray(t),o=function(t,n){if(wx.j("zyx"),t){for(var r=Array(n.length),o=0;o<n.length;o++)Object.defineProperty(r,""+o,e(o,!0));return r}var a=Fe(n);delete a[Ze];for(var i=We(a),c=0;c<i.length;c++){var s=i[c];a[s]=e(s,t||!!a[s].enumerable)}return Object.create(Object.getPrototypeOf(n),a)}(r,t),a={i:r?5:4,A:n?n.A:we(),P:!1,I:!1,R:{},l:n,t:t,k:o,o:null,g:!1,C:!1};return Object.defineProperty(o,Ze,{value:a,writable:!0}),o},S:function(e,n,o){wx.j("H99"),o?K(n)&&n[Ze].A===e&&t(e.p):(e.u&&function e(t){if(wx.j("A3c"),t&&"object"==a(t)){var n=t[Ze];if(n){var o=n.t,i=n.k,c=n.R,s=n.i;if(4===s)te(i,(function(t){wx.j("3Eb"),t!==Ze&&(void 0!==o[t]||re(o,t)?c[t]||e(i[t]):(c[t]=!0,Pe(n)))})),te(o,(function(e){wx.j("PhX"),void 0!==i[e]||re(i,e)||(c[e]=!1,Pe(n))}));else if(5===s){if(r(n)&&(Pe(n),c.length=!0),i.length<o.length)for(var u=i.length;u<o.length;u++)c[u]=!1;else for(var l=o.length;l<i.length;l++)c[l]=!0;for(var f=Math.min(i.length,o.length),d=0;d<f;d++)i.hasOwnProperty(d)||(c[d]=!0),void 0===c[d]&&e(i[d])}}}}(e.p[0]),t(e.p))},K:function(e){return wx.j("hQR"),4===e.i?n(e):r(e)}})}();var Ge=function(){return wx.j("YOi"),(Ge=Object.assign||function(e){wx.j("Amx");for(var t,n=1,r=arguments.length;n<r;n++)for(var o in t=arguments[n])Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e}).apply(this,arguments)},Je={global:0,models:{},effects:{}},Ye=Ge(Ge({},Je),{models:Ge({},Je.models),effects:Ge({},Je.effects)}),ze=function(e,t){return wx.j("qpK"),function(n,r){wx.j("aIi");var o,a,i,c=r.name,s=r.action;return Ye.global+=t,void 0===Ye.models[c]&&(Ye.models[c]=0),Ye.models[c]+=t,void 0===Ye.effects[c]&&(Ye.effects[c]={}),void 0===Ye.effects[c][s]&&(Ye.effects[c][s]=0),Ye.effects[c][s]+=t,Ge(Ge({},n),{global:e(Ye.global),models:Ge(Ge({},n.models),(o={},o[c]=e(Ye.models[c]),o)),effects:Ge(Ge({},n.effects),(a={},a[c]=Ge(Ge({},n.effects[c]),(i={},i[s]=e(Ye.effects[c][s]),i)),a))})}},$e=function(){return wx.j("erL"),($e=Object.assign||function(e){wx.j("r1h");for(var t,n=1,r=arguments.length;n<r;n++)for(var o in t=arguments[n])Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e}).apply(this,arguments)},Ke={error:null,value:0},et={global:$e({},Ke),models:{},effects:{}},tt={global:$e({},et.global),models:$e({},et.models),effects:$e({},et.effects)};function nt(e){return wx.j("szP"),e<0?0:e}var rt=function(e,t){return wx.j("Dx7"),function(n,r,o){wx.j("X4d");var a,i,c,s=r.name,u=r.action;return tt.global={value:nt(tt.global.value+t),error:o},void 0===tt.models[s]&&(tt.models[s]=$e({},Ke)),tt.models[s]={value:nt(tt.models[s].value+t),error:o},void 0===tt.effects[s]&&(tt.effects[s]={}),void 0===tt.effects[s][u]&&(tt.effects[s][u]=$e({},Ke)),tt.effects[s][u]={value:nt(tt.effects[s][u].value+t),error:o},$e($e({},n),{global:e(tt.global),models:$e($e({},n.models),(a={},a[s]=e(tt.models[s]),a)),effects:$e($e({},n.effects),(i={},i[s]=$e($e({},n.effects[s]),(c={},c[u]=e(tt.effects[s][u]),c)),i))})}},ot=c(29),at=c.n(ot),it=function(){return wx.j("sz7"),(it=Object.assign||function(e){wx.j("SPk");for(var t,n=1,r=arguments.length;n<r;n++)for(var o in t=arguments[n])Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e}).apply(this,arguments)},ct=J.SET_STATE;function st(e){return wx.j("iLN"),e}var ut,lt,ft,dt,pt=function(){return wx.j("NMV"),(pt=Object.assign||function(e){wx.j("VmT");for(var t,n=1,r=arguments.length;n<r;n++)for(var o in t=arguments[n])Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e}).apply(this,arguments)},wt=0,ht=function(e,n){wx.j("lHZ");var r=n||{},o=r.disableImmer,a=r.disableLoading,c=r.disableError,s=r.plugins,u=void 0===s?[]:s,l=r.redux,d=void 0===l?{}:l,p=d.middlewares||[],h=i().createContext(null);p.push(f),u.push(function(e){wx.j("NeG");var t=e.context;return{onStoreCreated:function(e){return wx.j("3vG"),{Provider:function(n){wx.j("aR9");var r=n.children,o=n.initialStates;return o&&Object.keys(o).forEach((function(t){wx.j("YyZ");var n=o[t];n&&e.dispatch[t][Y]&&e.dispatch[t][Y](n)})),i().createElement(V,{store:e,context:t},r)},context:t}}}}({context:h})),u.push(function(e){wx.j("oGJ");var n=e.context,r=function(e){wx.j("Vgf"),void 0===e&&(e=Z);var n=e===Z?Q:function(){return wx.j("VWX"),(0,t.useContext)(e)};return function(e,r){wx.j("YUB"),void 0===r&&(r=G);var o=n(),a=function(e,n,r,o){wx.j("kRP");var a,i=(0,t.useReducer)((function(e){return wx.j("NZC"),e+1}),0)[1],c=(0,t.useMemo)((function(){return wx.j("v8g"),F(r,o)}),[r,o]),s=(0,t.useRef)(),u=(0,t.useRef)(),l=(0,t.useRef)(),f=(0,t.useRef)(),d=r.getState();try{if(e!==u.current||d!==l.current||s.current){var p=e(d);a=void 0!==f.current&&n(p,f.current)?f.current:p}else a=f.current}catch(e){throw s.current&&(e.message+="\nThe error may be correlated with this previous error:\n"+s.current.stack+"\n\n"),e}return U((function(){wx.j("rpG"),u.current=e,l.current=d,f.current=a,s.current=void 0})),U((function(){function e(){wx.j("BEB");try{var e=r.getState();if(e===l.current)return;var t=u.current(e);if(n(t,f.current))return;f.current=t,l.current=e}catch(e){s.current=e}i()}return wx.j("ODw"),c.onStateChange=e,c.trySubscribe(),e(),function(){return wx.j("LCE"),c.tryUnsubscribe()}}),[r,c]),a}(e,r,o.store,o.subscription);return(0,t.useDebugValue)(a),a}}(n),o=function(e){wx.j("fto"),void 0===e&&(e=Z);var t=e===Z?q:H(e);return function(){return wx.j("8Df"),t().dispatch}}(n);return{onStoreCreated:function(){return wx.j("GlU"),{useSelector:r,useDispatch:o}}}}({context:h})),u.push({onStoreCreated:function(e){function t(e){return wx.j("vE8"),[n(e),r(e)]}function n(t){wx.j("A32");var n=e.useSelector((function(e){return wx.j("xoN"),e[t]}));if(void 0!==n)return n;throw new Error("Not found model by namespace: "+t+".")}function r(t){wx.j("72m");var n=e.useDispatch();if(n[t])return n[t];throw new Error("Not found model by namespace: "+t+".")}function o(e){wx.j("yVr");var t=r(e),n=c(e),o=a(e),i={};return Object.keys(t).forEach((function(e){wx.j("TDM"),i[e]={isLoading:n[e],error:o[e]?o[e].error:null}})),i}function a(t){return wx.j("LBQ"),e.useSelector((function(e){return wx.j("Rd0"),e.error?e.error.effects[t]:void 0}))}function c(t){return wx.j("mZU"),e.useSelector((function(e){return wx.j("oQh"),e.loading?e.loading.effects[t]:void 0}))}function s(e){return wx.j("jRy"),[u(e),l(e)]}function u(t){return wx.j("Rp9"),e.getState()[t]}function l(t){return wx.j("hnv"),e.dispatch[t]}function f(e,n){return wx.j("gpA"),n=n||function(t){var n;return wx.j("Heh"),(n={})[e]=t,n},function(r){return wx.j("7bO"),function(o){wx.j("LMw");var a=t(e),c=n(a);return i().createElement(r,z({},c,o))}}}wx.j("tk0");var d,p=(void 0===d&&(d="Dispatchers"),function(e,t){return wx.j("5rv"),t=t||function(t){var n;return wx.j("cxw"),(n={})[""+e+d]=t,n},function(n){return wx.j("mPr"),function(o){wx.j("952");var a=r(e),c=t(a);return i().createElement(n,z({},c,o))}}}),w=function(e){return wx.j("0jH"),void 0===e&&(e="EffectsState"),function(t,n){return wx.j("HAd"),n=n||function(n){var r;return wx.j("ExI"),(r={})[""+t+e]=n,r},function(e){return wx.j("oKx"),function(r){wx.j("KdG");var a=o(t),c=n(a);return i().createElement(e,z({},c,r))}}}}();function h(e,t){return wx.j("CFq"),t=t||function(t){var n;return wx.j("jie"),(n={})[e+"EffectsError"]=t,n},function(n){return wx.j("DRh"),function(r){wx.j("rTX");var o=a(e),c=t(o);return i().createElement(n,z({},c,r))}}}function x(e,t){return wx.j("i4i"),t=t||function(t){var n;return wx.j("INj"),(n={})[e+"EffectsLoading"]=t,n},function(n){return wx.j("gIM"),function(r){wx.j("uhw");var o=c(e),a=t(o);return i().createElement(n,z({},a,r))}}}return{getModelAPIs:function(e){return wx.j("ols"),{useValue:function(){return wx.j("Ogx"),t(e)},useState:function(){return wx.j("bSC"),n(e)},useDispatchers:function(){return wx.j("Nzt"),r(e)},useEffectsState:function(){return wx.j("1tH"),o(e)},useEffectsError:function(){return wx.j("PsX"),a(e)},useEffectsLoading:function(){return wx.j("TDK"),c(e)},getValue:function(){return wx.j("WIt"),s(e)},getState:function(){return wx.j("XPd"),u(e)},getDispatchers:function(){return wx.j("0s5"),l(e)},withValue:function(t){return wx.j("iMn"),f(e,t)},withDispatchers:function(t){return wx.j("Sl7"),p(e,t)},withEffectsState:function(t){return wx.j("O8F"),w(e,t)},withEffectsError:function(t){return wx.j("neJ"),h(e,t)},withEffectsLoading:function(t){return wx.j("Naa"),x(e,t)}}},useModel:t,useModelState:n,useModelDispatchers:r,useModelEffectsState:o,useModelEffectsError:a,useModelEffectsLoading:c,getModel:s,getModelState:u,getModelDispatchers:l,withModel:f,withModelDispatchers:p,withModelEffectsState:w,withModelEffectsError:h,withModelEffectsLoading:x}}});var x,g,v,m=[];return a||(u.push(function(e){wx.j("Bs6"),void 0===e&&(e={}),function(e){if(wx.j("jAv"),e.name&&"string"!=typeof e.name)throw new Error("loading plugin config name must be a string");if(e.asNumber&&"boolean"!=typeof e.asNumber)throw new Error("loading plugin config asNumber must be a boolean");if(e.whitelist&&!Array.isArray(e.whitelist))throw new Error("loading plugin config whitelist must be an array of strings");if(e.blacklist&&!Array.isArray(e.blacklist))throw new Error("loading plugin config blacklist must be an array of strings");if(e.whitelist&&e.blacklist)throw new Error("loading plugin config cannot have both a whitelist & a blacklist")}(e);var t=e.name||"loading",n=!0===e.asNumber?function(e){return wx.j("S2d"),e}:function(e){return wx.j("136"),e>0},r={name:t,reducers:{hide:ze(n,-1),show:ze(n,1)},state:Ge({},Je)};return Je.global=0,r.state.global=n(Je.global),{config:{models:{loading:r}},onModel:function(o){wx.j("0gz");var a=this,i=o.name;if(i!==t){Je.models[i]=0,r.state.models[i]=n(Je.models[i]),r.state.effects[i]={};var c=this.dispatch[i];Object.keys(c).forEach((function(t){if(wx.j("Z5P"),!0===a.dispatch[i][t].isEffect){Je.effects[i][t]=0,r.state.effects[i][t]=n(Je.effects[i][t]);var o=i+"/"+t;if((!e.whitelist||e.whitelist.includes(o))&&(!e.blacklist||!e.blacklist.includes(o))){var c=a.dispatch[i][t],s=function(){wx.j("rS4");for(var e=[],n=0;n<arguments.length;n++)e[n]=arguments[n];return function(e,t,n,r){return wx.j("FU8"),new(n||(n=Promise))((function(t,o){function a(e){wx.j("r72");try{c(r.next(e))}catch(e){o(e)}}function i(e){wx.j("PLs");try{c(r.throw(e))}catch(e){o(e)}}function c(e){var r;wx.j("1bm"),e.done?t(e.value):(r=e.value,r instanceof n?r:new n((function(e){wx.j("rF4"),e(r)}))).then(a,i)}wx.j("i7o"),c((r=r.apply(e,[])).next())}))}(a,0,void 0,(function(){var n,r;return wx.j("yWQ"),function(e,t){wx.j("wrS");var n,r,o,a,i={label:0,sent:function(){if(wx.j("fhd"),1&o[0])throw o[1];return o[1]},trys:[],ops:[]};return a={next:c(0),throw:c(1),return:c(2)},"function"==typeof Symbol&&(a[Symbol.iterator]=function(){return wx.j("rhr"),this}),a;function c(a){return wx.j("8kV"),function(c){return wx.j("1bV"),function(a){if(wx.j("TM3"),n)throw new TypeError("Generator is already executing.");for(;i;)try{if(n=1,r&&(o=2&a[0]?r.return:a[0]?r.throw||((o=r.return)&&o.call(r),0):r.next)&&!(o=o.call(r,a[1])).done)return o;switch(r=0,o&&(a=[2&a[0],o.value]),a[0]){case 0:case 1:o=a;break;case 4:return i.label++,{value:a[1],done:!1};case 5:i.label++,r=a[1],a=[0];continue;case 7:a=i.ops.pop(),i.trys.pop();continue;default:if(!((o=(o=i.trys).length>0&&o[o.length-1])||6!==a[0]&&2!==a[0])){i=0;continue}if(3===a[0]&&(!o||a[1]>o[0]&&a[1]<o[3])){i.label=a[1];break}if(6===a[0]&&i.label<o[1]){i.label=o[1],o=a;break}if(o&&i.label<o[2]){i.label=o[2],i.ops.push(a);break}o[2]&&i.ops.pop(),i.trys.pop();continue}a=t.call(e,i)}catch(e){a=[6,e],r=0}finally{n=o=0}if(5&a[0])throw a[1];return{value:a[0]?a[1]:void 0,done:!0}}([a,c])}}}(this,(function(o){switch(wx.j("lX2"),o.label){case 0:return o.trys.push([0,2,,3]),this.dispatch.loading.show({name:i,action:t}),[4,c.apply(void 0,e)];case 1:return n=o.sent(),this.dispatch.loading.hide({name:i,action:t}),[2,n];case 2:throw r=o.sent(),this.dispatch.loading.hide({name:i,action:t}),r;case 3:return[2]}}))}))};s.isEffect=!0,a.dispatch[i][t]=s}}}))}}}}()),m.push("loading")),c||(u.push(function(e){wx.j("ziO"),void 0===e&&(e={}),function(e){if(wx.j("QBY"),e.name&&"string"!=typeof e.name)throw new Error("error plugin config name must be a string");if(e.asNumber&&"boolean"!=typeof e.asNumber)throw new Error("error plugin config asNumber must be a boolean");if(e.whitelist&&!Array.isArray(e.whitelist))throw new Error("error plugin config whitelist must be an array of strings");if(e.blacklist&&!Array.isArray(e.blacklist))throw new Error("error plugin config blacklist must be an array of strings");if(e.whitelist&&e.blacklist)throw new Error("error plugin config cannot have both a whitelist & a blacklist")}(e);var t=e.name||"error",n=!0===e.asNumber?function(e){return wx.j("ve7"),e}:function(e){return wx.j("5Aa"),$e($e({},e),{value:e.value>0})},r={name:t,reducers:{hide:rt(n,-1),show:rt(n,1)},state:$e({},et)};return et.global=$e({},Ke),r.state.global=n(et.global),{config:{models:{error:r}},onModel:function(o){wx.j("Bqt");var a=this,i=o.name;if(i!==t){et.models[i]=$e({},Ke),r.state.models[i]=n(et.models[i]),r.state.effects[i]={};var c=this.dispatch[i];Object.keys(c).forEach((function(t){if(wx.j("TAy"),!0===a.dispatch[i][t].isEffect){et.effects[i][t]=$e({},Ke),r.state.effects[i][t]=n(et.effects[i][t]);var o=i+"/"+t;if((!e.whitelist||e.whitelist.includes(o))&&(!e.blacklist||!e.blacklist.includes(o))){var c=a.dispatch[i][t],s=function(){wx.j("yWt");for(var e=[],n=0;n<arguments.length;n++)e[n]=arguments[n];return function(e,t,n,r){return wx.j("Apo"),new(n||(n=Promise))((function(t,o){function a(e){wx.j("Mr1");try{c(r.next(e))}catch(e){o(e)}}function i(e){wx.j("u3D");try{c(r.throw(e))}catch(e){o(e)}}function c(e){var r;wx.j("ZTD"),e.done?t(e.value):(r=e.value,r instanceof n?r:new n((function(e){wx.j("BAR"),e(r)}))).then(a,i)}wx.j("qIy"),c((r=r.apply(e,[])).next())}))}(a,0,void 0,(function(){var n;return wx.j("wKm"),function(e,t){wx.j("6Jm");var n,r,o,a,i={label:0,sent:function(){if(wx.j("MDW"),1&o[0])throw o[1];return o[1]},trys:[],ops:[]};return a={next:c(0),throw:c(1),return:c(2)},"function"==typeof Symbol&&(a[Symbol.iterator]=function(){return wx.j("fCf"),this}),a;function c(a){return wx.j("MZY"),function(c){return wx.j("il6"),function(a){if(wx.j("U7t"),n)throw new TypeError("Generator is already executing.");for(;i;)try{if(n=1,r&&(o=2&a[0]?r.return:a[0]?r.throw||((o=r.return)&&o.call(r),0):r.next)&&!(o=o.call(r,a[1])).done)return o;switch(r=0,o&&(a=[2&a[0],o.value]),a[0]){case 0:case 1:o=a;break;case 4:return i.label++,{value:a[1],done:!1};case 5:i.label++,r=a[1],a=[0];continue;case 7:a=i.ops.pop(),i.trys.pop();continue;default:if(!((o=(o=i.trys).length>0&&o[o.length-1])||6!==a[0]&&2!==a[0])){i=0;continue}if(3===a[0]&&(!o||a[1]>o[0]&&a[1]<o[3])){i.label=a[1];break}if(6===a[0]&&i.label<o[1]){i.label=o[1],o=a;break}if(o&&i.label<o[2]){i.label=o[2],i.ops.push(a);break}o[2]&&i.ops.pop(),i.trys.pop();continue}a=t.call(e,i)}catch(e){a=[6,e],r=0}finally{n=o=0}if(5&a[0])throw a[1];return{value:a[0]?a[1]:void 0,done:!0}}([a,c])}}}(this,(function(r){switch(wx.j("L1X"),r.label){case 0:tt.effects[i]&&tt.effects[i][t]&&tt.effects[i][t].error&&this.dispatch.error.hide({name:i,action:t},null),r.label=1;case 1:return r.trys.push([1,3,,4]),[4,c.apply(void 0,e)];case 2:return[2,r.sent()];case 3:return n=r.sent(),console.error(n),this.dispatch.error.show({name:i,action:t},n),[3,4];case 4:return[2]}}))}))};s.isEffect=!0,a.dispatch[i][t]=s}}}))}}}}()),m.push("error")),o||u.push((void 0===(g={blacklist:m})&&(g={}),{config:{redux:{combineReducers:(v=g.blacklist,void 0===v&&(v=[]),function(e){wx.j("y14");var t={};return Object.keys(e).forEach((function(n){wx.j("FE5");var r=e[n];t[n]=function(e,t){return wx.j("lKw"),"object"!==w(e)||v.includes(n)?r(e,t):qe(e,(function(e){wx.j("NdF");var n=r(e,t);if("object"===w(n))return n}))}})),C(t)})}}})),x=e,Object.keys(x).forEach((function(e){wx.j("vcj");var t=x[e];if(t.effects&&!at()(t.effects))throw new Error("Model("+e+"): Defining effects as objects has been detected, please use `{ effects: () => ({ effectName: () => {} }) }` instead. \n\n\n Visit https://github.com/ice-lab/icestore/blob/master/docs/upgrade-guidelines.md#define-model-effects to learn about how to upgrade.");if(t.actions)throw new Error("Model("+e+"): The actions field has been detected, please use `reducers` and `effects` instead. Visit https://github.com/ice-lab/icestore/blob/master/docs/upgrade-guidelines.md#define-model-actions to learn about how to upgrade.")})),function(e){wx.j("7jk"),void 0===e&&(e={});var t=e.name||wt.toString();wt+=1;var n=function(e){wx.j("56U");for(var t=B(B({name:e.name,models:{},plugins:[]},e),{redux:B(B({reducers:{},rootReducers:{},enhancers:[],middlewares:[]},e.redux),{devtoolOptions:B({name:e.name},e.redux&&e.redux.devtoolOptions?e.redux.devtoolOptions:{})})}),n=0,r=t.plugins;n<r.length;n++){var o=r[n];if(o.config){var a=R(t.models,o.config.models);t.models=a,t.plugins=A(t.plugins,o.config.plugins||[]),o.config.redux&&(t.redux.initialStates=R(t.redux.initialStates,o.config.redux.initialStates),t.redux.reducers=R(t.redux.reducers,o.config.redux.reducers),t.redux.rootReducers=R(t.redux.rootReducers,o.config.redux.reducers),t.redux.enhancers=A(t.redux.enhancers,o.config.redux.enhancers||[]),t.redux.middlewares=A(t.redux.middlewares,o.config.redux.middlewares||[]),t.redux.combineReducers=t.redux.combineReducers||o.config.redux.combineReducers,t.redux.createStore=t.redux.createStore||o.config.redux.createStore)}}return t}(pt(pt({},e),{name:t}));return new D(n).init()}({models:function(e){wx.j("RyJ");var t={};return Object.keys(e).forEach((function(n){wx.j("KNY");var r=e[n];r.reducers||(r.reducers={}),r.reducers.setState||(r.reducers.setState=function(e,t){return wx.j("0W8"),it(it({},e),t)}),r.reducers[ct]||(r.reducers[ct]=function(e,t){return wx.j("jMw"),t}),t[n]=r})),t}(e),plugins:u,redux:pt(pt({},d),{middlewares:p})})},xt=function(e,t,n){wx.j("OG9");var r,o="model";t=t||function(e){var t;return wx.j("6rz"),(t={})[o]=e,t};var a=ht(((r={})[o]=e,r),n),c=a.Provider,s=t((0,a.getModelAPIs)(o));return function(e){return wx.j("eqF"),function(t){return wx.j("HuJ"),i().createElement(c,null,i().createElement(e,pt({},s,t)))}}},gt=n(92954),vt=c.n(gt),mt=!1,jt=function(){return wx.j("H26"),"function"!=typeof vt().getLaunchOptionsSync?{fakeDate:!1}:(null===(e=vt().getLaunchOptionsSync())||void 0===e?void 0:e.query)||{fakeDate:!1};var e},yt=function(){var e,t;return wx.j("o8s"),"release"!==("function"==typeof(null===vt()||void 0===vt()?void 0:vt().getAccountInfoSync)&&(null===(e=vt().getAccountInfoSync())||void 0===e||null===(t=e.miniProgram)||void 0===t?void 0:t.envVersion))&&(jt().playback||mt)},bt=function(e,t,n){wx.j("88a");var r=e[t];e[t]=function(){wx.j("P9m");for(var e=arguments.length,t=new Array(e),o=0;o<e;o++)t[o]=arguments[o];var a=r.apply(void 0,t);if(!n({args:t,res:a}))return a}},St={base64:{key:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",btoa:function(e,t){wx.j("9Qh");for(var n=(t=t||{}).key||St.base64.key,r="",o=0,a=t.charCodeArray?function(t){return wx.j("9KE"),e[t]}:function(t){return wx.j("LUQ"),e.charCodeAt(t)};o<e.length;){var i=a(o++),c=a(o++),s=a(o++);r+=n[i>>2]+n[(3&i)<<4|c>>4]+n[isNaN(c)?64:(15&c)<<2|s>>6]+n[isNaN(s)?64:63&s]}return r},encode:function(e){return wx.j("gEn"),St.base64.btoa(unescape(encodeURIComponent(e)))}}},kt=St.base64.encode,Ct=function(){return wx.j("lLx"),!!jt().coffeebean},Pt=function(e){return wx.j("SRn"),e instanceof Error?{message:e.message,stack:e.stack}:"string"==typeof e?e:JSON.stringify(e)};function Tt(e,t,n){return wx.j("nI3"),t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Et(e,t){wx.j("Bwm");var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return wx.j("v8s"),Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function Lt(e){wx.j("fpb");for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?Et(Object(n),!0).forEach((function(t){wx.j("Iwh"),Tt(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Et(Object(n)).forEach((function(t){wx.j("PsR"),Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function It(e,t){if(wx.j("kdA"),!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function _t(e,t){wx.j("hD0");for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function Nt(e,t,n){return wx.j("q58"),t&&_t(e.prototype,t),n&&_t(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}!function(e){wx.j("RRI"),e.MINI_INIT="MINI_INIT",e.INIT_PAGE="INIT_PAGE",e.AJAX="AJAX",e.FN="FN",e.STORAGE_LOAD="STORAGE_LOAD",e.GET_AJAX_LIST="GET_AJAX_LIST",e.GET_STORAGE="GET_STORAGE",e.MINI_PAGE_SCROLL="MINI_PAGE_SCROLL",e.SCROLL_VIEW_SCROLL="SCROLL_VIEW_SCROLL",e.INIT_LOAD_DATA="INIT_LOAD_DATA"}(ut||(ut={})),function(e){wx.j("vHi"),e.REQUEST_RUN_TYPE="REQUEST_RUN_TYPE",e.READY="READY",e.STEP="STEP",e.ERROR="ERROR",e.REPLAY_STEP="REPLAY_STEP",e.EXEC_STEP="EXEC_STEP",e.STOP_RECORD="STOP_RECORD",e.EXPECT="EXPECT"}(lt||(lt={})),function(e){wx.j("CSs"),e.RECORD="RECORD",e.REPLAY="REPLAY"}(ft||(ft={})),function(e){wx.j("mrO"),e.ADD="ADD"}(dt||(dt={}));var Ot,Dt="%c[coffeebean]",Bt=Ct(),At=Bt?console.log.bind(console,Dt,"color:cyan"):function(){},Rt=Bt?console.error.bind(console,Dt,"color:cyan"):function(){},Zt="$COFFEEBEAN_INIT$",Mt=0,Wt=function(e){return wx.j("F86"),e.replace(/.+(\d{4})(\d{2})(\d{2}).+/,"$1-$2-$3")},Ft=function(){function e(t){wx.j("x8w"),It(this,e),Tt(this,"devData",[]),Tt(this,"data",[]),Tt(this,"routeMap",new Map),Tt(this,"lastIdx",-1),Tt(this,"idx",0),Tt(this,"prevScrollInfo",null),Tt(this,"prevScrollID",void 0),Tt(this,"reqBaseParam",{}),Tt(this,"sendLocker",!1),Tt(this,"token",function(){wx.j("jc8");var e=new Date,t=e.getFullYear(),n="0"+(e.getMonth()+1),r="0"+e.getDate();return Mt++,"".concat("PRD","-").concat(0,"-").concat("xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,(function(e){wx.j("1oX");var t=16*Math.random()|0;return("x"===e?t:3&t|8).toString(16)})),"-").concat(t).concat(n.slice(-2)).concat(r.slice(-2),"-").concat(Mt,"-").concat("0.5.9","-MINI")}()),Tt(this,"collectSwitch",!0),e.$instanceList.push(this),e.instance=this,t&&this.setSaveReqParam(t)}return wx.j("MXe"),Nt(e,[{key:"bindRoute",value:function(e){wx.j("wZg"),this.routeMap.set(e,!0)}},{key:"unBindRoute",value:function(e){return wx.j("BuI"),this.routeMap.delete(e),0===this.routeMap.size&&(this.save(!1),!0)}},{key:"hasRoute",value:function(){return wx.j("xPy"),this.routeMap.size>0}},{key:"setSaveReqParam",value:function(e){wx.j("AME"),this.reqBaseParam=Lt({},e)}},{key:"createSaveReqParam",value:function(e){return wx.j("NU5"),Lt(Lt({},this.reqBaseParam),{},{token:this.token,replayContent:e})}},{key:"setCollectSwitch",value:function(e){wx.j("NAp"),this.collectSwitch=e}},{key:"getLastItem",value:function(){return wx.j("HP6"),this.data[this.data.length-1]}},{key:"isScrollItem",value:function(e){return wx.j("iR4"),[ut.SCROLL_VIEW_SCROLL,ut.MINI_PAGE_SCROLL].includes(e)}},{key:"add",value:function(t){if(wx.j("yxR"),this.collectSwitch){var n=Lt({ts:Date.now(),idx:this.idx},t);this.data.push(n),Ct()&&this.devData.push(n),this.idx++,this.isScrollItem(t.eventType)||(this.prevScrollInfo=null),e.events[dt.ADD]&&e.events[dt.ADD].forEach((function(e){return wx.j("1eh"),e(n)}))}}},{key:"addPage",value:function(t,n){wx.j("xR9"),this.add({eventType:ut.INIT_PAGE,eventParam:t,eventExtend:{params:n,miniInitData:e.miniInitData}})}},{key:"addInit",value:function(t){wx.j("RRZ"),this.add(t),e.miniInitData=t}},{key:"checkScrollInfo",value:function(e){wx.j("GPx");var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;switch(e){case"+":return t>=n?"":"-";case"-":return t<=n?"":"+";default:return t>n?"+":t<n?"-":""}}},{key:"addScroll",value:function(e,t){wx.j("bSW");var n=this,r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:ut.SCROLL_VIEW_SCROLL,o=t.scrollTop,a=t.scrollLeft,i=t.route,c=this.getLastItem();this.prevScrollID&&clearTimeout(this.prevScrollID),this.prevScrollID=setTimeout((function(){wx.j("FpM"),n.prevScrollInfo=null}),1e3);var s=!0,u="",l="";c&&this.prevScrollInfo&&this.prevScrollInfo.eventType===r&&((u=this.checkScrollInfo(this.prevScrollInfo.scrollLeftType,a,this.prevScrollInfo.scrollLeft))||(c.ts=+new Date,c.eventExtend.scrollLeft=a,s=!1),(l=this.checkScrollInfo(this.prevScrollInfo.scrollTopType,o,this.prevScrollInfo.scrollTop))||(c.ts=+new Date,c.eventExtend.scrollTop=o,s=!1)),this.prevScrollInfo&&(this.prevScrollInfo.scrollLeftType=u,this.prevScrollInfo.scrollTopType=l),s&&(this.prevScrollInfo={eventType:r,scrollTop:o||0,scrollLeft:a||0,scrollLeftType:u,scrollTopType:l},this.add({eventType:r,eventParam:e,eventExtend:{scrollTop:o,scrollLeft:a,route:i}}))}},{key:"addGetStorage",value:function(e,t){wx.j("5uC");var n=arguments.length>2&&void 0!==arguments[2]&&arguments[2];this.add({eventType:ut.STORAGE_LOAD,eventParam:e,eventExtend:{params:{value:t},isCWX:n}})}},{key:"addInitLoadData",value:function(e,t){wx.j("fVq"),this.add({eventType:ut.INIT_LOAD_DATA,eventParam:e,eventExtend:{data:t}})}},{key:"addFn",value:function(e,t){wx.j("hwe"),this.add({eventType:ut.FN,eventParam:e,eventExtend:t})}},{key:"getSendData",value:function(){return wx.j("70o"),this.data}},{key:"getSendContentList",value:function(){return wx.j("EpI"),At("getSendContentList",this.data),this.data.length?(this.lastIdx=this.data[this.data.length-1].idx,function(e){wx.j("Zhz");for(var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1e5,n=[],r=Math.ceil(e.length/t),o=0;o<r;o++)n.push(e.slice(0,t)),e=e.slice(t);return n}(kt(JSON.stringify(this.data)))):[]}},{key:"clearData",value:function(){wx.j("UJJ");var e=this;this.data=this.data.filter((function(t){return wx.j("hUY"),t.idx>e.lastIdx}))}},{key:"addRequest",value:function(e,t){wx.j("mon"),this.add({eventType:ut.AJAX,eventParam:e,eventExtend:t})}},{key:"validate",value:function(){wx.j("55h");var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];return At("validate",JSON.stringify(this.reqBaseParam)),!(e&&this.sendLocker||!this.collectSwitch||!this.getSendData().length)}},{key:"send",value:function(t){wx.j("AEO");var n=e.cwx;return new Promise((function(e,r){wx.j("9ZC"),n.request({url:"/restapi/soa2/20589/SaveTraceInfo?_fxpcqlniredt",header:{"Content-Type":"application/json"},data:t,success:function(t){wx.j("uky"),e(t)},fail:function(e){wx.j("uH8"),r(e)}})}))}},{key:"save",value:function(e){wx.j("iF9");var t=this;if(this.validate(e)){this.sendLocker=!0;var n=+new Date,r=this.getSendContentList()||[],o=r.length;Promise.all(r.map((function(e,r){wx.j("YU8");var a="{spID=".concat(r,",gID=").concat(n,",len=").concat(o,"}")+e,i=t.createSaveReqParam(a);return t.send(i)}))).then((function(e){wx.j("ud5"),t.sendLocker=!1,t.clearData(),At(t.token,"save success",e)})).catch((function(e){wx.j("4nU"),t.sendLocker=!1,Rt(t.token,"save error",e)}))}}},{key:"getToken",value:function(){return wx.j("TwO"),this.token}}],[{key:"on",value:function(e,t){wx.j("jZW"),this.events[e]||(this.events[e]=[]),this.events[e].push(t)}},{key:"onPageUnload",value:function(t){wx.j("n0y");var n=e.instance.unBindRoute(t);if(At("onPageUnload",n),n){var r=e.$instanceList.pop();e.instance=e.$instanceList[e.$instanceList.length-1],r&&e.instance.setSaveReqParam(r.reqBaseParam)}}},{key:"useNewToken",value:function(t){return wx.j("OUb"),new e(Lt({},e.instance.reqBaseParam)),e.instance.bindRoute(t),e.instance.token}}]),e}();function Ut(e,t){wx.j("aHc"),(null==t||t>e.length)&&(t=e.length);for(var n=0,r=new Array(t);n<t;n++)r[n]=e[n];return r}function Vt(e){return wx.j("gFr"),function(e){if(wx.j("a6J"),Array.isArray(e))return Ut(e)}(e)||function(e){if(wx.j("mcH"),"undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||function(e,t){if(wx.j("CMg"),e){if("string"==typeof e)return Ut(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);return"Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n?Array.from(e):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Ut(e,t):void 0}}(e)||function(){throw wx.j("iU0"),new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function Qt(e){return wx.j("YUZ"),(Qt="function"==typeof Symbol&&"symbol"==a(Symbol.iterator)?function(e){return wx.j("tEO"),a(e)}:function(e){return wx.j("RSD"),e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":a(e)})(e)}Tt(Ft,"cwx",void 0),Tt(Ft,"$instanceList",[]),Tt(Ft,"instance",void 0),Tt(Ft,"miniInitData",void 0),Tt(Ft,"events",{}),Object.defineProperty(Ft,"instance",{get:function(){return wx.j("OMT"),Ot||(Ot=new Ft)},set:function(e){wx.j("X3a"),Ot=e}}),new Map;var Ht=function(e){return wx.j("5k3"),"object"===Qt(e[0])?e[0].key:e[0]},Xt=function(e){wx.j("ojT");var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return function(n){wx.j("hUS");var r=n.args,o=n.res;Promise.resolve(o).then((function(n){wx.j("8fX");var o=Ht(r);!e.has(o)&&n&&(Ft.instance.addGetStorage(o,n,t),e.add(o))}))}},qt=function(e){return wx.j("a6n"),function(t){wx.j("foL");var n=t.args,r=Ht(n);e.add(r)}},Gt=function(e){return wx.j("RL5"),function(t){wx.j("2Ds");var n=t.args,r=Ht(n);e.delete(r)}},Jt=function(e,t,n){wx.j("sVa");var r=e.apply(void 0,Vt(t));if(!n({args:t,res:r}))return r},Yt=function(e){wx.j("z8d");var t=new Set;return{getStorage:function(){wx.j("APn");for(var n=arguments.length,r=new Array(n),o=0;o<n;o++)r[o]=arguments[o];return Jt(e.getStorage,r,Xt(t,!0))},setStorage:function(){wx.j("9ap");for(var n=arguments.length,r=new Array(n),o=0;o<n;o++)r[o]=arguments[o];return Jt(e.setStorage,r,qt(t))},getStorageSync:function(){wx.j("DuN");for(var n=arguments.length,r=new Array(n),o=0;o<n;o++)r[o]=arguments[o];return Jt(e.getStorageSync,r,Xt(t,!0))},setStorageSync:function(){wx.j("CGh");for(var n=arguments.length,r=new Array(n),o=0;o<n;o++)r[o]=arguments[o];return Jt(e.setStorageSync,r,qt(t))}}},zt={},$t=function(){function e(t,n){var r,o,a,i;wx.j("RdW"),It(this,e),Tt(this,"config",void 0),Tt(this,"tid",void 0),Tt(this,"sendLocker",void 0),Tt(this,"dep",void 0),this.dep=n,this.config=Lt({code:"",env:vt().getEnv(),extendCommon:"",autoInterval:5e3,path:""},t),this.sendLocker=!1,this.initQConfig(),t.requestConfig&&(i=t.requestConfig,zt=Lt(Lt({},zt),i));var s=n.cwx,u=s.getSystemInfoSync(),l=u.windowWidth,f=u.windowHeight,d=u.pixelRatio,p=u.language,w=null===(wx.j("Bg5"),r=wx)||void 0===r?void 0:r.buildId,h="function"==typeof(null===vt()||void 0===vt()?void 0:vt().getAccountInfoSync)&&(null===(o=vt().getAccountInfoSync())||void 0===o||null===(a=o.miniProgram)||void 0===a?void 0:a.envVersion);Ct()&&(c.g.ActionList=Ft.instance),Ft.cwx=s;var x,g={code:this.config.code||"",bizCode:this.config.bizCode||"",orderid:this.config.orderid||0,tsid:this.config.transactionid||"",replayType:"MINI-"+this.config.env,uid:this.config.uid||"",version:"0.5.9",extend:this.config.extendCommon||""};Ft.instance.setSaveReqParam(g),Ft.instance.addInit({eventType:ut.MINI_INIT,eventParam:w,eventExtend:{w:l,h:f,pr:d,locale:p,taroEnv:this.config.env,tzo:(new Date).getTimezoneOffset()}}),x=new Set,bt(vt(),"getStorageSync",Xt(x)),bt(vt(),"getStorage",Xt(x)),bt(vt(),"setStorageSync",qt(x)),bt(vt(),"setStorage",qt(x)),bt(vt(),"removeStorageSync",Gt(x)),bt(vt(),"removeStorage",Gt(x)),this.auto(),"release"===h&&w&&s.mcdAppId&&Ft.instance.send(Lt(Lt({},g),{},{extend:JSON.stringify({buildId:w,mcdAppId:s.mcdAppId}),token:Ft.instance.token,replayType:"MINI",replayContent:"START"})).catch(Rt)}return wx.j("ZlM"),Nt(e,[{key:"auto",value:function(){wx.j("ts0");var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:5e3;this.tid=setTimeout((function(){wx.j("rgW"),e.save(),e.auto(t)}),t)}},{key:"initQConfig",value:function(){wx.j("FCP");var e=this;return At("initQConfig"),new Promise((function(t,n){wx.j("1JH"),e.dep.cwx.request({url:"/restapi/soa2/16163/GetConfigInfo?_fxpcqlniredt",header:{"Content-Type":"application/json"},data:{},success:t,fail:n})})).then((function(e){wx.j("Hqv");var t=JSON.parse(e.data.text);return jt().coffeebean||t.switch&&Math.random()<=t.ratio?(At("initQConfig 1"),Ft.instance.setCollectSwitch(!0)):(At("initQConfig 2"),Ft.instance.setCollectSwitch(!1)),e})).catch((function(e){wx.j("zJi"),Ft.instance.setCollectSwitch(!1),Rt("initQConfig catch",e)}))}},{key:"save",value:function(){wx.j("WhS"),Ft.instance.save(this.dep.cwx)}},{key:"trackPage",value:function(){wx.j("iTl");var e,t=this.config.path,n=vt().getCurrentPages(),r=n[n.length-2],o=n[n.length-1],a=(null==r||null===(e=r.route)||void 0===e?void 0:e.indexOf(t))>-1;if(o&&(a||!Ft.instance.hasRoute()?Ft.instance.bindRoute(o.route):Ft.useNewToken(o.route),!o[Zt])){var i=o.onUnload;o.onUnload=function(){wx.j("Yk0");for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];i.apply(o,t),At("currentPage.route",o.route,t),Ft.onPageUnload(o.route)},o[Zt]=!0}}},{key:"getToken",value:function(){return wx.j("HeU"),Ft.instance.token}}]),e}();function Kt(e,t,n,r,o,a,i){wx.j("Agy");try{var c=e[a](i),s=c.value}catch(e){return void n(e)}c.done?t(s):Promise.resolve(s).then(r,o)}function en(e){return wx.j("1mm"),function(){wx.j("BoG");var t=this,n=arguments;return new Promise((function(r,o){wx.j("diq");var a=e.apply(t,n);function i(e){wx.j("69e"),Kt(a,r,o,i,c,"next",e)}function c(e){wx.j("Mcp"),Kt(a,r,o,i,c,"throw",e)}i(void 0)}))}}var tn=c(786),nn=c.n(tn),rn=function(){function e(t,n){if(wx.j("Uxn"),It(this,e),Tt(this,"token",void 0),Tt(this,"res",void 0),e.current=this,this.token=t,!n)throw Error("回溯数据不存在 res:".concat(n," token:").concat(t));this.res=n}return wx.j("WAB"),Nt(e,[{key:"getActionList",value:function(){return wx.j("jgs"),this.res.actionList.filter((function(e){return wx.j("mgR"),![ut.MINI_INIT].includes(e.eventType)}))}},{key:"getRequestItem",value:function(e){return wx.j("Pfo"),this.res.requestList.filter((function(t){return wx.j("CEO"),!t.played&&t.eventParam.indexOf(e.replace(/.+\/platform-taro/,""))>-1}))[0]}},{key:"getInitItem",value:function(){return wx.j("8le"),this.res.actionList.filter((function(e){return wx.j("5vN"),e.eventType===ut.MINI_INIT}))[0]}},{key:"getJumpInfo",value:function(){wx.j("4bK");var e,t,n=this.res.actionList.filter((function(e){return wx.j("Yot"),e.eventType===ut.INIT_PAGE}))[0];if(!n)return null;var r=null==n?void 0:n.eventParam;return{url:r?"/"+r:"",data:null===(e=n.eventExtend)||void 0===e||null===(t=e.params)||void 0===t?void 0:t.data}}},{key:"getInitLoadData",value:function(e){wx.j("Yws");var t,n=this.res.actionList.filter((function(t){return wx.j("uo7"),t.eventParam===e&&t.eventType===ut.INIT_LOAD_DATA}))[0];return null==n||null===(t=n.eventExtend)||void 0===t?void 0:t.data}}]),e}();Tt(rn,"current",void 0);var on,an={code:"",setConfig:function(e){wx.j("ucu"),an.code=e.code},fetch:(on=en(nn().mark((function e(t,n,r){var o;return wx.j("3sJ"),nn().wrap((function(e){for(wx.j("4wh");;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(e,o){wx.j("2Aq");var a=Wt(n);At("tokenDate",a),r({url:t,header:{"Content-Type":"application/json"},data:{code:an.code,token:n,sTime:"".concat(a," 00:00:00"),eTime:"".concat(a," 23:59:59")},success:e,fail:o})}));case 2:return o=e.sent,At("data",o.data),e.abrupt("return",new rn(n,o.data));case 5:case"end":return e.stop()}}),e)}))),function(e,t,n){return wx.j("f4E"),on.apply(this,arguments)})},cn={},sn=function(){},un=function(e){wx.j("zgW"),At("mockFn",e.eventParam);var t=cn[e.eventParam];if(!t)return!0;try{t&&t.apply(void 0,Vt(e.eventExtend.args.map((function(e){return wx.j("zDI"),"TaroEvent"===e.__type__&&(e.stopPropagation=sn),e}))))}catch(e){console.error(e)}},ln=function(e){wx.j("UZx"),At("fireScroll",e);var t=o.getElementById(e.eventParam);At("elem",t,null==t?void 0:t.scrollTo,vt()),t?vt().createSelectorQuery().select("#"+e.eventParam).node().exec((function(t){wx.j("e4a"),t[0].node.scrollTo({top:e.eventExtend.scrollTop,left:e.eventExtend.scrollLeft})})):vt().pageScrollTo({scrollTop:e.eventExtend.scrollTop})},fn=function(e){wx.j("ITb"),vt().pageScrollTo({scrollTop:e.eventExtend.scrollTop})},dn=function(){wx.j("rnD");var e=en(nn().mark((function e(t,n){var r;return wx.j("NP7"),nn().wrap((function(e){for(wx.j("ceS");;)switch(e.prev=e.next){case 0:return r=rn.current.getInitLoadData(t),e.abrupt("return",n(r));case 2:case"end":return e.stop()}}),e)})));return function(t,n){return wx.j("fNY"),e.apply(this,arguments)}}(),pn=n(32180),wn=!0;function hn(e){if(wx.j("K7H"),void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function xn(e,t){return wx.j("xBw"),(xn=Object.setPrototypeOf||function(e,t){return wx.j("0OC"),e.__proto__=t,e})(e,t)}function gn(e){return wx.j("NyQ"),(gn=Object.setPrototypeOf?Object.getPrototypeOf:function(e){return wx.j("Vnb"),e.__proto__||Object.getPrototypeOf(e)})(e)}function vn(){if(wx.j("rdT"),"undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch(e){return!1}}var mn=n(71515);function jn(e,t,n){return wx.j("SiS"),(jn=vn()?Reflect.construct:function(e,t,n){wx.j("Lw3");var r=[null];r.push.apply(r,t);var o=new(Function.bind.apply(e,r));return n&&xn(o,n.prototype),o}).apply(null,arguments)}var yn,bn=function(e){wx.j("D91"),r.__RealDate=r.__RealDate||r.Date;var t=r.__RealDate,n=t.now(),o=new t(e).getTime(),a=function(){return wx.j("PIA"),+(t.now()-n+o)};r.Date=new Proxy(r.Date,{construct:function(e,t){return wx.j("jd0"),0===t.length?new e(a()):jn(e,Vt(t))},get:function(e,t){return wx.j("bej"),"now"===t?function(){return wx.j("sdT"),new e(a()).getTime()}:Reflect.get(e,t)}})},Sn=function(){function e(t,n,r){wx.j("x9A");var o=this,a=r.onFinish,i=r.isRecordModel;It(this,e),Tt(this,"handlerMap",void 0),Tt(this,"processList",void 0),Tt(this,"totalDelay",void 0),Tt(this,"tid",void 0),this.handlerMap=n,this.totalDelay=0,this.processList=t,function e(){wx.j("0D4"),o.tid=setTimeout((function(){wx.j("dfR"),o.run(),i||o.processList.length?e():a&&a()}),300)}()}return wx.j("XcY"),Nt(e,[{key:"stop",value:function(){wx.j("ZUo"),clearTimeout(this.tid)}},{key:"addAction",value:function(e){wx.j("OUB");var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;this.processList.push(Lt(Lt({},e),{},{delay:t}))}},{key:"run",value:function(){wx.j("8m6");var e=this;this.totalDelay+=300;var t=[];this.processList.forEach((function(n){if(wx.j("8ig"),n.delay>e.totalDelay)t.push(n);else{var r=(n.retryTimes||0)+1;At("fire action",n,"times:",r),e.handlerMap[n.eventType]&&e.handlerMap[n.eventType](n)&&(r<10?t.push(Lt(Lt({},n),{},{retryTimes:r})):(o="o_flight_coffeebean_mini_dev",a=n,(c=(i=vt().getCurrentPages())[i.length-1])&&c.ubtDevTrace?(c.ubtDevTrace(o,a),At("[ubtDevTrace]",o,a)):At("[ubtDevTrace error]","page",!c,"ubtTrace",!c.ubtDevTrace,o,a),At("error action",n)))}var o,a,i,c})),this.processList=t}}]),e}(),kn=function(){function e(t){wx.j("kyg"),It(this,e),Tt(this,"socketTask",void 0),Tt(this,"messageQueue",[]),Tt(this,"config",void 0),this.config=Lt({},t),this.init()}return wx.j("8bN"),Nt(e,[{key:"init",value:function(){wx.j("ch3");var e=this,t=this.config,n=t.cwx,r=t.url,o=n.connectSocket({url:r,header:{sourceGroup:"fltest_minitset"},success:function(){wx.j("D2p"),At("WebSocket connection success")},fail:function(e){wx.j("Lsw"),Rt("WebSocket connection fail",e)}});o.onOpen((function(){wx.j("ZPB"),At("WebSocket connection opened"),e.socketTask=o,o.send({data:JSON.stringify({name:"coffeebean_client"})}),e.messageQueue.forEach((function(t){wx.j("ApE"),e.socketTask.send({data:JSON.stringify(t.message)})}))})),o.onClose((function(){wx.j("BbT"),At("WebSocket connection closed"),e.socketTask=null})),o.onError((function(e){wx.j("R5H"),vt().showModal({title:"WebSocket connection error",content:JSON.stringify({url:r,error:e})}),Rt("WebSocket connection error",e)})),o.onMessage((function(t){wx.j("xrN");try{var n,r,a=JSON.parse(t.data);e.messageQueue=e.messageQueue.filter((function(e){return wx.j("FlX"),e.message.messageID===a.messageID&&e.resolve(a),e.message.messageID!==a.messageID})),null===(n=(r=e.config.onReceiveMessage)[a.cmd])||void 0===n||n.call(r,{message:a,sendFn:function(e){wx.j("OjX"),o.send({data:JSON.stringify(Lt(Lt({},a),{},{data:e,name:"coffeebean_client"}))})}}),At("WebSocket received message",a)}catch(e){Rt("WebSocket received message Error",e)}}))}},{key:"waitAllMessageSend",value:function(){wx.j("Cpu");var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:5e3;return new Promise((function(n,r){wx.j("VEH");var o=setTimeout((function(){wx.j("LgM"),r("waitAllMessageSend timeout")}),t),a=setInterval((function(){wx.j("ltc"),0===e.messageQueue.length&&(clearTimeout(o),clearInterval(a),n())}),100)}))}},{key:"send",value:function(e){wx.j("cZe");var t=this;return new Promise((function(n,r){wx.j("YJw");var o=setTimeout((function(){wx.j("TqN"),r("socket send timeout")}),1e4),a=Lt(Lt({},e),{},{messageID:"C_"+Date.now()});t.messageQueue.push({message:a,resolve:function(e){wx.j("Xoz"),clearTimeout(o),n(e)}}),At("WebSocket send message",a),t.socketTask&&t.socketTask.send({data:JSON.stringify(a)})}))}},{key:"sendError",value:function(e){return wx.j("Alk"),this.send({cmd:lt.ERROR,data:{detail:Pt(e)}})}}]),e}(),Cn=new Map,Pn=function(){wx.j("l5G");var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1e4;return new Promise((function(t,n){wx.j("wam");var r=setTimeout((function(){wx.j("52w"),n("waitAllRequestMapDone timeout")}),e),o=setInterval((function(){wx.j("uOc"),0===Cn.size&&(clearTimeout(r),clearInterval(o),t())}),100)}))},Tn=function e(t,n,r){wx.j("g19");var o=n.url,a=n.data,i=r.times,c=void 0===i?0:i,s=r.guid,u=void 0===s?o+Date.now():s,l=new Promise((function(n,r){wx.j("kaR"),t({url:o,header:{"Content-Type":"application/json"},data:a,success:function(i){wx.j("1tf"),At(i),i.data.isSuccess?(Cn.delete(u),At("saveRequest success",i.data),n(i.data)):c<3?n(e(t,{url:o,data:a},{times:c+1,guid:u})):(Cn.delete(u),r(i.data))},fail:function(i){wx.j("KSe"),c<3?n(e(t,{url:o,data:a},{times:c+1,guid:u})):(Cn.delete(u),r(i))}})}));return Cn.has(u)||Cn.set(u,l),l},En=function(e){wx.j("ubz");var t=e.socketService,n=e.cwx,r=e.page,o=e.message,a=o.data.url||"/pages/flight/pages/home/index",i=o.data.saveUrl||"http://test.storage.fws.qa.nt.ctripcorp.com/api/saveEventData";new Sn([],{},{onFinish:function(){},isRecordModel:!0}),At("navigateTo",a),Ft.on(dt.ADD,function(){wx.j("Ch9");var e=en(nn().mark((function e(r){return wx.j("Kor"),nn().wrap((function(e){for(wx.j("Zue");;)switch(e.prev=e.next){case 0:if(![ut.FN,ut.SCROLL_VIEW_SCROLL,ut.MINI_PAGE_SCROLL].includes(r.eventType)){e.next=5;break}return e.next=3,t.send({cmd:lt.STEP,data:{token:Ft.instance.token,action:r}});case 3:e.next=7;break;case 5:At("saveRequest",Ft.instance.token,r.eventType),Tn(n.request,{url:i,data:{token:Ft.instance.token,eventData:JSON.stringify([r])}},{}).then((function(e){wx.j("GaS"),At("saveRequest success",e)})).catch((function(e){wx.j("4yj"),t.sendError(e)}));case 7:case"end":return e.stop()}}),e)})));return function(t){return wx.j("uHv"),e.apply(this,arguments)}}()),r.navigateTo({url:a,success:function(){return wx.j("FHO"),At("navigateTo success")},fail:function(e){return wx.j("lXf"),Rt("navigateTo fail",e)}})},Ln=function(){wx.j("nRa");var e=en(nn().mark((function e(t){var n,r,o,a,i,c,s,u,l,f,d;return wx.j("9Qf"),nn().wrap((function(e){for(wx.j("P0c");;)switch(e.prev=e.next){case 0:return n=t.socketService,r=t.cwx,o=t.page,a=t.message,mt=!0,i=a.data,c=i.queryUrl,s=void 0===c?"http://test.storage.fws.qa.nt.ctripcorp.com/api/queryEventData":c,u=i.token,e.next=5,Tn(r.request,{url:s,data:{token:u}},{}).catch((function(e){wx.j("dMc"),n.sendError(e)}));case 5:if(l=e.sent){e.next=8;break}return e.abrupt("return");case 8:["storageList","requestList"].forEach((function(e){wx.j("OI1"),l[e]=l[e].map((function(e){return wx.j("7JU"),e.eventExtend=JSON.parse(e.eventExtendString),e}))})),f=new rn(u,l),o.mockEnv(f),o.mockStorage(f),At("uiReplay",u,l,f),d=f.getJumpInfo(),At("info",d),o.navigateTo(Lt(Lt({},d),{},{complete:function(){wx.j("gEc"),n.send({cmd:lt.READY,data:{}})},fail:function(e){wx.j("2Nd"),n.sendError(e)}}));case 16:case"end":return e.stop()}}),e)})));return function(t){return wx.j("xZL"),e.apply(this,arguments)}}(),In=function(){wx.j("gKJ");var e=en(nn().mark((function e(t){return wx.j("Z6x"),nn().wrap((function(e){for(wx.j("hDu");;)switch(e.prev=e.next){case 0:return console.log("expectFn",t),e.abrupt("return",{result:!0,msg:""});case 2:case"end":return e.stop()}}),e)})));return function(t){return wx.j("0uC"),e.apply(this,arguments)}}(),_n=function(e){wx.j("Fg4"),In=e},Nn=function(){wx.j("b6j");var e=en(nn().mark((function e(t){return wx.j("AN5"),nn().wrap((function(e){for(wx.j("IXK");;)switch(e.prev=e.next){case 0:return e.abrupt("return",In(t));case 1:case"end":return e.stop()}}),e)})));return function(t){return wx.j("OtO"),e.apply(this,arguments)}}(),On=function(){wx.j("WlM");var e=en(nn().mark((function e(t,n,r){var o,a,i,c,s;return wx.j("VrY"),nn().wrap((function(e){for(wx.j("8Pc");;)switch(e.prev=e.next){case 0:return Tt(o={},ut.FN,un),Tt(o,ut.SCROLL_VIEW_SCROLL,ln),Tt(o,ut.MINI_PAGE_SCROLL,fn),i=o,c=new kn({cwx:n,url:decodeURIComponent(t),onReceiveMessage:(a={},Tt(a,lt.EXPECT,function(){wx.j("GmR");var e=en(nn().mark((function e(t){var n,r,o;return wx.j("ok5"),nn().wrap((function(e){for(wx.j("kbQ");;)switch(e.prev=e.next){case 0:return n=t.message,r=t.sendFn,e.next=3,Nn(n.data).catch((function(e){return wx.j("ECR"),Rt(e),{result:!1,detail:Pt(e)}}));case 3:o=e.sent,r(o);case 5:case"end":return e.stop()}}),e)})));return function(t){return wx.j("OH6"),e.apply(this,arguments)}}()),Tt(a,lt.STOP_RECORD,function(){wx.j("Xch");var e=en(nn().mark((function e(t){var n,r,o;return wx.j("zWf"),nn().wrap((function(e){for(wx.j("uQI");;)switch(e.prev=e.next){case 0:return n=t.sendFn,Ft.instance.collectSwitch=!1,e.next=4,Pn().catch((function(e){return wx.j("afD"),e}));case 4:return r=e.sent,e.next=7,c.waitAllMessageSend().catch((function(e){return wx.j("NIh"),e}));case 7:o=e.sent,n({isFinish:!(r||o),requestErrMsg:r,socketErrMsg:o});case 9:case"end":return e.stop()}}),e)})));return function(t){return wx.j("NDo"),e.apply(this,arguments)}}()),Tt(a,lt.REPLAY_STEP,function(){wx.j("cax");var e=en(nn().mark((function e(t){var n,r,o;return wx.j("PMp"),nn().wrap((function(e){for(wx.j("SgR");;)switch(e.prev=e.next){case 0:return n=t.message,r=t.sendFn,e.next=3,new Promise((function(e,t){wx.j("GdR");var r=setTimeout((function(){wx.j("Qwj"),clearInterval(o),t("REPLAY_STEP timeout")}),15e3),o=setInterval((function(){wx.j("eux"),i[n.data.eventType](n.data)||(clearInterval(o),clearTimeout(r),e({result:!0,msg:""}))}),100)})).catch((function(e){return wx.j("teQ"),Rt(e),{result:!1,detail:Pt(e)}}));case 3:o=e.sent,r(o);case 5:case"end":return e.stop()}}),e)})));return function(t){return wx.j("M2Z"),e.apply(this,arguments)}}()),Tt(a,lt.EXEC_STEP,(function(e){wx.j("8Si");var t=e.message,n=e.sendFn;At(t),n({result:!0,msg:""})})),a)}),e.next=4,c.send({cmd:lt.REQUEST_RUN_TYPE,data:{}});case 4:s=e.sent,e.t0=s.data.runType,e.next=e.t0===ft.RECORD?8:e.t0===ft.REPLAY?10:13;break;case 8:return En({socketService:c,cwx:n,page:r,message:s}),e.abrupt("break",14);case 10:return e.next=12,Ln({socketService:c,cwx:n,page:r,message:s});case 12:case 13:return e.abrupt("break",14);case 14:case"end":return e.stop()}}),e)})));return function(t,n,r){return wx.j("JLE"),e.apply(this,arguments)}}();!function(e){wx.j("2ZF"),e[e.START_RECORD=1]="START_RECORD",e[e.STOP_RECORD=2]="STOP_RECORD"}(yn||(yn={}));var Dn,Bn=function(e,t,n){wx.j("5Ja");var r=function(){wx.j("lLR");var e=en(nn().mark((function e(n,r){var o;return wx.j("vFY"),nn().wrap((function(e){for(wx.j("ULj");;)switch(e.prev=e.next){case 0:return o=function(e){wx.j("v6f"),Ct()?(At("changeUITaskStatus",e.url,e.data),setTimeout((function(){wx.j("M0v"),e.success({data:{success:!0}})}),1e3)):t.request(e)},e.abrupt("return",new Promise((function(e){wx.j("5Yi"),o({url:decodeURIComponent(null==r?void 0:r.aUrl),header:{"Content-Type":"application/json"},data:{key:null==r?void 0:r.airTestToken,status:n},success:function(t){wx.j("gyV"),t.data.success?e(!0):(Rt(t.data),e(!1))},fail:function(t){wx.j("U4p"),Rt(t),e(!1)}})})));case 2:case"end":return e.stop()}}),e)})));return function(t,n){return wx.j("iEC"),e.apply(this,arguments)}}();return n&&n({setExpectFn:_n}),function(e){wx.j("4Kg"),function(e,t){if(wx.j("acQ"),"function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&xn(e,t)}(u,e);var n,o,a,c,s=(a=u,c=vn(),function(){wx.j("CS4");var e,t=gn(a);if(c){var n=gn(this).constructor;e=Reflect.construct(t,arguments,n)}else e=t.apply(this,arguments);return function(e,t){if(wx.j("TMF"),t&&("object"===Qt(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return hn(e)}(this,e)});function u(){var e;wx.j("uSP"),It(this,u);for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];return Tt(hn(e=s.call.apply(s,[this].concat(n))),"coffeebeanActionRunner",void 0),e}return Nt(u,[{key:"mockEnv",value:function(e){wx.j("XSX");var t=e.getInitItem();null!=t&&t.ts&&new bn(+t.ts)}},{key:"mockStorage",value:function(e){wx.j("qe3"),At("replayData",e),vt().setStorageSync("flight_scrollView_enhanced",1),e.res.storageList.forEach((function(e){wx.j("YZM");var n,r=e.eventExtend.isCWX,o="string"==typeof e.eventExtend.params.value?e.eventExtend.params.value:null===(n=e.eventExtend.params.value)||void 0===n?void 0:n.data;r?t.setStorageSync(e.eventParam,o):vt().setStorageSync(e.eventParam,o)}))}},{key:"jump",value:(o=en(nn().mark((function e(t){wx.j("qZo");var n,o,a,i,c=this;return nn().wrap((function(e){for(wx.j("ju0");;)switch(e.prev=e.next){case 0:if(o=t.getJumpInfo(),a=null===(n=(0,gt.getCurrentInstance)().router)||void 0===n?void 0:n.params,At("navigateTo",o),i=Boolean((null==a?void 0:a.airTestToken)&&(null==a?void 0:a.aUrl)),!o){e.next=14;break}if(!i){e.next=11;break}return e.next=8,r(yn.START_RECORD,a);case 8:if(e.sent){e.next=11;break}return e.abrupt("return");case 11:this.navigateTo(Lt(Lt({},o),{},{complete:function(e){var t;wx.j("mBi"),At("navigateTo complete",e);var n=rn.current.getActionList();At("actionList",n);var o=(Tt(t={},ut.FN,un),Tt(t,ut.SCROLL_VIEW_SCROLL,ln),Tt(t,ut.MINI_PAGE_SCROLL,fn),t);c.coffeebeanActionRunner=new Sn(n,o,{isRecordModel:!1,onFinish:function(){wx.j("sff"),i&&r(yn.STOP_RECORD,a)}})}})),e.next=15;break;case 14:console.error("未获取到跳转url，无法回溯 （可能数据不全）",t);case 15:case"end":return e.stop()}}),e,this)}))),function(e){return wx.j("Eif"),o.apply(this,arguments)})},{key:"autoCheckPage",value:function(e){wx.j("YJF"),setInterval((function(){wx.j("1Yp");var n=vt().getCurrentPages(),r=n[n.length-1];null!=r&&r.route&&!e.res.pageList.includes(null==r?void 0:r.route)&&(At("autoCheckPage navigateBack"),t.navigateBack()),console.log("currentPage",r)}),5e3)}},{key:"onLoad",value:(n=en(nn().mark((function e(){var n,r,o;return wx.j("kiY"),nn().wrap((function(e){for(wx.j("EXJ");;)switch(e.prev=e.next){case 0:if(r=null===(n=(0,gt.getCurrentInstance)().router)||void 0===n?void 0:n.params,At("before fetch"),null==r||!r.flyTestSocket){e.next=4;break}return e.abrupt("return",On(r.flyTestSocket,t,this));case 4:if(null==r||!r.url||null==r||!r.token){e.next=8;break}return e.next=7,an.fetch(decodeURIComponent(r.url),r.token,t.request).catch((function(e){wx.j("JA1"),At("err",e)}));case 7:o=e.sent;case 8:if(!o){e.next=16;break}return this.mockEnv(o),this.mockStorage(o),this.autoCheckPage(o),e.next=14,this.jump(o);case 14:e.next=17;break;case 16:console.error("token",null==r?void 0:r.token,"replayData获取失败无法回溯");case 17:case"end":return e.stop()}}),e,this)}))),function(){return wx.j("EDC"),n.apply(this,arguments)})},{key:"render",value:function(){return wx.j("d1z"),i().createElement(mn.View,null,i().createElement(mn.Text,null,"loading...."))}}]),u}(e)},An=function(e,t){wx.j("I6P");var n=t.cwx;vt().getEnv()!==gt.ENV_TYPE.WEB&&(yt()?(an.setConfig(e),At("isPlaybackModel")):Dn||(Dn=new $t(e,{cwx:n})))},Rn=function(e,t){return wx.j("PGL"),yt()?function(e,t){return wx.j("9H2"),cn[e]=function(){wx.j("22h"),t.apply(void 0,arguments)},function(){wx.j("T5l"),t.apply(void 0,arguments)}}(e,t):function(e,t){return wx.j("jcC"),function(){wx.j("2JQ");for(var n=arguments.length,r=new Array(n),o=0;o<n;o++)r[o]=arguments[o];try{var a,i,c={args:r.map((function(e){return wx.j("3FV"),e instanceof pn.TaroEvent?(i=e,{__type__:"TaroEvent",detail:e.detail,type:e.type}):e}))};if(1===c.args.length&&"scroll"===(null===(a=i)||void 0===a?void 0:a.type)){var s={scrollTop:i.detail.scrollTop,scrollLeft:i.detail.scrollLeft,route:(u=vt().getCurrentPages(),u.length?u[u.length-1].route:"")};Ft.instance.addScroll(e,s)}else wn&&(At(e),Ft.instance.addFn(e,c),wn=!1)}catch(e){console.error(e)}var u;try{t&&t.apply(void 0,r)}catch(e){throw wn=!0,e}wn=!0}}(e,t)},Zn=function(e){return wx.j("tJ6"),yt()?function(e){wx.j("XUw");var t=e||{},n=t.url,r=t.success,o=t.fail,a=rn.current.getRequestItem(n);return a?(a.played=!0,At("inject",n),setTimeout((function(){wx.j("12L"),"fail"===a.eventExtend.type?o(a.eventExtend.response):r(a.eventExtend.response)}),100),{url:"/",data:{ori:n}}):(At("pass",n),e)}(e):function(e){wx.j("LN3");var t=e||{},n=t.url,r=t.success,o=t.fail;if(/\/20589\/SaveTraceInfo/.test(n))return e;var a=Date.now();return e.success=function(e){wx.j("DsB");var t,o,i,c=zt.getRootID?zt.getRootID(n,e):zt.useRootMessageId&&(null==e||null===(t=e.data)||void 0===t||null===(o=t.ResponseStatus)||void 0===o||null===(i=o.Extension)||void 0===i?void 0:i.filter((function(e){return wx.j("B4j"),"RootMessageId"===(null==e?void 0:e.Id)}))[0].Value)||0;Ft.instance.addRequest(n,{startTime:a,url:n,responseTime:Date.now(),response:c?"":e,rootID:c}),r&&r(e)},e.fail=function(e){wx.j("XdA"),Ft.instance.addRequest(n,{startTime:a,url:n,type:"fail",responseTime:Date.now(),response:e,rootID:""}),o&&o(e)},e}(e)},Mn=function(){return wx.j("D7J"),Dn?Dn.getToken():""},Wn=function(){return wx.j("eLg"),vt().getEnv()===gt.ENV_TYPE.WEB||yt()?void 0:(Dn.trackPage(),function(){wx.j("nNy");var e=vt().getCurrentPages();if(e.length){var t=e[e.length-1];Ft.instance.addPage(t.$taroPath,t.$taroParams),t.$cb$onPageScroll||(t.$cb$onPageScroll=t.onPageScroll||function(){},t.onPageScroll=function(){wx.j("ABr");for(var e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];try{var o;At("onPageScroll",n),n[0]&&null!==(o=n[0])&&void 0!==o&&o.scrollTop&&Ft.instance.addScroll(t.route,{scrollTop:n[0].scrollTop},ut.MINI_PAGE_SCROLL)}catch(e){console.error(e)}t.$cb$onPageScroll.apply(t,n)})}}())},Fn=function(e,t,n){return wx.j("LL5"),yt()?dn(e,n):function(e,t){wx.j("sWb"),Ft.instance.addInitLoadData(e,t)}(e,t)},Un=function(e){return wx.j("uwo"),yt()?function(e){wx.j("vX0"),null==e||e.callback({ReturnCode:"0"})}:e},Vn=function(e){return wx.j("GBg"),yt()?function(){}:e}}(),e.exports=s}()},82021:function(e,t,n){n.d(t,{Oq:function(){return a},Ww:function(){return l},EM:function(){return f},Cu:function(){return d}}),n(91780);var r=n(32180).window,o=["周日","周一","周二","周三","周四","周五","周六"];function a(e){var t;wx.j("B4I");var n="";if(e){var a=e.substring(0,10);n=e.substr(11,5).replace(/\-/g,":");var i=a.replace(/\-/g,"/");t=new r.Date(i);var c=new r.Date;t<c&&(t=c)}else t=new r.Date;var s=t.format("yyyy-MM-dd");return{curDateNum:1*s.replace(/\-/g,""),date:s,time:n||"",showDate:t.format("MM-dd"),displayDate:o[t.getDay()]}}var i=n(298),c=n(26875),s=n(1772);function u(e){wx.j("NQW");var t=(e.tempFields&&e.tempFields.runMinutes||0)/60;return{fromTime:e.fromTime||"",min_take_time:t||"",bus_type:e.busLineTypeInfo&&e.busLineTypeInfo.busType||e.busType||"",price:e.ticketUnitSalePrice||"",discount:Array.isArray(e&&e.discountTagList)?(e&&e.discountTagList||[]).join(","):e&&e.discountTagList||"",payPrice:e.ticketUnitSalePrice||"",realFromCity:e.fromCity||"",realToCity:e.toCity||"",realFromStation:e.fromStation||"",realToStation:e.toStation||"",productLine:"bus"==e.businessType?1:3}}function l(e,t,n,r){var o=e.list,a=e.ableList,s=e.unableList;e.recommendData,e.recommendDate,wx.j("SzC");try{var l=c.Y8.getCurrentPage(),f=c.cQ.getUtmSource(),d={pageId:l.pageId||"",utmSource:f||"",type:c.zB.traceType||"ctripwxxcx",userFromCity:t.fromCity||"",userToCity:t.toCity||"",fromDate:t.date||"",scanId:n||"",userFromCont:t.fromStation||t.fromCity||"",userToCont:t.toStation||t.toCity||"",userFromContAtrr:t.userFromContAtrr||"站点",userToContAtrr:t.userToContAtrr||"站点"};if(a&&a.length>0){var p=o.map(u),w=(0,i.Z)((0,i.Z)({},d),{},{keyid:"138763",key_des:"搜索有结果_曝光",isHasResult:1,typeSnd:"list_hasRuseltModule_show",comment:"列表页-班次曝光",lines:JSON.stringify(p)});c.uM.ubtTrace("ssyjg_exp",w)}else{var h=(0,i.Z)((0,i.Z)({},d),{},{keyid:"138766",key_des:"无结果推荐模块_曝光",isHasResult:0});h.noResultType=s&&s.length>0?"有资源返回但不可预订":"无资源返回",c.uM.ubtTrace("wjgtj_exp",h)}}catch(e){console.log(e)}}function f(e){wx.j("dlE");var t=s.Z.getModelState("busList"),n=c.Y8.getCurrentPage(),r=c.cQ.getUtmSource(),o=t.scanId,a={pageId:n.pageId||"",utmSource:r||"",type:c.zB.traceType||"ctripwxxcx",fromDate:e.fromDate||"",scanId:o||"",typeSnd:"list_hasRuseltModule_click",comment:"列表页-班次点击"};a.lines=[u(e)],c.uM.ubtTrace("bus_list_linesclick_trace",a)}function d(e,t){wx.j("UH0");var n=s.Z.getModelState("busList"),r=c.Y8.getCurrentPage(),o=c.cQ.getUtmSource(),a=n.scanId,i=n.pageParams,u={pageId:r.pageId||"",utmSource:o||"",type:c.zB.traceType||"ctripwxxcx",scanId:a||"",typeSnd:"list_noRuseltModule_click",comment:"列表页-搜索结果模块点击"};if("recommend"===t){u.recommentType="临近大巴推荐";var l={realFromStation:e.from||"",realToStation:e.to||"",price:e.price||"",realFromDate:i.date||""};u.lines=l}else{u.recommentType="其他日期推荐";var f={realFromStation:i.fromStation||i.fromCity||"",realToStation:i.toStation||i.toCity||"",price:e.price||"",realFromDate:e.fromDate||""};u.lines=f}c.uM.ubtTrace("wjgtj_click",u)}},98482:function(e,t,n){n(91780);var r=n(32180).window;t.Z=function e(t){var n;switch(wx.j("Y5H"),function(e){wx.j("IEQ");var t="";if(null===e)t="null";else if(void 0===e)t="undefined";else{var n=Object.prototype.toString.call(e),r=n.match(/^\[object (\w+?)\]$/);t=r?r[1].toLowerCase():n}return t}(t)){case"array":n=t.map(e);break;case"object":for(var o in n={},t)t.hasOwnProperty(o)&&(n[o]=e(t[o]));break;case"date":n=new r.Date(+t);break;default:n=t}return n}},26345:function(e,t,n){n.d(t,{Z:function(){return c}});var r=n(93212),o={BCWBooking_XProduct:"BCWBooking_XProduct",BCWBooking_XProduct_BaseGuarantee:"BCWBooking_XProduct_BaseGuarantee",BCWBooking_TripInfo_StationMap:"BCWBooking_TripInfo_StationMap",BCWBooking_TripInfo_Notice:"BCWBooking_TripInfo_Notice",BCWBooking_TripInfo_NoticeRefundRule:"BCWBooking_TripInfo_NoticeRefundRule",BCWBooking_TripInfo_NoticeBuyExplanation:"BCWBooking_TripInfo_NoticeBuyExplanation",BCWBooking_TripInfo:"BCWBooking_TripInfo",BCWBooking_TripInfo_AddPassenger:"BCWBooking_TripInfo_AddPassenger",BCWBooking_Pay_PrebookingAgreement:"BCWBooking_Pay_PrebookingAgreement",BCWBooking_Pay_ExpenseVoucher:"BCWBooking_Pay_ExpenseVoucher",BCWBooking_Pay_EnterpriseQualification:"BCWBooking_Pay_EnterpriseQualification",BCWBooking_Pay_detail:"BCWBooking_Pay_detail",BCWBooking_Pay_CreditPay:"BCWBooking_Pay_CreditPay",BCWBooking_Pay_CommonPay:"BCWBooking_Pay_CommonPay",BCWBooking_Pay:"BCWBooking_Pay",BCWBooking_Pay_BackupLine:"BCWBooking_Pay_BackupLine",BCWBooking_PassengerChange_ScanIDCard:"BCWBooking_PassengerChange_ScanIDCard",BCWBooking_PassengerChange_PhoneNO:"BCWBooking_PassengerChange_PhoneNO",BCWBooking_PassengerChange_EditPassenger:"BCWBooking_PassengerChange_EditPassenger",BCWBooking_PassengerChange:"BCWBooking_PassengerChange",BCWBooking_PassengerChange_AddPassenger:"BCWBooking_PassengerChange_AddPassenger"};function a(e){wx.j("yaT");var t;return t="object"===(0,r.Z)(e)?Object.keys(e).sort().map((function(t){return wx.j("VtY"),"".concat(t,"_").concat(e[t])})).join("_"):e,this+".__index_".concat(t)}function i(e){return wx.j("Cbu"),new Proxy(e,{get:function(e,t){wx.j("UWE");var n=Reflect.get(e,t);if(Object.prototype.hasOwnProperty.call(e,t)){var r=new String(n);return new Proxy(r,{get:function(e,t){if(wx.j("P6N"),"click"===t)return"".concat(e,"_click");if("exposure"===t)return"".concat(e,"_exposure");if("value"===t)return"".concat(e);if("buildWith"===t)return a.bind(n);var r=n[t];return"function"==typeof r?r.bind(n):r}})}return n}})}var c={list:i((n(91780),{BCWList_Top_DayBefore:"BCWList_Top_DayBefore",BCWList_Top_DayAfter:"BCWList_Top_DayAfter",BCWList_Bottom_PopAffirm:"BCWList_Bottom_PopAffirm",BCWList_Bottom_PopReset:"BCWList_Bottom_PopReset",BCWList_Bottom_PopTime:"BCWList_Bottom_PopTime",BCWList_Bottom_PopToStation:"BCWList_Bottom_PopToStation",BCWList_Bottom_PopFromStation:"BCWList_Bottom_PopFromStation",BCWList_Bottom_Time:"BCWList_Bottom_Time",BCWList_Bottom_Station:"BCWList_Bottom_Station",BCWList_Middle_XChannelPopReserve:"BCWList_Middle_XChannelPopReserve",BCWList_Middle_XChannelReserve:"BCWList_Middle_XChannelReserve",BCWList_Middle_XChannel:"BCWList_Middle_XChannel",BCWList_Middle_StationRecommend:"BCWList_Middle_StationRecommend",BCWList_Middle_DateRecommend:"BCWList_Middle_DateRecommend",BCWList_Middle_UnfoldUnSubscribable:"BCWList_Middle_UnfoldUnSubscribable",BCWList_Middle_Shift:"BCWList_Middle_Shift",BCWList_Top_Notice:"BCWList_Top_Notice",BCWList_Top_Calender:"BCWList_Top_Calender"})),book:i(o)}}}]);
},{isPage:false,isComponent:false,currentFile:'pages/bus/taroCommon.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/bus/utils/webview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t,i=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../@babel/runtime/helpers/get"),n=require("../../../@babel/runtime/helpers/getPrototypeOf"),a=e(require("../../../cwx/component/cwebview/CWebviewBaseClass")),r=require("../common/index"),s=t={type:"bus_cwebview",register:function(){wx.j("E7F");for(var e=Object.getPrototypeOf(this),t=[e];e=Object.getPrototypeOf(e);)t.push(e);for(var i=Object.assign({});t.length;){var o=t.pop();i=Object.assign(i,o)}delete(i=Object.assign(i,this)).constructor,(0,r.CPage)(i)},onLoad:function(e){var i=this.getH5UrlOptions(e),a=Object.assign({},e,i);o(n(t),"onLoad",this).call(this,a),wx.setNavigationBarColor({frontColor:a.fontColor||"#000000",backgroundColor:a.naviColor||"#ffffff",animation:!1}),wx.setNavigationBarTitle({title:e.title})},onShow:function(){},buildLink:function(e){return wx.j("7hd"),e},getH5UrlOptions:function(e){wx.j("7kd");var t=this.buildLink(e);return i(i({},t),{},{needLogin:!0})},navigateToMainMini:function(e){wx.j("uqp"),console.log("navigateToMainMini---",e),r.cwx.user.getToken((function(t){wx.j("ZhF"),0==e.indexOf("http")&&(e='/cwx/component/cwebview/cwebview?data={"url":"'.concat(encodeURIComponent(e),'","needLogin":true,"isNavigate":false}')),console.log("navigateToMainMini---",e,"token---",t),r.cwx.navigateToMiniProgram({appId:"wx0e6ed4f51db9d078",path:r.URLUtil.serializeURL(e,{__userToken:t}),envVersion:"release",extraData:{auth:r.cwx.user.auth||""},complete:function(){}})}))},webPostMessageB:function(e){if(wx.j("Ev1"),"message"===e.type)for(var t=e.detail.data,i=0;i<t.length;i++)if("navigateTo"===t[i].type)return void("wx0e6ed4f51db9d078"===r.__global.appId?r.cwx.navigateTo({url:t[i].url}):this.navigateToMainMini(t[i].url));this.webPostMessage(e)}};Object.setPrototypeOf(s,a.default.prototype);exports.default=s;
},{isPage:false,isComponent:false,currentFile:'pages/bus/utils/webview.js'});$gwx13_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_0 || [];
function gz$gwx13_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([[7],[3,'navbarData']])
Z([[7],[3,'isLoading']])
Z([3,'skeleton'])
Z([3,'container'])
Z(z[2])
Z([3,'onScrollToTop'])
Z([3,'absoluteCoutainer'])
Z([[7],[3,'bookAnchor']])
Z([[2,'?:'],[[2,'||'],[[7],[3,'showPriceDetailModal']],[[7],[3,'showPriceDetail']]],[1,false],[1,true]])
Z([3,'10'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'time',[[7],[3,'time']]],[[8],'detail',[[7],[3,'detail']]]],[[8],'hasSalePackage',[[7],[3,'hasSalePackage']]]],[[8],'classConfig',[[7],[3,'classConfig']]]],[[8],'colorConfig',[[7],[3,'colorConfig']]]],[[8],'isPromotion',[[7],[3,'isPromotion']]]],[[8],'isBook',[1,true]]],[[8],'showExplainIndex',[[7],[3,'showExplainIndex']]]],[[8],'lotteryCouponPrice',[[7],[3,'lotteryCouponPrice']]]],[[8],'effectiveTime',[[7],[3,'effectiveTime']]]])
Z([3,'businfo'])
Z([[2,'||'],[[2,'||'],[[7],[3,'hasBusNotice']],[[7],[3,'isShowNewUseBanner']]],[[7],[3,'isShowOldUseBanner']]])
Z([1,true])
Z(z[14])
Z([3,'banner'])
Z([1,0])
Z([1,1])
Z([1,500])
Z([1,false])
Z([1,3000])
Z(z[14])
Z([[7],[3,'hasBusNotice']])
Z([[8],'busNoticeData',[[7],[3,'busNoticeData']]])
Z([3,'busnotice'])
Z([[7],[3,'newUseBannerDesc']])
Z([[7],[3,'isShowNewUseBanner']])
Z([[9],[[9],[[9],[[8],'isNewActivity',[1,true]],[[8],'item',[[7],[3,'item']]]],[[8],'isShowBgColor',[[7],[3,'isShowBgColor']]]],[[8],'fromBook',[[7],[3,'fromBook']]]])
Z([3,'newUserBanner'])
Z([[7],[3,'oldUseBannerDesc']])
Z([[7],[3,'isShowOldUseBanner']])
Z([[9],[[9],[[9],[[8],'isNewActivity',[1,false]],[[8],'item',[[7],[3,'item']]]],[[8],'isShowBgColor',[[7],[3,'isShowBgColor']]]],[[8],'fromBook',[[7],[3,'fromBook']]]])
Z(z[29])
Z([[6],[[7],[3,'detail']],[3,'isPresale']])
Z([3,'bus-pass-list color-bg_fff'])
Z([3,'b-b-passlist'])
Z([[6],[[7],[3,'memberPas']],[3,'length']])
Z([[7],[3,'passList']])
Z([[6],[[7],[3,'item']],[3,'PassengerID']])
Z([3,'editPassenger'])
Z([a,[3,'flex-i6 flex-row info '],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'passList']],[3,'length']],[1,1]]],[1,''],[1,'dash_b_border']],[3,' ']])
Z([[7],[3,'index']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'cardName']],[[6],[[7],[3,'item']],[3,'cardNum']]])
Z([[2,'=='],[[6],[[7],[3,'memberPas']],[3,'length']],[1,0]])
Z([[2,'!'],[[7],[3,'showPriceDetailModal']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'passList']],[3,'length']],[1,0]],[[2,'=='],[[6],[[7],[3,'phoneNum']],[3,'length']],[1,11]]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'packageList']],[3,'length']],[1,0]],[[2,'!'],[[6],[[7],[3,'selectX']],[3,'isInsurance']]]])
Z([3,'mt10 color-bg_fff'])
Z([[2,'||'],[[7],[3,'showAllPackage']],[[2,'<='],[[6],[[7],[3,'packageList']],[3,'length']],[1,1]]])
Z([[7],[3,'packageList']])
Z([3,'insurance'])
Z([3,'salepackagerow-container'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'mutil',[1,false]],[[8],'type',[1,'right']]],[[8],'item',[[7],[3,'item']]]],[[8],'number',[[2,'?:'],[[6],[[7],[3,'item']],[3,'supChild']],[[2,'+'],[[6],[[7],[3,'aldults']],[3,'length']],[[6],[[7],[3,'childs']],[3,'length']]],[[6],[[7],[3,'aldults']],[3,'length']]]]],[[8],'index',[[7],[3,'index']]]],[[8],'onSelect',[1,'switchSalePackage']]],[[8],'onExplain',[1,'showPackageExplain']]],[[8],'classConfig',[[7],[3,'classConfig']]]],[[8],'colorConfig',[[7],[3,'colorConfig']]]])
Z([3,'salepackagerow'])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'packageList']],[3,'length']],[1,1]]])
Z([[7],[3,'insuranceFromSale']])
Z(z[52])
Z(z[51])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'mutil',[1,false]],[[8],'type',[1,'right']]],[[8],'item',[[6],[[7],[3,'packageList']],[1,0]]]],[[8],'number',[[2,'?:'],[[6],[[6],[[7],[3,'packageList']],[1,0]],[3,'supChild']],[[2,'+'],[[6],[[7],[3,'aldults']],[3,'length']],[[6],[[7],[3,'childs']],[3,'length']]],[[6],[[7],[3,'aldults']],[3,'length']]]]],[[8],'index',[1,0]]],[[8],'onSelect',[1,'switchSalePackage']]],[[8],'onExplain',[1,'showPackageExplain']]],[[8],'classConfig',[[7],[3,'classConfig']]]],[[8],'colorConfig',[[7],[3,'colorConfig']]]])
Z(z[54])
Z(z[51])
Z(z[56])
Z([[6],[[7],[3,'saleList']],[3,'length']])
Z([[7],[3,'saleList']])
Z([3,'salelist'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'mutil',[1,true]],[[8],'type',[1,'right']]],[[8],'item',[[7],[3,'item']]]],[[8],'number',[[2,'?:'],[[6],[[7],[3,'item']],[3,'supChild']],[[2,'+'],[[6],[[7],[3,'aldults']],[3,'length']],[[6],[[7],[3,'childs']],[3,'length']]],[[6],[[7],[3,'aldults']],[3,'length']]]]],[[8],'index',[[7],[3,'index']]]],[[8],'onSelect',[1,'switchSale']]],[[8],'onExplain',[1,'showPackageExplain']]],[[8],'classConfig',[[7],[3,'classConfig']]]],[[8],'colorConfig',[[7],[3,'colorConfig']]]])
Z(z[54])
Z([[2,'>'],[[6],[[7],[3,'passList']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'detail']],[3,'isPresale']]],[[6],[[7],[3,'purseInfo']],[3,'available']]],[[2,'>'],[[6],[[7],[3,'purseInfo']],[3,'purseBalanceFee']],[1,0]]])
Z([[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]])
Z([[2,'||'],[[6],[[7],[3,'reductionCardInfo']],[3,'checked']],[[2,'&&'],[[7],[3,'canShowDeductionCard']],[[7],[3,'selectInstantDeductionCard']]]])
Z([[6],[[7],[3,'hotelDiscountTip']],[3,'title']])
Z([3,'bus-warmnotes'])
Z([[7],[3,'isSelectChild']])
Z([[6],[[6],[[7],[3,'detail']],[3,'tempFields']],[3,'sellerName']])
Z([[7],[3,'insuranceFromXList']])
Z([[7],[3,'showSlogan']])
Z([[7],[3,'showBusNoticeModal']])
Z(z[24])
Z([3,'busnoticemodal'])
Z([a,[3,'fixed  bar-pay '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'passList']],[3,'length']],[1,0]],[1,''],[1,'disabled']]])
Z([[2,'&&'],[[7],[3,'isShowDeductionCard']],[[2,'||'],[[7],[3,'canShowDeductionCard']],[[6],[[7],[3,'reductionCardInfo']],[3,'checked']]]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'isShowDeductionCard',[[7],[3,'isShowDeductionCard']]],[[8],'canShowDeductionCard',[[7],[3,'canShowDeductionCard']]]],[[8],'selectInstantDeductionCard',[[7],[3,'selectInstantDeductionCard']]]],[[8],'showInstantDeductionModal',[[7],[3,'showInstantDeductionModal']]]],[[8],'showInstantDeductionRule',[[7],[3,'showInstantDeductionRule']]]],[[8],'reductionCardInfo',[[7],[3,'reductionCardInfo']]]],[[8],'reductionCardChannel',[[7],[3,'reductionCardChannel']]]],[[8],'onClickInstantDeductionModal',[[7],[3,'onClickInstantDeductionModal']]]],[[8],'onClickInstantDeductionRule',[[7],[3,'onClickInstantDeductionRule']]]],[[8],'onClickInstantDeductionBtn',[[7],[3,'onClickInstantDeductionBtn']]]])
Z([3,'instantDeductionCard'])
Z([[7],[3,'showPriceDetail']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'priceList',[[7],[3,'priceList']]],[[8],'priceListExtra',[[7],[3,'priceListExtra']]]],[[8],'showServiceInfo',[[7],[3,'showServiceInfo']]]],[[8],'onShowServiceFeeDesc',[1,'onShowServiceFeeDesc']]],[[8],'togglePriceDetail',[1,'togglePriceDetail']]],[[8],'cancelSalePackage',[1,'cancelSalePackage']]])
Z([3,'pricedetail'])
Z([3,'bar'])
Z([[2,'?:'],[[7],[3,'isIPhoneX']],[1,'padding-bottom:68rpx'],[1,'']])
Z(z[34])
Z([3,'flex-row'])
Z([3,'togglePriceDetail'])
Z([3,'button-noborder left flex-column flex-i1'])
Z([3,'submit'])
Z([[2,'&&'],[[2,'>'],[[7],[3,'decountFee']],[1,0]],[[2,'>'],[[6],[[7],[3,'passList']],[3,'length']],[1,0]]])
Z([[7],[3,'freeServicePrice']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hasInsurance']]],[[7],[3,'supportAfterPay']]])
Z(z[92])
Z(z[93])
Z(z[94])
Z(z[95])
Z(z[96])
Z([[2,'&&'],[[7],[3,'insDesc']],[[7],[3,'showInsDesc']]])
Z([3,'addNewPas'])
Z([3,'cancelPasChoose'])
Z([3,'choosePas'])
Z([3,'confirmPasChoose'])
Z([3,'editPas'])
Z([[7],[3,'classConfig']])
Z([3,'color-config'])
Z([[7],[3,'isIPhoneX']])
Z([[6],[[7],[3,'buyTicketRule']],[3,'maxSaleTicketNumber']])
Z([[7],[3,'memberPas']])
Z([[7],[3,'supportOcr']])
Z([[7],[3,'showType']])
Z([[7],[3,'showPriceDetailModal']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'classConfig',[[7],[3,'classConfig']]],[[8],'priceList',[[7],[3,'priceList']]]],[[8],'priceListExtra',[[7],[3,'priceListExtra']]]],[[8],'showServiceInfo',[[7],[3,'showServiceInfo']]]],[[8],'onShowServiceFeeDesc',[1,'onShowServiceFeeDesc']]],[[8],'togglePriceDetail',[1,'togglePriceDetail']]],[[8],'cancelSalePackage',[1,'cancelSalePackage']]],[[8],'totalPrice',[[7],[3,'totalPrice']]]])
Z([3,'price-detail-modal'])
Z([[7],[3,'didShowModal']])
Z([[9],[[10],[[7],[3,'modalData']]],[[8],'hiddenNotice',[1,'hiddenModal']]])
Z([3,'Bus-Modal'])
Z([[10],[[7],[3,'customModalData']]])
Z([3,'custommodal'])
Z([[7],[3,'showExplain']])
Z([[9],[[9],[[9],[[9],[[8],'explains',[[6],[[7],[3,'detail']],[3,'explainList']]],[[8],'showExplainIndex',[[7],[3,'showExplainIndex']]]],[[8],'classConfig',[[7],[3,'classConfig']]]],[[8],'isIPhoneX',[[7],[3,'isIPhoneX']]]],[[8],'onClickExplainShowMap',[[7],[3,'onClickExplainShowMap']]]])
Z([3,'explain'])
Z([[7],[3,'showOfferDesc']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'isIPhoneX',[[7],[3,'isIPhoneX']]],[[8],'bindTap',[1,'hideOfferDesc']]],[[8],'sellerName',[[6],[[6],[[7],[3,'detail']],[3,'tempFields']],[3,'sellerName']]]],[[8],'carrierInfo',[[6],[[6],[[7],[3,'detail']],[3,'tempFields']],[3,'carrierInfo']]]],[[8],'businessLicense',[[6],[[6],[[7],[3,'detail']],[3,'tempFields']],[3,'businessLicense']]]],[[8],'note',[[6],[[6],[[7],[3,'detail']],[3,'tempFields']],[3,'sellerNote']]]])
Z([3,'offerdesc'])
Z([[7],[3,'showBusInfoDetail']])
Z([[9],[[9],[[9],[[9],[[8],'time',[[7],[3,'time']]],[[8],'detail',[[7],[3,'detail']]]],[[8],'classConfig',[[7],[3,'classConfig']]]],[[8],'colorConfig',[[7],[3,'colorConfig']]]],[[8],'onDissMiss',[1,'dissMissBusInfoDetail']]])
Z([3,'busdetailinfo'])
Z([[7],[3,'showServiceFeeDesc']])
Z([[8],'serviceFeeExplainData',[[7],[3,'serviceFeeExplainData']]])
Z([3,'servicefee-modal'])
Z([[7],[3,'showInsuranceModal']])
Z([[8],'buttonRecommend',[[7],[3,'buttonRecommend']]])
Z([3,'insuranceModal'])
Z(z[138])
Z([3,'empty'])
Z([3,'filter-container'])
Z(z[140])
Z([3,'filter-view insurance-view'])
Z([[2,'==='],[[6],[[6],[[7],[3,'buttonRecommend']],[3,'extraMap']],[3,'packageType']],[1,'insurance']])
Z(z[144])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1
}
function gz$gwx13_XC_0_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_2)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_2
__WXML_GLOBAL__.ops_cached.$gwx13_XC_0_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showType']])
Z([a,[3,'tip-bot '],[[2,'?:'],[[7],[3,'active']],[1,'active'],[1,'']]])
Z([[7],[3,'active']])
Z([3,'content'])
Z([3,'onBack'])
Z([[7],[3,'navbarData']])
Z([3,'cui-bg tip-addpas'])
Z([[2,'?:'],[[7],[3,'isPhoneX']],[1,'padding-bottom:68rpx'],[1,'']])
Z([3,'flex-row'])
Z([[2,'=='],[[7],[3,'showType']],[1,'pas']])
Z([[7],[3,'showOcr']])
Z([[7],[3,'passList']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'isChild']],[[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'idcard']],[3,'text']],[[6],[[6],[[7],[3,'item']],[3,'idcard']],[3,'no']]]])
Z([3,'choosePas'])
Z([a,[3,'item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'chosen']],[[2,'+'],[1,'current '],[[6],[[7],[3,'classConfig']],[3,'mainColor']]],[1,'']],[3,' '],[[2,'?:'],[[2,'=='],[[7],[3,'showType']],[1,'pick']],[1,'item-noedit'],[1,'item-edit']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z(z[15])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_0_2);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_2
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_0=true;
var x=['./pages/bus/book/book.wxml','../common/template/passengerView.wxml','../common/template/Modal.wxml','../common/template/CustomModal.wxml','../common/template/bookExplain.wxml','../common/template/busInfo.wxml','../common/template/xPackageItem.wxml','../common/template/busNotice.wxml','../common/template/newUserCoupon.wxml','./packageRow.wxml','./packageItem.wxml','./priceDetail.wxml','./priceDetailModal.wxml','./instantDeductionCard.wxml','book.skeleton.wxml','./pages/bus/book/components/passengerModal/passengerModal.wxml'];d_[x[0]]={}
d_[x[0]]["insuranceModal"]=function(e,s,r,gg){
var z=gz$gwx13_XC_0_1()
var b=x[0]+':insuranceModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/book/book.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',140,'class',1],[],e,s,gg)
var xC=_mz(z,'view',['bindtap',142,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,144,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,145,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_0_1()
var fS=e_[x[0]].i
var cT=_mz(z,'nav-bar',['bindback',0,'navbarData',1],[],e,s,gg)
_(r,cT)
_ai(fS,x[1],e_,x[0],3,2)
_ai(fS,x[2],e_,x[0],4,2)
_ai(fS,x[3],e_,x[0],5,2)
_ai(fS,x[4],e_,x[0],6,2)
_ai(fS,x[5],e_,x[0],7,2)
_ai(fS,x[6],e_,x[0],8,2)
_ai(fS,x[7],e_,x[0],9,2)
_ai(fS,x[8],e_,x[0],10,2)
_ai(fS,x[9],e_,x[0],11,2)
_ai(fS,x[10],e_,x[0],12,2)
_ai(fS,x[11],e_,x[0],13,2)
_ai(fS,x[12],e_,x[0],14,2)
_ai(fS,x[13],e_,x[0],15,2)
_ai(fS,x[14],e_,x[0],16,2)
var hU=_v()
_(r,hU)
if(_oz(z,2,e,s,gg)){hU.wxVkey=1
var o4=_v()
_(hU,o4)
var x5=_oz(z,3,e,s,gg)
var o6=_gd(x[0],x5,e_,d_)
if(o6){
var f7={}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[0],18,18)
}
var c8=_mz(z,'view',['class',4,'hidden',1],[],e,s,gg)
var o0=_mz(z,'scroll-view',['scrollWithAnimation',-1,'bindscrolltoupper',6,'class',1,'scrollIntoView',2,'scrollY',3,'upperThreshold',4],[],e,s,gg)
var eFB=_v()
_(o0,eFB)
var bGB=_oz(z,12,e,s,gg)
var oHB=_gd(x[0],bGB,e_,d_)
if(oHB){
var xIB=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
eFB.wxXCkey=3
oHB(xIB,xIB,eFB,gg)
gg.f=cur_globalf
}
else _w(bGB,x[0],30,30)
var tEB=_v()
_(o0,tEB)
if(_oz(z,13,e,s,gg)){tEB.wxVkey=1
var oJB=_mz(z,'swiper',['autoplay',14,'circular',1,'class',2,'current',3,'displayMultipleItems',4,'duration',5,'indicatorDots',6,'interval',7,'vertical',8],[],e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,23,e,s,gg)){fKB.wxVkey=1
var cLB=_v()
_(fKB,cLB)
var hMB=_oz(z,25,e,s,gg)
var oNB=_gd(x[0],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[0],45,46)
}
var oPB=_v()
_(oJB,oPB)
var lQB=function(tSB,aRB,eTB,gg){
var oVB=_v()
_(eTB,oVB)
if(_oz(z,27,tSB,aRB,gg)){oVB.wxVkey=1
var xWB=_v()
_(oVB,xWB)
var oXB=_oz(z,29,tSB,aRB,gg)
var fYB=_gd(x[0],oXB,e_,d_)
if(fYB){
var cZB=_1z(z,28,tSB,aRB,gg) || {}
var cur_globalf=gg.f
xWB.wxXCkey=3
fYB(cZB,cZB,xWB,gg)
gg.f=cur_globalf
}
else _w(oXB,x[0],50,46)
}
oVB.wxXCkey=1
return eTB
}
oPB.wxXCkey=2
_2z(z,26,lQB,e,s,gg,oPB,'item','index','')
var h1B=_v()
_(oJB,h1B)
var o2B=function(o4B,c3B,l5B,gg){
var t7B=_v()
_(l5B,t7B)
if(_oz(z,31,o4B,c3B,gg)){t7B.wxVkey=1
var e8B=_v()
_(t7B,e8B)
var b9B=_oz(z,33,o4B,c3B,gg)
var o0B=_gd(x[0],b9B,e_,d_)
if(o0B){
var xAC=_1z(z,32,o4B,c3B,gg) || {}
var cur_globalf=gg.f
e8B.wxXCkey=3
o0B(xAC,xAC,e8B,gg)
gg.f=cur_globalf
}
else _w(b9B,x[0],55,46)
}
t7B.wxXCkey=1
return l5B
}
h1B.wxXCkey=2
_2z(z,30,o2B,e,s,gg,h1B,'item','index','')
fKB.wxXCkey=1
_(tEB,oJB)
}
tEB.wxXCkey=1
var cAB=_v()
_(o0,cAB)
if(_oz(z,34,e,s,gg)){cAB.wxVkey=1
}
var oBC=_n('view')
_rz(z,oBC,'class',35,e,s,gg)
var hEC=_n('view')
_rz(z,hEC,'class',36,e,s,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,37,e,s,gg)){oFC.wxVkey=1
}
var cGC=_v()
_(hEC,cGC)
var oHC=function(aJC,lIC,tKC,gg){
var bMC=_mz(z,'view',['bindtap',40,'class',1,'data-index',2],[],aJC,lIC,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,43,aJC,lIC,gg)){oNC.wxVkey=1
}
oNC.wxXCkey=1
_(tKC,bMC)
return tKC
}
cGC.wxXCkey=2
_2z(z,38,oHC,e,s,gg,cGC,'item','index','{{item.PassengerID}}')
oFC.wxXCkey=1
_(oBC,hEC)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,44,e,s,gg)){fCC.wxVkey=1
}
var cDC=_v()
_(oBC,cDC)
if(_oz(z,45,e,s,gg)){cDC.wxVkey=1
}
fCC.wxXCkey=1
cDC.wxXCkey=1
_(o0,oBC)
var oBB=_v()
_(o0,oBB)
if(_oz(z,46,e,s,gg)){oBB.wxVkey=1
var xOC=_v()
_(oBB,xOC)
if(_oz(z,47,e,s,gg)){xOC.wxVkey=1
var fQC=_n('view')
_rz(z,fQC,'class',48,e,s,gg)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,49,e,s,gg)){cRC.wxVkey=1
var hSC=_n('view')
var cUC=_v()
_(hSC,cUC)
var oVC=function(aXC,lWC,tYC,gg){
var b1C=_n('view')
_rz(z,b1C,'class',52,aXC,lWC,gg)
var x3C=_v()
_(b1C,x3C)
var o4C=_oz(z,54,aXC,lWC,gg)
var f5C=_gd(x[0],o4C,e_,d_)
if(f5C){
var c6C=_1z(z,53,aXC,lWC,gg) || {}
var cur_globalf=gg.f
x3C.wxXCkey=3
f5C(c6C,c6C,x3C,gg)
gg.f=cur_globalf
}
else _w(o4C,x[0],202,46)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,55,aXC,lWC,gg)){o2C.wxVkey=1
}
o2C.wxXCkey=1
_(tYC,b1C)
return tYC
}
cUC.wxXCkey=2
_2z(z,50,oVC,e,s,gg,cUC,'item','index','insurance')
var oTC=_v()
_(hSC,oTC)
if(_oz(z,56,e,s,gg)){oTC.wxVkey=1
}
oTC.wxXCkey=1
_(cRC,hSC)
}
else{cRC.wxVkey=2
var h7C=_n('view')
var c9C=_n('view')
_rz(z,c9C,'class',57,e,s,gg)
var o0C=_v()
_(c9C,o0C)
var lAD=_oz(z,60,e,s,gg)
var aBD=_gd(x[0],lAD,e_,d_)
if(aBD){
var tCD=_1z(z,59,e,s,gg) || {}
var cur_globalf=gg.f
o0C.wxXCkey=3
aBD(tCD,tCD,o0C,gg)
gg.f=cur_globalf
}
else _w(lAD,x[0],259,38)
_(h7C,c9C)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,62,e,s,gg)){o8C.wxVkey=1
}
o8C.wxXCkey=1
_(cRC,h7C)
}
cRC.wxXCkey=1
_(xOC,fQC)
}
var oPC=_v()
_(oBB,oPC)
if(_oz(z,63,e,s,gg)){oPC.wxVkey=1
var eDD=_v()
_(oPC,eDD)
var bED=function(xGD,oFD,oHD,gg){
var cJD=_v()
_(oHD,cJD)
var hKD=_oz(z,67,xGD,oFD,gg)
var oLD=_gd(x[0],hKD,e_,d_)
if(oLD){
var cMD=_1z(z,66,xGD,oFD,gg) || {}
var cur_globalf=gg.f
cJD.wxXCkey=3
oLD(cMD,cMD,cJD,gg)
gg.f=cur_globalf
}
else _w(hKD,x[0],286,26)
return oHD
}
eDD.wxXCkey=2
_2z(z,64,bED,e,s,gg,eDD,'item','index','salelist')
}
xOC.wxXCkey=1
oPC.wxXCkey=1
}
var lCB=_v()
_(o0,lCB)
if(_oz(z,68,e,s,gg)){lCB.wxVkey=1
var oND=_v()
_(lCB,oND)
if(_oz(z,69,e,s,gg)){oND.wxVkey=1
}
var lOD=_v()
_(lCB,lOD)
if(_oz(z,70,e,s,gg)){lOD.wxVkey=1
}
var aPD=_v()
_(lCB,aPD)
if(_oz(z,71,e,s,gg)){aPD.wxVkey=1
}
var tQD=_v()
_(lCB,tQD)
if(_oz(z,72,e,s,gg)){tQD.wxVkey=1
}
oND.wxXCkey=1
lOD.wxXCkey=1
aPD.wxXCkey=1
tQD.wxXCkey=1
}
var eRD=_n('view')
_rz(z,eRD,'class',73,e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,74,e,s,gg)){bSD.wxVkey=1
}
var oTD=_v()
_(eRD,oTD)
if(_oz(z,75,e,s,gg)){oTD.wxVkey=1
}
var xUD=_v()
_(eRD,xUD)
if(_oz(z,76,e,s,gg)){xUD.wxVkey=1
}
bSD.wxXCkey=1
oTD.wxXCkey=1
xUD.wxXCkey=1
_(o0,eRD)
var aDB=_v()
_(o0,aDB)
if(_oz(z,77,e,s,gg)){aDB.wxVkey=1
}
cAB.wxXCkey=1
oBB.wxXCkey=1
lCB.wxXCkey=1
aDB.wxXCkey=1
_(c8,o0)
var h9=_v()
_(c8,h9)
if(_oz(z,78,e,s,gg)){h9.wxVkey=1
var oVD=_v()
_(h9,oVD)
var fWD=_oz(z,80,e,s,gg)
var cXD=_gd(x[0],fWD,e_,d_)
if(cXD){
var hYD=_1z(z,79,e,s,gg) || {}
var cur_globalf=gg.f
oVD.wxXCkey=3
cXD(hYD,hYD,oVD,gg)
gg.f=cur_globalf
}
else _w(fWD,x[0],470,18)
}
var oZD=_n('view')
_rz(z,oZD,'class',81,e,s,gg)
var c1D=_v()
_(oZD,c1D)
if(_oz(z,82,e,s,gg)){c1D.wxVkey=1
var l3D=_v()
_(c1D,l3D)
var a4D=_oz(z,84,e,s,gg)
var t5D=_gd(x[0],a4D,e_,d_)
if(t5D){
var e6D=_1z(z,83,e,s,gg) || {}
var cur_globalf=gg.f
l3D.wxXCkey=3
t5D(e6D,e6D,l3D,gg)
gg.f=cur_globalf
}
else _w(a4D,x[0],474,18)
}
var o2D=_v()
_(oZD,o2D)
if(_oz(z,85,e,s,gg)){o2D.wxVkey=1
var b7D=_v()
_(o2D,b7D)
var o8D=_oz(z,87,e,s,gg)
var x9D=_gd(x[0],o8D,e_,d_)
if(x9D){
var o0D=_1z(z,86,e,s,gg) || {}
var cur_globalf=gg.f
b7D.wxXCkey=3
x9D(o0D,o0D,b7D,gg)
gg.f=cur_globalf
}
else _w(o8D,x[0],480,18)
}
var fAE=_mz(z,'view',['class',88,'style',1],[],e,s,gg)
var cBE=_v()
_(fAE,cBE)
if(_oz(z,90,e,s,gg)){cBE.wxVkey=1
var hCE=_n('view')
_rz(z,hCE,'class',91,e,s,gg)
var cEE=_mz(z,'button',['bindtap',92,'class',1,'formType',2],[],e,s,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,95,e,s,gg)){oFE.wxVkey=1
var lGE=_v()
_(oFE,lGE)
if(_oz(z,96,e,s,gg)){lGE.wxVkey=1
}
lGE.wxXCkey=1
}
oFE.wxXCkey=1
_(hCE,cEE)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,97,e,s,gg)){oDE.wxVkey=1
}
oDE.wxXCkey=1
_(cBE,hCE)
}
else{cBE.wxVkey=2
var aHE=_mz(z,'button',['bindtap',98,'class',1,'formType',2],[],e,s,gg)
var tIE=_v()
_(aHE,tIE)
if(_oz(z,101,e,s,gg)){tIE.wxVkey=1
var eJE=_v()
_(tIE,eJE)
if(_oz(z,102,e,s,gg)){eJE.wxVkey=1
}
eJE.wxXCkey=1
}
tIE.wxXCkey=1
_(cBE,aHE)
}
cBE.wxXCkey=1
_(oZD,fAE)
c1D.wxXCkey=1
o2D.wxXCkey=1
_(c8,oZD)
h9.wxXCkey=1
_(r,c8)
var oV=_v()
_(r,oV)
if(_oz(z,103,e,s,gg)){oV.wxVkey=1
}
var bKE=_mz(z,'passenger-modal',['bind:add',104,'bind:cancel',1,'bind:choose',2,'bind:confirm',3,'bind:edit',4,'classConfig',5,'colorConfig',6,'isIphoneX',7,'maxSelect',8,'passengerList',9,'showOcr',10,'showType',11],[],e,s,gg)
_(r,bKE)
var cW=_v()
_(r,cW)
if(_oz(z,116,e,s,gg)){cW.wxVkey=1
var oLE=_v()
_(cW,oLE)
var xME=_oz(z,118,e,s,gg)
var oNE=_gd(x[0],xME,e_,d_)
if(oNE){
var fOE=_1z(z,117,e,s,gg) || {}
var cur_globalf=gg.f
oLE.wxXCkey=3
oNE(fOE,fOE,oLE,gg)
gg.f=cur_globalf
}
else _w(xME,x[0],587,10)
}
var oX=_v()
_(r,oX)
if(_oz(z,119,e,s,gg)){oX.wxVkey=1
var cPE=_v()
_(oX,cPE)
var hQE=_oz(z,121,e,s,gg)
var oRE=_gd(x[0],hQE,e_,d_)
if(oRE){
var cSE=_1z(z,120,e,s,gg) || {}
var cur_globalf=gg.f
cPE.wxXCkey=3
oRE(cSE,cSE,cPE,gg)
gg.f=cur_globalf
}
else _w(hQE,x[0],591,22)
}
var oTE=_v()
_(r,oTE)
var lUE=_oz(z,123,e,s,gg)
var aVE=_gd(x[0],lUE,e_,d_)
if(aVE){
var tWE=_1z(z,122,e,s,gg) || {}
var cur_globalf=gg.f
oTE.wxXCkey=3
aVE(tWE,tWE,oTE,gg)
gg.f=cur_globalf
}
else _w(lUE,x[0],595,18)
var lY=_v()
_(r,lY)
if(_oz(z,124,e,s,gg)){lY.wxVkey=1
var eXE=_v()
_(lY,eXE)
var bYE=_oz(z,126,e,s,gg)
var oZE=_gd(x[0],bYE,e_,d_)
if(oZE){
var x1E=_1z(z,125,e,s,gg) || {}
var cur_globalf=gg.f
eXE.wxXCkey=3
oZE(x1E,x1E,eXE,gg)
gg.f=cur_globalf
}
else _w(bYE,x[0],599,10)
}
var aZ=_v()
_(r,aZ)
if(_oz(z,127,e,s,gg)){aZ.wxVkey=1
var o2E=_v()
_(aZ,o2E)
var f3E=_oz(z,129,e,s,gg)
var c4E=_gd(x[0],f3E,e_,d_)
if(c4E){
var h5E=_1z(z,128,e,s,gg) || {}
var cur_globalf=gg.f
o2E.wxXCkey=3
c4E(h5E,h5E,o2E,gg)
gg.f=cur_globalf
}
else _w(f3E,x[0],602,10)
}
var t1=_v()
_(r,t1)
if(_oz(z,130,e,s,gg)){t1.wxVkey=1
var o6E=_v()
_(t1,o6E)
var c7E=_oz(z,132,e,s,gg)
var o8E=_gd(x[0],c7E,e_,d_)
if(o8E){
var l9E=_1z(z,131,e,s,gg) || {}
var cur_globalf=gg.f
o6E.wxXCkey=3
o8E(l9E,l9E,o6E,gg)
gg.f=cur_globalf
}
else _w(c7E,x[0],605,22)
}
var e2=_v()
_(r,e2)
if(_oz(z,133,e,s,gg)){e2.wxVkey=1
var a0E=_v()
_(e2,a0E)
var tAF=_oz(z,135,e,s,gg)
var eBF=_gd(x[0],tAF,e_,d_)
if(eBF){
var bCF=_1z(z,134,e,s,gg) || {}
var cur_globalf=gg.f
a0E.wxXCkey=3
eBF(bCF,bCF,a0E,gg)
gg.f=cur_globalf
}
else _w(tAF,x[0],608,18)
}
var b3=_v()
_(r,b3)
if(_oz(z,136,e,s,gg)){b3.wxVkey=1
var oDF=_v()
_(b3,oDF)
var xEF=_oz(z,138,e,s,gg)
var oFF=_gd(x[0],xEF,e_,d_)
if(oFF){
var fGF=_1z(z,137,e,s,gg) || {}
var cur_globalf=gg.f
oDF.wxXCkey=3
oFF(fGF,fGF,oDF,gg)
gg.f=cur_globalf
}
else _w(xEF,x[0],612,10)
}
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
oX.wxXCkey=1
lY.wxXCkey=1
aZ.wxXCkey=1
t1.wxXCkey=1
e2.wxXCkey=1
b3.wxXCkey=1
fS.pop()
fS.pop()
fS.pop()
fS.pop()
fS.pop()
fS.pop()
fS.pop()
fS.pop()
fS.pop()
fS.pop()
fS.pop()
fS.pop()
fS.pop()
fS.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4],x[5],x[6],x[7],x[8],x[9],x[10],x[11],x[12],x[13],x[14]],ic:[]}
d_[x[15]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx13_XC_0_2()
var hIF=_v()
_(r,hIF)
if(_oz(z,0,e,s,gg)){hIF.wxVkey=1
var oJF=_n('view')
_rz(z,oJF,'class',1,e,s,gg)
var cKF=_v()
_(oJF,cKF)
if(_oz(z,2,e,s,gg)){cKF.wxVkey=1
}
var oLF=_n('view')
_rz(z,oLF,'class',3,e,s,gg)
var lMF=_mz(z,'nav-bar',['bindback',4,'navbarData',1],[],e,s,gg)
_(oLF,lMF)
var aNF=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var tOF=_n('view')
_rz(z,tOF,'class',8,e,s,gg)
var ePF=_v()
_(tOF,ePF)
if(_oz(z,9,e,s,gg)){ePF.wxVkey=1
}
var bQF=_v()
_(tOF,bQF)
if(_oz(z,10,e,s,gg)){bQF.wxVkey=1
}
ePF.wxXCkey=1
bQF.wxXCkey=1
_(aNF,tOF)
var oRF=_v()
_(aNF,oRF)
var xSF=function(fUF,oTF,cVF,gg){
var oXF=_v()
_(cVF,oXF)
if(_oz(z,12,fUF,oTF,gg)){oXF.wxVkey=1
var cYF=_mz(z,'view',['bindtap',13,'class',1,'data-index',2,'data-item',3],[],fUF,oTF,gg)
var oZF=_v()
_(cYF,oZF)
if(_oz(z,18,fUF,oTF,gg)){oZF.wxVkey=1
}
oZF.wxXCkey=1
_(oXF,cYF)
}
oXF.wxXCkey=1
return cVF
}
oRF.wxXCkey=2
_2z(z,11,xSF,e,s,gg,oRF,'item','index','')
_(oLF,aNF)
_(oJF,oLF)
cKF.wxXCkey=1
_(hIF,oJF)
}
hIF.wxXCkey=1
hIF.wxXCkey=3
return r
}
e_[x[15]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_0";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/book/book.wxml'] = [$gwx13_XC_0, './pages/bus/book/book.wxml'];else __wxAppCode__['pages/bus/book/book.wxml'] = $gwx13_XC_0( './pages/bus/book/book.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/book/components/passengerModal/passengerModal.wxml'] = [$gwx13_XC_0, './pages/bus/book/components/passengerModal/passengerModal.wxml'];else __wxAppCode__['pages/bus/book/components/passengerModal/passengerModal.wxml'] = $gwx13_XC_0( './pages/bus/book/components/passengerModal/passengerModal.wxml' );
	;__wxRoute = "pages/bus/book/components/passengerModal/passengerModal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/book/components/passengerModal/passengerModal.js";define("pages/bus/book/components/passengerModal/passengerModal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{passengerList:{type:Array,value:[],observer:function(t,e){wx.j("Gsx"),this.setData({passList:t})}},showOcr:{type:Boolean,value:!1},maxSelect:{type:Number,value:5},showType:{type:String,value:!1,observer:function(t,e){wx.j("9FQ"),console.log("showType--",t),this.setData({active:!!t})}},isIphoneX:Boolean,classConfig:Object,colorConfig:Object},data:{active:!1,passList:[],navbarData:{showBack:!0,showCapsule:!1,customBack:!0,title:"选择乘客"}},lifetimes:{attached:function(){},moved:function(){},detached:function(){}},pageLifetimes:{show:function(){},hide:function(){},resize:function(){}},methods:{onBack:function(t){wx.j("hDY"),this.setData({active:!1}),this.triggerEvent("cancel")},cancelPasChoose:function(){wx.j("imm"),this.setData({active:!1}),this.triggerEvent("cancel")},confirmPasChoose:function(){wx.j("QQO"),this.setData({active:!1}),this.triggerEvent("confirm")},onOcr:function(t){wx.j("mRO"),this.triggerEvent("add",{showOcr:!0})},addNewPas:function(t){wx.j("rc0"),this.triggerEvent("add",{showOcr:!1})},editPas:function(t){wx.j("5fb");var e=t.currentTarget.dataset.index,s=this.data.passList[e];this.triggerEvent("edit",{pas:s})},choosePas:function(t){wx.j("7Yw");var e=t.currentTarget.dataset.index,s=this.data.passList[e];this.triggerEvent("choose",{pas:s})}}});
},{isPage:false,isComponent:true,currentFile:'pages/bus/book/components/passengerModal/passengerModal.js'});require("pages/bus/book/components/passengerModal/passengerModal.js");;__wxRoute = "pages/bus/book/book";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/book/book.js";define("pages/bus/book/book.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../index.js"),o=t(require("../common/template/Modal")),i=t(require("../common/template/CustomModal")),s=t(require("../common/getInsuranceClause.js")),c=require("../common/template/passengerModel.js"),r=c.PassengerUtil,u=n.BusConfig.configWithAppid(n.__global.appId),d={},l={};wx.getSystemInfoSync();(0,n.CPage)({customStyle:"custom",pageCallback:null,_DAY1:["周日","周一","周二","周三","周四","周五","周六"],inputContent:{},data:{statusBarHeight:global.globalData.statusBarHeight,titleBarHeight:global.globalData.titleBarHeight,showPkgPage:!1,navbarData:{customBack:!0,showCapsule:!1},detail:{},purseInfo:{},saleList:[],packageList:[],selectPagckageIndex:-1,showAllPackage:!1,inSelectX:!1,xList:[],passList:[],memberPas:[],allMemberPas:[],ticketPicker:null,passengerListSlice:[],showAllPassenger:!1,delPassId:null,actionSheetHidden:!0,acceptFloat:!1,totalPrice:0,originTotalPrice:0,isShowInvoice:!1,isNeedInvoice:!1,insDesc:"",showInsDesc:!1,phoneNum:"",rewardChannel:!0,servicePrice:0,isNewCustomer:!0,isSupportNewUser:!1,usedCoupon:null,couponList:[],maxCoupon:null,isLoading:!0,showType:"",priceList:[],utmSource:"",bShowTip:!1,extraSale:{},showExplainIndex:0,hasVirusIns:!1,hasVirusInsChecked:!1,lotteryCouponPrice:"",effectiveTime:"",renderLottery:!1,hotelDiscountTip:{},isAgreeChild:!1,moveAnim:{},isSelectChild:!1,newUseBannerDesc:[],showServiceInfo:!0,supportAfterPay:!1,supportOcr:u.supportOcrComponent,selectXlist:{},selectPackage:{},showInsuranceModal:!1,selectInstantDeductionCard:!1,showInstantDeductionModal:!1,showInstantDeductionRule:!1,isShowDeductionCard:!0,reductionCardInfo:{},usedDeductionCard:!1,buyTicketRule:{}},beforOnload:function(t){wx.j("kzR"),console.log(t)},showMask:function(){wx.j("fCG"),this.setData({isShowMask:!0})},hideMask:function(){wx.j("m5v"),this.setData({isShowMask:!1,showPriceDetail:!1,showType:""})},bindInputChange:function(t){wx.j("qK7"),d[t.currentTarget.id]=t.detail.value,"phone"==t.currentTarget.id&&this.setData({phoneNum:t.detail.value})},togglePriceDetail:function(t){wx.j("UPA"),console.log("togglePriceDetail"),this.data.showPriceDetail||this.onUbtTrace("click","book_payPriceDetail_button","填写页支付按钮旁边的“明细上拉按钮”",""),this.setData({showPriceDetail:!this.data.showPriceDetail,isShowDeductionCard:!!this.data.showPriceDetail,showInstantDeductionModal:!1,showInstantDeductionRule:!1})},changeFloat:function(){wx.j("AHY"),this.onUbtTrace("click","book_otherTrip_button","填写页备选车次选择按钮",""),this.setData({acceptFloat:!this.data.acceptFloat})},changeUsePurseFloat:function(){var t=this;wx.j("KTJ"),this.setData({rewardChannel:!this.data.rewardChannel},(function(){wx.j("5J9"),t.countPrice(t.data)}))},onSelectNewUser:function(){wx.j("5Qj"),this.setData({isNewCustomer:!this.data.isNewCustomer})},choosePassengers:function(t){wx.j("KTK"),this.onUbtTrace("click","book_passengerAdd_button","填写页添加乘客","");var e=this;n.BusRouter.checkLogin(2).then((function(){wx.j("g30"),e.setData({showType:"pas"})}))},cancelPasChoose:function(){wx.j("m1h"),this.resetChoosen(this.data.passList),this.hideMask()},resetChoosen:function(t){wx.j("Ce4");var e=[];if(t)e=t;else{e=[];for(var a=this.data.memberPas.filter((function(t){return t.chosen})),n=0;n<a.length;n++){var o=a[n],i=c.getPassengerInfo(o);i.cardName&&i.cardNum&&e.push(i)}}this.storePassengerData(e)},confirmPasChoose:function(){wx.j("YW3"),this.resetChoosen(),this.hideMask()},checkAddable:function(t){return wx.j("kdq"),n._.find(t,(function(t){return!t.isChild}))},selectX:function(t){wx.j("gzy"),this.setData({inSelectX:!1})},onShowOfferDesc:function(t){wx.j("TPp"),this.onUbtTrace("click","book_companyDetail_button","填写页查看企业资质",""),this.setData({showOfferDesc:!0})},hideOfferDesc:function(t){wx.j("UCV"),this.setData({showOfferDesc:!1})},showPurseInfo:function(t){wx.j("MQt");var e=["温馨提示：","红包返现金额为单张票价的1%，乘以票张数，购买附加产品会有额外的返现金额。","当天返现累计金额不得超过30元，返现金额无法用于提现。","预约票、儿童票暂不支持返现和红包抵扣，未登录用户无法使用红包功能。","支付成功后，返现金额会存入暂不可用余额，出行成功后24小时内转移到可用余额账户。","退票后，下单时的返现金额取消，且使用的红包金额不予退还。","抵扣金额为票价的0.1%(部分区域不支持抵扣)，结果四舍五入到“角”，最少抵扣金额0.1元。每月最多抵扣20次。","选择极速出票、权益立减礼包、超级会员等套餐可抵扣更高金额。","返现及抵扣功能暂时只支持汽车票业务线的产品，船票游艇、旅游专线、机场巴士等产品暂不支持。","红包金额有效期为1年，自返现至可用余额时开始计算，到期后失效。","使用过程中，如用户出现或涉嫌违法违规行为，我们将有权冻结用户的红包金额及账户。","部分区域及线下渠道不支持抵扣。","最终解释权归携程旅行所有。"].map((function(t,e){return wx.j("asu"),'<p style="text-align:left">'.concat(e>0?e+"、":""," ").concat(t,"</p>")})).join(""),a={title:"温馨提示",richTextMessage:"<div>".concat(e,"</div>"),extra:1,buttons:[{buttonTitle:"知道了",buttonColor:"#ffffff",buttonTextColor:"#666666",action:function(){}}]};this.showCustomModal(a)},onBook:function(t){var e=this;wx.j("DvD");var a=this.data,n=t.currentTarget.dataset.type,o=t.currentTarget.dataset.item;if(o.open=!0,"x"===n){var i={};a.xList.forEach((function(t){wx.j("7EA"),t.id==o.id?(t.open=!0,i=t):t.open=!1})),a.selectX=i,a.packageList.forEach((function(t){wx.j("KrS"),t.open=!1}))}else a.selectX={},a.packageList.forEach((function(t){wx.j("1da"),t.id==o.id?t.open=!0:t.open=!1})),a.xList.forEach((function(t){wx.j("9JO"),t.open=!1}));a.inSelectX=!1,a.bookAnchor="bus-book",this.setData(a,(function(){wx.j("L5Q"),e.countPrice(e.data),e.setTitle()}))},toPassenger:function(t,e){wx.j("n53"),n.BusShared.pas=t||void 0;var a=this.data.detail,o=a.buyTicketRule,i=void 0===o?{}:o,s=a.childTicketUnitSalePrice,c=a.ticketUnitSalePrice,r=i&&i.supportPassengerIdentityTypes||[],u=JSON.stringify(r),d={ticketChild:i.isSaleChildTicket?1:0,ticketTakeChild:i.isSaleTakeChildTicket?1:0,supportPassengerTypes:encodeURIComponent(u),childTicketUnitSalePrice:s||0,ticketUnitSalePrice:c||0,showOcr:e?1:0};n.BusRouter.navigateTo("passenger",d)},showMap:function(t){var e=this;wx.j("c5m"),this.onUbtTrace("click","book_map_button","填写页车站地址","");var a=this.data.detail.fromStationInfo||{},n=function(){wx.j("fMj"),a.address&&e.showMsg({title:"出发车站地址",message:a.address})};a.amapX&&a.amapY?wx.openLocation({latitude:+a.amapY,longitude:+a.amapX,address:a.address||"",name:a.name||"",scale:28,fail:function(){wx.j("71q"),n()}}):n()},showExplain:function(t){wx.j("yAO");var e=t.currentTarget.dataset.index;if(void 0!==e){var a={0:{typeSnd:"book_bkDtBookingNotice_button",comment:"填写页须知-预订须知tab"},1:{typeSnd:"book_bkDtGetticketNotice_button",comment:"填写页须知-取票说明tab"},2:{typeSnd:"book_bkDtlReturnNotice_tab",comment:"填写页须知-退改说明tab"}};this.onUbtTrace("click",a[e].typeSnd,a[e].comment,"")}else this.onUbtTrace("click","book_bookDetail_button","填写页须知","");this.setData({showExplain:!0,showExplainIndex:e})},disMissExplain:function(t){wx.j("7Ii"),this.setData({showExplain:!1})},choosePasAndReset:function(t){wx.j("8mB"),this.onUbtTrace("click","book_passengerSelect_button","填写页乘客选择","");var e=t.currentTarget.dataset.index,a=this.data.memberPas[e];this.choosePassenger(a),this.confirmPasChoose()},choosePas:function(t){wx.j("0op"),this.onUbtTrace("click","book_passengerAddInvolvemore_button","填写页新增乘客弹窗-增加已有乘客","");var e=t.detail.pas;this.choosePassenger(e)},choosePassenger:function(t){var e=this;wx.j("ovX"),c.PassengerData.choosePassenger(t,(function(a){var n=a.errMessage,o=a.toEdit;wx.j("akg"),n&&e.showMsg(n||"未知错误"),o&&e.toPassenger(t)}))},editPas:function(t){wx.j("X0M");var e=t.detail.pas;this.toPassenger(e)},storePassengerData:function(t){var e=this;wx.j("4mH");var a=!1;t.forEach((function(t){wx.j("V9k"),t.child&&(a=!0)})),this.setData({isSelectChild:a,isAgreeChild:!1}),c.PassengerData.resetChoosen(t),this.setData({update:1},(function(){wx.j("887"),e.countPrice(e.data,(function(){wx.j("NF7");var a=e.updateCouponList(e.data.couponList).maxCoupon,n=e.data.usedCoupon;t.length>0?n||e.data.isSupportNewUser&&e.data.bShow&&e.data.isNewCustomer||(n=a):n=null,e.setData({usedCoupon:n,maxCoupon:a},(function(){wx.j("agp"),e.countPrice(e.data)}))}))}))},actionSheetChange:function(){wx.j("MWz"),this.setData({actionSheetHidden:!0})},onLoad:function(t){var e=this;new i.default(this),new o.default(this);var s=n.BusConfig.supportAfterPay,c=function(){wx.j("TEN");e.data.isPromotion;n.Utils.sendExposeTrace("xcx_whtc_booking_pay_button_show",{comment:"填写页挽回弹窗实验去支付按钮曝光上报"});var o=t.offlineOldUser;e.getBusDetail(t).then((function(t){return wx.j("2ui"),e.setData(a(a({},t),{},{supportAfterPay:s,offlineOldUser:o})),e.getBusNoticeData(t.detail),e.getPassengerList(t.detail.buyTicketRule),e.getBookingActivity(t)})).then((function(t){return wx.j("iiH"),e.discountNoticeBeforeBuy(),e.getPurseBalanceFee(t).then((function(e){return wx.j("zrk"),a(a({},t),e)}))})).then(e.setView).then((function(t){wx.j("F2R"),e.getPhoneNum().then((function(t){wx.j("H3F"),e.setData({phoneNum:t}),d.phone=t})),e.getParentID(),e.hideLoading(),e.setData({isLoading:!1},(function(){wx.j("ICM"),e.data.showType.length>0&&e.resetChoose(),e.countPrice(e.data),e.getCouponList(),e.getGuestActivity()})),n.Pservice.checkBusNewUser().then((function(t){wx.j("fMa"),e.setData({isNewUser:!0})})).catch((function(t){wx.j("KmS"),e.setData({isNewUser:!1})}))})).catch((function(t){wx.j("QD2"),console.log(t),e.setData({isLoading:!1}),e.hideLoading(),e.showMsg("加载失败，请重试")}))};n.BusShared.save("usedCoupon",null),t.didLogin?c():n.BusRouter.checkLogin(2).then(c)},onUnload:function(){this.removePassengerObserver&&this.removePassengerObserver(),this.removePassengerObserver=null},discountNoticeBeforeBuy:function(){var t=this;wx.j("9vs"),n.BusDetail.discountNoticeBeforeBuy({tag:"wechatxcx"}).then((function(e){wx.j("6V1");var n=(e&&e.title||"").replace(/(\()(\d*)(\))/g,'<span style="color: #ff6600">$2</span>');t.setData({hotelDiscountTip:a(a({},e),{},{title:n})})}))},getPurseBalanceFee:function(t){wx.j("9PB");var e={};(t.xList||[]).forEach((function(t){wx.j("S35"),t.open&&(e=t)}));var a={ticketPrice:t.detail.ticketUnitSalePrice,isPresale:t.detail.isPresale,fromCity:t.detail.fromCity,fromStation:t.detail.fromStation,channelId:""+(e.channelId||"1"),activityId:e.id||"0"};return n.BusDetail.getPurseBalanceFee(a)},getBookingActivity:function(t){var e=this;wx.j("pMw");var o=t.detail,i=t.selectX||{},s={fromCity:o.fromCity,toCity:o.toCity,fromStation:o.fromStation,toStation:o.toStation,busNumber:o.busNumber,symbol:o.symbol,utmSource:this.data.utmSource||"",channelId:""+(i.channelId||"0"),fromDate:o.fromDate,fromTime:o.fromTime};return n.BusDetail.getBookingActivity(s).then((function(i){wx.j("8mp");var s=0;if(o.serviceChargeInfo&&o.serviceChargeInfo.price>0&&(s=o.serviceChargeInfo.price),0===s){var c=[];i.saleList.forEach((function(t){wx.j("iMw"),"free_service_priv_card"!==(t.descContentShow?t.descContentShow.includeProducts[0].productSubType:"")&&c.push(t)})),i.saleList=c}return i.canShowDeductionCard&&e.data.isShowDeductionCard&&n.Utils.sendExposeTrace("booking_ljk_channel_show",{comment:"填写页立减卡通道曝光上报"}),i.reductionCardInfo&&i.reductionCardInfo.checked&&(n.Utils.sendExposeTrace("booking_ljk_default_choose_show",{comment:"填写页立减卡特权默认勾选模块曝光上报"}),e.setData({selectInstantDeductionCard:!0})),a(a({},t),i)}))},getBusDetail:function(t){wx.j("XOO");var e={bookData:t.bookData||!1,fromCity:t.fromCity,toCity:t.toCity,busNumber:t.busNumber,fromStation:t.fromStation,toStation:t.toStation,fromDate:t.date||t.fromDate,fromTime:t.fromTime,fullPrice:t.fullPrice,isNeedBusInfo:!0,utmSource:this.data.utmSource,symbol:t.symbol,abTest:[{name:"160818_crm_nwpkg",version:"B"}],scanId:t.scanId};return n.BusDetail.getBusDetail(e)},getPhoneNum:function(){return wx.j("c1y"),new Promise((function(t,e){wx.j("8Nc");var a=n.cwx.getStorageSync("BUS_PHONE_NUMBER")||"";if(!a)return n.Pservice.getMobileByAuth({}).then((function(e){wx.j("UDb"),e=(e||{}).return,t(e.mobile||"")})).catch((function(e){wx.j("S2x"),t("")}));t(a)}))},getParentID:function(){wx.j("0zC");var t=n.cwx.getStorageSync("BUS_PARENT_NUMBER")||"",e=n.cwx.getStorageSync("BUS_PARENT_NAME")||"";d.parentName=e,d.parentIdNumber=t},setView:function(t){var e=this;wx.j("3qL");var n=t.detail,o=0,i=n.buyTicketRule;n.serviceChargeInfo&&n.serviceChargeInfo.price>0&&(o=n.serviceChargeInfo.price);var s=JSON.parse(n.ticketExplainJsonData||"[]"),c=JSON.parse(n.returnRuleJsonData||"[]");n.explainList=[{title:"退改规则",content:c},{title:"购取说明",content:s}],n.explainList.forEach((function(t){wx.j("gS9"),t.content=e.formatData(t.content)}));var r=a(a({},t),{},{servicePrice:o,buyTicketRule:i,acceptFloat:!!n.isPresale});return this.setData(r),this.setTitle(r),this.traceDetailLog.apply(this,arguments),n},getBusNoticeData:function(t){var e=this,a=t.fromCity,o=t.toCity,i=t.fromStation,s=t.toStationShow;wx.j("Rt2"),n.Pservice.getShipNotice({location:3,fromCity:a,toCity:o,fromStation:i,toStation:s}).then((function(t){if(wx.j("MZr"),t&&1===t.code&&t.data){var a=t.data,n=a.content,o=a.title;e.setData({busNoticeData:{noticeContentWidth:618,busNoticeContent:n,busNoticeTitle:o},hasBusNotice:!0})}})).catch((function(t){wx.j("YnI"),console.log(t)}))},onBusNoticeClick:function(t){wx.j("Vvb"),this.setData({showBusNoticeModal:!0})},onClosebusNoticeModal:function(){wx.j("d1q"),this.setData({showBusNoticeModal:!1})},traceDetailLog:function(t){wx.j("uLl");try{var e={},a=t.detail||{},n=(a.tempFields||{}).webiste,o=a.buyTicketRule||{},i=((null==o?void 0:o.supportPassengerIdentityTypes)||[]).join("|"),s=o.maxSaleTicketNumber||0,c=o.isSaleChildTicket,r=o.isSaleTakeChildTicket,u=a.isPresale||!1,d=a.refundTicketRule.isSupportRefundTicket||!1,l=a.busType||"",h=(a.mdetail||{}).price||0,p=[],f=t.packageList||[],g=t.saleList||[];if(e.hasDefaultX=0,(f.length>0||g.length>0)&&(e.hasDefaultX=1),f.forEach((function(t){wx.j("iOs"),t.defaultOpen&&p.push(t.id)})),g.forEach((function(t){wx.j("Wvd"),t.defaultOpen&&p.push(t.id)})),p.length>0){var m=p.join("|");e.xProduct=m}e.supportCards=i,e.bookingWebsite=n,e.maxTicketCount=s,e.isSupportChildTicket=c?1:0,e.isSupportFreeChildTicket=r?1:0,e.isPreBook=u?1:0,e.isSupportRefund=d?1:0,e.refundRule="",e.busType=l,e.servicePrice=h,this.ubtTrace(102113,e)}catch(t){console.log(t)}},getPassengerList:function(t){var e=this;wx.j("6ox");var a=c.PassengerData;a.setOptions({rule:t,sliceLine:1}),this.removePassengerObserver=a.ObserverPassengerDataChange((function(t){wx.j("7Yg"),console.log("passengerData----",t);var a=t.data;e.setData({hasSelf:a.hasSelf||!1,passList:a.passList,passengerMinSlice:a.passengerMinSlice,passengerListSlice:a.passengerListSlice,memberPas:a.passengerList,allMemberPas:a.passengerList,ticketPicker:a.ticketPicker,isSelectChild:a.isSelectChild})})),a.setNeedUpdate()},showAllPassenger:function(t){wx.j("Pz5"),this.setData({showAllPassenger:!0})},hideAllPassenger:function(t){wx.j("aFf"),this.setData({showAllPassenger:!1})},setTitle:function(t){var e;wx.j("7ji"),e=(t=t||this.data).detail.fromCity+"-"+t.detail.toCity,this.setNavigationBarTitle({title:e})},getEventData:function(t){wx.j("yzS");var e=t.detail;this.setData({lotteryCouponPrice:e.lotteryCouponPrice,effectiveTime:e.effectiveTime})},onReady:function(){n.cwx.mkt.getUnion(function(t){wx.j("HGV"),this.unionData=t}.bind(this))},onHide:function(){this.setData({renderLottery:!1})},onShow:function(){this.setData({renderLottery:!0}),this.pageCallback&&(this.pageCallback(),this.pageCallback=null);var t=n.BusShared.get("usedCoupon");if(console.log("mCoupon",t),t){var e=null;t.length>0&&(e=t[0]),console.log("couponList",e),this.countPrice(n._.extend(this.data,{usedCoupon:e}))}},onBackConfirm:function(){wx.j("2gi"),this.setData({showPriceDetailModal:!1}),n.cwx.navigateBack()},traceLogModal:function(t){wx.j("Aof"),n.Utils.sendExposeTrace("xcx_whtc_booking_pay_button_show",{comment:"填写页挽回弹窗实验去支付按钮曝光上报"}),this.traceXCancelButton()},traceXCancelButton:function(){wx.j("duU"),this.data.xList.forEach((function(t){wx.j("qXl"),t.open&&n.Utils.sendExposeTrace("xcx_whtc_booking_cancel_product_show",{productType:t.type,comment:"填写页挽回弹窗实验x产品曝光上报"})}))},onBack:function(){var t=this;if(wx.j("S7O"),this.data.showType)this.cancelPasChoose();else{this.data.didAlertCoupon&&n.cwx.navigateBack();var e=function(){wx.j("hhP");var e=t.data.detail.symbol,a=0;l[e]>0?a=l[e]:(a=n.Utils.getRoundomNumber(20,40),l[e]=a);var o={};if(t.data.selectInstantDeductionCard&&t.data.reductionCardInfo)o={richTextTitle:'<b style="font-size:18px;color:#000000;font-weight:700;">您已选购【立减卡】</b><br/><b>比车站<b style="color:#00B87A">便宜'.concat(t.data.reductionCardInfo.discountFee,'元</b>，连续享<b style="color:#00B87A">').concat(t.data.reductionCardInfo.productQuantity||t.data.reductionCardInfo.totalQuantity,"单优惠</b></b>"),richTextMessage:'<b style="font-size:12px;color:#999999;">您确定要离开吗?</b>',color:"#666666",modalHeadImage:"https://pages.c-ctrip.com/bus-images/busapp/back_reduce.png",buttons:[{buttonTitle:"狠心离开",buttonColor:"#ffffff",buttonTextColor:"#888888",action:function(){wx.j("4cN"),n.cwx.navigateBack(),t.ubtMetric({name:"104437",value:1,tag:{action:"back"},callback:function(t){wx.j("oqa"),console.log("callback ： res = ",t)}})}},{buttonTitle:"继续预订",buttonColor:"linear-gradient(90deg,rgba(255,165,10,1) 0%,rgba(255,119,0,1) 100%)",buttonTextColor:"#ffffff",action:function(){wx.j("0b5"),t.onUbtTrace("click","book_backtoPreviousPageGoon_button","填写页挽留弹窗-继续预定",""),t.ubtMetric({name:"104437",value:1,tag:{action:"done"},callback:function(t){wx.j("Uw4"),console.log("callback ： res = ",t)}})}}]};else o={richTextTitle:'<b style="font-size:18px;color:#000000;font-weight:700;"><b style="font-size:26px;color:#FF6600;">'.concat(a,"人</b>正在浏览该班次</b>"),richTextMessage:'<b style="font-size:12px;color:#999999;">您确定要离开吗?</b>',color:"#666666",buttons:[{buttonTitle:"离开",buttonColor:"#ffffff",buttonTextColor:"#888888",action:function(){wx.j("sp2"),n.cwx.navigateBack(),t.ubtMetric({name:"104437",value:1,tag:{action:"back"},callback:function(t){wx.j("mya"),console.log("callback ： res = ",t)}})}},{buttonTitle:"继续预订",buttonColor:"linear-gradient(90deg,rgba(255,165,10,1) 0%,rgba(255,119,0,1) 100%)",buttonTextColor:"#ffffff",action:function(){wx.j("r9p"),t.onUbtTrace("click","book_backtoPreviousPageGoon_button","填写页挽留弹窗-继续预定",""),t.ubtMetric({name:"104437",value:1,tag:{action:"done"},callback:function(t){wx.j("shZ"),console.log("callback ： res = ",t)}})}}]};t.showCustomModal(o)};if(this.data.isNewUser&&!this.data.isPromotion){var o=this.data.detail,i=o.fromCity,s=o.toCity,c=o.fromStation,r=o.toStation,u=o.busNumber,d=o.fromTime,h=o.fromDate,p={fromCity:i,toCity:s,fromStation:c,toStation:r,busNumber:u,symbol:o.symbol,fromDate:h,fromTime:d,utmsource:this.data.utmSource,type:"get"};n.Pservice.newUserSaveCoupon(p).then((function(n){if(wx.j("NPn"),n.data){var o=n.data;t.setData({didAlertCoupon:!0});var i={richTextTitle:'<div style="font-size:18px;color:#000000;font-weight:700;margin-top:20px;">'.concat(o.title,"</div>"),extraBackgroundTop:'<div style="height:50px;width:100px;position:absolute;right:0;right:-40px;top:-31px">\n              <img style="height:61px;width:89px;" src="https://pages.c-ctrip.com/bus-images/busapp/rnbus/book-coupon-bg1.png" />\n            </div>',extraBackgroundBottom:'<div style="height:50px;width:100px;position:absolute;left:0;left:-30px;top:-152px">\n              <img style="height:162px;width:69px;" src="https://pages.c-ctrip.com/bus-images/busapp/rnbus/book-coupon-bg2.png" />\n            </div>',richTextMessage:'<div style="font-size:16px;color:#ffffff;position:relative;">\n              <div style="width:220px;height:58px;position:relative;background-size:100%;margin:auto;background-image:url(https://pages.c-ctrip.com/bus-images/busapp/rnbus/book-coupon-item-bg.png);">\n                <div style="position:absolute;width:72px;left:0;top:0;height:58px;line-height:58px;font-size:24px;display:flex;flex-direction:column;algin-items:center:justify-content:center;" ><p style="font-size:14px;">¥<b style="font-size:24px;">'.concat(o.couponPrice,'</b></p></div>\n                <div style="position:absolute;width:138px;left:72px;top:0;height:58px;display:flex;flex-direction:column;algin-items:center:justify-content:center;">\n                  <div style="margin:auto;">\n                    <p style="font-size:14px;">').concat(o.tip1,'</p>\n                    <p style="font-size:11px;">').concat(o.tip2,"</p>\n                  </div>\n                </div>\n              </div>\n            </div>"),color:"#666666",showClose:!0,buttons:[{buttonTitle:"立即领取",buttonStyle:"flex-grow:0.5;width:50% important!;",buttonColor:"#ffffff",buttonTextColor:"rgba(255,119,0,1)",action:function(){wx.j("WeL"),t.requestSaveAndRefreshCoupon(a(a({},p),{},{type:"send"}))}}]};t.showCustomModal(i)}else e()})).catch((function(t){wx.j("ZgD"),e()}))}else e()}},onPayConfirm:function(t){wx.j("eIR"),this.setData({showPriceDetailModal:!1}),this.doSubmit(t)},requestSaveAndRefreshCoupon:function(t){var e=this;wx.j("CNS"),n.Pservice.newUserSaveCoupon(t).then((function(t){wx.j("lj7"),e.getCouponList(),e.showToast({message:"领取成功",icon:"none"})})).catch((function(t){wx.j("0VU"),e.getCouponList(),e.showToast({message:"领取失败",icon:"none"})}))},resetChoose:function(){wx.j("ZxS"),"pas"==this.data.showType&&this.choosePassengers()},switchSale:function(t){var e=this;wx.j("ep4");var a=t.currentTarget.dataset.index,o=this.data.saleList;o[a].open=!o[a].open;var i=o[a],s=i.descContentShow?i.descContentShow.includeProducts[0].productSubType:"";("1CQCJSCP305T0221"!==i.packageCode||i.open)&&("free_service_priv_card"!==s||i.open)?this.onUbtTrace("click","book_payFastter_product","填写页极速出票",""):n.Utils.sendClickTrace("booking_x5minset_cancel_click",{comment:"填写页-新人极速出票取消勾选",isNew:this.data.offlineOldUser?"0":"1"}),this.setData({saleList:o},(function(){wx.j("KwQ"),e.countPrice(e.data)}))},checkPackage:function(t,e,n){wx.j("SdP");var o=this.data.packageList,i=o[t].open;this.setData({selectPackage:a({index:t,mutil:e},o[t])}),e||o.forEach((function(t){wx.j("2WN"),t.open=!1})),o[t].open=!i;var s=!1;o.forEach((function(t){wx.j("4DK"),!t.open||"71020"!=t.packageCode&&"71021"!=t.packageCode||(s=!0)})),this.countPrice(a(a({},this.data),{},{hasVirusInsChecked:s}),n)},openButtonRecommendInsurance:function(t,e){wx.j("S5b");var n=this.data.packageList||[],o=this.data.saleList||[],i=this.data.buttonRecommend,s=this.data.buttonRecommendInsurance,c=this.data.buttonRecommendFiveMin,r=this.data.buttonRecommendEasyRefund;if(n&&s&&t&&s.extraMap.packageType===i.extraMap.packageType&&n.some((function(t){if(wx.j("Jv4"),!t.open&&t.packageCode===s.packageCode)return!0}))){for(var u=-1,d=this.data.packageList,l=0;l<d.length;l++){var h=d[l];if(!h.open&&h.packageCode===s.packageCode){u=l;break}}u>=0&&this.checkPackage(u,!1)}t&&o&&c&&c.extraMap.packageType===i.extraMap.packageType&&(o.some((function(t){if(wx.j("yg6"),!t.open&&t.packageCode===c.packageCode)return!0}))&&(o.forEach((function(t){wx.j("rCo"),t.open||t.packageCode!==c.packageCode||(t.open=!0)})),this.setData({saleList:this.data.saleList})));t&&o&&r&&r.extraMap.packageType===i.extraMap.packageType&&(o.some((function(t){if(wx.j("V6p"),!t.open&&t.packageCode===r.packageCode)return!0}))&&(o.forEach((function(t){wx.j("aCy"),t.open||t.packageCode!==r.packageCode||(t.open=!0)})),this.setData({saleList:this.data.saleList})));this.countPrice(a({},this.data),e)},switchSalePackage:function(t){wx.j("ygI"),this.onUbtTrace("click","book_insur_product","填写页保险商品","");var e=t.currentTarget.dataset.index,a=t.currentTarget.dataset.mutil;this.data.packageList;this.checkPackage(e,a)},showPackageExplain:function(t){wx.j("6bA");var e=t.currentTarget.dataset.url;e&&n.BusRouter.navigateTo(e,{title:"产品说明",hideNavbar:1,popup:"close"})},showPolicy:function(t){wx.j("3un"),this.onUbtTrace("click","book_bookAgreement_button","填写页查看预定协议",""),n.BusRouter.navigateTo("web",{url:encodeURIComponent("https://pages.c-ctrip.com/bush5/busbooknotes.html"+(this.data.detail.isOutStationType?"?show=9":"")),title:"预订协议",naviColor:this.data.colorConfig.headerBgColor||""})},onShowAllPackage:function(t){wx.j("X05"),this.setData({showAllPackage:!this.data.showAllPackage})},editPassenger:function(t){wx.j("Nv6");var e=1*t.currentTarget.dataset.index,a=this.data.passList[e],n=this.data.memberPas.find((function(t){if(wx.j("WBy"),a.id==t.PassengerID)return!0}));n&&this.toPassenger(n)},deletePassager:function(t){wx.j("jad"),this.onUbtTrace("click","book_passengerEdit_button","填写页乘客编辑","");var e=1*t.currentTarget.dataset.index;this.setData({delPassId:e}),n.cwx.showModal({title:"提示",content:"确定要删除么",success:function(t){wx.j("CUn"),t.confirm&&this.confirmToDeleteP()}.bind(this)})},confirmToDeleteP:function(){if(wx.j("d1F"),null!=this.data.delPassId){var t=this.data.passList[this.data.delPassId];this.choosePassenger(t.id),this.resetChoosen(),this.setData({delPassId:null})}},cancelSalePackage:function(t){var a=this;wx.j("HSv");var o=t.currentTarget.dataset.id;if(o){var i=this.data,s=i.saleList||[],c=i.xList||[],r=i.packageList||[],u=i.buttonRecommendCoupon3||{},d=i.buttonRecommendInsurance||{},l=i.buttonRecommendFiveMin||{},h=i.reductionCardInfo||{},p=[].concat(e(s),e(r),e(c),[u,d,l,h]),f=null;p.forEach((function(t){wx.j("YXY"),t.packageCode==o&&(t.open=!1,f=t)})),h&&h.packageCode===o&&(i.selectInstantDeductionCard=!1),n.Utils.sendClickTrace("xcx_whtc_booking_cancel_product_click",{productType:f.type,comment:"填写页挽回弹窗实验取消按钮点击上报"}),this.setData(i,(function(){wx.j("9pF"),a.countPrice(i)}))}},countPrice:function(t,o){var i,s;wx.j("4hN");var c=t.detail,r=t.isPromotion,u=!c.isPresale&&!r&&t.rewardChannel,d=t.passList,l=t.servicePrice,h=t.usedCoupon,p=t.buyTicketRule||{},f=t.saleList||[],g=t.xList||[],m=t.packageList||[],w=t.reductionCardInfo||{},x=[],b=this.data.purseInfo.purseAvailableFee||0,v=this.data.purseInfo.purseBalanceFee||0,C=Number(this.data.reductionCardChannel&&this.data.selectInstantDeductionCard&&this.data.reductionCardInfo&&!this.data.reductionCardInfo.checked&&w.showPrice||0),k=this.data.selectInstantDeductionCard&&this.data.reductionCardInfo.discountFee||0,y=[],T=[],P=[];n._.each(d,(function(t){wx.j("Zc0"),"X"==t.passengerType?P.push(t):"C"==t.passengerType?y.push(t):T.push(t)}));var j=c.ticketUnitSalePrice,D=c.childTicketUnitSalePrice||0,S=c.ticketUnitOriginalPrice||c.ticketUnitSalePrice,_=c.childTicketUnitOriginalPrice||D,I=T.length,N=y.length,L=P.length,M=g.filter((function(t){return t.open&&t.packageCode})),U=f.filter((function(t){return t.open})),B=m.filter((function(t){return t.open})),A=[].concat(e(B),e(U)),E=0,R=(lt=this.getOpenedInsurance()).length>0,F=[],O=!1,X=0,z=!1;console.log(F,"priceList1");var G={name:p.isSaleTakeChildTicket||p.isSaleChildTicket>0?"成人票":"票价",price:S,count:I,unit:"张",tag:"车站原价"};if(F.push(G),y.length){G={name:"儿童票",price:_,count:N,unit:"张",tag:"车站原价"};F.push(G)}if(P.length>0){G={name:"免票携童",price:0,count:L,unit:"张"};F.push(G)}x.push("汽车票");var q=!1,H=!1,V={};M.length>0&&(x.push("附加选购产品"),M.forEach((function(t){wx.j("ZYM"),t.noServiceFee&&(O=!0);var e=0!=t.supChild?I+N:I,n=t.payShowPrice,o=1==t.sellType?n*e:e>0?n:0;if(E+=o,"insurance"===t.type&&(q=!0,V=t),n>0&&e>0){var i={name:t.title,price:n,count:1==t.sellType?e:1,unit:(t.sellType,"份"),discount:t.isDiscount?t.discount:0,canCancel:!1,tag:"",id:t.packageCode,giveActivitys:(t.giveActivitys||[]).map((function(t){return wx.j("ewk"),a(a({},t),{},{price:t.showPrice,count:1==t.sellType?e:1,unit:"份"})}))};t.saleCount=1==t.sellType?e:1;var s=t.giveProduct;s&&(t.giveProduct.saleCount=1==s.sellType?e:1,i.hasGive=!!s,i.giveProduct={price:s.showPrice,title:s.title||"赠送产品",count:1==s.sellType?e:1,unit:"份"}),F.push(i)}X+=t.singleCashBackAmount||0}))),console.log(F,"priceList2"),A.length&&A.forEach((function(t){wx.j("6Y6"),t.noServiceFee&&(O=!0);var e=t.descContentShow?t.descContentShow.includeProducts[0].productSubType:"";z="free_service_priv_card"===e&&t.open,t.hasOneFreeServiceFee=z;var n=0!=t.supChild?I+N:I;console.log("salePackage count",JSON.stringify(n));var o=1==t.sellType?t.payPrice*n:n>0?t.payPrice:0;if(E+=o,"insurance"===t.type&&(H=!0),X+=t.singleCashBackAmount||0,n>0){var i={name:t.title,price:t.isX?t.showPrice+t.ticketShowPrice:t.showPrice,count:t.hasOneFreeServiceFee?1:1==t.sellType?n:1,unit:(t.sellType,"份"),discount:t.isDiscount?t.discount:0,canCancel:!t.hasOneFreeServiceFee,tag:t.hasOneFreeServiceFee?"不可取消":"点击取消",id:t.packageCode,hidden:!1,giveActivitys:(t.giveActivitys||[]).map((function(t){return wx.j("7M5"),a(a({},t),{},{price:t.showPrice,count:1==t.sellType?n:1,unit:"份"})}))};t.saleCount=1==t.sellType?n:1;var s=t.giveProduct;s&&(t.giveProduct.saleCount=1==s.sellType?n:1,i.hasGive=!!s,i.giveProduct={price:s.showPrice,title:s.title||"赠送产品",count:1==s.sellType?n:1,unit:"份"}),console.log(i,"priceListitm"),F.push(i)}})),console.log(F,"priceList3");var Y=O?0:l,K=I*(j+Y),J=N*(D+Y),Q=(z?1:0)*Y,W=1*Math.min(b*T.length,v).toFixed(2),Z=u?W:0,$=1*(K+J-Q+E-Z-k+C).toFixed(2),tt=0;h&&($>h.deductionAmount?tt=-1*h.deductionAmount:(this.data.usedCoupon=null,h=null));var et=1*(K+J-Q+tt+E-Z-k+C).toFixed(2),at=1*(I*(S+Y)+N*(_+Y)-Q+tt+E-Z-k+C).toFixed(2),nt=et.toFixed(2),ot=at.toFixed(2);if(l>0){var it=I+N;it-=z?1:0;G={name:c.serviceChargeInfo.title,price:l,count:it,decount:O,unit:"份",tag:O?"":"不可取消"};it>0&&F.push(G)}Y>0&&x.push("服务费"),A.length>0&&0===M.length&&x.push("附加选购产品");var st="订单包含"+x.join("、"),ct=0;if(h){G={name:"优惠券",price:-h.deductionAmount,count:-1,unit:""};F.push(G),ct=h.deductionAmount}var rt=(null===(i=this.data.detail)||void 0===i||null===(s=i.tempFields)||void 0===s?void 0:s.rewardFee)||0,ut=c.isPresale?0:rt+X,dt=1*(T.length*ut).toFixed(2)||0;if(Z>0){G={name:"红包抵扣",price:-W,count:-1,unit:""};F.push(G),ct+=W}if(Q>0&&(ct+=Q),this.data.reductionCardChannel&&this.data.selectInstantDeductionCard&&C>0&&this.data.reductionCardInfo&&!this.data.reductionCardInfo.checked){G={name:this.data.reductionCardInfo.name,price:this.data.reductionCardInfo.showPrice,count:1,decount:"",unit:"份",tag:"点击取消",canCancel:!0,id:this.data.reductionCardInfo.packageCode};F.push(G)}if(k>0&&this.data.selectInstantDeductionCard){G={name:"特惠权益",price:-k,count:-1,unit:""};F.push(G),ct+=k}var lt=this.getOpenedInsurance(),ht=this.data.selectX&&("coupon3"==this.data.selectX.type||"coupon1"==this.data.selectX.type)||!1;q==this.data.insuranceFromXList&&H==this.data.insuranceFromSale||this.noticeChangeInsuranceChange(q,H),console.log(F,"priceList"),this.setData(a(a({},t),{},{realServicePrice:Y,priceList:F,priceListExtra:[],salePackage:A,hasSalePackage:A.length>0,totalPrice:et,originTotalPrice:at,showPresalePrice:!1,realTotalPrice:nt,realOriginTotalPrice:ot,isShowInvoice:d.length&&l,countPurseFee:W,decountFee:ct,hasInsurance:R,openedInsurance:lt,hasCoupon3:ht,childs:y,aldults:T,rewardFee:dt,takeChilds:P,noServiceFee:O,priceComposeDesc:st,insuranceFromXList:q,insuranceFromSale:H,freeServicePrice:Q,selectXlist:V}),(function(){wx.j("ryb"),o&&o(et)}))},serviceFeeTip:function(){wx.j("IND"),this.showMsg("服务费包含支付手续费，短信费，技术接入费；如产生退票，服务费不退。")},hideInsDesc:function(){wx.j("KxQ"),this.setData({showInsDesc:!1}),this.hideMask()},showDetailInfo:function(){wx.j("Rbw"),this.setData({showBusInfoDetail:!0})},dissMissBusInfoDetail:function(){wx.j("lkq"),this.setData({showBusInfoDetail:!1})},showCouponExplain:function(){},onShowCouponList:function(){wx.j("3Fs"),this.onUbtTrace("click","book_coupon_button","填写页券使用","");var t=this.updateCouponList(this.data.couponList).couponList;n.BusShared.save("couponList",t),n.BusShared.save("usedCoupon",this.data.usedCoupon),n.BusRouter.navigateTo("coupon",{couponList:"couponList",usedCoupon:"usedCoupon"})},onPressInsuranceDesc:function(t){wx.j("974");var e=this.getOpenedInsurance();if(e.length>0){var a=(t.currentTarget.dataset||{}).key;if(a){var o=(0,s.default)(e[0],"bus")[a];o&&n.BusRouter.navigateTo("web",{url:encodeURIComponent(o.url),title:"产品说明",naviColor:this.data.colorConfig.headerBgColor||""}),"insuranceNotice"===a&&n.Utils.sendClickTrace("booking_InsuInstruction__click",{commnet:"填写页-投保须知曝光"})}}},updateCouponList:function(t){wx.j("hTU");for(var e=[],a=this.data.totalPrice||0,n=this.data.servicePrice||0,o=this.data.packageList||[],i=0;i<o.length;i++){var s=o[i];if(s.open){s;break}}var c=(new Date).getTime(),r=null,u=0,d=0,l=this.data.usedCoupon;return l&&(d=1*l.deductionAmount),t.forEach((function(t){wx.j("iF5");var o=1*new Date(t.couponStartDate.replace(/\-/g,"/")).getTime(),i=1*new Date(t.couponEndDate.replace(/\-/g,"/")).getTime();t._aviable=o<=c&&c<=i,t._canuse=!0,t.alartMessage=[],(a+d<t.limitPrice||a+d<t.deductionAmount)&&(t._canuse=!1,t.alartMessage.push("订单金额不满足")),n<t.limitServiceFee&&(t._canuse=!1,t.alartMessage.push("仅服务费路线可用")),t._ishowMsg=!1;var s=t.deductionAmount;t._canuse&&t._aviable&&s>u&&(r=t,u=s),e.push(t)})),{couponList:e,maxCoupon:r}},getCouponList:function(){var t=this;wx.j("dTc");var e=this,a=this.data.detail,o=a.fromCity,i=a.toCity,s=a.fromStation,c=a.toStation;return n.Pservice.filteredCouponQuery({city:{fromName:o,toName:i},station:{fromName:s,toName:c},lever:0}).then((function(a){wx.j("H1t");var n=a.data.availableCoupons||[],o=a.data.unavailableCoupons||[];o.length>0&&o.forEach((function(t){wx.j("Uut"),t._unavailable=!0}));var i=n.concat(o),s=e.updateCouponList(i),c=s.couponList,r=s.maxCoupon,u=null;t.data.isSupportNewUser&&t.data.bShow&&t.data.isNewCustomer||(u=r),e.setData({couponList:c,maxCoupon:r,usedCoupon:u},(function(){wx.j("LMv"),e.countPrice(e.data)}))})).catch((function(t){wx.j("V4N"),e.setData({couponList:[],usedCoupon:null}),e.countPrice(e.data)}))},addNewPas:function(t){var e=this;wx.j("ecr"),console.log("e",t),this.onUbtTrace("click","book_passengerAddInputfresh_button","填写页新增乘客弹窗-增加全新乘客","");var a=t.detail.showOcr;if(a){var o={takeChild:0,isChild:0,PassengerID:0,cname:"",idcard:{type:1,text:"身份证",CardNo:"",no:""},idcards:[],birth:"1990-10-10"};n.cwx.component.ocr({bizType:"BUS",title:"证件识别"},(function(t){wx.j("zSL"),console.log("ocr result",t),t&&t.idCardNo?(o.idcard.no=t.idCardNo.toUpperCase(),o.idcard.CardNo=t.idCardNo.toUpperCase(),o.cname=t.name,o.fromScan=!0,e.showToast({icon:"none",message:"识别成功, 请确认信息后保存"}),e.toPassenger(o,!1)):e.showToast({icon:"none",message:"未识别到证件请重试"})}))}else this.toPassenger(void 0,a)},getOpenedEasyRefund:function(){var t=this;wx.j("AdG");var e=[];return(this.data.saleList||[]).forEach((function(a){var n;wx.j("Fla"),a&&a.open&&a.packageCode===(null===(n=t.data.buttonRecommendEasyRefund)||void 0===n?void 0:n.packageCode)&&e.push(a)})),e},getOpenedSale:function(){var t=this;wx.j("3et");var e=[];return(this.data.saleList||[]).forEach((function(a){var n;wx.j("LcH"),a&&a.open&&a.packageCode===(null===(n=t.data.buttonRecommendFiveMin)||void 0===n?void 0:n.packageCode)&&e.push(a)})),e},getOpenedInsurance:function(){wx.j("5vv");var t=[],e=this.data.packageList,a=this.data.xList||[];return e.forEach((function(e){wx.j("WkN"),e.open&&"404"!=e.packageCode&&(e.type||"").toLowerCase().indexOf("insurance")>=0&&t.push(e)})),a.forEach((function(e){wx.j("yjg"),e.open&&(e.type||"").toLowerCase().indexOf("insurance")>=0&&t.push(e)})),t},checkInput:function(){if(wx.j("8hR"),!this.data.passList.length)return this.showMsg("请至少选择一名乘客"),!1;if(!(this.data.aldults||[]).length)return this.showMsg("请至少添加一名成人"),!1;var t=this.data.ticketPicker;if(!t||!t.name)return this.showMsg("取票人不能为空"),!1;var e=d.phone;if(!e||!e.length)return this.showMsg("手机号不能为空"),!1;if(/^[0-9]{11}$/.test(e))return n.cwx.setStorage({key:"BUS_PHONE_NUMBER",data:e}),!0;this.showMsg("请填写正确的手机号")},checkParentAge:function(t){return wx.j("pPg"),1*(new Date).format("yyyyMMdd")-t.slice(6,14)>18e4},checkParent:function(){wx.j("le0");var t=d.parentName||"",e=d.parentIdNumber||"";return function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";wx.j("1PR");var o=/[a-zA-Z0-9^.$()¦*+?]/;if(o.test(a))return 2;var i=/^[\u4e00-\u9fa5]+[\u4e00-\u9fa5]{1,14}$/;return(a=a.replace(/[^\u4e00-\u9fa5]/gi,""))?i.test(a)?(n.cwx.setStorage({key:"BUS_PARENT_NAME",data:t}),n.cwx.setStorage({key:"BUS_PARENT_NUMBER",data:e}),0):2:1}(t)>0?(this.showMsg("请输入正确中文名"),!1):r.isIdCard(e)?!!this.checkParentAge(e)||(this.showMsg("请填写父/母最新一代身份证号码"),!1):(this.showMsg("请输入正确身份证号"),!1)},canBuyInsurance:function(){wx.j("0Si");var t=this.data.passList,e=0,a=!1,n=!1,o="";if(t.length>0){for(var i=0;i<t.length;i++){var s=t[i];if(1!=c.cardTypesName[s.cardName]){e=1,o='<b style="color:#999999;font-size:12px;">乘客 '.concat(s.name," 证件格式不支持投保，请填写最新一代身份证号码</b>");break}if(18!=s.cardNum.length){e=1,o='<b style="color:#999999;font-size:12px;">乘客 '.concat(s.name," 证件格式不支持投保，请填写最新一代身份证号码</b>");break}var r=1*(new Date).format("yyyyMMdd");r-(s.birthDay||r+"").replace(/-/g,"")>18e4?a=!0:n=!0}0==e&&!a&&n&&(e=2,o='<b style="color:#999999;">目前保险不支持未成年人投保，请补充 父/母身份证信息 投保</b>')}return{checked:e,errMsg:o}},checkCanBuyInsurance:function(){wx.j("E2A");var t=this.getOpenedInsurance();if(t.length>0){var e=this.canBuyInsurance();return{checked:e.checked,errMsg:e.errMsg,openedInsurance:t}}return{checked:0,errMsg:"",openedInsurance:t}},doSubmit:function(t){var e=this;if(wx.j("SbZ"),this.data.isSelectChild&&!this.data.isAgreeChild)return this.onChildTrace("payClick"),void this.onMove();if(this.onChildTrace("optionPayClick"),this.setData({moveAnim:{}}),this.checkInput()){var a=t.currentTarget.dataset.method||"";if("afterpay"===a?this.onUbtTrace("click","book_creditPay_icon","填写页信用付按钮",""):this.onUbtTrace("click","book_pay_icon","填写页“去支付”按钮",""),0===this.canBuyInsurance().checked)if(0==this.getOpenedInsurance().length&&"afterpay"!=a&&!this.data.hasCancelInsurance&&this.data.buttonRecommendInsurance){this.data.buttonRecommendInsurance;return this.setData({showInsuranceModal:!0,buttonRecommend:this.data.buttonRecommendInsurance}),n.Utils.sendExposeTrace("booking_InsuInstruction_show",{commnet:"填写页-投保须知曝光"}),void this.onUbtTrace("exposure","book_insur_pop","填写页点击去支付按钮后的意外险弹窗展现","")}if(this.data.buttonRecommendFiveMin)if(0==this.getOpenedSale().length&&"afterpay"!=a)return void this.setData({showInsuranceModal:!0,buttonRecommend:this.data.buttonRecommendFiveMin});if(this.data.buttonRecommendEasyRefund)if(0==this.getOpenedEasyRefund().length&&"afterpay"!=a)return void this.setData({showInsuranceModal:!0,buttonRecommend:this.data.buttonRecommendEasyRefund});this.openButtonRecommendInsurance(!1,(function(){wx.j("N3Y"),e.doSubmitAfterbuttonRecommend(a)}))}},noticeChangeInsuranceChange:function(t,e){wx.j("QyR"),(e||t)&&n.Utils.sendExposeTrace("booking_InsuInstruction_show",{commnet:"填写页-投保须知曝光"})},doSubmitAfterbuttonRecommend:function(t){var e=this;wx.j("1zG");var a=this.checkCanBuyInsurance(),n=a.checked,o=a.errMsg,i=a.openedInsurance;if(n>0){var s={richTextMessage:o,title:"温馨提示",color:"#666666",buttons:[{buttonTitle:"取消保险",buttonColor:"#ffffff",buttonTextColor:"#888888",action:function(){wx.j("Ln7"),i.forEach((function(t){wx.j("uAp"),t.open=!1})),e.data.selectX&&e.data.selectX.type&&(e.data.selectX.type||"").toLowerCase().indexOf("insurance")>=0&&(e.data.selectX={}),e.setData(e.data),e.countPrice(e.data,(function(){wx.j("f4h"),e.nextStep(t)}))}},{buttonTitle:"重新填写",buttonColor:"#FF9A14",buttonTextColor:"#ffffff",action:function(){}}]};return 2==n&&(s.inputs=[{title:"父/母姓名:",value:d.parentName||"",placeholder:"请输入姓名",id:"parentName",cursorSpacing:"80",action:this.bindInputChange},{title:"身份证:",value:d.parentIdNumber||"",placeholder:"请输入证件号码",type:"idcard",id:"parentIdNumber",cursorSpacing:"80",maxLength:18,action:this.bindInputChange}],s.buttons=[{buttonTitle:"取消保险",buttonColor:"#ffffff",buttonTextColor:"#cbcbcb",action:function(){wx.j("Ai2"),i.forEach((function(t){wx.j("nNj"),t.open=!1})),e.data.selectX&&e.data.selectX.type&&(e.data.selectX.type||"").toLowerCase().indexOf("insurance")>=0&&(e.data.selectX={}),e.setData(e.data),e.countPrice(e.data,(function(){wx.j("Alm"),e.nextStep(t)}))}},{buttonTitle:"获得保障",buttonColor:"#FF9A14",buttonTextColor:"#ffffff",actionBeforeHidden:!0,action:function(){wx.j("jVF");var a=e.checkParent();return a&&setTimeout((function(){wx.j("lll"),e.nextStep(t)}),0),a}}]),void setTimeout((function(){wx.j("Aqc"),e.showCustomModal(s)}),200)}this.nextStep(t)},inLoading:!1,buildOrderParam:function(t){wx.j("dx0");var a="afterpay"===t,o=this.data.detail,i=this.data.isPromotion,s=this.data.passList,c=this.data.xList,r=this.data.salePackage||[],u=this.data.usedCoupon||{},l=this.data.reductionCardChannel||{},h=this.data.reductionCardInfo||{},p=s.filter((function(t){return"X"===t.passengerType})).length,f=n.cwx.util.systemInfo||{},g=n.Utils.getUtmSource(),m=this.data.ticketPicker,w=o.isPresale,x=null,b={date:o.fromDate,time:o.fromTime};w&&(x=this.getAlternativeTime(b));var v={},C=s.map((function(t){wx.j("jcp");var e,a=!1;switch(n._.isEmpty(m)||t.isChild||t.isTakeChild||(a=!0,v=t),"X"===t.passengerType?"TC":t.passengerType||"A"){case"X":case"TC":e=3;break;case"C":case"c":e=2;break;case"A":e=1;break;default:e=1}return{name:t.name,lastName:t.eNLastName,firstName:t.eNFirstName,passengerType:e,birth:t.birthDay,nationality:t.nationality,idCard:[{idType:t.idType,idNum:t.cardNum,cardCount:null,visaDate:t.cardTimelimit,effectiveDate:null,chinaEntry:null,taiwanEntry:null}],stayDays:null,address:null,mobile:t.mobile,fetcher:a,policyHolder:d.parentName?{name:d.parentName||"",idNum:d.parentIdNumber||"",idType:"1"}:null}})),k=[];e(c).map((function(t){wx.j("vLf"),t.isX=!0,t.open&&(k.push(t),t.giveProduct&&t.giveProduct.id&&k.push(t.giveProduct))})),this.data.selectInstantDeductionCard&&this.data.reductionCardInfo&&!this.data.reductionCardInfo.checked&&l&&k.push({packageCode:h.packageCode,saleCount:1,channelId:""+(l.channelId||"0"),page:2});var y=[];this.data.reductionCardInfo&&this.data.reductionCardInfo.checked&&this.data.selectInstantDeductionCard&&y.push(this.data.reductionCardInfo.cardType);var T=(k=k.concat(r)).map((function(t){return wx.j("lTs"),{packageCode:t.packageCode,buyNumber:t.saleCount,channelId:""+(t.channelId||"0"),page:"x"===t.xPosition?1:"list"===t.xPosition?5:2}}));return c.forEach((function(t){wx.j("LGn"),t.open&&t})),{productLine:1,fromCity:o.fromCity,toCity:o.toCity,fromStation:o.fromStation,toStation:o.toStation,fromDate:this.options.date||this.options.fromDate,fromTime:o.fromTime,website:o.website,lineCode:o.symbol,number:o.busNumber,fetcher:{name:v.name||m.name||"",lastName:v.eNLastName||m.eNLastName||"",firstName:v.eNFirstName||m.eNFirstName||"",idNum:v.cardNum||m.cardNum||"",idType:v.cardType||m.cardType||"",contactMobile:d.phone||v.mobile||"",contactAreaCode:v.countryCode||m.countryCode||"",contactEmail:v.contactEmail||m.contactEmail||""},passengers:C,ticketCnt:C.length,childticketCnt:p,couponCode:n._.isEmpty(u)?"":u.couponCode,useRedPackage:!o.isPresale&&!i&&(this.data.rewardChannel||!1),alternative:x,appendProductList:T,usedCardTypeList:y,busParams:{payMethod:a?1:2,channelId:"1",activityId:"0"},union:{awakeUnion:JSON.stringify(this.unionData||{}),clientType:f.platform+n.BusConfig.suffix,clientVersion:n.BusConfig.client_version||f.version,clientId:n.cwx.clientID,utmSource:g,vid:n.__global.vid||"",allianceId:""+((this.unionData||{}).allianceid||""),sid:""+((this.unionData||{}).sid||""),ouid:""+((this.unionData||{}).ouid||""),sourceId:""+((this.unionData||{}).sourceid||""),scanId:this.data.scanId},memberBenefitCheckRealName:!0}},nextStep:function(t){var e=this;if(wx.j("V6e"),!this.inLoading){this.inLoading=!0,setTimeout((function(){wx.j("NMI"),e.inLoading=!1}),5e3);var a=function(){wx.j("slg"),e.addOrder(t)},n="afterpay"===t,o=this.data.detail,i=this.data.totalPrice,s=this.data.originTotalPrice,c=this.data.supportAfterPay;if(o.isPresale&&!n&&i!=s&&c){var r={richTextTitle:'<b style="font-size:18px;color:#000000;font-weight:700;">普通支付</b>',richTextMessage:'<b style="font-size:12px;color:#999999;">目前票价¥'.concat(s,"，车站开售时可能涨价，请先支付¥").concat(i,"，若有差价，出票后退还</b>"),color:"#666666",buttons:[{buttonTitle:"容我想想",buttonColor:"#ffffff",buttonTextColor:"#888888",action:function(){}},{buttonTitle:"去支付",buttonColor:"#FF9913",buttonTextColor:"#ffffff",action:function(){wx.j("Scn"),a()}}]};this.showCustomModal(r)}else a()}},toPay:function(t){var e=this;if(wx.j("35y"),!this.inLoading){this.inLoading=!0,setTimeout((function(){wx.j("weY"),e.inLoading=!1}),5e3);var a=this.data.payMethod;this.addOrder(a)}},addOrder:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"normal";wx.j("K4b");var a=this.buildOrderParam(e);this.showLoading("正在下单..."),n.orderUtils.addOrder(a).then((function(n){wx.j("gSi"),n.orderNumber?(t.sendOrderTrace(n.orderNumber),t.orderNumber=n.orderNumber,u.usingPayComponents?t.hideToastAction(!1):t.orderPay(n,e)):(t.inLoading=!1,t.showMsg(n.message||"提交订单失败，请重试",(function(){})),t.ubtTrace(100985,n||{errorMsg:"未知错误"})),t.traceAddOrder(a,n),t.inLoading=!1,t.hideLoading()}))},orderPay:function(t,e){var a=this;wx.j("LdH");var o=this.data.detail.ticketUnitOriginalPrice;this.orderNumber=t.orderNumber,this.pageCallback=function(){wx.j("3ho"),this.hideLoading()}.bind(this),n.orderUtils.pay(t).then((function(t){wx.j("rDl"),a.showToast("支付成功",(function(){wx.j("FKG"),a.hideToastAction(!0,o,e)}))})).catch((function(t){wx.j("tOt"),a.showToast({message:0==t.type?"支付取消":"支付失败",icon:"warn"},(function(){})),a.setData({isNewCustomer:!1},(function(){wx.j("Cdd"),a.getCouponList(),a.getPurseBalanceFee(a.data).then((function(t){wx.j("1GX"),a.setData(t,(function(){wx.j("YBo"),a.countPrice(a.data)}))}))}))}))},showPriDesc:function(t){wx.j("5UT");var e=t.currentTarget.dataset.item.desc.split("|"),a="";e.forEach((function(t){wx.j("WC8"),a+='<p style="text-align:left">'.concat(t,"</p>")}));var n={richTextMessage:"<div>".concat(a,"</div>"),title:"温馨提示",color:"#666666",buttons:[{buttonTitle:"知道了",buttonColor:"#ffffff",buttonTextColor:"#888888",action:function(){}}]};this.showCustomModal(n)},traceAddOrder:function(t,e){wx.j("LGZ"),this.ubtTrace(102687,{params:JSON.stringify(t),orderNumber:e.orderNumber})},hideToastAction:function(t,e,a){var o=this;wx.j("EYA"),setTimeout((function(){if(wx.j("TAs"),o.orderNumber){var i={oid:o.orderNumber,showCoupon:1,fromPage:t?"booking":"",ticketUnitOriginalPrice:e,payType:a};n.BusRouter.redirectTo("orderdetail",i,!0,5)}}),1e3)},sendUnionTrace:function(t){wx.j("aXM"),n.cwx.mkt.sendUnionTrace(this,t,"BUS")},sendOrderTrace:function(t){wx.j("Roe");var e={};this.data.xList.forEach((function(t){wx.j("CBn"),t.open&&(e=t)}));var a=n.cwx.ABTestingManager.valueForKeySync("220117_BUS_XCXX1")||"";n.Utils.sendClickTrace("xcx_booking_pay_button_click",{orderNumber:t,abVersion:a,channelName:e.channelName||""}),n.Utils.sendClickTrace("xcx_whtc_booking_pay_button_click",{commnet:"填写页挽回弹窗实验去支付按钮点击上报"})},onUbtTrace:function(t,e,a,n){var o=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"";wx.j("IqI");var i="click"===t?"bus_ctrip_wxxcx_allpage_click":"bus_ctrip_wxxcx_allpage_show",s="click"===t?"200534":"200558",c="click"===t?"汽车票小程序点击全埋点":"汽车票小程序曝光全埋点",r={keyid:s,key_des:c,pageId:this.pageId,type:"ctripwxxcx",typeSnd:e,utmSource:this.data.utmSource||"",comment:a,abVersion:o};n&&(r.content=n),this.ubtTrace(i,r)},bindClickPhoneInpunt:function(){wx.j("fC2"),this.onUbtTrace("click","book_mobilePhone_button","填写页联系手机修改栏","")},onAgreeChild:function(){wx.j("lb8"),this.data.isAgreeChild?this.onChildTrace("cancelCheck"):this.onChildTrace("check"),this.setData({isAgreeChild:!this.data.isAgreeChild})},onChildTrace:function(t){wx.j("GkG");var e={payClick:{text:"保险合规_填写页_未勾选协议下支付",typeSnd:"ctrip_bus_book_pay_click"},optionPayClick:{text:"保险合规_填写页_勾选协议下支付",typeSnd:"ctrip_bus_book_option_pay_click"},check:{text:"保险合规_填写页_选中协议",typeSnd:"ctrip_bus_book_childrenclause_check_click"},cancelCheck:{text:"保险合规_填写页_取消协议",typeSnd:"ctrip_bus_book_childrenclause_check_cancel_click"}};this.ubtTrace("ctrip_allline_book_click",{keyid:"203574",key_des:e[t].text,pageId:this.pageId,type:6,typeSnd:e[t].typeSnd,scanId:"",utmSource:this.data.utmSource,comment:e[t].text})},onMove:function(){var t=this;wx.j("HW1"),this.setData({bookAnchor:"pagesBottom"}),setTimeout((function(){wx.j("RiG");var e=wx.createAnimation({duration:100});e.translateX(5).step(),e.translateX(-5).step(),e.translateX(5).step(),e.translateX(-5).step(),t.setData({moveAnim:e.export(),bookAnchor:""},(function(){wx.j("UdF"),t.setData({moveAnim:{}})}))}),500)},getNewGuestActivity:function(t){var e=this;wx.j("Dgt");var a=this.data.detail.ticketUnitSalePrice;n.Pservice.getNewGuestActivity({type:t,price:"".concat(a)}).then((function(t){if(wx.j("F4s"),t.data&&t.data.giftPackageDesc&&t.data.giftPackageDesc.length>0){n.Utils.sendExposeTrace("booking_newerBanner_show",{comment:"填写页-新人活动banner曝光",isNew:e.data.offlineOldUser?"0":"1"});var a=t.data.giftPackageDesc;e.setData({fromBook:!0,isShowNewUseBanner:!0,newUseBannerDesc:a})}})).catch((function(t){wx.j("3t5"),console.log(t)}))},getServiceFeeExplain:function(){wx.j("gLh");var t=((this.data.detail||{}).tempFields||{}).webiste;return n.Pservice.getServiceFeeExplain(t).then((function(t){return wx.j("KIb"),t.data})).catch((function(t){return wx.j("Fzu"),console.log("error"),{}}))},onShowServiceFeeDesc:function(t){var e=this;wx.j("zKE"),this.getServiceFeeExplain().then((function(t){wx.j("ZI0"),e.setData({serviceFeeExplainData:t,showServiceFeeDesc:!0})}))},hideServiceFeeDesc:function(t){wx.j("ZQx"),this.setData({showServiceFeeDesc:!1})},formatData:function(t){if(wx.j("3mj"),!t)return[];var e=Object.keys(t),a=[];return e.forEach((function(e){if(wx.j("z4T"),"easyRefund"!==e){var n={};n._title=e,n._list=t[e],a.push(n)}})),a},onClickExplainShowMap:function(t){wx.j("9Ko"),t.currentTarget.dataset.station&&this.showMap()},getAlternativeTime:function(t){wx.j("qge");var e=t.date,a=t.time;if(/^([0-1]{1}\d|2[0-3]):([0-5]\d)$/g.test(a)){var n="",o="",i=a.split(":"),s=i[0],c=i[1];return s>0&&s<23?(n=1*s-1<10?"0".concat(1*s-1):1*s-1,o=1*s+1<10?"0".concat(1*s+1):1*s+1):"23"===s?(n=22,o="00"):0===s&&(n=23,o="01"),{alternativeTimes:[{start:"".concat(e," ").concat(n,":").concat(c),end:"".concat(e," ").concat(o,":").concat(c)}]}}return null},getGuestActivity:function(){wx.j("gH7"),this.data.offlineOldUser?this.getOldGuestActivity(3):this.getNewGuestActivity(3)},getOldGuestActivity:function(t){var e=this;wx.j("lVq");var a=this.data.detail.ticketUnitSalePrice;n.Pservice.getOldGuestActivity({type:t,price:"".concat(a)}).then((function(t){if(wx.j("4Gz"),t.data&&t.data.giftPackageDesc&&t.data.giftPackageDesc.length>0){n.Utils.sendExposeTrace("booking_newerBanner_show",{comment:"填写页-新人活动banner曝光",isNew:e.data.offlineOldUser?"0":"1"});var a=t.data.giftPackageDesc;e.setData({fromBook:!0,isShowOldUseBanner:!0,oldUseBannerDesc:a})}}))},onCancelInsuranceModal:function(){wx.j("pvG"),this.setData({showInsuranceModal:!1})},onActionInsuranceModal:function(t){var e=this;wx.j("10E");var a=t.currentTarget.dataset,n=a.action,o=a.method;this.data.buttonRecommendInsurance&&("false"==n?this.onUbtTrace("click","book_insurPopCancel_button","填写页意外险弹窗-否",""):this.onUbtTrace("click","book_insurPopSelect_button","填写页意外险弹窗-是","")),this.setData({showInsuranceModal:!1}),this.openButtonRecommendInsurance(n,(function(){wx.j("AQc"),e.doSubmitAfterbuttonRecommend(o)}))},onGoExtraUrl:function(t){wx.j("xlB");var e=t.currentTarget.dataset.url;e&&(n.Utils.sendClickTrace("booking_InsuInstruction_click",{commnet:"填写页-投保须知曝光"}),n.BusRouter.navigateTo("web",{url:encodeURIComponent(e),title:"产品说明",naviColor:this.data.colorConfig.headerBgColor||""}))},onClickInstantDeductionModal:function(t){var e=this;wx.j("8CS"),console.log(this.data.showInstantDeductionModal,"this.data.showInstantDeductionModal"),this.setData({showInstantDeductionModal:!this.data.showInstantDeductionModal},(function(){wx.j("uXW"),e.data.showInstantDeductionModal&&n.Utils.sendExposeTrace("booking_pop_ljk_channel_show",{comment:"填写页立减卡通道弹窗曝光上报"})}))},onClickInstantDeductionRule:function(t){wx.j("Yk7"),this.setData({showInstantDeductionRule:!this.data.showInstantDeductionRule}),n.Utils.sendClickTrace("booking_pop_ljk_detail_click",{comment:"填写页立减卡通道弹窗详细规则点击上报"})},onClickInstantDeductionBtn:function(t){var e=this;wx.j("Xre");var a=!this.data.selectInstantDeductionCard,o=this.data.reductionCardInfo||{};o.open=!this.data.showInstantDeductionModal,this.data.showInstantDeductionModal||this.data.selectInstantDeductionCard||this.setData({showInstantDeductionModal:!this.data.showInstantDeductionModal},(function(){wx.j("fxw"),e.data.showInstantDeductionModal&&n.Utils.sendExposeTrace("booking_pop_ljk_channel_show",{comment:"填写页立减卡通道弹窗曝光上报"})})),a?n.Utils.sendClickTrace("booking_ljk_purchase_click",{comment:"填写页立减卡购买点击上报"}):this.data.reductionCardInfo&&this.data.reductionCardInfo.checked?n.Utils.sendClickTrace("booking_ljk_cancel_default_choose_click",{comment:"填写页取消默认勾选立减卡点击上报"}):n.Utils.sendClickTrace("booking_ljk_cancel_purchase_click",{comment:"填写页立减卡取消购买点击上报"}),this.setData({selectInstantDeductionCard:!this.data.selectInstantDeductionCard,reductionCardInfo:o},(function(){wx.j("5uq"),e.countPrice(e.data)}))}});
},{isPage:true,isComponent:true,currentFile:'pages/bus/book/book.js'});require("pages/bus/book/book.js");$gwx13_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_1 || [];
function gz$gwx13_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_1=true;
var x=['./pages/bus/book/x.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_1";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/book/x.wxml'] = [$gwx13_XC_1, './pages/bus/book/x.wxml'];else __wxAppCode__['pages/bus/book/x.wxml'] = $gwx13_XC_1( './pages/bus/book/x.wxml' );
	;__wxRoute = "pages/bus/book/x";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/book/x.js";define("pages/bus/book/x.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";
},{isPage:true,isComponent:true,currentFile:'pages/bus/book/x.js'});require("pages/bus/book/x.js");$gwx13_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_2 || [];
function gz$gwx13_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'navbarData']])
Z([3,'passenger-container'])
Z([[7],[3,'isNew']])
Z([[7],[3,'ticketTypeList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'display']])
Z([3,'selectPassengerType'])
Z([a,[3,'item '],[[2,'?:'],[[2,'=='],[[7],[3,'selectedIndex']],[[7],[3,'index']]],[1,'selected'],[1,'']]])
Z([[7],[3,'index']])
Z([[2,'?:'],[[2,'=='],[[7],[3,'selectedIndex']],[[7],[3,'index']]],[[2,'+'],[1,'border-color:'],[[6],[[7],[3,'colorConfig']],[3,'mainColor']]],[1,'']])
Z([[2,'=='],[[7],[3,'selectedIndex']],[[7],[3,'index']]])
Z([3,'train-list'])
Z([[2,'!='],[[6],[[6],[[7],[3,'pas']],[3,'idcard']],[3,'type']],[1,2]])
Z([[2,'=='],[[6],[[6],[[7],[3,'pas']],[3,'idcard']],[3,'type']],[1,2]])
Z(z[13])
Z([[2,'!='],[[6],[[6],[[7],[3,'pas']],[3,'idcard']],[3,'type']],[1,1]])
Z([[6],[[7],[3,'pas']],[3,'fromScan']])
Z([3,'hideNameTips'])
Z([a,[3,'tip-txt '],[[2,'?:'],[[7],[3,'showType']],[1,'active'],[1,'']]])
Z([3,'wrapper'])
Z([[2,'=='],[[7],[3,'showType']],[1,'name']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'showType']],[1,'child']],[[7],[3,'childTips']]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_2=true;
var x=['./pages/bus/passenger/passenger.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_2_1()
var t3F=_n('nav-bar')
_rz(z,t3F,'navbarData',0,e,s,gg)
_(r,t3F)
var e4F=_n('view')
var b5F=_n('view')
_rz(z,b5F,'class',1,e,s,gg)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,2,e,s,gg)){o6F.wxVkey=1
}
var x7F=_v()
_(b5F,x7F)
var o8F=function(c0F,f9F,hAG,gg){
var cCG=_v()
_(hAG,cCG)
if(_oz(z,5,c0F,f9F,gg)){cCG.wxVkey=1
var oDG=_mz(z,'view',['bind:tap',6,'class',1,'data-index',2,'style',3],[],c0F,f9F,gg)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,10,c0F,f9F,gg)){lEG.wxVkey=1
}
lEG.wxXCkey=1
_(cCG,oDG)
}
cCG.wxXCkey=1
return hAG
}
x7F.wxXCkey=2
_2z(z,3,o8F,e,s,gg,x7F,'item','index','')
var aFG=_n('view')
_rz(z,aFG,'class',11,e,s,gg)
var tGG=_v()
_(aFG,tGG)
if(_oz(z,12,e,s,gg)){tGG.wxVkey=1
}
var eHG=_v()
_(aFG,eHG)
if(_oz(z,13,e,s,gg)){eHG.wxVkey=1
}
var bIG=_v()
_(aFG,bIG)
if(_oz(z,14,e,s,gg)){bIG.wxVkey=1
}
var oJG=_v()
_(aFG,oJG)
if(_oz(z,15,e,s,gg)){oJG.wxVkey=1
}
var xKG=_v()
_(aFG,xKG)
if(_oz(z,16,e,s,gg)){xKG.wxVkey=1
}
tGG.wxXCkey=1
eHG.wxXCkey=1
bIG.wxXCkey=1
oJG.wxXCkey=1
xKG.wxXCkey=1
_(b5F,aFG)
o6F.wxXCkey=1
_(e4F,b5F)
var oLG=_mz(z,'view',['bindtap',17,'class',1],[],e,s,gg)
var fMG=_n('view')
_rz(z,fMG,'class',19,e,s,gg)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,20,e,s,gg)){cNG.wxVkey=1
}
var hOG=_v()
_(fMG,hOG)
if(_oz(z,21,e,s,gg)){hOG.wxVkey=1
}
cNG.wxXCkey=1
hOG.wxXCkey=1
_(oLG,fMG)
_(e4F,oLG)
_(r,e4F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_2";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/passenger/passenger.wxml'] = [$gwx13_XC_2, './pages/bus/passenger/passenger.wxml'];else __wxAppCode__['pages/bus/passenger/passenger.wxml'] = $gwx13_XC_2( './pages/bus/passenger/passenger.wxml' );
	;__wxRoute = "pages/bus/passenger/passenger";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/passenger/passenger.js";define("pages/bus/passenger/passenger.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../index.js"),e=a(require("../common/template/passengerModel.js")),i=e.default.PassengerUtil,s={"身份证":1,"护照":2,"回乡证":7,"台胞证":8,"军官证":4},d={1:"姓名不能为空",2:"请填写正确的中文姓名",3:"证件号码不能为空",4:"请输入正确的证件号码",5:"出生满30天且小于16周岁才可以购买儿童票。请填写正确的身份证号",6:"小于6周岁才可以购买携童票。请填写正确的身份证号",7:"请输入正确的FIRST NAME",8:"请输入正确的LAST NAME",9:"FIRST NAME不能为空",10:"LAST NAME不能为空"};function r(a){var t;switch(wx.j("WoG"),function(a){wx.j("1r3");var t="";if(null===a)t="null";else if(void 0===a)t="undefined";else{var e=Object.prototype.toString.call(a),i=e.match(/^\[object (\w+?)\]$/);t=i?i[1].toLowerCase():e}return t}(a)){case"array":t=a.map(r);break;case"object":for(var e in t={},a)a.hasOwnProperty(e)&&(t[e]=r(a[e]));break;case"date":t=new Date(+a);break;default:t=a}return t}var n={takeChild:0,isChild:0,PassengerID:0,cname:"",idcard:{type:1,text:"身份证",CardNo:"",no:""},idcards:[],birth:"1990-10-10"},c={customStyle:"custom",data:{childTicketTips:["1. 身高1.2米-1.5米的儿童，可购买儿童票","2. 身高1.5米以上的儿童，需购买全价票","3. 儿童不能独自乘车，须成人陪同","4. 请根据儿童实际身高购票，检票乘车时会测量身高，若因身身高不符无法进站，我司不承担责任"],takeChildTicketTips:["1. 根据规定，1.2米以下儿童乘车可购买携同票 (不提供座位)，身高1.2米至1.5米的儿童可购买半价儿童票，身高超过1.5米的儿童必须购买全票。","2. 请根据儿童实际身高购票，检票时会有相应的检查限制，不符合规定条件的，车站有权要求用户补购差价，我司不承担因儿童身高与所购车票不符而无法进展的责任。","3.一张全票限购一张儿童票，每位成人旅客携带免费儿童超过一人或要求提供座位的，请按规定购买儿童半价票或者全票。","4.实行携童票主要是控制超载的儿童人数，以免发生意外；如您有携带免票儿童出行计划时，请在网上购票过程中申报，我司不承担您不事前申报所造成的的所携带儿童不能同行的责任。","5.如所购班次免票儿童计划（班车核定载客人数的10%）已用完，请改乘其他班次或购买儿童票。"],pas:{},showType:"",selectedIndex:0,ticketTypeList:[{display:!0,title:"成人票",ticketPrice:0,desc:"有座，成人或身高1.5米以上儿童应购买"},{display:!1,title:"儿童票",ticketPrice:0,desc:"有座，限身高1.5米以下儿童购买"},{display:!1,title:"携童票",ticketPrice:0,desc:"与成人同座，限身高1米2以下儿童购买"}]},inLoading:!1,onLoad:function(a){var e=t.BusShared.pas;this.isNew=void 0===e,e=e||r(n);var i=a.ticketChild,d=a.ticketTakeChild,c=a.childTicketUnitSalePrice,o=a.ticketUnitSalePrice,h=a.showOcr;e.isChild&&1!=i?this.showMsg("不支持儿童票的车次，编辑后乘客类型会自动变为成人票"):e.isTakeChild&&1!=d&&this.showMsg("不支持携童票的车次，编辑后乘客类型会自动变为成人票"),e.isChild=e.isChild&&1==i?1:0,e.isTakeChild=e.isTakeChild&&1==d?1:0,a.ischild&&(e.isChild=1);var p=JSON.parse(decodeURIComponent(a.supportPassengerTypes))||["身份证"],l=p.map((function(a){return wx.j("z3H"),s[a]})),u=e.idcards.filter((function(a){if(wx.j("suL"),l.indexOf(parseInt(a.CardType))>=0)return!0}));l.indexOf(parseInt(e.idcard.type))<0&&(u.length>0?e.idcard=u[0]:e.idcard={type:1,text:"身份证",CardNo:"",no:""});var f=this.data.ticketTypeList;f[0].ticketPrice=o,1==i&&(f[1].display=!0,f[1].ticketPrice=c),1==d&&(f[2].display=!0,f[2].ticketPrice=0);var w=0;e.isChild&&1==i&&(w=1),e.isTakeChild&&1==d&&(w=2),this.setData({pas:e,ticketChild:1==i,ticketTakeChild:1==d,supportPassengerTypes:p,childTicketUnitSalePrice:c,ticketUnitSalePrice:o,ticketTypeList:f,selectedIndex:w,isNew:this.isNew}),1==h&&this.scanCard()},scanCard:function(){var a=this;wx.j("bdW"),t.cwx.component.ocr({bizType:"BUS",title:"证件识别"},(function(t){wx.j("Q73"),console.log("ocr result",t),t&&t.idCardNo&&(a.data.pas.idcard.no=t.idCardNo.toUpperCase(),a.data.pas.idcard.CardNo=t.idCardNo.toUpperCase(),a.data.pas.cname=t.name,a.data.pas.fromScan=!0,a.setData({pas:a.data.pas}),a.showToast({icon:"none",message:"识别成功, 请确认信息后保存"}))}))},showNameTips:function(){wx.j("GLU"),this.setData({showType:"name"})},hideNameTips:function(){wx.j("a7P"),this.setData({showType:""})},showChildTips:function(){var a=this;wx.j("ZbV"),this.data.childTips?this.setData({showType:"child"}):(this.showLoading(),t.Pservice.getChildTicketDescription().then((function(t){wx.j("IbG"),console.log(t),a.hideLoading();var e=t.return;a.setData({childTips:e,showType:"child"})})).catch((function(t){wx.j("lST"),a.hideLoading(),console.log(t)})))},selectPassengerType:function(a){wx.j("d0r");var t=a.currentTarget.dataset.index;this.setData({selectedIndex:t,"pas.isChild":t>=1?1:0,"pas.isTakeChild":t>=2?1:0})},showCardType:function(){wx.j("xnZ");var a=this,e=this.data.pas.idcards;1!=this.data.supportPassengerTypes.length&&wx.showActionSheet({itemList:this.data.supportPassengerTypes,success:function(i){if(wx.j("YQJ"),1!=i.cancel){i.tapIndex||i.tapIndex;var d=Object.keys(s)[i.tapIndex],r=s[d];if(!a.isNew){var n=t._.find(e,(function(a){return wx.j("DgI"),a.CardType==r}));if(n)return void a.setData({"pas.idcard":n})}var c={CardType:r,type:r,text:d,no:"",CardNo:""};a.setData({"pas.idcard":c})}}})},blurName:function(a){wx.j("RAa"),this.data.pas.cname=a.detail.value,this.setData({pas:this.data.pas})},inputFirstName:function(a){wx.j("xnx"),this.data.pas.ENFirstName=a.detail.value,this.setData({pas:this.data.pas})},inputNextFirst:function(a){wx.j("hGT"),this.data.pas.ENFirstName=a.detail.value,this.setData({pas:this.data.pas})},inputLastName:function(a){wx.j("9QP"),this.data.pas.ENLastName=a.detail.value,this.setData({pas:this.data.pas})},inputNextLast:function(a){wx.j("441"),this.data.pas.ENLastName=a.detail.value,this.setData({pas:this.data.pas})},inputName:function(a){wx.j("UGq"),this.data.pas.cname=a.detail.value,this.setData({pas:this.data.pas})},inputNext:function(a){wx.j("4oJ"),this.data.pas.cname=a.detail.value,this.setData({pas:this.data.pas})},blurCardNum:function(a){wx.j("9Cy"),console.log(a.detail.value),this.data.pas.idcard.no=a.detail.value.toUpperCase(),this.data.pas.idcard.CardNo=a.detail.value.toUpperCase(),18==a.detail.value.length&&wx.hideKeyboard(),this.setData({pas:this.data.pas})},inputCardNum:function(a){wx.j("rcp"),console.log(a.detail.value),a.detail.value.indexOf("*")>0&&!this.data.didEditPas?(this.data.pas.idcard.no="",this.data.pas.idcard.CardNo=""):(this.data.pas.idcard.no=a.detail.value.toUpperCase(),this.data.pas.idcard.CardNo=a.detail.value.toUpperCase()),18==a.detail.value.length&&wx.hideKeyboard(),this.setData({pas:this.data.pas,didEditPas:!0})},onTouchButton:function(a){wx.j("haR"),this.setData({focusCardNum:!1})},birthChange:function(a){wx.j("jmM");var t=a.detail.value;this.setData({"pas.birth":t})},submit:function(){wx.j("6g9");try{var a=this.validateInput();if(0!=a)return this.showMsg(d[a]||"乘客信息未保存"),void this.ubtTrace(100983,{errorCode:a});this.submitPasInfo()}catch(a){this.ubtTrace(100984,{errorMsg:"提交乘客 js报错"})}},validateInput:function(){wx.j("4VV");var a=this.data.pas,t=0;if(0!=(t=this.isOnlyCName()&&this.checkCName()))return t;if(0!=(t=2==a.idcard.type&&this.checkEName()))return t;if(0!=(t=this.checkIdCard()))return t;if(1==a.idcard.type){var e=(a.idcard.CardNo||"").replace(/^\d{6}(\d{4})(\d{2})(\d{2}).+$/,"$1-$2-$3");this.setData({"pas.birth":e})}return 0!=(t=this.checkBirth())?t:0},checkCName:function(){wx.j("g7U");var a=this.data.pas.cname;if(/[a-zA-Z0-9^.$()¦*+?]/.test(a))return 2;return(a=a.replace(/[^\u4e00-\u9fa5]/gi,""))?/^[\u4e00-\u9fa5]+[\u4e00-\u9fa5]{1,14}$/.test(a)?0:2:1},checkEName:function(){wx.j("baj");var a=/^[a-zA-Z]+$/i;return this.data.pas.ENFirstName?a.test(this.data.pas.ENFirstName)?this.data.pas.ENLastName?a.test(this.data.pas.ENLastName)?0:8:10:7:9},isOnlyCName:function(){return wx.j("VcD"),1==parseInt(this.data.pas.idcard.type)},checkIdCard:function(){wx.j("NEi");var a=this.data.pas,t=a.idcard.CardType||a.idcard.type,e=a.idcard.CardNo;if(!e)return 3;if(1==t){if(18!=e.length||!i.isIdCard(e))return 4}else if(2==t&&!/^[a-z0-9]{6,20}$/i.test(e))return 4;return 0},checkBirth:function(){wx.j("4EV");var a,e=this.data.pas,i=e.birth;if(1!=(e.idcard.CardType||e.idcard.type))return 0;if(t.cDate.parse(i).getTime()>(new Date).getTime())return 4;if(this.data.pas.isTakeChild&&((a=((new Date).getTime()-t.cDate.parse(i).getTime())/864e5)>2190||a<30))return 6;if(this.data.pas.isChild&&((a=((new Date).getTime()-t.cDate.parse(i).getTime())/864e5)>5840||a<30))return 5;return 0},showChildDialog:function(a){var e=this;wx.j("TWc"),this.hideLoading();var i=function(){wx.j("ol4"),e.inLoading=!1};t.cwx.showModal({title:"儿童监护人确认",content:a,confirmText:"继续保存",cancelText:"暂缓",success:function(a){wx.j("mwQ"),a.confirm?(console.log("继续保存"),wx.j("2yb"),i(),e.submitPasInfo(!0)):a.cancel&&(console.log("暂缓"),i())}})},submitPasInfo:function(a){var i=this;if(wx.j("4XI"),!this.inLoading){this.inLoading=!0;var s=this.data.pas;s.ptypeText=s.isTakeChild?" 携童票 ":s.isChild?" 儿童票 ":" 成人票 ",s.PassengerType=s.isTakeChild?"X":s.isChild?"C":"A",s.cname=s.cname.replace(/[^\u4e00-\u9fa5]/gi,""),s.EName=s.ENFirstName+" "+s.ENLastName,s.firstname=s.ENFirstName,s.lastname=s.ENLastName,s.name=2==s.idcard.type?s.EName||s.cname:s.cname||s.EName,s.idcards.findIndex((function(a){return wx.j("KSH"),a.CardType==s.idcard.CardType}))<0&&s.idcards.push(s.idcard),t.BusShared.newBusPassenger=s;var d=this,r=function(a){var s,r;wx.j("udz"),a&&1===a.code?(s="保存乘客信息成功！",r="success"):(s="保存乘客信息失败！",r="error"),d.hideLoading(),i.inLoading=!1,i.showToast({message:s,icon:r},(function(){wx.j("0iX"),t.cwx.navigateBack(),e.default.PassengerData.setNeedUpdate()}))};d.showLoading("正在保存乘客信息..."),e.default.UpdatePassenger({passenger:s,isNew:this.isNew,confirmedChild:a},(function(a){wx.j("zXX"),a&&1===a.code?(console.log(a),r.call(d,a)):(r.call(d),d.ubtTrace(100871,{postData:{passenger:s,isNew:this.isNew},returnData:a}||{msg:"数据错误"}))}),(function(a){wx.j("QQh"),0===a.code?a.confirmedChild&&d.showChildDialog(a.message):(r.call(d),d.ubtTrace(100871,a))}))}},onReady:function(){var a=this.data.pas.PassengerID?"编辑乘客":"新增乘客";t.cwx.setNavigationBarTitle({title:a})}};(0,t.CPage)(c);
},{isPage:true,isComponent:true,currentFile:'pages/bus/passenger/passenger.js'});require("pages/bus/passenger/passenger.js");$gwx13_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_3 || [];
function gz$gwx13_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([[7],[3,'navbarData']])
Z([3,'reportSubmitFromID'])
Z([[7],[3,'reportSubmit']])
Z([3,'container'])
Z([[2,'&&'],[[7],[3,'showTraceStep']],[[2,'!'],[[7],[3,'showLoginWindow']]]])
Z([[2,'||'],[[7],[3,'showDefaultElement']],[[7],[3,'isDebug']]])
Z([[7],[3,'isDebug']])
Z([[9],[[8],'visible',[[7],[3,'showLoginWindow']]],[[10],[[7],[3,'loginWindowData']]]])
Z([3,'loginwindow'])
Z([1,true])
Z([3,'cwxAuthFloat'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_3=true;
var x=['./pages/bus/router/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_3_1()
var cQG=_mz(z,'nav-bar',['bindback',0,'navbarData',1],[],e,s,gg)
_(r,cQG)
var oRG=_mz(z,'form',['bindsubmit',2,'reportSubmit',1],[],e,s,gg)
var lSG=_n('view')
_rz(z,lSG,'class',4,e,s,gg)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,5,e,s,gg)){aTG.wxVkey=1
}
var tUG=_v()
_(lSG,tUG)
if(_oz(z,6,e,s,gg)){tUG.wxVkey=1
var eVG=_v()
_(tUG,eVG)
if(_oz(z,7,e,s,gg)){eVG.wxVkey=1
}
eVG.wxXCkey=1
}
aTG.wxXCkey=1
tUG.wxXCkey=1
_(oRG,lSG)
var bWG=_v()
_(oRG,bWG)
var oXG=_oz(z,9,e,s,gg)
var xYG=_gd(x[0],oXG,e_,d_)
if(xYG){
var oZG=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
bWG.wxXCkey=3
xYG(oZG,oZG,bWG,gg)
gg.f=cur_globalf
}
else _w(oXG,x[0],45,18)
var f1G=_n('perinfo-protect-float')
_rz(z,f1G,'forceExitMiniapp',10,e,s,gg)
_(oRG,f1G)
var c2G=_n('authorizationFloat')
_rz(z,c2G,'id',11,e,s,gg)
_(oRG,c2G)
_(r,oRG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_3";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/router/index.wxml'] = [$gwx13_XC_3, './pages/bus/router/index.wxml'];else __wxAppCode__['pages/bus/router/index.wxml'] = $gwx13_XC_3( './pages/bus/router/index.wxml' );
	;__wxRoute = "pages/bus/router/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/router/index.js";define("pages/bus/router/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../index.js");global.appStartTime=(new Date).getTime();var o=t.traceStep.stepTrace,i=t.traceStep.BUS_PAY_STEP,r=t.traceStep.point,a=null,n=null;(0,t.CPage)({pageId:"10320677779",data:{origin:!1,showTraceStep:!1,traceSteps:[]},onReady:function(e){t.cwx.mkt.getUnion(function(e){wx.j("U5p"),this.unionData=e}.bind(this))},onUnload:function(){this.routerTimer&&clearTimeout(this.routerTimer),a&&clearTimeout(a),n&&clearTimeout(n),this.didUnload=!0,this.redirectTimer&&clearTimeout(this.redirectTimer),t.cwx.Observer.removeObserverForKey("o_bus_step_trace_print",this.observerStepTrace)},toDefaultPage:function(){wx.j("rJs"),this.clearRedirectTimer(),o({step:i.beforeJump}),t.BusRouter.redirectTo("index",{bShow:!0}),o({step:i.end})},goTargetUrl:function(e){var r=this,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};wx.j("gI4"),o({step:i.beforeJump}),this.clearRedirectTimer();var n=t.URLUtil.parseURLParam(e),s=t.BusRouter.map(e,a);-1!==s.indexOf("pages/home/homepage")?t.cwx.reLaunch({url:"/"+s.trim()}):s.includes("pages/you/destination/destination")||s.includes("pages/you/lvpaiHome/lvpaiHome")||s.includes("pages/schedule/index/index")||s.includes("pages/myctrip/index/index")?t.cwx.switchTab({url:s.trim()}):s?(o({step:i.beforeLogin}),t.BusRouter.checkLoginWithNonmember(n.nonMember?1:0).then((function(e){e.isLogin;wx.j("vco"),o({step:i.afterLogin}),r.inRouterCallback&&r.inRouterCallback(),r.stopCallbackTimer(),t.cwx.redirectTo({url:s.trim()})}))):this.toDefaultPage(),o({step:i.end})},onShow:function(){var e=this;this.noCallbackDisplayCount>0&&this.inRouterCallback&&(this.routerTimer&&clearTimeout(this.routerTimer),this.noCallbackDisplayCount<4&&(this.routerTimer=setTimeout((function(){wx.j("FdX"),o({step:i.beforeRetryLogin,pageId:e.pageId}),t.BusRouter.checkLoginWithNonmember(e.nonMember).then((function(t){t.isLogin;wx.j("Wq8"),o({step:i.afterRetryLogin,pageId:e.pageId}),e.inRouterCallback&&e.inRouterCallback(),e.stopCallbackTimer()}))}),3e3))),this.noCallbackDisplayCount++,this.inRouterCallback&&this.noCallbackDisplayCount>2&&(this.stopCallbackTimer(),this.showToast({message:"登录失败",icon:"none"}),o({step:i.unLogin,pageId:this.pageId}))},stopCallbackTimer:function(){wx.j("gXz"),this.routerTimer&&clearTimeout(this.routerTimer),this.inRouterCallback=null},clearRedirectTimer:function(){wx.j("U6z"),this.redirectTimer&&clearTimeout(this.redirectTimer)},setupRedirectToHome:function(){var e=this;wx.j("AAk"),this.clearRedirectTimer(),this.redirectTimer=setTimeout((function(){wx.j("fds"),e.toDefaultPage()}),5e3)},observerStepTrace:function(e){wx.j("f5f");try{e.step===i.jsError&&(this.setData({showError:!0,errInfo:e.errorInfo,clientID:t.cwx.clientID}),!0===e.inPromise&&this.setupRedirectToHome()),console.log("".concat(e.step,"-------, ").concat(JSON.stringify(e)))}catch(e){}},onLoad:function(s){var u=this;if(t.cwx.Observer.addObserverForKeyOnly("o_bus_step_trace_print",this.observerStepTrace),console.log("options ---",s),s.isDebug)this.setData({isDebug:s.isDebug});else if(this.noCallbackDisplayCount=0,o({step:i.pageLoad,pageId:this.pageId}),s.q||s.scene)if(a=setTimeout((function(){wx.j("JFs"),u.hideLoading(),u.toDefaultPage()}),1e4),n=setTimeout((function(){wx.j("Diu"),u.renderDefault()}),5e3),s.scene)this.getSceneConfig(s.scene),clearTimeout(a),clearTimeout(n);else{var c=decodeURIComponent(s.q);if(console.log(c),s.origin&&"false"!==s.origin&&"0"!==s.origin)return this.goTargetUrl(c),clearTimeout(a),void clearTimeout(n);var p=t.URLUtil.parseURLParam(c),l=1===parseInt(p.nonMember,10);if(this.nonMember=l,c.indexOf("webapp/bus/appbus/mbook")>=0||c.indexOf("/webapp/bus/iot/mbook")>=0||c.indexOf("/webapp/newbus/iot/mbook")>=0){o({step:i.getParams,params:p}),r({pointName:"getParams",result:1,ext:"正在解析路径",orderNumber:p.id||""}),clearTimeout(a),clearTimeout(n);var g=function(){wx.j("x2O"),u.goTargetUrl("obook",e(e({},p),{},{nonMember:l,bShow:!0}))};return this.inRouterCallback=g,o({step:i.beforeLogin,pageId:this.pageId}),r({pointName:"beforeLogin",result:1,ext:"登录请求前",orderNumber:p.id||""}),void t.BusRouter.checkLoginWithNonmember(l).then((function(e){var t=e.isLogin;wx.j("WkK"),t?(o({step:i.afterLogin,pageId:u.pageId}),r({pointName:"afterLogin",result:1,ext:"登录请求后",orderNumber:p.id||""}),u.stopCallbackTimer(),g()):setTimeout((function(){wx.j("8xY"),u.showMsg("登录失败, 请重新扫码登录",(function(){wx.j("mAo"),u.toDefaultPage()}))}),0)}))}if((c.indexOf("/webapp/bus/appbus/opay")>=0||c.indexOf("/webapp/bus/iot/opay")>=0||c.indexOf("/webapp/newbus/iot/opay")>=0)&&p.id){o({step:i.getParams,params:p}),clearTimeout(a),clearTimeout(n);var m=function(){wx.j("Mqz");var e=(0,t.terminalBooking)(u,p.id,p.ordertype,p);e.updateInfo({Id:p.id,BookingStatus:1}),e.getOfflinePayParam().then((function(t){return wx.j("S4B"),u.setData({showTraceStep:!1}),e.pay(t)})).then((function(e){wx.j("xDz"),u.showToast("支付成功",(function(){wx.j("IOK"),t.terminalBooking.toOrder(e,!0,p.ordertype)}))})).catch((function(e){wx.j("msi");var r="支付失败，请重新扫码";e.message?r=e.message:Object.hasOwnProperty.call(e,"type")&&(r=0==e.type?"用户取消支付":"支付失败"),setTimeout((function(){wx.j("mYr"),u.showMsg(r,(function(){wx.j("MGg"),e.orderNumber&&(""+e.orderNumber).length>10?t.terminalBooking.toOrder(e,!1,p.ordertype):u.toDefaultPage()}))}),0);try{o({step:i.error,errorInfo:JSON.stringify(e),pageId:u.pageId})}catch(e){}}))};return this.inRouterCallback=m,o({step:i.beforeLogin,pageId:this.pageId}),void t.BusRouter.checkLoginWithNonmember(l).then((function(e){var t=e.isLogin;wx.j("Gmv"),t?(o({step:i.afterLogin,pageId:u.pageId}),u.stopCallbackTimer(),m()):setTimeout((function(){wx.j("y7v"),u.showMsg("登录失败, 请重新扫码登录",(function(){wx.j("P61"),u.toDefaultPage()}))}),0)}))}if((c.indexOf("/webapp/bus/appbus/obook")>=0||c.indexOf("/webapp/bus/iot/obook")>=0||c.indexOf("/webapp/newbus/iot/obook")>=0)&&p.id)return clearTimeout(a),clearTimeout(n),o({step:i.beforeLogin,pageId:this.pageId}),void t.BusRouter.checkLoginWithNonmember(l).then((function(){wx.j("HF8"),o({step:i.afterLogin,pageId:u.pageId}),t.Pservice.getLongUrl({id:p.id}).then((function(t){wx.j("zb3"),console.log(t);var o=t.url;if(!o)throw t;u.goTargetUrl(o,e(e({},p),{},{nonMember:l,bShow:!0}))})).catch((function(){wx.j("Hz3"),u.toDefaultPage()}))}));if((c.indexOf("/webapp/bus/appbus/mpay")>=0||c.indexOf("/webapp/bus/iot/mpay")>=0||c.indexOf("/webapp/newbus/iot/mpay")>=0)&&p.id)return clearTimeout(a),clearTimeout(n),void t.BusRouter.checkLoginWithNonmember(l).then((function(e){var o=e.isLogin;if(wx.j("BAa"),o){var i=(0,t.terminalBooking)(u,p.id);i.start().then((function(e){return i.pay(e)})).then((function(e){wx.j("SgS"),setTimeout((function(){wx.j("uIP"),u.showToast("支付成功",(function(){wx.j("Caq");var t={oid:e.orderID,showCoupon:1,fromPage:"booking",bShow:!0};u.goTargetUrl("orderdetail",t)}))}),0)})).catch((function(e){wx.j("i65");var t="支付失败，请重新扫码";e.message?t=e.message:Object.hasOwnProperty.call(e,"type")&&(t=0==e.type?"用户取消支付":"支付失败"),setTimeout((function(){wx.j("0tw"),u.showMsg(t,(function(){if(wx.j("jOq"),e.orderID){var t={oid:e.orderID,showCoupon:1,bShow:!0};u.goTargetUrl("orderdetail",t)}else u.toDefaultPage()}))}),0)}))}else setTimeout((function(){wx.j("msE"),u.showMsg("登录失败, 请重新扫码登录",(function(){wx.j("QtW"),u.toDefaultPage()}))}),0)}));if((c.indexOf("/webapp/bus/appbus/mcoupon")>=0||c.indexOf("/webapp/bus/iot/mcoupon")>=0||c.indexOf("/webapp/newbus/iot/mcoupon")>=0)&&p.id)return clearTimeout(a),clearTimeout(n),void t.BusRouter.checkLoginWithNonmember(l).then((function(e){var t=e.isLogin;wx.j("K9J"),t?u.goTargetUrl("index",{fromPage:"mcoupon",sendCouponParam:p}):setTimeout((function(){wx.j("q39"),u.showMsg("登录失败, 请重新扫码登录",(function(){wx.j("KQx"),u.toDefaultPage()}))}),0)}));if(c.indexOf("/webapp/bus/appbus/spay")>=0||c.indexOf("/webapp/bus/iot/spay")>=0||c.indexOf("/webapp/newbus/iot/spay")>=0)return clearTimeout(a),clearTimeout(n),void this.goTargetUrl("spay",e(e({},p),{},{bShow:!0}));console.log("start get url ---",s),this.showLoading("...请稍后"),t.Pservice.getLongUrlTrans({url:c},(function(e){if(wx.j("qOn"),clearTimeout(a),clearTimeout(n),u.hideLoading(),1==e.code&&e.return){var t=e.return;0===t.indexOf("http")?(t='/cwx/component/cwebview/cwebview?data={"url":"'.concat(encodeURIComponent(e.return),'","needLogin":false}'),u.goTargetUrl(t)):u.goTargetUrl(t),console.log("options ---",e.return)}else console.log("error ---",e.return),u.toDefaultPage()}),(function(e){wx.j("HQ5"),clearTimeout(a),clearTimeout(n),u.hideLoading(),u.toDefaultPage()}),self)}else console.log("no q ---",s),this.toDefaultPage()},getSceneConfig:function(e){var r=this;wx.j("4zF");var a={appid:t.cwx.appId,scene:e,path:this.route,exInfo:null};o({step:i.getParams,params:a}),o({step:i.beforeFetchData,apiName:"exchangeAppPath"}),t.Pservice.exchangeAppPath(a).then((function(e){throw wx.j("YKk"),e})).catch((function(e){wx.j("Bc0"),e&&e.ResponseStatus&&"Success"==e.ResponseStatus.Ack&&0===parseInt(e.errcode,10)?(r.goTargetUrl(e.fullpath),o({step:i.afterFetchData,apiName:"exchangeAppPath",status:"success"})):(o({step:i.afterFetchData,apiName:"exchangeAppPath",status:"error"}),r.toDefaultPage())}))},renderDefault:function(){wx.j("pZW"),this.setData({showDefaultElement:!0})},onTest:function(e){wx.j("u4g");var o=e.detail.value;t.BusRouter.navigateTo("router",{q:encodeURIComponent(o),origin:this.data.origin})},changeType:function(e){wx.j("3gW"),this.setData({origin:e.detail.value})}});
},{isPage:true,isComponent:true,currentFile:'pages/bus/router/index.js'});require("pages/bus/router/index.js");$gwx13_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_4 || [];
function gz$gwx13_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_4=true;
var x=['./pages/bus/taro/book/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_4_1()
var o4G=e_[x[0]].i
_ai(o4G,x[1],e_,x[0],1,1)
var c5G=_v()
_(r,c5G)
var o6G=_oz(z,1,e,s,gg)
var l7G=_gd(x[0],o6G,e_,d_)
if(l7G){
var a8G=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
c5G.wxXCkey=3
l7G(a8G,a8G,c5G,gg)
gg.f=cur_globalf
}
else _w(o6G,x[0],2,14)
o4G.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_4";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/taro/book/index.wxml'] = [$gwx13_XC_4, './pages/bus/taro/book/index.wxml'];else __wxAppCode__['pages/bus/taro/book/index.wxml'] = $gwx13_XC_4( './pages/bus/taro/book/index.wxml' );
	;__wxRoute = "pages/bus/taro/book/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/taro/book/index.js";define("pages/bus/taro/book/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[6532],{67402:function(e,t,a){var n=a(32180),i=a(57042),s=a(24460),c=a(20597),o=a(21867),r=a(91780),l=a(90201),u=a(1772),m=a(68118),d=a(298),g=a(95308),h=a(90129),p=a(92954),f=a.n(p),x=a(71515),w=a(62234),k=a(26875);var v=l.memo((function(e){var t=e.char;wx.j("Khg");var a=(0,l.useState)("0"),n=(0,h.Z)(a,2),i=n[0],s=n[1],c=(0,l.useRef)("0"),o=(0,l.useReducer)((function(e,t){return wx.j("dly"),(0,d.Z)((0,d.Z)({},e),t)}),{charList:[],animationDirection:"forward",inAnimation:!1}),r=(0,h.Z)(o,2),u=r[0],m=u.charList,g=u.animationDirection,p=u.inAnimation,f=r[1],w=(0,l.useRef)(null),k=(0,l.useCallback)((function(e,t,a){wx.j("QMa"),w.current&&(clearTimeout(w.current),w.current=null),f({charList:e,animationDirection:t?"forward":"backward",inAnimation:!0}),w.current=setTimeout((function(){wx.j("066"),s(a),c.current=a,f({charList:[],animationDirection:"forward",inAnimation:!1}),w.current=null}),1800)}),[]);return(0,l.useEffect)((function(){wx.j("YNn");var e=(""+c.current).codePointAt(0),a=t.codePointAt(0),n=!1;e-a<=0&&(n=!0);var i=[];if(n)for(var s=e;s<=a;s++)i.push(String.fromCodePoint(s));else for(var o=a;o<=e;o++)i.push(String.fromCodePoint(o));k(i,n,t)}),[t]),l.createElement(x.View,{className:"char-display"},l.createElement(x.Text,{className:"".concat(p?"hidden":"visible")},i),p&&l.createElement(x.View,{className:"animation-view ".concat(g)},l.createElement(x.View,{className:"animation-content ".concat(g)},m.map((function(e){return wx.j("MWt"),l.createElement(x.View,{key:e,className:"animation-item"},e)})))))}));var j=l.memo((function(e){var t=e.value,a=void 0===t?"":t;wx.j("gl1");var n=(0,l.useState)(["0"]),i=(0,h.Z)(n,2),s=i[0],c=i[1];return(0,l.useLayoutEffect)((function(){wx.j("DJr");var e=(""+a).split("");c(e)}),[a]),l.createElement(x.View,{className:"char-display-container skeleton-item skeleton-square skeleton-shimmer"},s.map((function(e,t){return wx.j("zaE"),l.createElement(v,{key:t,char:e})})))})),b=a(71148),C=a(2269);function N(e){var t=e.title,a=e.desc,n=e.tag,i=e.showExplain,s=e.isTitle,c=void 0!==s&&s,o=e.type,l=void 0===o?"":o,u=e.icon;return wx.j("caY"),(0,C.jsxs)(x.View,{className:"detail-row ".concat(c?"title-row":""),children:[u&&(0,C.jsx)(x.View,{className:"icon",children:u}),(0,C.jsx)(x.View,{className:"title",children:t}),(0,C.jsx)(x.View,{className:"icon-font icon-question ".concat(i?"":"hidden"),onClick:(0,r.trackFn)("onClick--29873",(function(){wx.j("P4N"),i&&i()}))}),(0,C.jsx)(x.View,{className:"tag",children:n}),(0,C.jsx)(x.View,{className:"flex1"}),(0,C.jsx)(x.View,{className:"desc ".concat(l),children:a})]})}var T=l.memo((function(e){var t=e.priceList,a=e.toggleShowPriceDetail,n=e.showPriceDetail,i=e.showServiceFeeExplain;return wx.j("KlP"),(0,C.jsxs)(x.View,{className:"price-detail-container ".concat(n?"show":"close"),children:[(0,C.jsx)(x.View,{className:"mask",onClick:(0,r.trackFn)("toggleShowPriceDetail--e4940",a)}),(0,C.jsxs)(x.View,{className:"price-detail-content",children:[(0,C.jsxs)(x.View,{className:"detail-title",children:[(0,C.jsx)(x.View,{children:"费用明细"}),(0,C.jsx)(x.View,{className:"close",onClick:(0,r.trackFn)("toggleShowPriceDetail--b502d",a),children:(0,C.jsx)(x.View,{className:"icon-font icon-close"})})]}),(0,C.jsxs)(x.View,{className:"content",children:[t.map((function(e,t){return wx.j("yVz"),(0,C.jsxs)(x.View,{className:"group",children:[(0,C.jsx)(N,{title:e.title,desc:"".concat("deduction"===e.type?"-¥":"¥"," ").concat(e.totalPrice),isTitle:!0,type:e.type}),e.list.map((function(t,a){return wx.j("PfY"),(0,C.jsx)(N,{title:t.name,tag:t.tag,showExplain:t.showExplain?i:void 0,desc:"".concat(t.priceInfo),icon:t.icon,type:e.type},a)}))]},t)})),(0,C.jsx)(x.View,{className:"group",children:(0,C.jsxs)(x.View,{className:"desc-row",children:[(0,C.jsx)(x.View,{className:"normal",children:"服务费包含供应商手续费，技术支持费等基础服务保障费用；如出票失败，自动退还至原支付账户"}),(0,C.jsx)(x.View,{className:"high-light",onClick:(0,r.trackFn)("showServiceFeeExplain--291ee",i),children:"对服务费仍有疑问？"})]})})]})]})]})})),y=a(26345),P=a(22276);function E(){wx.j("nnZ");var e=u.Z.getModelState("bookParams"),t=u.Z.getModelState("bookSale"),a=e.busDetail,n=(void 0===a?{}:a).selectX,i=t.insuranceList,s=t.salePackageList,c=[];i&&i.length>0&&(c=c.concat(i)),s&&s.length>0&&(c=c.concat(s)),c=c.filter((function(e){if(wx.j("0rU"),(e.open||e.selected)&&!e.cancel&&0!=e.packageCode)return!0}));for(var o=[],r=!1,l=!!n,m=0;m<c.length;m++){var d=c[m];!d.open&&!d.selected||d.cancel||0==d.packageCode||(o.push(d),d.isInsurance&&(r=!0)),n&&(n.packageCode===d.packageCode||n.isInsurance&&d.isInsurance)&&(l=!1)}return l&&(n.open||n.selected)&&!n.cancel&&0!=n.packageCode&&(n.isInsurance&&(r=!0),o=[n].concat((0,P.Z)(o))),{sales:o,hasInsurance:r}}var V=k.uM.withTrace;var Z=l.memo((function(e){var t=e.toggleShowPriceDetail,a=e.showServiceFeeExplain,n=e.onSubmit,i=e.loading;wx.j("uUH");var s=u.Z.useModel("bookParams"),c=(0,h.Z)(s,2),o=c[0],r=(c[1],u.Z.useModel("bookSale")),m=(0,h.Z)(r,2),d=m[0],g=(m[1],d.insuranceList),p=d.salePackageList,f=o.busDetail,w=void 0===f?{}:f,k=o.totalPrice,v=o.totalOriginPrice,C=o.savePrice,N=o.priceList,P=(o.phoneNumber,o.showPriceDetail),Z=(o.confirmChildInfo,o.showConfirmChildInfo,o.confirmChildInfoMessage,w.detail,w.selectX),S=w.isPresale,I=(0,l.useMemo)((function(){wx.j("hOa");var e=E(),t=(e.sales,e.hasInsurance);return S&&!t}),[Z,g,p,S]),L=(0,l.useCallback)(V((function(){wx.j("XTc"),n&&n("normal")})),[n]),M=(0,l.useCallback)(V((function(){wx.j("hDQ"),n&&n("afterPay")})),[n]),D=(0,l.useCallback)(V((function(){wx.j("eWD"),t&&t()})),[t]);return l.createElement(b.Z,{className:"price-bottom-bar",holdPlace:!0},l.createElement(T,{isPresale:S,priceList:N,showPriceDetail:P,toggleShowPriceDetail:t,showServiceFeeExplain:a}),l.createElement(x.View,{className:"price-bar ".concat(i<1?"loading-mock-skeleton skeleton-shimmer":"")},l.createElement(x.View,{className:"price flex1"},l.createElement(x.View,null,l.createElement(x.Text,{className:"unit skeleton-item skeleton-square "},"¥"),l.createElement(j,{value:(S?v:k)||0})),l.createElement(x.View,{className:"save-price-tag ".concat(C>0?"":"hidden")},"已省¥",C)),l.createElement(x.View,{id:y.Z.book.BCWBooking_Pay_detail,className:"detail skeleton-item skeleton-square ".concat(P?"close":"show"),onClick:D},"明细"),S?l.createElement(x.View,{className:"operation-button-group skeleton-item skeleton-square "},l.createElement(x.View,{id:y.Z.book.BCWBooking_Pay_CommonPay,className:"operation-button active-mask",onClick:L},l.createElement(x.Text,{className:""},"普通支付"),l.createElement(x.Text,{className:"sub-title"},"当前预估票价¥",v)),I&&l.createElement(x.View,{id:y.Z.book.BCWBooking_Pay_CreditPay,className:"operation-button active-mask",onClick:M},l.createElement(x.Text,{className:""},"信用支付"),l.createElement(x.Text,{className:"sub-title"},"先抢票 再支付"))):l.createElement(x.View,{id:y.Z.book.BCWBooking_Pay,className:"operation-button main active-mask skeleton-item skeleton-square ",onClick:L},l.createElement(x.Text,{className:""},"去支付"))))})),S=a(68277),I=["requiredMap","loadingView"],L=function(e,t){return wx.j("4o0"),"function"==typeof t?t(e):t===e};function M(e){var t=e.Component,a=e.requiredMap,n=void 0===a?{}:a,i=e.Loading;wx.j("umD");var s=l.forwardRef((function(e,a){wx.j("7ag");var s=(0,l.useState)(0),c=(0,h.Z)(s,2),o=c[0],r=c[1],u=e.requiredMap,m=e.loadingView,g=(0,S.Z)(e,I);(0,l.useLayoutEffect)((function(){if(wx.j("CzI"),1!==o){var t=Object.keys(u||{}),a=n;t.length>0&&(a=(0,d.Z)((0,d.Z)({},n),{},{instanceRequiredKeyMap:u}));var i=Object.keys(a),s=i.length,c=!0;if(s>0){for(var l=0;l<s;l++){var m=i[l],g=e[m],h=a[m];if(!L(g,h)){c=!1;break}}c&&r(1)}else r(1)}}),[e]);var p=(0,l.useCallback)((function(e){wx.j("AyW"),e.current=e}),[]);return 0===o?m||(0,C.jsx)(i,{}):(0,C.jsx)(t,(0,d.Z)((0,d.Z)({},g),{},{ref:p}))}));return s.displayName=t.displayName,s}function D(e){var t=e.Component,a=e.mockProps;return wx.j("SUX"),l.memo((function(){return wx.j("S3I"),console.log("mockProps----"),(0,C.jsx)(t,(0,d.Z)({},a))}))}var q=k.uM.withTrace,B={};function F(e){var t=e.fromStation,a=void 0===t?"":t,n=e.toStationDisplay,i=void 0===n?"":n;return wx.j("asa"),(0,l.useMemo)((function(){return wx.j("d9f"),a.length+i.length>=18}),[a,i])?l.createElement(x.View,{className:"station-row-container"},l.createElement(x.View,{className:"line-column"},l.createElement(x.View,{className:"dot"}),l.createElement(x.View,{className:"line"}),l.createElement(x.View,{className:"dot end"})),l.createElement(x.View,{className:"station-column"},l.createElement(x.Text,{className:"station-line skeleton-item skeleton-square skeleton-shimmer"},a),l.createElement(x.Text,{className:"base"},"1"),l.createElement(x.Text,{className:"station-line skeleton-item skeleton-square skeleton-shimmer"},i))):l.createElement(x.View,{className:"station-row"},l.createElement(x.Text,{className:"station-line skeleton-item skeleton-square"},a),l.createElement(x.View,null,l.createElement(x.Text,{className:"icon-font icon-arrow-to"})),l.createElement(x.Text,{className:"station-line skeleton-item skeleton-square"},i))}function _(e){var t=e.detail,a=e.onClickTag,n=e.onClickMap,i=e.onClickDesc,s=e.mock;wx.j("GUZ"),t.fromTime,t.startTime,t.endTime;var c=t.fromStation,o=(t.fromDate,t.shiftType,t.costTime),r=(t.toStationShow,t.toStation,t.fromStationInfo),u=void 0===r?{}:r,m=t.busDetailTagList,d=void 0===m?[]:m,g=(t.passStationList,t.isWayStation,t.transferPorts,t.formatDate,t.displayTime,t.weekDay,t.toStationDisplay),h=t.showPassText,p=t.busTagName,f=t.showPassStationList,w=t.timeDesc;console.log("detail-----",t);var k=(0,l.useCallback)((function(){wx.j("o8B"),a&&a(t)}),[t,a]),v=(0,l.useCallback)(q((function(){wx.j("fc4"),n&&n(u)})),[n,u]),j=(0,l.useCallback)(q((function(){wx.j("OX6"),i&&i()})),[i]);return l.createElement(x.View,{className:"info-container ".concat(s?"loading-mock-skeleton":"")},l.createElement(x.View,{className:"date-wrap"},l.createElement(x.View,{className:"date-content"},l.createElement(x.Text,{className:"time-line skeleton-item skeleton-square skeleton-shimmer"},w),!!o&&l.createElement(x.Text,{className:"cost-time skeleton-item skeleton-square skeleton-shimmer"},l.createElement(x.Text,null," "),"".concat(o,"(仅供参考)"))),!!p&&l.createElement(x.View,{className:"b-tag-view skeleton-item skeleton-square skeleton-shimmer",onClick:k},l.createElement(x.Text,{className:"tag-blue"},l.createElement(x.Text,null,p),l.createElement(x.Text,{className:"icon-font icon-arrow-right"})))),l.createElement(x.View,{className:"main"},l.createElement(x.View,{className:"flex-row"},l.createElement(F,{fromStation:c,toStationDisplay:g,showPassStationList:f,showPassText:h}),!!u&&!!u.amapX&&!!u.amapY&&l.createElement(x.View,{id:y.Z.book.BCWBooking_TripInfo_StationMap,className:"map-button skeleton-item skeleton-circular skeleton-shimmer",onClick:v},l.createElement(x.Image,{className:"map-button-image",src:"https://pages.c-ctrip.com/bus-images/rn_bus/book/station_map.png"}),l.createElement(x.Text,{className:"map-button-text"},"车站地址")))),l.createElement(x.View,{className:"desc-button",id:y.Z.book.BCWBooking_TripInfo_Notice,onClick:j},l.createElement(x.View,{className:"desc-tag-container "},d.map((function(e,t){if(wx.j("Pq3"),t>1)return null;var a=e.tag,n=e.type;return l.createElement(x.Text,{className:"skeleton-item skeleton-square skeleton-shimmer",key:t,style:[B.descLine,{marginRight:16}],numberOfLines:1},2===n?l.createElement(x.Text,{className:"tag-icon icon-font icon-warning"}):l.createElement(x.Text,{className:"tag-icon  icon-font icon-right"}),l.createElement(x.Text,{className:"tag-text"},a))}))),l.createElement(x.Text,{className:"skeleton-item skeleton-square skeleton-shimmer"},l.createElement(x.Text,{className:"desc-line"},"订票须知"),l.createElement(x.Text,{className:"icon-font icon-arrow-right"}))))}var U=M({Component:_,Loading:D({Component:_,mockProps:{mock:!0,detail:{fromStation:"------",toStationDisplay:"--------",timeDesc:"------ -- --:----",costTime:"---",busTagName:"----",fromStationInfo:{fromStation:"----",amapX:"--",amapY:"--"},busDetailTagList:[{type:2,tag:"------------"},{type:2,tag:"------------"}]}}}),requiredMap:{detail:function(e){return e&&e.fromStation&&e.fromStation.length>0}}}),O=l.memo(U);var R=l.memo((function(e){var t=e.title,a=e.subTitle,n=e.color,i=e.headerImage;return wx.j("Sjo"),(0,C.jsxs)(x.View,{className:"sale-header-view sale-header-image skeleton-item skeleton-light",children:[(0,C.jsx)(x.Image,{className:"sale-header-image",src:i}),(0,C.jsxs)(x.View,{className:"title-wrap skeleton-item skeleton-square skeleton-shimmer skeleton-light",children:[(0,C.jsx)(x.Text,{className:"sale-title skeleton-item skeleton-square skeleton-shimmer skeleton-dark",style:{color:n},children:t||"添加保障"}),(0,C.jsx)(x.Text,{className:"sale-sub-title skeleton-item skeleton-square skeleton-shimmer skeleton-dark",style:{color:n},children:a||" "})]})]})}));function A(e){var t=e.item,a=e.index,n=e.onSelectedInsurance;wx.j("QKW");var i=(0,l.useCallback)(k.uM.withTrace((function(){wx.j("mRo"),n&&n(t,a)})),[n,t,a]),s=(0,l.useMemo)((function(){wx.j("Mgy");var e=t.tag,a=t.title,n=t.packageName,i=t.extraMap,s=void 0===i?{}:i,c=(t.testID,t.showTagsLength,t.id,"https://pages.c-ctrip.com/bus-images/busapp/book/insurance_icon_insecure.png");s&&s.iconUrl&&s.iconUrl.length&&(c=s.iconUrl);var o=s&&s.packageTitle&&s.packageTitle.length?s.packageTitle:e||s&&s.channelType||"",r=["#07BD7F","#4CCDA2"];s&&s.colors&&s.colors.length&&(r=JSON.parse(s.colors));var l="linear-gradient(to right, ".concat(r.map((function(e,t){return wx.j("cfz"),"".concat(e," ").concat(t/(r.length-1)*100,"%")})).join(","),")"),u=s&&s.fillinsuranceTitle&&s.fillinsuranceTitle.length?s.fillinsuranceTitle:a||n;return console.log("item-----",t),(0,d.Z)((0,d.Z)({},t),{},{newTag:o,newTagColors:r,tagBackground:l,insuranceIconUrl:c,insuranceTitle:u})}),[t]),c=(s.tag,s.title,s.packageName,s.payShowPrice),o=s.tagList,u=void 0===o?[]:o,m=(s.extraMap,s.testID,s.showTagsLength),g=(s.id,s.insuranceIconUrl),h=s.insuranceTitle,p=s.newTag,f=(s.newTagColors,s.tagBackground);return(0,C.jsxs)(x.View,{className:"insurance-item ".concat(0==t.packageCode?"place":""," ").concat(t.selected?"selected":""," skeleton-item skeleton-light skeleton-shimmer"),id:y.Z.book.BCWBooking_XProduct_BaseGuarantee.buildWith(a),onClick:(0,r.trackFn)(y.Z.book.BCWBooking_XProduct_BaseGuarantee.buildWith(a),i),children:[(0,C.jsx)(x.View,{className:"insurance-tag skeleton-item skeleton-square skeleton-dark",style:{background:f},children:p}),(0,C.jsxs)(x.View,{className:"title-row",children:[(0,C.jsx)(x.Image,{className:"item-icon skeleton-item skeleton-square skeleton-dark ",src:g}),(0,C.jsx)(x.Text,{className:"item-title skeleton-item skeleton-square skeleton-dark",children:h}),(0,C.jsx)(x.Text,{className:"item-price skeleton-item skeleton-square skeleton-dark",children:c?"¥".concat(c,"/人"):" "})]}),m.map((function(e,a){wx.j("0vr");var n=u[a];return(0,C.jsxs)(x.View,{className:"tag skeleton-item skeleton-square  skeleton-dark  skeleton-shimmer",children:[n?n.tagList.map((function(e,t){return(0,C.jsx)(x.Text,{className:"".concat(e.highLight?"highlight-tag insurance-font-color":""," skeleton-item skeleton-square  skeleton-dark"),children:e.text},t)})):(0,C.jsx)(x.Text,{className:"icon-font red icon-no "}),(0,C.jsx)(x.Image,{className:"selected-icon ".concat(t.selected?"":"hidden"),src:"https://pages.c-ctrip.com/bus-images/ship/insurance/selected.png"})]},a)}))]})}function W(e){var t=e.insurance,a=e.channelDesc,n=e.onClickClause,i=e.showPre,s=void 0!==i&&i;wx.j("aLf");var c=t||{},o=c.localClause,l=c.title;return(0,C.jsxs)(x.View,{className:"desc-wrap ",children:[o?(0,C.jsxs)(x.View,{className:"desc-text skeleton-item skeleton-square skeleton-shimmer",children:[(0,C.jsx)(x.Text,{children:"本模块由携程保险代理有限公司管理并运营，您"}),s&&(0,C.jsx)(x.Text,{children:"在前序页面"}),(0,C.jsx)(x.Text,{children:"添加了「"}),(0,C.jsx)(x.Text,{children:l}),(0,C.jsx)(x.Text,{children:"」，请您仔细阅读"}),o.leftClause.map((function(e,t){wx.j("RAQ");var a=e.title;return e.url,(0,C.jsx)(x.Text,{className:"high-light",onClick:(0,r.trackFn)(t+"--f46e5",(function(){wx.j("1ad"),n(e)})),children:t===o.leftClause.length-1?a:"".concat(a,"、")},t)})),(0,C.jsx)(x.Text,{children:"以及"}),o.rightClause.map((function(e,t){wx.j("7oR");var a=e.title;return e.url,(0,C.jsx)(x.Text,{className:"high-light",onClick:(0,r.trackFn)(t+"--79a30",(function(){wx.j("Wia"),n(e)})),children:t===o.rightClause.length-1?a:"".concat(a,"、")},t)})),(0,C.jsx)(x.Text,{children:"等其他内容，如您同意请点击去支付，为确保您的投保权益，您的投保信息轨迹将被记录。"})]}):(0,C.jsx)(x.Text,{className:"desc-text skeleton-item skeleton-square skeleton-shimmer",children:a||"本模块为投保页面，由携程保险代理有限公司管理并运营。请仔细阅读投保须知等内容，并知晓承保保险公司和产品条款内容。为确保您的投保权益，您的投保信息轨迹将被记录。"}),!s&&(0,C.jsxs)(x.View,{className:"insurance-logo",children:[(0,C.jsx)(x.Image,{className:"security-image skeleton-item skeleton-square skeleton-shimmer",src:"https://pages.c-ctrip.com/bus-images/ship/insurance/safe.png"}),(0,C.jsx)(x.Text,{className:"skeleton-item skeleton-square skeleton-shimmer",children:"携程旗下保险代理自营平台"})]})]})}var Q={key:"productId",value:"111"};var Y=l.memo((function(e){var t=e.title,a=e.subTitle,n=e.color,i=e.headerImage,s=e.insuranceList,c=void 0===s?[]:s,o=e.selectedIndex,u=e.onSelectedInsurance,m=e.onClickClause,d=e.channelDesc,g=void 0===d?"":d,h=(e.bizType,e.mock);wx.j("QTO");var p=(0,l.useMemo)((function(){return wx.j("Xe0"),c[o]}),[o,c]);return(0,C.jsxs)(x.View,{className:"insurance-view-container ".concat(h?"loading-mock-skeleton ":""),id:"InsuranceViewHeader","data-expose":Q,children:[(0,C.jsx)(R,{title:t,subTitle:a,color:n,headerImage:i}),(0,C.jsx)(x.View,{className:"insurance-group",children:c.map((function(e,t){return wx.j("7EH"),(0,C.jsx)(A,{onSelectedInsurance:u,item:e,index:t},e.id)}))}),(0,C.jsx)(x.View,{className:"separator"}),(0,C.jsx)(W,{insurance:p,channelDesc:g,onClickClause:(0,r.trackFn)("InsuranceViewHeader--onClickClause--47ebc",m)})]})}));function X(e){wx.j("IwS");var t=u.Z.useModel("bookSale"),a=(0,h.Z)(t,2),n=a[0],i=a[1],s=n.insuranceList,c=n.insuranceHeaderConfig,o=n.insuranceChannelDesc,r=e.mock?e.insuranceList:s,m=(0,l.useCallback)((function(e,t){wx.j("Lkx"),i.selectInsurance(t)}),[]),d=(0,l.useCallback)((function(t){wx.j("Uk6"),e.onClickClause&&e.onClickClause(t.url,t.title)}),[]);return r.length>0?l.createElement(Y,{mock:e.mock,insuranceList:r,selectedIndex:c.selectedIndex,channelDesc:o,title:c.title,subTitle:c.subTitle,color:c.color,headerImage:c.image,onSelectedInsurance:m,onClickClause:d}):null}var H=M({Component:X,Loading:D({Component:X,mockProps:{insuranceList:[{showTagsLength:[0,1,2],packageCode:"0"},{showTagsLength:[0,1,2]}],mock:!0}}),requiredMap:{loading:function(e){return e>1}}}),G=l.memo(H);function z(e,t){var a=t.adultCount,n=t.childCount,i=t.takeChildCount,s=t.buyTicketRule;wx.j("4hY");if(e.selected)return function(e,t,a,n){return wx.j("N6m"),1==e.isChildTicket||1==e.isTakeChildTicket||(!(n>0||a>0)||t>1)}(e,a,n,i)?!e.isChildTicket&&!e.isTakeChildTicket&&a-i<=0?{code:2,message:"成人不能比携童数量少"}:{code:0}:{code:1,message:"儿童不能单独出行，请先删除儿童。"};if(e.isTakeChildTicket){if(!s.isSaleTakeChildTicket)return{code:3,message:"该车次不支持免票携童"};if(i>=s.supportTakeChildNumber)return{code:4,message:"携童超过限定数量"};if(i>=a)return{code:5,message:"携童数量不能超过成人"}}else{if(e.isChildTicket){if(!s.isSaleChildTicket)return{code:6,message:"该车次不支持儿童票"};if(0==a)return{code:7,message:"儿童不能单独出行，请先添加成人"}}if(n+a>=s.maxSaleTicketNumber)return{code:8,message:"一个订单最多只能添加".concat(s.maxSaleTicketNumber,"名乘客，超过请分批购买")}}return{code:0}}var J=a(85169),K=k.uM.withTrace;function $(e){var t=e.passenger,a=e.index,n=e.onToggleSelectPassenger,i=e.onEdit;wx.j("AR5");var s=(0,l.useCallback)((function(){wx.j("OMB"),n&&n(t,a)}),[t,a,n]),c=(0,l.useCallback)(K((function(){wx.j("ZL6"),i&&i(t,a)})),[t,a,i]);return l.createElement(x.View,{className:"passenger-row",onClick:t.idcard&&t.idcard.no?null:c},l.createElement(x.View,{className:"select-icon-container",onClick:s},t.selected?l.createElement(x.View,{className:"iconfont icon-checked-round "}):l.createElement(x.View,{className:"iconfont icon-check-round "})),l.createElement(x.View,{className:"name skeleton-item skeleton-square skeleton-shimmer"},t.name),l.createElement(x.View,{className:"id skeleton-item skeleton-square skeleton-shimmer"},t.idcard&&t.idcard.no||"点击补充信息"),l.createElement(x.View,{className:"type-tag skeleton-item skeleton-square skeleton-shimmer"},t.ptypeText),t.isSelf&&l.createElement(x.View,{className:"type-tag"},"本人"),l.createElement(x.View,{className:"flex1"}),l.createElement(x.View,{className:"edit-icon-container active-opacity",id:y.Z.book.BCWBooking_PassengerChange_EditPassenger.buildWith(a),onClick:c},l.createElement(x.View,{className:"iconfont icon-edit-rect"})))}function ee(e){var t=e.showPsgLength,a=e.passengerList,n=e.onEditPassenger,i=e.onShowMore,s=e.children,c=e.className,o=void 0===c?"":c,r=e.mock;wx.j("sun");var m=u.Z.useModel("passengers"),d=(0,h.Z)(m,2),g=d[0],p=d[1],f=(0,l.useCallback)((function(e,t){wx.j("fT7");var a=u.Z.getModelState("passengers"),n=a.childCount,i=a.adultCount,s=a.takeChildCount,c=u.Z.getModelState("bookParams").busDetail.detail.buyTicketRule,o=z(e,{childCount:n,adultCount:i,takeChildCount:s,buyTicketRule:void 0===c?{}:c}),r=o.code,l=o.message;0!==r?k.Y8.showModal({title:"提示",content:l,showCancel:!1,success:function(e){wx.j("Ii3"),console.log("用户点击确定")}}):p.togglePassengerSelected(t)}),[]),w=g.maxSaleTicketNumber,v=void 0===w?5:w,j=g.isSaleChildTicket,b=g.isSaleTakeChildTicket,C=g.adultCount,N=void 0===C?0:C,T=g.childCount,P=void 0===T?0:T,E=g.takeChildCount,V=(0,l.useMemo)((function(){return wx.j("1S9"),a.slice(0,t)}),[t,a]),Z=(0,l.useCallback)(K((function(){wx.j("god"),i&&i()})),[i]);return l.createElement(x.View,{id:"passenger-container-view",className:"passenger-view ".concat(r?"loading-mock-skeleton":""," ").concat(o||"")},l.createElement(x.View,{className:"title-row"},l.createElement(x.View,{className:"skeleton-item skeleton-square skeleton-shimmer"},"已选："),l.createElement(x.View,{className:"skeleton-item skeleton-square skeleton-shimmer"},N," 成人"),P>0&&l.createElement(x.View,null,P," 儿童"),E>0&&l.createElement(x.View,null,E," 携童"),l.createElement(x.View,{className:"flex1"}),l.createElement(x.View,{className:"count-desc skeleton-item skeleton-square"},"一单最多添加",v,"人")),V.map((function(e,t){return wx.j("vZF"),l.createElement(l.Fragment,{key:e.id},l.createElement($,{key:e.id,passenger:e,onToggleSelectPassenger:f,index:t,onEdit:n}),t!==V.length-1&&l.createElement(x.View,{className:"separator"}))})),l.createElement(x.View,{id:y.Z.book.BCWBooking_TripInfo_AddPassenger,className:"add-button active-mask skeleton-item skeleton-square",onClick:Z},l.createElement(x.View,{className:"iconfont icon-add"}),l.createElement(x.View,null,"添加乘客",j||b?" (成人/儿童)":"")),l.createElement(x.View,{className:"separator"}),s)}var te=M({Component:ee,Loading:D({Component:ee,mockProps:{mock:!0,passengerList:[{id:k.cQ.randomString(8),name:"----",ptypeText:"----"},{id:k.cQ.randomString(8),name:"----",ptypeText:"----"}],showPsgLength:2,children:l.createElement(J.Z,{title:"----"},"-----------")}}),requiredMap:{loading:function(e){return e>0}}}),ae=l.memo(te),ne=k.uM.withTrace;var ie=function(e){var t=e.item,a=e.index,n=e.onSelectPackage,i=e.onClickDesc,s=e.renderTag;wx.j("3qa");var c=(0,l.useCallback)(ne((function(){wx.j("EbV"),n&&n(t,a)})),[n,t,a]),o=(0,l.useCallback)((function(){wx.j("sKY"),i&&i(t,a)}),[i,t,a]),u=(t.tag,t.extraInfo),m=void 0===u?{}:u,d=t.extraMap,g=t.selected,h=t.cancel,p=t.showPrice,f=t.sellType,w=t.discountServiceFee,k=t.displayQuality,v=t.title,j=t.subTitle,b=(0,l.useMemo)((function(){wx.j("dmC");var e="https://pages.c-ctrip.com/bus-images/busapp/rnbus/bookAdjust/guarantee.png",t="",a=d||{},n=a.iconUrl,i=a.selectedSubtitledUrl,s=a.selectedIconUrl,c=a.subTitleImageUrl;return g&&!h?(e=s||n||e,t=i||c||t):(e=n||e,t=c||t),{displayIconUrl:e,displaySubTitleImageUrl:t,checked:g&&!h}}),[d,g,h]),N=b.displayIconUrl,T=b.displaySubTitleImageUrl,P=b.checked,E=(0,l.useMemo)((function(){wx.j("n8Z");var e,t=p<=0,a=1===parseInt(f,10)?"".concat(p,"/人"):p;return t&&(a="免费",w>0?e=w:m&&m.originPrice&&(e=m.originPrice)),{displayPrice:a,isFree:t,lineThroughPrice:e}}),[m,p,w,f]),V=E.displayPrice,Z=E.isFree,S=E.lineThroughPrice;return(0,C.jsxs)(x.View,{className:"sale-item",children:[(0,C.jsx)(x.Image,{className:"sale-icon skeleton-item circular  skeleton-shimmer",src:N}),(0,C.jsxs)(x.View,{className:"sale-content",children:[(0,C.jsxs)(x.View,{className:"sale-row title-row",onClick:(0,r.trackFn)("clickDesc--588ae",o),children:[(0,C.jsx)(x.Text,{className:"sale-title skeleton-item skeleton-square  skeleton-shimmer",children:v}),(0,C.jsx)(x.View,{className:"icon-font icon-question skeleton-item skeleton-square  skeleton-shimmer"}),s&&s(t),(0,C.jsx)(x.View,{className:"flex1"})]}),(0,C.jsxs)(x.View,{className:"sale-row subtitle-row",children:[(0,C.jsx)(x.Text,{className:"sale-subtitle skeleton-item skeleton-square  skeleton-shimmer",children:j}),(0,C.jsx)(x.View,{className:"flex1"})]}),(0,C.jsx)(x.Image,{mode:"heightFix",className:"sub-title-image ".concat(T?"":"none"),src:T})]}),(0,C.jsxs)(x.View,{className:"price-area",children:[(0,C.jsxs)(x.View,{className:"sale-row title-row",children:[!!S&&(0,C.jsxs)(x.Text,{className:"price-save skeleton-item skeleton-square  skeleton-shimmer",children:["¥",S]}),(0,C.jsxs)(x.Text,{className:"price skeleton-item skeleton-square  skeleton-shimmer ".concat(Z?"highlight":""),children:[!Z&&(0,C.jsx)(x.Text,{className:"unit",children:"¥"}),(0,C.jsx)(x.Text,{children:V})]})]}),!!k&&(0,C.jsx)(x.View,{className:"sale-row subtitle-row skeleton-item skeleton-square  skeleton-shimmer",children:(0,C.jsx)(x.Text,{children:k})})]}),(0,C.jsx)(x.View,{id:y.Z.book.BCWBooking_XProduct.buildWith(a),className:"sale-check skeleton-item circular  skeleton-shimmer",onClick:(0,r.trackFn)(y.Z.book.BCWBooking_XProduct.buildWith(a),c),children:(0,C.jsx)(x.View,{className:"icon-font ".concat(P?"icon-checked-round":"icon-check-round")})})]})};var se=l.memo((function(e){var t=e.title,a=e.subTitle,n=e.color,i=e.headerImage,s=e.salePackageList,c=void 0===s?[]:s,o=e.renderTag,l=e.onSelectPackage,u=e.onClickDesc,m=e.mock;return wx.j("SK0"),(0,C.jsxs)(x.View,{className:"sale-package-container  ".concat(m?"loading-mock-skeleton ":""),children:[(0,C.jsx)(R,{title:t,subTitle:a,color:n,headerImage:i}),c.map((function(e,t){return wx.j("Qs1"),(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(ie,{renderTag:o,onSelectPackage:l,onClickDesc:(0,r.trackFn)(e.id+"--f8cf2",u),item:e,index:t},e.id),c.length-1!==t&&(0,C.jsx)(x.View,{className:"separator"})]})}))]})})),ce={0:"normal",10:"gold",20:"pt",30:"diamond",35:"gdiamond",40:"black",41:"super"};function oe(e){return wx.j("WHb"),ce[parseInt(e,10)]||"gold"}var re={normal:"",gold:"黄金",pt:"铂金",diamond:"钻石",gdiamond:"金钻",black:"黑钻",super:"超级"},le={gold:"#6d4e1b",pt:"#6d4e1b",diamond:"#6d4e1b",gdiamond:"#6d4e1b",black:"#333333",super:"#6d4e1b"},ue={gold:"#6d4e1b",pt:"#6d4e1b",diamond:"#6d4e1b",gdiamond:"#6d4e1b",black:"#ffeabc",super:"#6d4e1b"},me={gold:["#ffffff","#ffffff"],pt:["#ffffff","#ffffff"],diamond:["#ffffff","#ffffff"],gdiamond:["#ffffff","#ffffff"],black:["#666666","#333333"],super:["#ffffff","#ffffff"]},de=function(e){return"".concat(re[oe(e)]||"")},ge=function(e){return le[oe(e)]||"#6d4e1b"},he=function(e){return ue[oe(e)]||"#6d4e1b"},pe=function(e){return me[oe(e)]||["#ffffff","#ffffff"]},fe=function(){return"#00b87a"};function xe(e){var t,a=arguments.length>1&&void 0!==arguments[1]&&arguments[1],n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;switch(wx.j("Th6"),e){case"newUser":t={text:"新人专享",borderColor:fe(),color:fe()};break;case"grade":var i=oe(n||0);t={text:"".concat(de(n||0),"贵宾").concat(a?"本人享":""),borderColor:ge(n||0),color:he(n||0),pgColor:pe(n||0),levelName:i};break;case"ali":t={text:"支付宝".concat(a?"权益":""),borderColor:ge(41),color:he(41)};break;case"member":t={text:"".concat(de(41),"会员").concat(a?"专享":""),borderColor:ge(41),color:he(41)};break;case"marketing":t={text:"活动专享",borderColor:ge(41),color:he(41)};break;default:t={text:"".concat(de(0),"会员").concat(a?"专享":""),borderColor:ge(41),color:he(41)}}return t}function we(e){var t=e.tagList;return wx.j("Os7"),(0,C.jsx)(x.View,{className:"tag-container",children:(0,C.jsx)(x.Text,{children:t.map((function(e,a){return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(x.Text,{className:"tag-text",style:{color:e.color},children:e.text}),a!==t.length-1&&(0,C.jsx)(x.Text,{className:"tag-text",style:{paddingLeft:"2rpx",paddingRight:"2rpx",color:e.color},children:"∣"})]})}))})})}var ke=function(e){var t=e.item,a=e.realNamePassenger,n=e.passengerCount,i=e.memberInfo,s=e.onlyShowUseTag;wx.j("Zwf");var c=(0,l.useMemo)((function(){wx.j("K7v");var e=[],c=(t||{}).extraMap,o=c||{},r=o.gradeQuality,l=o.newGuestQuality,u=o.checkRealName;if(l)e=[xe("newUser")];else{var m=r>0,d=!1;i&&i.curLevelCode?(s||1!==parseInt(u,10))&&(a?d=1===n:m=!1):m=!1;var g=i&&i.curLevelCode||0;e=function(e,t,a,n,i,s){var c=t.gradeQuality,o=t.memberQuality,r=t.aliQuality,l=t.marketingQuality;wx.j("aPo");var u=[],m=a?n:Number.MAX_SAFE_INTEGER;return e&&(u.push(xe("grade",i,s)),m-=1,i)||(o&&m>0&&(u.push(xe("member",!1)),m-=o),r&&m>0&&(u.push(xe("ali",!1)),m-=r),l&&m>0&&(u.push(xe("marketing",!1)),m-=l),1===u.length&&(c&&e?u=[xe("grade",!0,s)]:o?u=[xe("member",!0)]:r&&(u=[xe("ali",!0)]))),u}(m,c||{},s,n,d,g)}return e}),[t,i]);return c.length>0?(0,C.jsx)(we,{tagList:c}):null};function ve(e){wx.j("FqM");var t=u.Z.useModel("bookSale"),a=(0,h.Z)(t,2),n=a[0],i=a[1],s=n.salePackageList,c=void 0===s?[]:s,o=n.salePackageHeaderConfig,r=(0,l.useCallback)((function(e,t){wx.j("c5R"),i.selectSalePackage(t)}),[]),m=(0,l.useCallback)((function(t){wx.j("B1z"),e.onClickDesc&&e.onClickDesc(t.descUrl)}),[]),d=(0,l.useCallback)((function(e){return wx.j("N2A"),l.createElement(ke,{item:e})}),[]),g=e.mock?e.salePackageList:c;return g.length>0?l.createElement(se,{renderTag:d,salePackageList:g,title:o.title,color:o.color,subTitle:o.subTitle,headerImage:o.image,onSelectPackage:r,onClickDesc:m,mock:e.mock}):null}var je=M({Component:ve,Loading:D({Component:ve,mockProps:{salePackageList:[{showPrice:200,sellType:2,discountServiceFee:100,displayQuality:100,title:"--------------",subTitle:"-----------------"},{showPrice:200,sellType:2,discountServiceFee:100,displayQuality:100,title:"-----",subTitle:"-----------------------"}],mock:!0}}),requiredMap:{loading:function(e){return e>2}}}),be=l.memo(je),Ce=a(81225);var Ne=(0,Ce.LU)((function(){return wx.j("obv"),(0,C.jsxs)(x.View,{className:"modal-explain-container",children:[(0,C.jsx)(x.View,{className:"title-view",children:(0,C.jsx)(x.Text,{children:"如何开具报销凭证"})}),(0,C.jsx)(x.View,{className:"desc",children:(0,C.jsxs)(x.Text,{children:[(0,C.jsx)(x.Text,{children:"支付成功后，查看订单，点击"}),(0,C.jsx)(x.Text,{className:"bold",children:"“报销凭证”"})]})}),(0,C.jsx)(x.View,{className:"image-container",children:(0,C.jsx)(x.Image,{className:"invoice-image",mode:"widthFix",src:"https://pages.c-ctrip.com/bus-images/busapp/book/book_invoice_explain.png"})})]})}));var Te=(0,Ce.LU)((function(e){var t=e.carrierInfo,a=e.sellerName,n=e.businessLicense;wx.j("oFX");var i=(0,l.useCallback)((function(){wx.j("lUP"),f().previewImage({urls:[n]})}),[n]);return(0,C.jsxs)(x.View,{className:"modal-seller-info-container",children:[(0,C.jsx)(x.View,{className:"title-view",children:(0,C.jsx)(x.Text,{children:"资质信息"})}),(0,C.jsx)(x.View,{className:"desc",children:(0,C.jsxs)(x.Text,{children:[(0,C.jsx)(x.Text,{className:"title",children:"承运方："}),(0,C.jsx)(x.Text,{children:t})]})}),(0,C.jsx)(x.View,{className:"desc",children:(0,C.jsxs)(x.Text,{children:[(0,C.jsx)(x.Text,{className:"title",children:"车票销售供应商："}),(0,C.jsx)(x.Text,{children:a})]})}),(0,C.jsx)(x.View,{className:"image-container",onClick:(0,r.trackFn)("clickImage--4cfb8",i),children:(0,C.jsx)(x.Image,{className:"invoice-image",mode:"widthFix",src:n})})]})})),ye=a(22937),Pe=k.uM.withTrace,Ee={personalPrivacy:"https://pages.c-ctrip.com/bus-resource/html/BUS-PersonalInformationProtectProtocol.html",bookNote:"https://pages.c-ctrip.com/bush5/busbooknotes.html"};var Ve=l.memo((function(e){wx.j("uC7");var t=u.Z.useModel("bookParams"),a=(0,h.Z)(t,2),n=a[0],i=(a[1],u.Z.useModel("bookSale")),s=(0,h.Z)(i,1)[0],c=n.busDetail,o=c||{},r=o.detail,m=(o.selectX,(null==r?void 0:r.tempFields)||{}),g=m.businessLicense,p=m.carrierInfo,f=m.sellerName,w=(m.sellerNote,(0,l.useMemo)((function(){wx.j("4Fk");var e=c.hasServicePrice,t=c.selectX,a=E().sales,n=null;if(t&&t.isInsurance&&t.selected&&!t.cancel){var i=(0,ye.Z)(t);n=(0,d.Z)((0,d.Z)({},t),{},{localClause:i})}var s=["汽车票"];return a.length>0&&s.push("附加选购产品"),e&&s.push("服务费"),{priceComposite:s.join("、"),insurance:n}}),[c,s])),v=w.priceComposite,j=w.insurance,b=(0,l.useCallback)(Pe((function(){wx.j("ru7"),Ne.show()})),[]),C=(0,l.useCallback)(Pe((function(){wx.j("EGN"),Te.show({carrierInfo:p,sellerName:f,businessLicense:g})})),[g,p,f]),N=(0,l.useCallback)(Pe((function(e){var t,a;wx.j("qFM");var n=null===(t=e.currentTarget)||void 0===t||null===(t=t.dataset)||void 0===t?void 0:t.type,i=(null===(a=e.currentTarget)||void 0===a||null===(a=a.dataset)||void 0===a?void 0:a.title)||"说明";n&&k.cg.navigateTo("web",{url:encodeURIComponent(Ee[n]),title:i,naviColor:"#0086f8"})})),[]),T=(0,l.useCallback)((function(e){wx.j("aRw"),k.cg.navigateTo(e.url,{},!1)}),[]);return l.createElement(x.View,{className:"tip-container"},l.createElement(x.View,{className:"tip-item-title"},"· 报销凭证"),l.createElement(x.View,{className:"tip-item-desc"},l.createElement(x.Text,null,"订单支付完成后可开具，安心购票"),l.createElement(x.Text,{id:y.Z.book.BCWBooking_Pay_ExpenseVoucher,className:"high-light",onClick:b},"查看申请入口")),l.createElement(x.View,{className:"tip-item-title"},"· 预订协议"),l.createElement(x.View,{className:"tip-item-desc"},l.createElement(x.Text,null,"汽车票供应商信息: ",f),l.createElement(x.Text,{id:y.Z.book.BCWBooking_Pay_EnterpriseQualification,className:"high-light",onClick:C},"查看资质")),l.createElement(x.View,{className:"tip-item-desc"},l.createElement(x.Text,null,"订单包含",v,",请您在提交订单前仔细阅读"),l.createElement(x.Text,{id:y.Z.book.BCWBooking_Pay_PrebookingAgreement,className:"high-light",onClick:N,"data-type":"bookNote","data-title":"汽车票预订协议"},"汽车票预订协议、"),l.createElement(x.Text,{className:"high-light",onClick:N,"data-type":"personalPrivacy","data-title":"个人信息授权声明"},"个人信息授权声明")),j&&l.createElement(l.Fragment,null,l.createElement(x.View,{className:"tip-item-title"},"· 投保说明"),l.createElement(x.View,{className:"tip-item-desc"},l.createElement(W,{showPre:!0,insurance:j,onClickClause:T}))))})),Ze=a(13699),Se=a(86308),Ie=a(67928),Le=a(70792),Me=a(20132),De=a(32180).window,qe=["allPassengerList"],Be=["allPassengerList"],Fe=k.uM.withTrace;function _e(e){var t=e.passenger,a=e.index,n=e.onToggleSelectPassenger,i=e.onEdit;wx.j("O5G");var s=u.Z.useModel("passengers"),c=(0,h.Z)(s,2),o=(c[0],c[1],(0,l.useCallback)(Fe((function(){wx.j("SkT"),i&&i(t,a)})),[t,a,i])),r=(0,l.useCallback)((function(){wx.j("Psn"),t&&t.idcard&&t.idcard.no?n&&n(t,a):o()}),[t,a,n,o]);return l.createElement(x.View,{className:"passenger-row ".concat(t.selected?"selected":"")},l.createElement(x.View,{className:"select-icon-container active-opacity",onClick:r},t.selected?l.createElement(x.View,{className:"iconfont icon-checked-round"}):l.createElement(x.View,{className:"iconfont icon-check-round"})),l.createElement(x.View,{className:"passenger-info",onClick:t.idcard&&t.idcard.no?function(){}:o},l.createElement(x.View,{className:"flex-row"},l.createElement(x.View,{className:"name"},t.name||"姓名"),l.createElement(x.View,{className:"type-tag"},t.ptypeText),t.isSelf&&l.createElement(x.View,{className:"type-tag"},"本人"),l.createElement(x.View,{className:"flex1"})),l.createElement(x.View,{className:"flex-row"},t.idcard&&t.idcard.no?l.createElement(l.Fragment,null,l.createElement(x.View,{className:"id-name"},t.idcard.text),l.createElement(x.View,{className:"id"},t.idcard.no)):l.createElement(x.View,{className:"id-placeholder"},"点击完善证件信息"))),l.createElement(x.View,{className:"flex1"}),l.createElement(x.View,{className:"edit-icon-container active-opacity",id:y.Z.book.BCWBooking_PassengerChange_EditPassenger,onClick:o},l.createElement(x.View,{className:"iconfont icon-edit-rect"})))}function Ue(e,t){switch(wx.j("kgS"),t.type){case"reset":var a=e.selectedIds,n=e.toggled,i=[],s=t.payload.map((function(e){wx.j("Ftd");var t=n?a.indexOf(e.id)>=0:e.selected;return t&&i.push(e.id),(0,d.Z)((0,d.Z)({},e),{},{selected:t})})),c=(0,Me.Do)(s),o=c.allPassengerList,r=(0,S.Z)(c,qe);return(0,d.Z)((0,d.Z)({},r),{},{allPassengerList:o,selectedIds:i});case"toggle":var l=t.payload,u=e.allPassengerList.map((function(e){return wx.j("bzM"),(0,d.Z)({},e)}));u[l].selected=!u[l].selected;var m=(0,Me.Do)(u),g=m.allPassengerList,h=(0,S.Z)(m,Be),p=[];return g.forEach((function(e){wx.j("s6s"),e.selected&&p.push(e.id)})),(0,d.Z)((0,d.Z)({},h),{},{allPassengerList:g,toggled:!0,selectedIds:p})}}function Oe(e){var t=e.onEditPassenger,a=e.onClose,n=e.onConfirm,i=e.onAddPassenger;wx.j("Z9H");var s=u.Z.useModel("passengers"),c=(0,h.Z)(s,2),o=c[0],r=(c[1],o.passengerList,o.allPassengerList),m=o.maxSaleTicketNumber,g=void 0===m?5:m,p=(o.isSaleChildTicket,o.isSaleTakeChildTicket,(0,l.useReducer)(Ue,{toggled:!1,selectedIds:[],allPassengerList:[],realNamePassenger:null,sortedPassengerList:[],selPassengerList:[],childCount:0,takeChildCount:0,adultCount:0,isHasAdult:!1})),f=(0,h.Z)(p,2),w=f[0],v=f[1],j=w.allPassengerList,C=w.adultCount,N=void 0===C?0:C,T=w.childCount,P=void 0===T?0:T,E=w.takeChildCount;(0,l.useLayoutEffect)((function(){wx.j("Kwa");var e=JSON.parse(JSON.stringify(r));v({type:"reset",payload:e})}),[r]);var V=(0,l.useCallback)(Fe((function(){wx.j("jeG");var e=(new De.Date).getTime(),t=j.map((function(t,a){return wx.j("JY2"),(0,d.Z)((0,d.Z)({},t),{},{_choosetime:t.selected?e-a:0,updateTime:t.selected?e-a:e-1e3-a})})),a=u.Z.getModelState("bookParams").busDetail.detail.buyTicketRule,i=void 0===a?{}:a;if(P+N>i.maxSaleTicketNumber){var s="一个订单最多只能添加".concat(i.maxSaleTicketNumber,"名乘客，超过请分批购买");k.Y8.showModal({title:"提示",content:s,showCancel:!1,success:function(e){wx.j("pxt"),console.log("用户点击确定")}})}else n&&n(t)})),[j,N,P,E]),Z=(0,l.useCallback)(Fe((function(){wx.j("ZhQ"),i&&i({showOcr:k.zB.supportOcrComponent})})),[]),S=(0,l.useCallback)(Fe((function(){wx.j("3MH"),i&&i({showOcr:k.zB.supportOcrComponent,autoScan:k.zB.supportOcrComponent})})),[]),I=(0,l.useCallback)((function(e,t){wx.j("Izx");var a=u.Z.getModelState("bookParams").busDetail.detail.buyTicketRule,n=z(e,{adultCount:N,childCount:P,takeChildCount:E,buyTicketRule:void 0===a?{}:a}),i=n.code,s=n.message;0!==i?k.Y8.showModal({title:"提示",content:s,showCancel:!1,success:function(e){wx.j("NBe"),console.log("用户点击确定")}}):v({type:"toggle",payload:t})}),[P,N,E]),L=(0,l.useCallback)((function(){wx.j("Lrj"),a&&a()}),[a]);return l.createElement(x.View,{className:"passenger-picker-view"},l.createElement(Le.Z,{className:"passenger-top-bar",left:l.createElement(x.View,{className:"left-item",onClick:L},l.createElement(x.View,{className:"iconfont icon-close"})),title:"选择乘车人"}),l.createElement(x.View,{className:"passenger-notice-container"},l.createElement(x.View,{className:"icon-font icon-warn"}),l.createElement(x.View,{className:"passenger-notice"},"一单最多添加",g,"人")),l.createElement(x.View,{className:"title-row"},l.createElement(x.View,{id:y.Z.book.BCWBooking_PassengerChange_AddPassenger,className:"add-button active-mask",onClick:Z},l.createElement(x.View,{className:"iconfont icon-add"}),l.createElement(x.View,null,"添加乘客")),k.zB.supportOcrComponent&&l.createElement(x.View,{id:y.Z.book.BCWBooking_PassengerChange_ScanIDCard,className:"add-button active-mask",onClick:S},l.createElement(x.View,{className:"iconfont icon-scan"}),l.createElement(x.View,null,"扫描证件添加"))),l.createElement(x.View,{className:"passenger-list-container"},j.map((function(e,a){return wx.j("khG"),l.createElement(l.Fragment,{key:e.id},l.createElement(_e,{passenger:e,onToggleSelectPassenger:I,index:a,onEdit:t}),a!==j.length-1&&l.createElement(x.View,{className:"separator"}))}))),l.createElement(b.Z,{className:"passenger-bottom-bar"},l.createElement(x.View,{className:"confirm-button",id:y.Z.book.BCWBooking_PassengerChange,onClick:V},"确认")))}var Re=function(e){var t=e.descItem;return e.index,wx.j("KJo"),(0,C.jsxs)(x.View,{className:"desc-content",children:["string"==typeof t.label&&(0,C.jsx)(x.Text,{className:"label",children:t.label}),"string"!=typeof t.label&&!!t.label&&t.label,"string"==typeof t.value&&(0,C.jsx)(x.Text,{className:"value",children:t.value}),"string"!=typeof t.value&&!!t.value&&t.value]})};function Ae(e){var t=e.desc;return wx.j("EUq"),Array.isArray(t)?t.map((function(e,t){return wx.j("D1c"),"string"==typeof e?(0,C.jsx)(x.View,{children:e},t):(0,C.jsx)(x.View,{className:"sub-desc ".concat(e.desc.length>8?"min":""),style:{color:e.color},children:e.desc},t)})):t}var We=function(e){var t=e.data;wx.j("p87"),console.log(t);var a=(0,l.useMemo)((function(){wx.j("RkI");var e=t[0],a=(0,P.Z)(t);return a.shift(),{head:e,body:a}}),[t]),n=a.head,i=a.body;return(0,C.jsx)(x.View,{className:"desc-table-container",children:(0,C.jsxs)(x.View,{className:"desc-table-view",children:[(0,C.jsx)(x.View,{className:"t-head",children:(0,C.jsxs)(x.View,{className:"t-tr",children:[(0,C.jsx)(x.View,{className:"t-th time-col",children:n.time}),(0,C.jsx)(x.View,{className:"t-th",children:n.type}),(0,C.jsx)(x.View,{className:"t-th desc-col",children:n.desc})]})}),(0,C.jsx)(x.View,{className:"t-body",children:i.map((function(e,t){return wx.j("FWs"),(0,C.jsxs)(x.View,{className:"t-tr",children:[(0,C.jsx)(x.View,{className:"t-td time-col",children:e.time}),(0,C.jsx)(x.View,{className:"t-td",children:(0,C.jsx)(x.View,{className:"t-div",children:e.list?e.list.map((function(e){return wx.j("erk"),(0,C.jsx)(x.View,{className:"t-sub-td",children:e.type})})):e.type})}),(0,C.jsx)(x.View,{className:"t-td",children:(0,C.jsx)(x.View,{className:"t-div",children:e.list?e.list.map((function(e){return wx.j("api"),(0,C.jsx)(x.View,{className:"t-sub-td",children:(0,C.jsx)(Ae,{desc:e.desc})})})):(0,C.jsx)(Ae,{desc:e.desc})})})]})}))})]})})};var Qe=function(e){var t=e.descBlock;e.index,wx.j("8VQ");var a=t.title,n=t.isTable,i=t.data;return(0,C.jsxs)(x.View,{className:"instruction-group",children:["string"==typeof a&&(0,C.jsx)(x.Text,{className:"group-title",children:a}),"string"!=typeof a&&!!a&&a,n?(0,C.jsx)(We,{data:i}):i.map((function(e,t){return wx.j("Wqi"),(0,C.jsx)(Re,{descItem:e,index:t})}))]})},Ye=a(32253);function Xe(){wx.j("zAE");var e=u.Z.getModelState("bookParams"),t=u.Z.getModelState("bookSale"),a=e.busDetail,n=(void 0===a?{}:a).selectX,i=t.insuranceList,s=t.salePackageList,c=[];i&&i.length>0&&(c=c.concat(i)),s&&s.length>0&&(c=c.concat(s));for(var o=[],r=!!n,l=0;l<c.length;l++){var m=c[l];0!=m.packageCode&&(o.push(m),m.isInsurance),n&&(n.packageCode===m.packageCode||n.isInsurance&&m.isInsurance)&&(r=!1)}r&&0!=n.packageCode&&(n.isInsurance,o=[n].concat((0,P.Z)(o)));var d=o.filter((function(e){wx.j("eM4");var t=e.type,a=e.extraMap,n=void 0===a?{}:a;if(t&&t.indexOf("easyRefund")>=0||n&&n.packageType&&n.packageType.indexOf("easyRefund")>=0)return!0}));return{sales:o,easyRefundSales:d,hasEasyRefund:d.length>0}}function He(e){var t=e.item,a=e.index,n=e.refundPrice;wx.j("ofR");var i=(0,l.useCallback)((function(){wx.j("WEq"),u.Z.getModelDispatchers("bookSale").toggleCheckItem(t)}),[t,a]),s=(0,l.useCallback)((function(){wx.j("Qhn"),t.descUrl&&k.cg.navigateTo(t.descUrl,{},!1)}),[t]),c=(n||{}).maxRefundPrice;return(0,C.jsxs)(x.View,{className:"easy-refund-item ".concat(t.selected?"selected":""),children:[(0,C.jsxs)(x.View,{className:"title-wrap",children:[(0,C.jsxs)(x.View,{className:"title-row",children:[(0,C.jsx)(x.Image,{className:"icon-image",src:"https://pages.c-ctrip.com/bus-images/busapp/easy_refund_".concat(t.selected?"select":"unselect","_icon.png")}),t.selected?(0,C.jsxs)(x.Text,{children:[(0,C.jsx)(x.Text,{children:"您已享"}),(0,C.jsx)(x.Text,{className:"select-highlight",children:"安心退"}),(0,C.jsx)(x.Text,{children:"保障"})]}):(0,C.jsxs)(x.Text,{children:[(0,C.jsx)(x.Text,{children:"担心会退票？为你推荐"}),(0,C.jsx)(x.Text,{className:"unselect-highlight",children:"安心退"})]})]}),(0,C.jsx)(x.View,{className:"sub-title",onClick:(0,r.trackFn)("gotoDesc--1c12e",s),children:(0,C.jsxs)(x.Text,{children:[(0,C.jsx)(x.Text,{children:"退票后预计最高赔付"}),(0,C.jsxs)(x.Text,{style:{color:t.checked?"#00B87A":"#FF7700"},children:[c||0,"元"]}),(0,C.jsx)(x.Text,{children:"现金+"}),(0,C.jsx)(x.Text,{style:{color:t.checked?"#00B87A":"#FF7700"},children:"100元"}),(0,C.jsx)(x.Text,{children:"租车券"}),(0,C.jsx)(x.Text,{className:"icon-font icon-arrow-right"})]})})]}),(0,C.jsxs)(x.View,{className:"check-box",onClick:(0,r.trackFn)("toggleCheck--dcb24",i),children:[(0,C.jsxs)(x.Text,{className:"price",children:["¥",t.payPrice]}),(0,C.jsx)(x.View,{className:"icon-font ".concat(t.selected?"icon-checked-round":"icon-check-round")})]})]})}var Ge=function(e){var t=e.sales,a=e.refundPrice;return wx.j("tUt"),(0,C.jsx)(x.View,{children:t.map((function(e,t){return wx.j("bH8"),(0,C.jsx)(He,{item:e,index:t,refundPrice:a})}))})},ze=k.uM.withTrace;function Je(e){var t=e.desc,a=e.gotoStationMap;return wx.j("Gwu"),(0,C.jsx)(x.View,{className:"flex1",onClick:(0,r.trackFn)("gotoStationMap--4ebef",a),children:(0,C.jsxs)(x.Text,{className:"desc value high-light",children:[(0,C.jsx)(x.Text,{className:"icon-font icon-location"}),(0,C.jsx)(x.Text,{children:t})]})})}var Ke=function(e){var t=e.headerImg,a=e.ticketExplainJsonData,n=e.returnRuleJsonData,i=e.fromStationInfo,s=e.gotoMap;wx.j("Lg7");var c=u.Z.useModel("bookParams"),o=(0,h.Z)(c,1)[0],m=u.Z.useModel("bookSale"),g=(0,h.Z)(m,1)[0],p=u.Z.useModel("passengers"),f=(0,h.Z)(p,1)[0],w=o.busDetail.selectX,k=g.salePackageList,v=g.insuranceList,j=f.selPassengerList,b=(0,l.useState)(0),N=(0,h.Z)(b,2),T=N[0],P=N[1],E=(0,l.useState)(""),V=(0,h.Z)(E,2),Z=V[0],S=V[1],I=(0,l.useCallback)((function(){wx.j("voQ"),s&&s(i)}),[i]),L=(0,l.useMemo)((function(){wx.j("Hvj");var e=Xe(),t=e.easyRefundSales,i=e.hasEasyRefund,s=[];if(n){var c=[];try{var o=n&&JSON.parse(n),r=o["退票收费规则"]||[],l=i,u=!1;(t||[]).forEach((function(e){wx.j("120"),e.selected&&(u=!0)})),r.forEach((function(e,t){if(wx.j("goe"),0===t){var a=e.table,n=((void 0===a?{}:a)||{}).data,i=void 0===n?[]:n;i=i.map((function(e){wx.j("3cD");var t=(0,d.Z)({},e);return t.list&&(t.list=t.list.map((function(e){wx.j("y99");var t=(0,d.Z)({},e);return l&&t.refundDesc&&(t.desc=[{desc:t.desc},{desc:"安心退 可返现￥".concat(t.refundDesc),color:u?"#00B87A":"#FF6600"}]),t}))),t})),c.push({title:"退票收费规则",isTable:!0,data:i})}else c.push({title:"",data:[{label:e.title,value:e.desc}]})}));var m=o.easyRefund;j.length>0&&l&&c.push({layoutType:"vertical",data:[{label:null,value:(0,C.jsx)(x.View,{style:{width:"100%"},children:(0,C.jsx)(Ge,{refundPrice:m,sales:t})})}]});var g=o["改签"]||[];c.push({title:"改签",data:g.map((function(e){return{label:null,value:e.desc}}))}),s.push({id:"cancellation_rules",tabId:y.Z.book.BCWBooking_TripInfo_NoticeRefundRule,label:"退改规则",data:c})}catch(e){console.error(e)}}if(a){var h=[];try{var p=a&&JSON.parse(a);Object.keys(p).forEach((function(e,t){wx.j("NUS"),h.push({title:e,data:p[e].map((function(e){wx.j("O3Y");var t=e.station;return{label:e.title,value:t?(0,C.jsx)(Je,{desc:e.desc,gotoStationMap:I}):e.desc}}))})})),s.push({id:"buy_instruction",tabId:y.Z.book.BCWBooking_TripInfo_NoticeBuyExplanation,label:"购取说明",data:h})}catch(e){console.log(e)}}return s}),[I,t,a,n,w,v,k,j]),M=(0,l.useCallback)((function(e){wx.j("rSH"),P(e);var t=L[e].id;S(t),setTimeout((function(){wx.j("PM1"),S("")}),100)}),[L]),D=(0,l.useRef)(0),q=(0,l.useCallback)((0,Ye.Z)((function(e){wx.j("a0c");var t=e-D.current;t<-50?P(0):t>=0&&P(1)}),16,{trailing:!0}),[]),B=(0,l.useCallback)((function(e){wx.j("H8I");var t=e.detail.scrollTop;L.length>1&&q(t)}),[L]),F=(0,l.useCallback)((function(e){wx.j("ajb"),L.length>1&&(0,Se.M)("#cancellation_rules").then((function(e){wx.j("5b1"),console.log("#cancellation_rules---",e),e&&(D.current=e.bottom-e.top)}))}),[L]);return(0,C.jsxs)(x.View,{className:"bus-desc-container",children:[(0,C.jsx)(x.View,{className:"title-view ",children:(0,C.jsx)(x.Image,{className:"logo-image",mode:"aspectFit",src:t||"https://pages.c-ctrip.com/bus-images/busapp/serviceensure/service_ensure_header.png"})}),L&&L.length>1&&(0,C.jsx)(x.View,{className:"tab-view",children:L.map((function(e,t){return(0,C.jsxs)(x.View,{id:e.tabId,className:"tab-item",onClick:(0,r.trackFn)(e.tabId+e.id,ze((function(){wx.j("KJu"),M(t)}))),children:[(0,C.jsx)(x.View,{className:"title-text ".concat(e.id===L[T].id?"selected":""),children:e.label}),(0,C.jsx)(x.View,{className:"bottom-bar ".concat(e.id===L[T].id?"selected":"")})]},e.id)}))}),(0,C.jsx)(x.View,{className:"scroll-view-container",children:(0,C.jsx)(x.ScrollView,{className:"scroll-view",id:"desc-scroll-view",scrollY:!0,enhanced:!0,ref:F,onScroll:(0,r.trackFn)("desc-scroll-view",B),scrollIntoView:Z,children:(0,C.jsx)(x.View,{className:"scroll-content",children:L.map((function(e,t){return wx.j("38l"),(0,C.jsx)(x.View,{className:"desc-page",id:e.id,children:e.data.map((function(e,t){return wx.j("Mzv"),(0,C.jsx)(Qe,{descBlock:e,index:t},t)}))},e.id)}))})})})]})},$e=(0,Ce.LU)(Ke);var et=k._.isEmpty;function tt(e,t){var a=t.adultCount,n=t.childCount,i=(t.takeChildCount,t.realNamePassenger);wx.j("uAi"),e.title,e.payShowPrice,e.giveProduct,e.giveActivitys;var s=e.extraMap,c=e.sellType,o=0!=e.supChild?n+a:a,r=1==c?o:1,l=1==c?"人":"份";if(3===c&&s){var u=s.gradeQuality,m=void 0===u?0:u,d=s.memberQuality,g=void 0===d?0:d,h=s.aliQuality,p=void 0===h?0:h,f=s.marketingQuality,x=void 0===f?0:f,w=s.newGuestQuality;s.newGuestPackageCode,s.memberPackageCode,s.gradePackageCode,s.aliPackageCode,s.marketingPackageCode,w?r=o>w?w:o:(qualityCount=g+p+x,et(i)||(qualityCount+=m?1:0),r=o>qualityCount?qualityCount:o),l="次"}return{sellCount:r,unit:l}}function at(e){wx.j("kcP"),(0,l.useEffect)((function(){wx.j("cyH");var e=u.Z.getModelDispatchers("bookParams"),t=function(){wx.j("ljk");var e=u.Z.getModelState("bookParams"),t=u.Z.getModelState("passengers"),a=t.isSaleChildTicket,n=t.isSaleTakeChildTicket,i=t.adultCount,s=t.childCount,c=t.takeChildCount,o=e.busDetail,r=(void 0===o?{}:o).detail,l=void 0===r?{}:r,m=[],d=[],g=l.serviceChargeInfo,h=(l.isPresale,l.ticketUnitSalePrice),p=l.childTicketUnitSalePrice||h,f=l.ticketUnitOriginalPrice||l.ticketUnitSalePrice,x=l.childTicketUnitOriginalPrice||f,w=0,k=0,v="人";if(i>0){var j={name:a||n?"成人票":"票价",price:h,count:i,unit:v,priceInfo:"¥".concat(h," x ").concat(i).concat(v)};d.push(j),w+=h*i,k+=f*i}if(s>0){var b={name:"儿童票",price:p,count:s,unit:v,priceInfo:"¥".concat(p," x ").concat(s).concat(v)};d.push(b),w+=p*s,k+=x*i}if(c>0){var C={name:"免票携童",price:0,count:c,unit:v,priceInfo:"¥".concat(0," x ",c).concat(v)};d.push(C)}if(g&&g.price>0){var N={name:g.title,price:g.price,count:i+s,showExplain:!0,unit:v,priceInfo:"¥".concat(g.price," x ").concat(i+s).concat(v)};d.push(N),w+=g.price*(i+s),k+=g.price*(i+s)}return w=1*w.toFixed(2),k=1*k.toFixed(2),m.push({title:"车票",list:d,totalPrice:w,totalOriginPrice:k}),{totalPrice:w,totalOriginPrice:k,priceList:m}}(),a=function(){wx.j("YhU");var e,t=E().sales,a=u.Z.getModelState("passengers"),n=(a.isSaleChildTicket,a.isSaleTakeChildTicket,a.adultCount),i=a.childCount,s=a.takeChildCount,c=a.realNamePassenger,o=[],r=[],l=0;return t.forEach((function(e){if(wx.j("Gul"),"0"!==e.packageCode&&"x_original"!==e.channelName&&(e.selected||e.open)&&!e.canceled){var t=e.title,a=e.payShowPrice,o=e.giveProduct,u=e.giveActivitys,m=tt(e,{adultCount:n,childCount:i,takeChildCount:s,realNamePassenger:c}),d=m.sellCount,g=m.unit,h={name:t,price:a,count:d,priceInfo:"¥".concat(a," x ").concat(d).concat(g),unit:g};u&&(h.giveActivitys=u.map((function(e){return{name:e.title,price:e.showPrice,count:d,unit:g}}))),o&&(h.giveProduct={name:o.title||"赠送产品",price:o.showPrice,count:d,priceInfo:"¥".concat(o.showPrice," x ").concat(d).concat(g),unit:g}),r.push(h),l+=d*a}})),e=1*(l=1*l.toFixed(2)).toFixed(2),r.length>0&&o.push({title:"增值产品",list:r,totalPrice:l,totalOriginPrice:e}),{totalPrice:l,totalOriginPrice:e,priceList:o}}(),n=function(){wx.j("fP0");var e,t=u.Z.getModelState("coupon").checkedCoupon,a=[],n=[],i=0;if(t){var s={icon:"券",name:t.displayName,price:t.deductionAmount,count:1,priceInfo:"-¥".concat(t.deductionAmount),unit:""};n.push(s),i+=t.deductionAmount}return e=i=1*i.toFixed(2),n.length>0&&a.push({type:"deduction",title:"下单优惠",list:n,totalPrice:i,totalOriginPrice:e}),{totalPrice:i,totalOriginPrice:e,priceList:a}}(),i=t.totalPrice+a.totalPrice-n.totalPrice,s=t.totalOriginPrice+a.totalOriginPrice-n.totalOriginPrice,c=[].concat((0,P.Z)(t.priceList),(0,P.Z)(a.priceList),(0,P.Z)(n.priceList));e.update({totalPrice:i,totalOriginPrice:s,priceList:c,savePrice:n.totalPrice})}),e)}var nt=(0,Ce.LU)((function(e){var t=e.serviceFeeExplainData,a=e.hide;return wx.j("jjD"),(0,C.jsxs)(x.View,{className:"servicefee-container",children:[(0,C.jsx)(x.View,{className:"servicefee-head",children:(0,C.jsx)(x.View,{className:"title",children:"服务费说明"})}),(0,C.jsx)(x.Image,{className:"servicefee-image",src:"https://pages.c-ctrip.com/bus-images/busapp/rnbus/cious/serviceFeeDescBg.png"}),(0,C.jsxs)(x.View,{className:"servicefee-content",children:[t.content.map((function(e,t){return wx.j("9yq"),(0,C.jsxs)(x.View,{className:"text-content",children:[(0,C.jsx)(x.View,{className:"descTit",children:e.title}),e.desc.map((function(t,a){return wx.j("Iv4"),(0,C.jsxs)(x.View,{className:"item-content",children:[e.desc.length>1&&(0,C.jsx)(x.View,{className:"item-icon"}),(0,C.jsx)(x.Text,{children:t})]})}))]},t)})),(0,C.jsx)(x.View,{className:"desc",children:t.desc}),(0,C.jsx)(x.View,{className:"button",onClick:(0,r.trackFn)("hide--ba46f",a),children:"继续购票"})]})]})}));function it(e){return st.apply(this,arguments)}function st(){return(st=(0,g.Z)((0,m.Z)().m((function e(t){return(0,m.Z)().w((function(e){for(;;)switch(e.n){case 0:return wx.j("k0W"),e.a(2,(0,d.Z)((0,d.Z)((0,d.Z)((0,d.Z)((0,d.Z)((0,d.Z)((0,d.Z)({},mt()),ut()),lt()),rt()),ot()),ct()),{},{busParams:{payMethod:"afterPay"===t?1:2,channelId:"1",activityId:"0"}}))}}),e)})))).apply(this,arguments)}function ct(){return wx.j("0lt"),{usedCardTypeList:[]}}function ot(){wx.j("8Zw");var e=E().sales,t=u.Z.getModelState("passengers"),a=t.adultCount,n=t.childCount,i=t.takeChildCount,s=t.realNamePassenger,c=[];return e.forEach((function(e){if(wx.j("Ifi"),"0"!==e.packageCode&&(e.selected||e.open)&&!e.canceled){var t=e.extraInfo,o=e.sellType,r=e.channelId,l=e.packageCode,u="x"===e.xPosition?1:"list"===e.xPosition?5:2,m=tt(e,{adultCount:a,childCount:n,takeChildCount:i,realNamePassenger:s}).sellCount;if(3!==o||k._.isEmpty(t))c.push({packageCode:l,buyNumber:m,channelId:r,page:u});else{var d=t.gradeQuality,g=void 0===d?0:d,h=t.memberQuality,p=void 0===h?0:h,f=t.aliQuality,x=void 0===f?0:f,w=t.marketingQuality,v=void 0===w?0:w,j=t.newGuestQuality,b=t.newGuestPackageCode,C=t.memberPackageCode,N=t.gradePackageCode,T=t.aliPackageCode,y=t.marketingPackageCode;if(j)c.push({packageCode:b,buyNumber:m,channelId:r,page:u});else{var P=count;if(!k._.isEmpty(s)&&g&&c.push({packageCode:N,buyNumber:1,channelId:r,page:u}),P>0&&p){var E=p>P?P:p;c.push({packageCode:C,buyNumber:E,channelId:r,page:u}),P-=E}if(P>0&&x){var V=x>P?P:x;c.push({packageCode:T,buyNumber:V,channelId:r,page:u}),P-=V}if(P>0&&v){var Z=v>P?P:v;c.push({packageCode:y,buyNumber:Z,channelId:r,page:getChannelPage({channelId:r,xPackage:xPackage})}),P-=Z}}}}})),{appendProductList:c}}function rt(){wx.j("p8l");var e=u.Z.getModelState("coupon").checkedCoupon;return{couponCode:k._.isEmpty(e)?"":e.couponCode}}function lt(){wx.j("RES");var e=k.Y8.mkt.getUnion(),t=(0,Ie.So)(),a=u.Z.getModelState("bookParams"),n=k.cQ.getUtmSource(),i=((null==a?void 0:a.busDetail)||{}).scanId;return{union:{awakeUnion:JSON.stringify(e||{}),clientType:t.platform+k.zB.suffix,clientVersion:k.zB.client_version||t.version,clientId:k.Y8.clientID,utmSource:n,vid:k.z4.vid||"",allianceId:""+((e||{}).allianceid||""),sid:""+((e||{}).sid||""),ouid:""+((e||{}).ouid||""),sourceId:""+((e||{}).sourceid||""),scanId:i}}}function ut(){var e,t;wx.j("xO9");var a=u.Z.getModelState("passengers"),n=u.Z.getModelState("bookParams"),i=a.selPassengerList,s=n.policyHolder,c=void 0===s?{}:s,o=n.phoneNumber,r={},l=i.map((function(e){wx.j("Xw2");var t,a=!1;switch(r&&r.name||e.isChildTicket||e.isTakeChildTicket||(a=!0,r=e),(e.passengerType||"A").toUpperCase()){case"X":case"T":case"TC":t=3;break;case"C":t=2;break;case"A":t=1;break;default:t=1}var n=e.idcard;return{name:e.name,firstName:e.firstName||"",lastName:e.lastName||"",passengerType:t,birth:e.birth||"",nationality:e.nationality||"",idCard:[{idType:n.type,idNum:n.cardNo,cardCount:null,visaDate:n.cardTimelimit||"",effectiveDate:null,chinaEntry:null,taiwanEntry:null}],stayDays:null,address:null,mobile:e.mobilePhone||"",fetcher:a,policyHolder:c.parentName?{name:c.parentName||"",idNum:c.parentIdNumber||"",idType:"1"}:null}})),m={name:r.name||"",lastName:r.lastName||"",firstName:r.firstName||"",idNum:(null===(e=r.idcard)||void 0===e?void 0:e.cardNo)||"",idType:(null===(t=r.idcard)||void 0===t?void 0:t.type)||"",contactMobile:o||"",contactAreaCode:r.countryCode||"",contactEmail:r.contactEmail||""};return{passengers:l,ticketCnt:l.length,fetcher:m}}function mt(){wx.j("Pnv");var e=u.Z.getModelState("bookParams"),t=k.cQ.getUtmSource().indexOf("ctripwx")>=0,a=(null==e?void 0:e.busDetail)||{},n=a.detail,i=a.alternativeData,s=n.fromCity,c=n.toCity,o=n.fromStation,r=n.toStation,l=n.fromDate,m=n.fromTime,d=(n.endTime,n.tempFields),g=void 0===d?{}:d,h=n.symbol,p=n.busNumber,f=(n.shiftType,n.isPresale),x=g.website,w=g.webiste;return{productLine:1,fromCity:s,toCity:c,fromStation:o,toStation:r,fromDate:l,fromTime:m,website:x||w,lineCode:h,number:p,alternative:i,useRedPackage:!f&&!t}}var dt=a(32180).window;var gt=a(32180).window;function ht(){wx.j("ZFn");var e=u.Z.getModelState("passengers"),t=u.Z.getModelState("bookParams"),a=e.selPassengerList,n=t.policyHolder,i=void 0===n?{}:n,s=t.phoneNumber,c=t.confirmChildInfo,o=void 0!==c&&c;if(0==a.length)return{code:1,message:"请至少选择一名乘客"};if(!function(e){return wx.j("ObX"),e=(e||"").trim().replace(/\s/gi,""),/^1[3-9]\d{9}/.test(e)}(s))return{code:2,message:"请输入正确手机号码"};if(E().hasInsurance){var r=function(e){wx.j("glz");var t=0,a="",n=!1,i=!1;if(e.length>0){for(var s=0;s<e.length;s++){var c=e[s];if(!c.idcard||1!==parseInt(c.idcard.cardType,10)){t=3,a="乘客 ".concat(c.name," 证件格式不支持投保，请填写最新一代身份证号码");break}if(!c.idcard.cardNo||18!=c.idcard.cardNo.length){t=4,errMsg="乘客 ".concat(c.name," 证件格式不支持投保，请填写最新一代身份证号码");break}var o=1*(new dt.Date).format("yyyyMMdd");o-(c.birth||o+"").replace(/-/g,"")>18e4?n=!0:i=!0}0===t&&!n&&i&&(t=5,a="目前保险不支持未成年人投保，请补充【父/母身份证信息】投保")}return{code:t,message:a}}(a),l=r.code,m=r.message;if(0!=l)return 5===l&&i&&i.parentName&&i.parentIdNumber?{code:0}:{code:l,message:m}}var d=function(e){wx.j("UEH");var t=!1,a=!1;if(e.length>0)for(var n=0;n<e.length;n++){var i=e[n],s=i.birth;!s&&i.idcard&&1===parseInt(i.idcard.cardType,10)&&i.idcard.cardNo&&18==i.idcard.cardNo.length&&(s=(0,Me.hk)(i.idcard.cardNo));var c=1*(new gt.Date).format("yyyyMMdd"),o=1*(s||"").replace(/-/g,"");isNaN(o)||c-o>18e4?t=!0:a=!0}return{hasAdult:t,hasChild:a}}(a),g=d.hasChild;return d.hasAdult,g&&!o?{code:6,message:"本人是订单中的未成年人监护人或已征得其监护人同意，允许平台提供产品或服务为目的处理未成年人信息"}:{code:0}}var pt=l.memo((function(e){var t=e.confirmChildInfoMessage,a=e.confirmChildInfo,n=e.showConfirmChildInfo,i=e.className,s=void 0===i?"":i,c=e.onCheck;return wx.j("LLz"),(0,C.jsx)(x.View,{id:"confirm-info-view",children:n&&(0,C.jsxs)(x.View,{className:"confirm-info-view ".concat(s||""),onClick:(0,r.trackFn)("confirm-info-view--onCheck--4cdc8",c),children:[(0,C.jsx)(x.View,{className:"check ",children:(0,C.jsx)(x.View,{className:"icon-font ".concat(a?"icon-checked-round":"icon-check-round"," ")})}),(0,C.jsx)(x.View,{className:"confirm-info-text",children:t})]})})})),ft=a(45023);var xt=(0,Ce.LU)((function(e){var t=e.message,a=e.onCancel,n=e.onConfirm,i=(e.hide,e.idCardNo),s=e.name;wx.j("Y6H");var c=(0,l.useReducer)((function(e,t){return wx.j("421"),(0,d.Z)((0,d.Z)({},e),t.payload)}),{idCardNo:i||"",name:s||""}),o=(0,h.Z)(c,2),u=o[0],m=u.idCardNo,g=u.name,p=o[1],f=(0,l.useCallback)((function(e){wx.j("CBi"),console.log(e),p({type:"change",payload:(0,ft.Z)({},e.currentTarget.id,e.detail.value)})}),[]),w=(0,l.useCallback)((function(e){wx.j("lD7"),a&&a()}),[]),k=(0,l.useCallback)((function(e){wx.j("uUu"),n&&n({idCardNo:m,name:g})}),[m,g]);return(0,C.jsx)(x.View,{className:"modal-insurance-parent-container ",children:(0,C.jsxs)(x.View,{className:"insurance-parent",children:[(0,C.jsx)(x.View,{className:"title",children:"温馨提示"}),(0,C.jsx)(x.View,{className:"desc",children:t}),(0,C.jsx)(J.Z,{title:"父/母姓名：",children:(0,C.jsx)(x.Input,{className:"input",placeholder:"请填写姓名",maxlength:14,type:"text",id:"name",value:g,cursor:-1,onChange:f,onInput:(0,r.trackFn)("name",f),onConfirm:f,onBlur:(0,r.trackFn)("name",f),onFocus:f})}),(0,C.jsx)(J.Z,{title:"身份证：",children:(0,C.jsx)(x.Input,{className:"input",placeholder:"请填写证件号码",maxlength:18,type:"idcard",id:"idCardNo",cursor:-1,value:m,onChange:f,onInput:(0,r.trackFn)("idCardNo",f),onConfirm:f,onBlur:(0,r.trackFn)("idCardNo",f),onFocus:f})}),(0,C.jsxs)(x.View,{className:"button-row",children:[(0,C.jsx)(x.View,{className:"button left",onClick:(0,r.trackFn)("cancel--f1fb7",w),children:"取消保险"}),(0,C.jsx)(x.View,{className:"button right",onClick:(0,r.trackFn)("confirmParentInfo--bd120",k),children:"获得保障"})]})]})})}),{style:{backgroundColor:"transparent"},close:{hidden:!0},mask:{enableClose:!1}}),wt=a(14020),kt=["loading"];function vt(e){var t=e.item,a=e.index,n=e.isLast;wx.j("s2W");var i=(0,l.useCallback)((function(e){wx.j("Dtm"),t.action&&t.action()}),[t]);return l.createElement(l.Fragment,{key:a},l.createElement(J.Z,{title:l.createElement(x.View,{className:"title-row"},t.icon&&l.createElement(x.View,{className:"icon"},t.icon),Array.isArray(t.title)?l.createElement(x.Text,null,t.title.map((function(e,t){return wx.j("G6t"),l.createElement(x.Text,{key:t,className:"".concat(e.highLight?"highlight":"")},e.text)}))):l.createElement(x.Text,null,t.title)),titleClass:"save-item-title",childContainerClass:"desc-container"},l.createElement(x.View,{className:"desc-view",onClick:i},l.createElement(x.Text,{className:"price"},t.desc),t.actionIcon&&l.createElement(x.Text,{className:"icon-font ".concat(t.actionIcon)}))),!n&&l.createElement(x.View,{className:"separator"}))}var jt=l.memo((function(e){e.loading;var t=(0,S.Z)(e,kt);wx.j("nai");var a=u.Z.useModel("coupon"),n=(0,h.Z)(a,1)[0],i=u.Z.useModel("bookParams"),s=(0,h.Z)(i,1)[0].savePrice,c=n.checkedCoupon,o=n.userCheckNotUseCoupon,r=n.couponList,m=n.hotelCoupon,d=(0,l.useMemo)((function(){wx.j("vWr");var e=[],a="";a=r.length>0?"请选择优惠券":"无可用优惠券";var n=0,i="";c&&(a=c.displayName,n=c.deductionAmount,i="-¥".concat(n)),o&&(a="不使用优惠券");return e.push({id:"coupon-row",title:a,icon:"券",desc:i,action:function(){wx.j("5TU"),t.onToCouponPage&&t.onToCouponPage()},actionIcon:"icon-arrow-right"}),m&&m.hotelCouponDesc&&e.push({id:"hotel-coupon-row",title:m.hotelCouponDesc,icon:"赠",desc:"",action:function(){},actionIcon:""}),e}),[r,c,o,m]);return d.length>0?l.createElement(x.View,{className:"save-container-view"},l.createElement(J.Z,{title:"下单优惠",titleClass:"save-group-title",childContainerClass:"title-container"},l.createElement(x.View,{className:"desc-view"},l.createElement(x.Text,null,"共省："),l.createElement(x.Text,{className:"price"},"-¥",s))),l.createElement(x.View,{className:"separator"}),d.map((function(e,t){return wx.j("Tw0"),l.createElement(vt,{item:e,index:t,isLast:t===d.length-1})}))):null})),bt=a(45130);function Ct(e,t){wx.j("0pO");var a=function(){wx.j("Ptn");var e=u.Z.getModelState("bookSale").recommendList,t=E().hasInsurance,a=Xe().sales;if(e&&e.length>0){var n=null;e:for(var i=0;i<e.length;i++){var s=e[i];if(!s.isInsurance||!t)for(var c=0;c<a.length;c++){var o=a[c];if(o.packageCode===s.packageCode&&!o.selected){n=s;break e}}}return n}return null}();if(a)var n=bt.Z.show({data:a,fromPage:"book",showCloseIcon:!0,onCancelClick:function(){wx.j("eZU"),bt.Z.hide(n),t()},onConfirmClick:function(){wx.j("XAm"),bt.Z.hide(n),e(a)},onPressDetail:function(e){wx.j("Fb6");var t=e||{},a=t.descUrl,n=t.title;if(t.channelName,a){var i="uat"===k.z4.env?"https://m.uat.qa.nt.ctripcorp.com":"https://m.ctrip.com",s="".concat(i,"/webapp/bus/support?hideNavbar=1&seo=0&title=").concat(n,"&url=").concat(encodeURIComponent(a));k.cg.navigateTo(s,{},!1)}},onClose:function(){wx.j("pBu"),console.log("close----",close)}},{mask:{enableClose:!1,callback:function(){}}});else t()}var Nt,Tt=a(28612),yt=k.uM.withTrace,Pt=(0,Ie.R2)(),Et=Pt.top,Vt={"--safe-padding-bottom":Pt.bottom+"px","--status-bar-height":Et+"px","--nav-bar-height":(0,Ie.tL)()+"px"};function Zt(e){var t=e.params;wx.j("gLp");var a=(0,l.useState)(""),n=(0,h.Z)(a,2),i=n[0],s=n[1],c=(0,l.useCallback)((function(e){wx.j("aOl"),s(e),setTimeout((function(){wx.j("lg5"),s()}),1e3)}),[]),o=(0,l.useState)(0),p=(0,h.Z)(o,2),v=p[0],j=p[1],b=u.Z.useModel("bookParams"),C=(0,h.Z)(b,2),N=C[0],T=C[1],P=u.Z.useModel("passengers"),E=(0,h.Z)(P,2),V=E[0],S=E[1],I=u.Z.useModel("bookSale"),L=(0,h.Z)(I,2),M=L[0],D=L[1],q=u.Z.useModel("coupon"),B=(0,h.Z)(q,2),F=B[0],_=B[1];(0,l.useLayoutEffect)((function(){wx.j("oD9");var e=k.WE.parseURLParam(t);return(0,g.Z)((0,m.Z)().m((function t(){var a,n,i,s,c,o,r,l,g,h,p;return(0,m.Z)().w((function(t){for(;;)switch(t.n){case 0:return wx.j("pNf"),t.n=1,T.getBusDetail(e);case 1:if(t.v){t.n=2;break}return t.a(2);case 2:return t.n=3,S.useCommonPassenger();case 3:return t.n=4,T.getStoredPhoneNumber();case 4:return j(1),a=u.Z.getModelState("bookParams"),n=a.busDetail,i=a.phoneNumber,z.current=i,c=(s=n||{}).selectX,o=s.detail,r=(0,wt.Z)({selectX:c,detail:o}),l=r.couponParams,g=r.exclusionPackageCode,r.exclusionProducts,h=r.channelId,t.n=5,D.getBookActivityList((0,d.Z)((0,d.Z)({},e),{},{exclusionPackageCode:g,channelId:h,selectX:c}));case 5:return p=t.v,j(2),p&&p.salePackageList&&p.salePackageList.length>0?setTimeout((function(){wx.j("xwg"),j(3)}),200):j(3),t.n=6,_.getCouponList(l);case 6:return t.n=7,_.getHotelCoupon();case 7:j(4);case 8:return t.a(2)}}),t)})))(),(0,Se.M)("page-container",{node:!0,context:!0}).then((function(e){wx.j("Nml"),console.log("page-elee----",e)})),k.fd.watch("usedCoupon",(function(e){wx.j("WBF"),Array.isArray(e)&&(0===e.length?_.unSelectCoupon():_.onSelectCoupon(e[0]))})),function(){wx.j("D3w"),k.fd.removeWatch("usedCoupon"),_.clear(),D.clear(),T.clear(),S.clear()}}),[t]);var U=V.passengerList,R=V.showPsgLength,A=V.selPassengerList,W=(V.maxSaleTicketNumber,V.isSaleChildTicket,V.isSaleTakeChildTicket,V.adultCount,V.childCount,V.takeChildCount,N.busDetail),Q=void 0===W?{}:W,Y=(N.phoneNumber,N.showPriceDetail,N.confirmChildInfo),X=N.showConfirmChildInfo,H=N.confirmChildInfoMessage,z=(N.enableBackupLine,(0,l.useRef)("")),K=F.checkedCoupon,$=Q.detail,ee=void 0===$?{}:$,te=Q.selectX,ne=M.insuranceList,ie=M.salePackageList,se=Q.title;(0,l.useEffect)((function(){wx.j("vTY"),T.clear()}),[]),(0,l.useEffect)((function(){wx.j("XQQ"),_.updateCouponList()}),[A,A,ee,te,ne,ie]),at([A,ee,te,ne,ie,K]);var ce=(0,l.useCallback)(function(){var e=(0,g.Z)((0,m.Z)().m((function e(t){return(0,m.Z)().w((function(e){for(;;)switch(e.n){case 0:return wx.j("EHV"),e.n=1,T.update({phoneNumber:t.detail.value});case 1:return e.a(2)}}),e)})));return function(t){return e.apply(this,arguments)}}(),[]),oe=(0,l.useCallback)(yt((function(e){return ce(e)})),[]),re=(0,l.useCallback)((function(){wx.j("oAb"),k.Y8.navigateBack()}),[]),le=(0,l.useState)(!1),ue=(0,h.Z)(le,2),me=ue[0],de=ue[1],ge=(0,l.useCallback)((function(){wx.j("28D"),T.toggleShowPriceDetail()}),[]),he=(0,l.useCallback)((0,g.Z)((0,m.Z)().m((function e(){var t;return(0,m.Z)().w((function(e){for(;;)switch(e.n){case 0:return wx.j("akG"),e.n=1,T.getServiceFeeExplain();case 1:t=e.v,nt.show({serviceFeeExplainData:t},{enableClose:!0,callback:function(){}});case 2:return e.a(2)}}),e)}))),[]),pe=(0,l.useCallback)((function(e,t){wx.j("fZI"),k.cg.navigateTo(e,{title:t||"产品说明",hideNavbar:1,popup:"close"},!1)}),[]),fe=(0,l.useCallback)((function(){wx.j("WtY"),de(!me)}),[me]),xe=(0,l.useCallback)((function(){wx.j("3pj"),de(!1)}),[]),we=(0,l.useCallback)((function(e){wx.j("2UM"),de(!1),S.resetSelectedPassengers(e)}),[]),ke=(0,l.useCallback)((function(e,t){var a=t.showOcr,n=t.autoScan;wx.j("eso");var i=u.Z.getModelState("bookParams").busDetail,s=(void 0===i?{}:i).detail,c=s.buyTicketRule,o=void 0===c?{}:c,r=(s.childTicketUnitSalePrice,s.ticketUnitSalePrice),l=o&&o.supportPassengerIdentityTypes||[],m=JSON.stringify(l),d={ticketChild:o.isSaleChildTicket?1:0,ticketTakeChild:o.isSaleTakeChildTicket?1:0,supportPassengerTypes:encodeURIComponent(m),childTicketUnitSalePrice:r||0,ticketUnitSalePrice:r||0,showOcr:a?1:0,autoScan:n?1:0};if(e){var g=k.fd.genKey("passenger");k.fd.save(g,e),d.savePasKey=g}k.cg.navigateTo("newPassenger",d)}),[]),ve=(0,l.useCallback)((function(e){wx.j("Gl7"),ke(null,(0,d.Z)({},e))}),[]),je=(0,l.useCallback)((function(e,t){wx.j("A9Y"),ke(e,{showOcr:!1})}),[]),Ce=(0,l.useCallback)((function(){wx.j("AZp"),fe()}),[fe]),Ne=(0,l.useCallback)((function(e){wx.j("oiW"),console.log(e);var t=(0,Tt.ZP)(e);t.length>0&&w.Z.show({tagInfos:t},{close:{hidden:!0},mask:{enableClose:!0,callback:function(){}}})}),[]),Te=(0,l.useCallback)((function(e){wx.j("u5i"),console.log(e),f().openLocation({latitude:+e.amapY,longitude:+e.amapX,address:e.address||"",name:e.name||"",scale:15})}),[]),ye=(0,l.useCallback)((function(){wx.j("EVS");var e=u.Z.getModelState("bookParams").busDetail;$e.show({headerImg:"https://pages.c-ctrip.com/bus-images/busapp/serviceensure/service_ensure_header.png",ticketExplainJsonData:e.ticketExplainJsonData,returnRuleJsonData:e.returnRuleJsonData,fromStationInfo:e.detail.fromStationInfo,tabData:[{id:"cancellation_rules",label:"退改规则"},{id:"buy_instruction",label:"购取说明"}],gotoMap:Te},{mask:{enableClose:!0,callback:function(){}}})}),[]),Pe=(0,l.useCallback)((function(e){var t=e.orderNumber,a=e.paySuccess,n=e.ticketPrice,i=e.payType;wx.j("f2i");var s={oid:t,showCoupon:1,fromPage:a?"booking":"",ticketUnitOriginalPrice:n,payType:i};k.cg.redirectTo("orderdetail",s,!0,5)}),[]),Ee=(0,l.useCallback)((function(){wx.j("N4E"),T.toggleCheckConfirmChildInfo()}),[]),Ie=(0,l.useCallback)((function(){wx.j("Hy7");var e=u.Z.getModelState("coupon"),t=e.checkedCoupon,a=e.couponList;k.fd.save("couponList",a),k.fd.save("usedCoupon",t),k.cg.navigateTo("coupon",{couponList:"couponList",usedCoupon:"usedCoupon"})}),[]),Le=((0,l.useCallback)(yt((function(){})),[]),(0,l.useRef)(!1)),De=(0,l.useCallback)(function(){var e=(0,g.Z)((0,m.Z)().m((function e(t){var a,n,i,s,o;return(0,m.Z)().w((function(e){for(;;)switch(e.n){case 0:if(wx.j("H96"),!(v<1)){e.n=1;break}return e.a(2);case 1:if(a=ht(),n=function(){var e=(0,g.Z)((0,m.Z)().m((function e(){var a,n;return(0,m.Z)().w((function(e){for(;;)switch(e.n){case 0:if(wx.j("NOR"),!Le.current){e.n=1;break}return k.Y8.showToast({title:"请勿重复操作",icon:"none",duration:2e3}),e.a(2);case 1:return Le.current=!0,setTimeout((function(){wx.j("bqB"),Le.current=!1}),1e4),e.n=2,it(t);case 2:a=e.v,n=(0,r.getToken)()||"def",console.log("coffeebean-token-------".concat(n)),a.transId=n,k.oG.addOrder((0,d.Z)((0,d.Z)({},a),{},{optWrap:r.wrapOpt})).then((function(e){wx.j("spC"),T.storePhoneNumber(),e.orderNumber?k.oG.pay((0,d.Z)((0,d.Z)({},e),{},{optWrap:r.wrapOpt})).then((function(t){wx.j("gpb"),k.Y8.showModal({title:"提示",content:"支付成功",success:function(){wx.j("RK1");var t=u.Z.getModelState("bookParams").busDetail,a=(void 0===t?{}:t).detail,n=(void 0===a?{}:a).ticketUnitSalePrice;Pe({orderNumber:e.orderNumber,paySuccess:!0,ticketPrice:n})}}),Le.current=!1})).catch((function(e){wx.j("oOB"),console.log(e),_.getCouponList(),k.Y8.showModal({title:"提示",content:e.message||0==e.type?"支付取消":"支付失败"}),Le.current=!1})):(k.Y8.showModal({title:"提示",content:e.message||"下单失败"}),Le.current=!1)}));case 3:return e.a(2)}}),e)})));return function(){return e.apply(this,arguments)}}(),!a||0!=a.code){e.n=2;break}Ct(function(){var e=(0,g.Z)((0,m.Z)().m((function e(t){return(0,m.Z)().w((function(e){for(;;)switch(e.n){case 0:return wx.j("Exa"),e.n=1,D.addRecommendPackage(t);case 1:n();case 2:return e.a(2)}}),e)})));return function(t){return e.apply(this,arguments)}}(),n),e.n=8;break;case 2:o=a.code,e.n=1===o?3:2===o?4:5===o?5:6===o?6:7;break;case 3:return c("passenger-container-view"),k.Y8.showToast({title:a.message,icon:"none",duration:2e3}),e.a(3,8);case 4:return c("phone-input-view"),k.Y8.showToast({title:a.message,icon:"none",duration:2e3}),e.a(3,8);case 5:return i=T.getParentInfo(),s=xt.show({message:a.message,idCardNo:i.parentIdNumber,name:i.parentName,onCancel:function(){var e=(0,g.Z)((0,m.Z)().m((function e(){return(0,m.Z)().w((function(e){for(;;)switch(e.n){case 0:return wx.j("2mo"),xt.hide(s),e.n=1,D.cancelAllInsurance();case 1:De(t);case 2:return e.a(2)}}),e)})));return function(){return e.apply(this,arguments)}}(),onConfirm:function(){var e=(0,g.Z)((0,m.Z)().m((function e(a){var n,i;return(0,m.Z)().w((function(e){for(;;)switch(e.n){case 0:if(n=a.idCardNo,i=a.name,wx.j("KOV"),i=i.replace(/[^\u4e00-\u9fa5]/gi,""),/^[\u4e00-\u9fa5]+[\u4e00-\u9fa5]{1,14}$/.test(i)){e.n=1;break}return k.Y8.showToast({title:"请输入正确名字",icon:"none",duration:2e3}),e.a(2);case 1:if((0,Me.tR)(n)){e.n=2;break}return k.Y8.showToast({title:"请输入正确身份证号",icon:"none",duration:2e3}),e.a(2);case 2:return xt.hide(s),e.n=3,T.setParentInfo({idCardNo:n,name:i});case 3:De(t);case 4:return e.a(2)}}),e)})));return function(t){return e.apply(this,arguments)}}()}),e.a(3,8);case 6:return T.showConfirmChildInfo(a.message),c("confirm-info-view"),e.a(3,8);case 7:k.Y8.showModal({title:"提示",showCancel:!1,content:a.message});case 8:return e.a(2)}}),e)})));return function(t){return e.apply(this,arguments)}}(),[v]),qe=u.Z.getModelState("bookParams").phoneNumber;return l.createElement(x.View,{className:"page-container",style:Vt},l.createElement(Ze.Z,{onBack:re,title:se}),l.createElement(x.View,{className:"page-placeholder"}),l.createElement(O,{detail:ee,onClickTag:Ne,onClickMap:Te,onClickDesc:ye}),l.createElement(x.ScrollView,{id:"book-page-scroll-view",className:"page-content",scrollY:!0,enhanced:!0,scrollWithAnimation:!0,scrollIntoView:i},l.createElement(x.View,{className:"page-placeholder"}),l.createElement(x.View,{className:"passenger-container-view"},l.createElement(ae,{className:"".concat("passenger-container-view"===i?"shake":""),loading:v,passengerList:U,showPsgLength:R,onEditPassenger:je,onShowMore:Ce}),l.createElement(J.Z,{title:"取票电话",id:"phone-input-view",className:"".concat("phone-input-view"===i?"shake":"")},l.createElement(x.Input,{id:y.Z.book.BCWBooking_PassengerChange_PhoneNO,placeholder:"请填写取票手机号码",maxlength:11,cursor:-1,type:"number",confirmType:"done",value:qe,controlled:!0,onConfirm:ce,onBlur:ce,onFocus:oe}))),l.createElement(G,{loading:v,onClickClause:pe}),l.createElement(be,{onClickDesc:pe,loading:v}),l.createElement(jt,{loading:v,onToCouponPage:Ie}),l.createElement(pt,{className:"".concat("confirm-info-view"===i?"shake":""),showConfirmChildInfo:X,confirmChildInfo:Y,confirmChildInfoMessage:H,onCheck:Ee}),l.createElement(Ve,{loading:v}),l.createElement(x.View,{className:"slogan-container"},l.createElement(x.View,{className:"slogan ctripSlogan"})),l.createElement(x.View,{className:"padding-bottom"})),me&&l.createElement(Oe,{onClose:xe,onConfirm:we,onEditPassenger:je,onAddPassenger:ve}),l.createElement(Z,{loading:v,onSubmit:De,showServiceFeeExplain:he,toggleShowPriceDetail:ge}))}var St=(0,u.J)(Nt=(0,Ce._d)(Nt=function(e){function t(e){var a;return(0,i.Z)(this,t),a=(0,c.Z)(this,t,[e]),wx.j("9Wp"),a.state={},a}return(0,o.Z)(t,e),(0,s.Z)(t,[{key:"render",value:function(){wx.j("QxQ");var e=this.state.navbarData;return l.createElement(Zt,{navbarData:e,params:this.props.pageQuery})}}])}(l.Component))||Nt)||Nt;Page((0,n.createPageConfig)(St,"pages/bus/taro/book/index",{root:{cn:[]}},{navigationStyle:"custom",navigationBarTitleText:"班次详情",enablePullDownRefresh:!1,backgroundColor:"#f4f4f4",navigationBarTextStyle:"black",backgroundTextStyle:"dark",navigationBarBackgroundColor:"#ffffff"}||{}))},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../../cwx/cwx")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")},39270:function(e){e.exports=require("../../../../agreementConfig")},33675:function(e){e.exports=require("../../../../cwx/cwx")},76678:function(e){e.exports=require("../../../../pages/bus/commons/BusDetail.js")},3609:function(e){e.exports=require("../../../../pages/bus/commons/BusRouter.js")},91525:function(e){e.exports=require("../../../../pages/bus/commons/BusShared.js")},23946:function(e){e.exports=require("../../../../pages/bus/commons/PromiseBuilder.js")},93935:function(e){e.exports=require("../../../../pages/bus/commons/Storage.js")},13044:function(e){e.exports=require("../../../../pages/bus/commons/TaskScheduler.js")},23600:function(e){e.exports=require("../../../../pages/bus/commons/URLUtil.js")},84231:function(e){e.exports=require("../../../../pages/bus/commons/Utils.js")},44750:function(e){e.exports=require("../../../../pages/bus/commons/bus.pageConfig.js")},93125:function(e){e.exports=require("../../../../pages/bus/commons/busConfig.js")},87809:function(e){e.exports=require("../../../../pages/bus/commons/createEventManager.js")},57798:function(e){e.exports=require("../../../../pages/bus/commons/date.js")},93850:function(e){e.exports=require("../../../../pages/bus/commons/orderUtils.js")},95524:function(e){e.exports=require("../../../../pages/bus/commons/productservice")},57897:function(e){e.exports=require("../../../../pages/bus/commons/ubt.js")},62408:function(e){e.exports=require("../../../../pages/bus/commons/utils/traceStep.js")}},function(e){e.O(0,[2655,2107,1216,8592],(function(){return t=67402,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/bus/taro/book/index.js'});require("pages/bus/taro/book/index.js");$gwx13_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_5 || [];
function gz$gwx13_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_5=true;
var x=['./pages/bus/taro/coffeebean/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_5_1()
var e0G=e_[x[0]].i
_ai(e0G,x[1],e_,x[0],1,1)
var bAH=_v()
_(r,bAH)
var oBH=_oz(z,1,e,s,gg)
var xCH=_gd(x[0],oBH,e_,d_)
if(xCH){
var oDH=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
bAH.wxXCkey=3
xCH(oDH,oDH,bAH,gg)
gg.f=cur_globalf
}
else _w(oBH,x[0],2,14)
e0G.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_5";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/taro/coffeebean/index.wxml'] = [$gwx13_XC_5, './pages/bus/taro/coffeebean/index.wxml'];else __wxAppCode__['pages/bus/taro/coffeebean/index.wxml'] = $gwx13_XC_5( './pages/bus/taro/coffeebean/index.wxml' );
	;__wxRoute = "pages/bus/taro/coffeebean/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/taro/coffeebean/index.js";define("pages/bus/taro/coffeebean/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[8027],{97391:function(e,o,r){var s=r(32180),n=r(91780),t=r(26875),u=r(65542),i=function(){};(0,n.initCoffeebeanTaro)({path:"pages/bus/taro/",code:"CB43b4a2245a14563ea2c1337123d1aa76"},{cwx:t.Y8});var c=(0,n.createReplayPage)(u.Z,t.Y8,(function(e){var o=e.setExpectFn;wx.j("5Yg"),o(i)}));Page((0,s.createPageConfig)(c,"pages/bus/taro/coffeebean/index",{root:{cn:[]}},{navigationBarTitleText:"回放"}||{}))},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../../cwx/cwx")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")},39270:function(e){e.exports=require("../../../../agreementConfig")},33675:function(e){e.exports=require("../../../../cwx/cwx")},76678:function(e){e.exports=require("../../../../pages/bus/commons/BusDetail.js")},3609:function(e){e.exports=require("../../../../pages/bus/commons/BusRouter.js")},91525:function(e){e.exports=require("../../../../pages/bus/commons/BusShared.js")},23946:function(e){e.exports=require("../../../../pages/bus/commons/PromiseBuilder.js")},93935:function(e){e.exports=require("../../../../pages/bus/commons/Storage.js")},13044:function(e){e.exports=require("../../../../pages/bus/commons/TaskScheduler.js")},23600:function(e){e.exports=require("../../../../pages/bus/commons/URLUtil.js")},84231:function(e){e.exports=require("../../../../pages/bus/commons/Utils.js")},44750:function(e){e.exports=require("../../../../pages/bus/commons/bus.pageConfig.js")},93125:function(e){e.exports=require("../../../../pages/bus/commons/busConfig.js")},87809:function(e){e.exports=require("../../../../pages/bus/commons/createEventManager.js")},57798:function(e){e.exports=require("../../../../pages/bus/commons/date.js")},93850:function(e){e.exports=require("../../../../pages/bus/commons/orderUtils.js")},95524:function(e){e.exports=require("../../../../pages/bus/commons/productservice")},57897:function(e){e.exports=require("../../../../pages/bus/commons/ubt.js")},62408:function(e){e.exports=require("../../../../pages/bus/commons/utils/traceStep.js")}},function(e){e.O(0,[2655,2107,1216,8592],(function(){return o=97391,e(e.s=o);var o})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/bus/taro/coffeebean/index.js'});require("pages/bus/taro/coffeebean/index.js");$gwx13_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_6 || [];
function gz$gwx13_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_6=true;
var x=['./pages/bus/taro/list/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_6_1()
var cFH=e_[x[0]].i
_ai(cFH,x[1],e_,x[0],1,1)
var hGH=_v()
_(r,hGH)
var oHH=_oz(z,1,e,s,gg)
var cIH=_gd(x[0],oHH,e_,d_)
if(cIH){
var oJH=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
hGH.wxXCkey=3
cIH(oJH,oJH,hGH,gg)
gg.f=cur_globalf
}
else _w(oHH,x[0],2,14)
cFH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_6";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/taro/list/index.wxml'] = [$gwx13_XC_6, './pages/bus/taro/list/index.wxml'];else __wxAppCode__['pages/bus/taro/list/index.wxml'] = $gwx13_XC_6( './pages/bus/taro/list/index.wxml' );
	;__wxRoute = "pages/bus/taro/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/taro/list/index.js";define("pages/bus/taro/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[7005],{54089:function(e,t,n){var a=n(32180),i=n(57042),o=n(24460),s=n(20597),c=n(21867),r=n(91780),l=n(90201),u=n(298),d=n(90129),m=(n(92954),n(71515)),x=n(82021),h=n(1772),p=n(13699),g=n(22276),f=n(81225),w=n(26875),j=n(26345),b=n(2269),k=0,C=1,v=2,T=[{key:k,value:"出发时段",id:j.Z.list.BCWList_Bottom_PopTime.value},{key:C,value:"出发车站",id:j.Z.list.BCWList_Bottom_PopFromStation.value},{key:v,value:"到达车站",id:j.Z.list.BCWList_Bottom_PopToStation.value}];function N(e){var t=e.fromStationListProps,n=void 0===t?[]:t,a=e.toStationListProps,i=void 0===a?[]:a,o=e.timeRangeListProps,s=void 0===o?[]:o,c=e.selectFromStationList,r=void 0===c?[]:c,l=e.selectToStationList,u=void 0===l?[]:l,d=e.selectTimeRange,m=void 0===d?[]:d;wx.j("5Lr");var x=n.map((function(e,t){return wx.j("8ct"),{name:e,id:t,type:C,checked:r.indexOf(e)>=0}})),h=i.map((function(e,t){return wx.j("CEx"),{name:e,id:t,type:v,checked:u.indexOf(e)>=0}}));return{timeRangeList:s.map((function(e,t){return wx.j("lMn"),{name:e,id:t,type:k,checked:m.indexOf(e)>=0}})),fromStationList:x,toStationList:h}}function S(e,t){switch(wx.j("WzQ"),t.type){case"check":var n=e.timeRangeList,a=e.fromStationList,i=e.toStationList,o=t.payload,s=[];switch(o.type){case k:s=n=(0,g.Z)(n);break;case C:s=a=(0,g.Z)(a);break;case v:s=i=(0,g.Z)(i)}return s.forEach((function(e){wx.j("sQm"),e.id===o.id&&(e.checked=o.checked)})),{timeRangeList:n,fromStationList:a,toStationList:i};case"clear":var c=t.payload,r=e.timeRangeList,l=e.fromStationList,u=e.toStationList,d=[];switch(c){case k:d=r=(0,g.Z)(r);break;case C:d=l=(0,g.Z)(l);break;case v:d=u=(0,g.Z)(u)}return d.forEach((function(e){wx.j("9Wn"),e.checked=!1})),{timeRangeList:r,fromStationList:l,toStationList:u};case"reset":return N(t.payload);default:throw new Error}}var y=(0,f.LU)((function(e){wx.j("z0B");var t=e.fromStationList,n=void 0===t?[]:t,a=e.toStationList,i=void 0===a?[]:a,o=e.timeRangeList,s=void 0===o?[]:o,c=e.selectFromStationList,x=e.selectToStationList,h=e.selectTimeRange,p=e.filterIndex,g=void 0===p?0:p,f=e.handleConfirm,y=e.handleReset,L=e.hide,V=(0,l.useReducer)(S,{fromStationListProps:n,toStationListProps:i,timeRangeListProps:s,selectTimeRange:h,selectFromStationList:c,selectToStationList:x},N),Z=(0,d.Z)(V,2),F=Z[0],D=F.fromStationList,P=F.toStationList,M=F.timeRangeList,I=Z[1],B=(0,l.useMemo)((function(){wx.j("PJL");var e=0,t=0,n=0,a=[];return M.forEach((function(t){wx.j("BSH"),t.checked&&(e++,a.push(t))})),D.forEach((function(e){wx.j("3Km"),e.checked&&(t++,a.push(e))})),P.forEach((function(e){wx.j("HOX"),e.checked&&(n++,a.push(e))})),{timeRangeAll:0===e,fromStationAll:0===t,toStationAll:0===n,selectTimeRangeCount:e,selectFromStationCount:t,selectToStationCount:n,selectedTags:a}}),[D,P,M]),R=B.timeRangeAll,_=B.fromStationAll,E=B.toStationAll,U=B.selectTimeRangeCount,W=B.selectFromStationCount,q=B.selectToStationCount,z=B.selectedTags,O=(0,l.useState)(g),A=(0,d.Z)(O,2),Y=A[0],X=A[1],Q=((0,l.useMemo)((function(){return wx.j("ISI"),"筛选"}),[]),function(e){wx.j("FHE"),X(e)}),H=(0,l.useCallback)((function(e,t){wx.j("ZmE"),I({type:"check",payload:(0,u.Z)((0,u.Z)({},e),{},{checked:!e.checked})})}),[]),G=(0,l.useCallback)(w.uM.withTrace((function(){wx.j("zjH"),I({type:"reset",payload:{fromStationListProps:n,toStationListProps:i,timeRangeListProps:s,selectTimeRange:[],selectFromStationList:[],selectToStationList:[]}}),y&&y()})),[n,i,s,h,c,x]),K=(0,l.useCallback)(w.uM.withTrace((function(){wx.j("4kq");var e=[];M.forEach((function(t){wx.j("o3p"),t.checked&&e.push(t.name)}));var t=[];D.forEach((function(e){wx.j("ygY"),e.checked&&t.push(e.name)}));var n=[];P.forEach((function(e){wx.j("sJG"),e.checked&&n.push(e.name)})),f({selectTimeRange:e,selectToStationList:n,selectFromStationList:t}),L&&L()})),[D,P,M,f]),J=(0,l.useCallback)((function(){wx.j("7CR"),I({type:"clear",payload:Y})}),[Y]),$=(0,l.useMemo)((function(){wx.j("wqN");var e=T[Y];return"选择".concat(e.value)}),[Y]);return(0,b.jsxs)(m.View,{className:"tool-bar-select",children:[(0,b.jsx)(m.View,{className:"head",children:$}),z.length>0&&(0,b.jsx)(m.View,{className:"select-bar",children:z.map((function(e,t){return wx.j("ujz"),(0,b.jsxs)(m.View,{className:"select-item",onClick:(0,r.trackFn)(t+"--96657",(function(){return function(e){wx.j("Gyr"),I({type:"check",payload:(0,u.Z)((0,u.Z)({},e),{},{checked:!1})})}(e)})),children:[e.name,(0,b.jsx)(m.View,{className:"icon-font icon-clear"})]},t)}))}),(0,b.jsxs)(m.View,{className:"content",children:[(0,b.jsx)(m.View,{className:"content-left",children:T.map((function(e,t){return wx.j("NIT"),(0,b.jsxs)(m.View,{className:"left ".concat(Y===t?"selected":""),id:e.id,onClick:(0,r.trackFn)(e.id+t,w.uM.withTrace((function(){return Q(t)}))),children:[e.value,e.key===k&&U>0&&(0,b.jsx)(m.Text,{className:"badge width",children:U}),e.key===C&&W>0&&(0,b.jsx)(m.Text,{className:"badge ".concat(W<9?"width":""),children:W}),e.key===v&&q>0&&(0,b.jsx)(m.Text,{className:"badge ".concat(q<9?"width":""),children:q})]},t)}))}),(0,b.jsx)(m.View,{className:"content-right",children:(0,b.jsxs)(m.ScrollView,{className:"wrapper",id:"wrapper-scroll-view",scrollY:!0,enhanced:!0,onScroll:(0,r.trackFn)("wrapper-scroll-view"),children:[Y===k&&(0,b.jsxs)(m.View,{className:"right",onClick:(0,r.trackFn)("wrapper-scroll-view--handleAllClick--1e873",J),children:["不限",(0,b.jsx)(m.View,{className:"icon-font ".concat(R?"i-tool-selected":"i-tool-unselected")})]}),Y===k&&M.length>0&&M.map((function(e,t){return wx.j("HcV"),(0,b.jsxs)(m.View,{className:"right",onClick:(0,r.trackFn)("wrapper-scroll-view--"+t+"--68b4f",(function(){return H(e,t)})),children:[e.name,(0,b.jsx)(m.View,{className:"icon-font ".concat(e.checked?"i-tool-selected":"i-tool-unselected")})]},t)})),Y===C&&(0,b.jsxs)(m.View,{className:"right",onClick:(0,r.trackFn)("wrapper-scroll-view--handleAllClick--98fa5",J),children:["不限",(0,b.jsx)(m.View,{className:"icon-font ".concat(_?"i-tool-selected":"i-tool-unselected")})]}),Y===C&&D.length>0&&D.map((function(e,t){return wx.j("dVU"),(0,b.jsxs)(m.View,{className:"right",onClick:(0,r.trackFn)("wrapper-scroll-view--"+t+"--ccf41",(function(){return H(e,t)})),children:[e.name,(0,b.jsx)(m.View,{className:"icon-font ".concat(e.checked?"i-tool-selected":"i-tool-unselected")})]},t)})),Y===v&&(0,b.jsxs)(m.View,{className:"right",onClick:(0,r.trackFn)("wrapper-scroll-view--handleAllClick--195f8",J),children:["不限",(0,b.jsx)(m.View,{className:"icon-font ".concat(E?"i-tool-selected":"i-tool-unselected")})]}),Y===v&&P.length>0&&P.map((function(e,t){return wx.j("2gv"),(0,b.jsxs)(m.View,{className:"right",onClick:(0,r.trackFn)("wrapper-scroll-view--"+t+"--ab725",(function(){return H(e,t)})),children:[e.name,(0,b.jsx)(m.View,{className:"icon-font ".concat(e.checked?"i-tool-selected":"i-tool-unselected")})]},t)}))]})})]}),(0,b.jsxs)(m.View,{className:"bottom",children:[(0,b.jsx)(m.View,{className:"btn reset",id:j.Z.list.BCWList_Bottom_PopReset.value,onClick:(0,r.trackFn)(j.Z.list.BCWList_Bottom_PopReset.value,G),children:"重置"}),(0,b.jsx)(m.View,{className:"btn confirm",id:j.Z.list.BCWList_Bottom_PopAffirm.value,onClick:(0,r.trackFn)(j.Z.list.BCWList_Bottom_PopAffirm.value,K),children:"确定"})]})]})})),L=n(71148),V=w.uM.withTrace,Z=function(e){var t=e.item,n=e.index,a=e.onItemClick;wx.j("vu6");var i=(0,l.useCallback)(V((function(){wx.j("lIp"),a(t.index)})),[t,n]);return(0,b.jsxs)(m.View,{className:"bus-tool-bar-item",id:t.id,onClick:(0,r.trackFn)(t.id,i),children:[(0,b.jsx)(m.View,{className:"icon-font ".concat(t.icon||"icon-filter")}),(0,b.jsxs)(m.View,{className:"tool-bar-text",children:[(0,b.jsx)(m.Text,{children:t.text}),t.badge>0&&(0,b.jsx)(m.Text,{className:"tool-bar-dot ".concat(t.badge<9?"fix-width":""),children:t.badge})]})]})},F=function(e){wx.j("kMV");var t=e.itemConfig,n=e.onItemClick;return(0,b.jsx)(m.View,{className:"bus-tool-bar-container",children:(0,b.jsx)(m.View,{className:"bus-tool-bar",children:t.map((function(e,t){return(0,b.jsx)(Z,{item:e,index:t,onItemClick:n},t)}))})})},D=l.memo((function(e){wx.j("h3s");var t=e.selectFromStationList,n=e.selectToStationList,a=e.selectTimeRange,i=e.onItemClick,o=(0,l.useMemo)((function(){return wx.j("Tjk"),[{index:1,text:"车站筛选",id:j.Z.list.BCWList_Bottom_Station.value,badge:((null==t?void 0:t.length)||0)+((null==n?void 0:n.length)||0),icon:"icon-filter"},{index:0,text:"时段筛选",id:j.Z.list.BCWList_Bottom_Time.value,badge:(null==a?void 0:a.length)||0,icon:"icon-time"}]}),[t,n,a]);return(0,b.jsx)(L.Z,{children:(0,b.jsx)(F,{itemConfig:o,onItemClick:i})})})),P=n(32180).window,M=w.zB.classConfig,I=(w.zB.colorConfig,w.uM.withTrace),B=w.uM.traceClick;var R=l.memo((function(e){wx.j("PqL");var t=e.minDateNum,n=e.maxDateNum,a=e.curDateNum,i=e.date,o=e.displayDate,s=e.showDate,c=e.onChangeDate,r=e.onShowDate,u=(0,l.useCallback)(I((function(){wx.j("O0L"),r&&r()})),[r]),d=(0,l.useCallback)((function(e){wx.j("uRx");var o=1*e.currentTarget.dataset.day;if(-1==o&&B(j.Z.list.BCWList_Top_DayBefore.click),1==o&&B(j.Z.list.BCWList_Top_DayAfter.click),-1==o&&a<=t)console.log("disable---- min",a,t);else if(1==o&&a>=n)console.log("disable---- max",a,n);else{var s=new P.Date((i||"").replace(/\-/g,"/")).addDays(o).format("yyyy-MM-dd");c&&c(s)}}),[i,c,t,n,a]);return l.createElement(m.View,{className:"bus-listdate list-date-mt20 ".concat(M.headerBgColor," ")},l.createElement(m.View,{className:"flex"},l.createElement(m.View,{className:"prev flex-i2 ".concat(a<=t?"disabled":""),onClick:d,"data-day":-1},"前一天"),l.createElement(m.View,{className:"taday flex-i3 ".concat(M.mainColor),id:j.Z.list.BCWList_Top_Calender,onClick:u},s," ",o),l.createElement(m.View,{className:"next flex-i2 ".concat(a>=n?"disabled":""),onClick:d,"data-day":1},"后一天")))})),_=n(68277),E=n(68118),U=n(95308),W=n(45023),q=n(86308),z=300;function O(e,t,n,a,i){if(wx.j("onO"),n<t)return-1;for(var o=t+n>>1,s=e[o],c=i?z:-z;!s;){if(--o<0)return-1;s=e[o],n=o}return s.lastBottom>=a+c&&s.lastBottom-s.height<=a+c?o:s.lastBottom<a+z?O(e,o+1,n,a,i):O(e,t,o-1,a,i)}function A(e,t,n,a){var i=t.scrollTopAddHeight,o=(t.scrollTop,t.scrollHeight);wx.j("4Ug"),z=o/2||z;var s=0,c=e.length-1;n&&a?s=n:c=n;var r=O(e,s,c,i,a);if(-1==r&&(r=O(e,0,e.length-1,i,a)),-1===r){for(var l=-1,u=0;u<e.length;u++){var d=e[u];if(d&&d.lastBottom&&d.lastBottom>=i){l=u;break}}if(-1===l)for(var m=e.length-1;m>0;m--){var x=e[m];if(x&&x.lastBottom){l=m;break}}r=l}return r}function Y(e,t){wx.j("Id0");for(var n=e.length,a=[],i=0;i<n;i+=t)a.push(e.slice(i,i+t));return a}var X=n(32253),Q=["list","pageSize","renderHeader","renderLoadMore","renderFooter","renderItem","onScrollEnd","className","loading"];var H=function(e){function t(e){var n;return(0,i.Z)(this,t),n=(0,s.Z)(this,t,[e]),(0,W.Z)(n,"scrollRef",void 0),(0,W.Z)(n,"scrollTopRef",0),(0,W.Z)(n,"lastTrigger",0),(0,W.Z)(n,"scrollFrame",null),(0,W.Z)(n,"pageFrames",[]),(0,W.Z)(n,"scrollTopRefStartTouch",0),(0,W.Z)(n,"inPageUpdate",!1),(0,W.Z)(n,"scrolling",!1),(0,W.Z)(n,"touching",!1),(0,W.Z)(n,"dragging",!1),(0,W.Z)(n,"Scheduler",void 0),(0,W.Z)(n,"loadingData",[]),(0,W.Z)(n,"scrollToIndexPath",(function(e,t){var a=e.pageIndex,i=e.index,o=e.animation,s=void 0!==o&&o;wx.j("pKD");var c="p-l-i-".concat(a,"-").concat(i);n.Scheduler.addTask((function(){return wx.j("KBJ"),new Promise((function(e){wx.j("OEE");!function a(){wx.j("GPF"),n.scrolling?setTimeout(a,100):n.setState({scrollIntoView:"",scrollWithAnimation:s},(function(){wx.j("7vj"),setTimeout((function(){wx.j("PMz"),n.setState({scrollIntoView:c,scrollWithAnimation:s},(function(){wx.j("S3d"),t&&t({success:!0}),e({success:!0})}))}),100)}))}()}))}))})),(0,W.Z)(n,"reloadPage",(function(e){wx.j("Ner");n.Scheduler.addTask((function(){return wx.j("j4j"),new Promise((function(t){wx.j("zpL");!function a(){if(wx.j("fl1"),n.scrolling)setTimeout(a,100);else{for(var i=0;i<n.pageFrames.length;i++)i>=e&&(n.pageFrames[i]=void 0);n.forceUpdate(),t({success:!0})}}()}))}))})),(0,W.Z)(n,"reloadData",(function(e,t){var a=e.dataSource,i=e.pageSize,o=e.reloadPage;wx.j("6Ye");var s=n.props.loading?n.loadingData:Y(a,i);o?n.Scheduler.addTask((function(){return wx.j("RD2"),new Promise((function(e){wx.j("8sy");!function c(){if(wx.j("lrb"),n.scrolling)setTimeout(c,100);else{for(var r=o?n.state.currentPage:0,l=0;l<n.pageFrames.length;l++)l>=r&&(n.pageFrames[l]=void 0);n.setState({currentPage:r,dataSource:a,pageSize:i,pageData:s,displayFooter:!n.props.loading&&s.length>0},(function(){wx.j("OGY"),e({success:!0}),t&&t({dataSource:a,pageSize:i,pageData:s})}))}}()}))})):n.scrollToIndexPath({pageIndex:-1,index:-1,animation:!0},(function(){wx.j("fNS"),n.Scheduler.addTask((function(){return wx.j("Q0K"),new Promise((function(e){wx.j("nEw");!function o(){if(wx.j("pdZ"),n.scrolling)setTimeout(o,100);else{n.pageFrames=new Array(s.length),n.setState({currentPage:0,dataSource:a,pageSize:i,pageData:s,displayFooter:!n.props.loading&&s.length>0},(function(){wx.j("W9m"),e({success:!0}),t&&t({dataSource:a,pageSize:i,pageData:s})}))}}()}))}))}))})),(0,W.Z)(n,"setScrollRef",(function(e){wx.j("5M7"),n.scrollRef=e})),(0,W.Z)(n,"updatePage",(function(e){wx.j("kxW");return n.Scheduler.removeAllTask(),n.Scheduler.addTask((function(){return wx.j("Bkm"),new Promise((function(t){wx.j("9Ym"),n.setState({currentPage:e},(function(){wx.j("dEx"),t(e)}))}))}))})),(0,W.Z)(n,"updatePageFrame",(function(e){return wx.j("fVC"),new Promise((function(t){wx.j("1Ik"),(0,q.M)("#p-l-p-".concat(e)).then(function(){var a=(0,U.Z)((0,E.Z)().m((function a(i){var o,s,c,r;return(0,E.Z)().w((function(a){for(;;)switch(a.n){case 0:if(wx.j("vyQ"),!i){a.n=5;break}if(o=i.bottom-i.top,s=n.pageFrames[e-1],c=o,0!==e){a.n=1;break}c=o,a.n=4;break;case 1:if(s){a.n=3;break}return a.n=2,n.updatePageFrame(e-1);case 2:s=a.v;case 3:c=s.lastBottom+o;case 4:r={bottom:i.bottom,top:i.top,height:o,lastBottom:c},n.pageFrames[e]=r,t(r),a.n=6;break;case 5:t(null);case 6:return a.a(2)}}),a)})));return function(e){return a.apply(this,arguments)}}())}))})),(0,W.Z)(n,"onDragStart",(function(){wx.j("XA8"),n.touching=!0,n.scrollTopRefStartTouch=n.scrollTopRef})),(0,W.Z)(n,"onDragEnd",(function(){wx.j("uEL"),n.touching=!1,n.dragging=!1})),(0,W.Z)(n,"onScrollFunc",function(){var e=(0,U.Z)((0,E.Z)().m((function e(t,a){var i,o,s,c,r,l,u,d,m,x,h,p,g=arguments;return(0,E.Z)().w((function(e){for(;;)switch(e.n){case 0:if(i=g.length>2&&void 0!==g[2]&&g[2],wx.j("z3K"),o=n.state.currentPage,s=n.scrollTopRef,c=t.detail,r=c.deltaY,l=c.timeStamp,n.scrolling=!0,u=n.lastTrigger,!(l<u)||i){e.n=1;break}return e.a(2);case 1:if(n.lastTrigger=l,d=-r/(l-u>8?l-u:8),m=o,n.pageFrames[m]||!(m<a.length-1)){e.n=2;break}return e.n=2,n.updatePageFrame(m);case 2:if(!(m>=0&&m<=a.length-1)){e.n=4;break}if(n.pageFrames[m-1]||!(m-1>0)){e.n=3;break}return e.n=3,n.updatePageFrame(m-1);case 3:if(n.pageFrames[m+1]||!(m<a.length-1)){e.n=4;break}return e.n=4,n.updatePageFrame(m+1);case 4:if(x=n.scrollFrame&&n.scrollFrame.height||500,h=s+x,!(u>l)||i){e.n=5;break}return e.a(2);case 5:if(n.dragging||!(Math.abs(r)<1)){e.n=6;break}return e.a(2);case 6:if(!n.inPageUpdate){e.n=7;break}return e.a(2);case 7:(p=A(n.pageFrames,{scrollTopAddHeight:h,scrollTop:s,scrollHeight:x/n.props.pageCount},m,d>0))>=0&&(m=p),m<=a.length-1&&m>=0&&(n.inPageUpdate=!0,n.updatePage(m).then((function(e){wx.j("czp"),n.inPageUpdate=!1})));case 8:return e.a(2)}}),e)})));return function(t,n){return e.apply(this,arguments)}}()),(0,W.Z)(n,"debounceScroll",(0,X.Z)(n.onScrollFunc,8,{trailing:!0})),(0,W.Z)(n,"debounceScrollEnd",(0,X.Z)((function(e){wx.j("Rht"),n.onScrollFunc(e,!0),n.scrolling=!1,n.props.onScrollEnd&&n.props.onScrollEnd(e)}),160,{trailing:!0})),(0,W.Z)(n,"onScroll",(function(e){wx.j("qLX");var t=e.detail.scrollTop;n.scrollTopRef=t,n.touching&&Math.abs(t-n.scrollTopRefStartTouch)>10&&(n.dragging=!0),n.scrollFrame||(0,q.M)("#paged-list-container").then((function(e){if(wx.j("R52"),e){var t=e.bottom-e.top;n.scrollFrame={top:e.top,bottom:e.bottom,height:t,lastBottom:t}}})),n.debounceScroll(e,n.state.pageData),n.debounceScrollEnd(e,n.state.pageData),n.props.onScroll&&n.props.onScroll(e)})),n.loadingData=Y(function(e,t){wx.j("ha8");for(var n=[],a=e||{},i=0;i<t;i++)n.push((0,u.Z)((0,u.Z)({},a),{},{mock:!0,id:"loading-mock-".concat(i)}));return n}(e.loadingMockElement,e.loadingMockSize),e.pageSize),n.Scheduler=new w.Oh({maxThreads:1,mode:"queue"}),n.state={scrollIntoView:"",scrollTop:0,currentPage:0,dataSource:e.list,pageSize:e.pageSize,pageData:e.loading?n.loadingData:Y(e.list,e.pageSize),displayFooter:e.loading},n}return(0,c.Z)(t,e),(0,o.Z)(t,[{key:"componentWillUnmount",value:function(){wx.j("soj"),this.Scheduler.removeAllTask()}},{key:"render",value:function(){var e=this;wx.j("6iS");var t=this.props,n=(t.list,t.pageSize,t.renderHeader),a=t.renderLoadMore,i=t.renderFooter,o=t.renderItem,s=(t.onScrollEnd,t.className),c=t.loading,l=(0,_.Z)(t,Q),d=this.state,x=d.currentPage,h=d.pageData,p=d.scrollTop,g=d.scrollWithAnimation,f=d.scrollIntoView,w=d.displayFooter;return(0,b.jsx)(m.ScrollView,(0,u.Z)((0,u.Z)({},l),{},{ref:this.setScrollRef,scrollY:!0,scrollWithAnimation:g,scrollTop:p,scrollIntoView:f,id:"paged-list-container",className:"paged-list-container ".concat(s," ").concat(c?"loading":""),enhanced:!0,onScroll:(0,r.trackFn)("paged-list-container",this.onScroll),onTouchStart:this.onDragStart,onTouchEnd:this.onDragEnd,onTouchCancel:this.onDragEnd,children:(0,b.jsxs)(m.View,{className:"paged-list-content",children:[(0,b.jsx)(m.View,{className:"page-content-place",id:"p-l-i--1--1"}),(0,b.jsx)(m.View,{id:"p-l-p-".concat(-1),className:"paged-list-page",children:(0,b.jsx)(m.CustomWrapper,{children:n&&(0,b.jsx)(n,{})})},"p-l-p-".concat(-1)),h.map((function(t,n){wx.j("Ug3");var a={};return e.pageFrames[n]&&e.pageFrames[n].height&&(a.height=e.pageFrames[n].height+"px"),(0,b.jsx)(m.View,{id:"p-l-p-".concat(n),className:"paged-list-page",style:a,children:Math.abs(n-x)<=(e.props.pageCount||1)?t.map((function(e,t){return wx.j("E1w"),(0,b.jsx)(m.View,{id:"p-l-i-".concat(n,"-").concat(t),children:(0,b.jsx)(m.CustomWrapper,{children:(0,b.jsx)(o,{pageIndex:n,index:t,item:e},"item-".concat(e.id))})},e.id)})):null},"p-l-p-".concat(n))})),w&&(0,b.jsxs)(m.View,{id:"p-l-p-".concat(h.length),className:"paged-list-page",children:[(0,b.jsx)(m.CustomWrapper,{children:a&&(0,b.jsx)(a,{currentPage:x,totalPages:h.length})}),(0,b.jsx)(m.CustomWrapper,{children:i&&(0,b.jsx)(i,{})})]},"p-l-p-".concat(h.length))]})}))}}])}(l.PureComponent);(0,W.Z)(H,"defaultProps",{list:[],pageSize:20,className:"",loading:!0,loadingMockSize:9,pageCount:1});var G=H;var K=n(46097);var J=w.uM.withTrace,$=w.uM.exposureElement;var ee=l.memo((function(e){var t=e.item,n=e.xIndex,a=e.onClickTag,i=e.onClickBook,o=e.listItem,s=e.pageIndex,c=e.showReduceTag,d=e.index;wx.j("inr");var x=(0,l.useMemo)((function(){wx.j("9nI"),t.extraMap,t.bannerTag;var e=t.deductionTicketPrice,n=t.serviceFee,a=t.ticketPrice,i=(t.showPrice,t.hallwayTitle,t.tagList,t.channelName),o=void 0===i?"":i;$(j.Z.list.BCWList_Middle_XChannel.exposure,{ChannelName:o});var s=e-(n||0),c=s%1==0?s:(Math.round(100*s)/100).toFixed(1),r=a-s,l=r%1==0?r:(Math.round(100*r)/100).toFixed(1);return(0,u.Z)({isOrigin:"x_original"===o,displayPrice:c,decountPrice:l,traceData:{ChannelName:o}},t)}),[t,d]),h=(x.extraMap,x.bannerTag,x.deductionTicketPrice,x.serviceFee,x.ticketPrice),p=(x.showPrice,x.hallwayTitle,x.tagList,x.channelName,x.isOrigin),g=x.traceData,f=x.displayPrice,w=x.decountPrice,k=x.isInsurance,C=(0,l.useCallback)(J((function(){wx.j("Rjj"),a&&a({item:t,index:d,pageIndex:s,listItem:o})})),[t,d,s,o]),v=(0,l.useCallback)(J((function(){wx.j("gYq"),i&&i({item:t,index:d,pageIndex:s,listItem:o})})),[t,d,s,o]);return(0,b.jsxs)(m.View,{className:"h-version",children:[k&&(0,b.jsx)(m.View,{className:"header-view"}),(0,b.jsxs)(m.View,{className:"expand gVersion-expand hVersion-expand ".concat(k?"insurance-color":""),children:[(0,b.jsxs)(m.View,{className:"expand-content-tip-column",children:[(0,b.jsxs)(m.View,{className:"price i-price",children:[(0,b.jsx)(m.Text,{className:"dfn torange",children:"¥"}),(0,b.jsx)(m.Text,{className:"strong torange",children:f})]}),c&&w>0&&(0,b.jsxs)(m.View,{className:"decount-tag",children:[(0,b.jsxs)(m.Text,{className:"origin-price",children:["¥",h]}),(0,b.jsxs)(m.Text,{className:"decount-price",children:["减¥",w]})]})]}),(0,b.jsxs)(m.View,{className:"expand-tag-content ".concat(p?"":"expand-tag-content-active"),"data-trace":g,id:j.Z.list.BCWList_Middle_XChannel.buildWith(d),onClick:(0,r.trackFn)(j.Z.list.BCWList_Middle_XChannel.buildWith(d),C),children:[(0,b.jsxs)(m.View,{className:"main-title",children:[(0,b.jsxs)(m.Text,{children:[t.payShowPrice>0&&(0,b.jsxs)(m.Text,{className:"price-text",children:["+¥",t.payShowPrice]}),(0,b.jsx)(m.Text,{children:t.channelMainTitle||"普通预订"})]}),t.extraMap&&t.extraMap.tagI&&(0,b.jsxs)(m.View,{className:"color-tag",children:[(0,b.jsx)(m.View,{children:t.extraMap.tagI}),t.extraMap&&t.extraMap.tagDescI&&(0,b.jsx)(m.View,{className:"subtitle",children:t.extraMap.tagDescI})]})]}),(t.xTagList||[]).map((function(e,t){return(0,b.jsx)(m.View,{className:"tag",children:(0,b.jsxs)(m.Text,{children:[(0,b.jsx)(m.Text,{className:"tag-icon icon-font ".concat(e.icon," ").concat("icon-yes"===e.icon?"insurance-font-color":"red")}),e.tagList.map((function(e,t){return(0,b.jsx)(m.Text,{className:"".concat(e.highLight?"highlight-tag insurance-font-color":""),children:e.text},t)}))]})},e.id)}))]}),(0,b.jsx)(m.View,{className:"button-row",children:(0,b.jsx)(m.View,{className:"button-next-step","hover-class":"button-next-step-hover",id:j.Z.list.BCWList_Middle_XChannelReserve.buildWith(n),"data-trace":g,onClick:(0,r.trackFn)(j.Z.list.BCWList_Middle_XChannelReserve.buildWith(n),v),children:"订"})})]})]})}));var te=l.memo((function(e){wx.j("iuO");var t=e.xList,n=void 0===t?[]:t,a=e.item,i=e.index,o=e.pageIndex,s=e.onBook,c=e.showTagModal,u=e.onCloseExpand;return(0,l.useEffect)((function(){wx.j("EvX"),setTimeout((function(){wx.j("QGv"),w.Y8.sendUbtExpose.refreshObserve()}),200)}),[n]),n.length>0?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(m.View,{className:"expand-mask",onClick:(0,r.trackFn)("onCloseExpand--5882a",u),children:(0,b.jsx)(m.View,{className:"button-close-expand",children:"收起"})}),(0,b.jsx)(m.View,{className:"expand-view expand-content iVersion-expand-content",children:n.map((function(e,t){return wx.j("VyZ"),(0,b.jsx)(ee,{xIndex:t,listItem:a,pageIndex:o,index:i,item:e,showReduceTag:!1,onClickTag:(0,r.trackFn)(t+"--e56ae",c),onClickBook:(0,r.trackFn)(t+"--e56ae",s)},t)}))})]}):null})),ne=n(45130),ae=n(62234),ie={show:function(e){wx.j("k0Q");var t=e.notice;return(0,f.K4)({close:{position:"top-left"},closeMethod:"close",position:"bottom",content:t.content,title:t.title})}},oe=w.uM.withTrace,se=w.uM.exposureElement;var ce=l.memo((function(e){var t=e.toRecommendDate,n=e.toRecommendLine;wx.j("yiV");var a=h.Z.useModel("busList"),i=(0,d.Z)(a,1)[0],o=i.loadingStatus,s=i.recommendDate,c=i.recommendData;return(0,l.useEffect)((function(){wx.j("oFk"),s&&s.length>0&&se(j.Z.list.BCWList_Middle_DateRecommend.exposure,{})}),[s]),(0,l.useEffect)((function(){wx.j("Myc"),c&&c.length>0&&se(j.Z.list.BCWList_Middle_StationRecommend.exposure,{})}),[c]),o>0?(0,b.jsxs)(b.Fragment,{children:[s.length>0&&(0,b.jsxs)(m.View,{className:"recommend-container",children:[(0,b.jsxs)(m.View,{className:"list-tip-title",children:[(0,b.jsx)(m.Image,{src:"https://pic.c-ctrip.com/bus/resource/list/near_data.png",className:"title-icon"}),(0,b.jsx)(m.Text,{children:"汽车近期有票推荐"})]}),(0,b.jsx)(m.View,{className:"flex-row another-date-content",children:s.map((function(e,n){return(0,b.jsxs)(m.View,{className:"another-date ".concat("无票"===e.cnt?"disabled":"","}"),id:j.Z.list.BCWList_Middle_DateRecommend.buildWith(n),onClick:(0,r.trackFn)(j.Z.list.BCWList_Middle_DateRecommend.buildWith(n)+n,oe((function(){wx.j("diA"),t(e)}))),children:[(0,b.jsxs)(m.View,{className:"another-date-top",children:[(0,b.jsx)(m.Text,{className:"data",children:e.date}),(0,b.jsxs)(m.View,{className:"price-content",children:[(0,b.jsx)(m.Text,{className:"unit",children:"¥"}),(0,b.jsx)(m.Text,{className:"price",children:e.price}),(0,b.jsx)(m.Text,{children:"起"})]})]}),(0,b.jsxs)(m.View,{className:"another-date-bottom",children:[(0,b.jsx)(m.Text,{children:e.day}),(0,b.jsx)(m.Text,{children:e.busCountDesc})]})]},n)}))})]}),c.length>0&&(0,b.jsxs)(m.View,{className:"recommend-container planA-recommend",children:[(0,b.jsxs)(m.View,{className:"list-tip-title",children:[(0,b.jsx)(m.Image,{src:"https://pic.c-ctrip.com/bus/resource/list/near_data.png",className:"title-icon"}),(0,b.jsx)(m.Text,{children:"临近到达推荐"})]}),c.map((function(e,t){return(0,b.jsxs)(m.View,{children:[(0,b.jsxs)(m.View,{className:"plain-item-content",id:j.Z.list.BCWList_Middle_StationRecommend.buildWith(t),onClick:(0,r.trackFn)(j.Z.list.BCWList_Middle_StationRecommend.buildWith(t)+t,oe((function(){wx.j("OZU"),n(e)}))),children:[(0,b.jsxs)(m.View,{className:"top",children:[(0,b.jsxs)(m.View,{className:"title",children:[(0,b.jsx)(m.Text,{children:e.from}),(0,b.jsx)(m.Text,{className:"icon-font icon-arrow-to color-gray margin-horizontal"}),(0,b.jsx)(m.Text,{className:"to",children:e.to})]}),e.price&&(0,b.jsxs)(m.View,{className:"price-content",children:[(0,b.jsx)(m.Text,{className:"unit",children:"¥"}),(0,b.jsx)(m.Text,{className:"price",children:e.price}),(0,b.jsx)(m.Text,{children:"起"})]})]}),(0,b.jsxs)(m.View,{className:"bottom",children:[(0,b.jsx)(m.Text,{className:"desc",children:e.desc}),(0,b.jsxs)(m.View,{children:[(0,b.jsx)(m.Text,{children:"查看更多班次"}),(0,b.jsx)(m.Text,{className:"icon-font icon-arrow-right"})]})]})]}),c.length>1&&t!==c.length-1&&(0,b.jsx)(m.View,{className:"split-line"})]},t)}))]})]}):null})),re=l.memo((function(){wx.j("rfI");var e=h.Z.useModel("busList"),t=(0,d.Z)(e,1)[0],n=t.loadingStatus;return t.recommendDate,t.recommendData,n>0?(0,b.jsx)(m.View,{className:"slogan-container",children:(0,b.jsx)(m.View,{className:"slogan ctripSlogan"})}):null})),le=w.uM.withTrace;var ue=l.memo((function(e){var t=e.showNoticeModal,n=e.notice;wx.j("xlr");var a=(0,l.useCallback)(le((function(){wx.j("k2i"),t&&t()})),[t]);return n&&n.content&&n.content.length>0&&(0,b.jsx)(m.View,{className:"bbb-notice-container",children:(0,b.jsx)(m.View,{className:"banner",children:(0,b.jsx)(m.View,{className:"bus-notice-item",id:j.Z.list.BCWList_Top_Notice.value,onClick:(0,r.trackFn)(j.Z.list.BCWList_Top_Notice.value,a),children:(0,b.jsxs)(m.View,{className:"info",children:[(0,b.jsx)(m.Text,{className:"icon-font icon-info phoneNumber-icon"}),(0,b.jsx)(m.View,{className:"content",children:n.content})]})})})})})),de=(w.uM.withTrace,w.uM.exposureElement);var me=l.memo((function(e){var t=e.onClickShowUnable,n=e.showUnableList;wx.j("PjT");var a=(0,l.useMemo)((function(){return wx.j("U7d"),n?"点击收起不可预订班次":"点击显示不可预订班次"}),[n]);return(0,l.useEffect)((function(){wx.j("yDc"),de(j.Z.list.BCWList_Middle_UnfoldUnSubscribable.exposure,{})}),[]),(0,b.jsx)(m.View,{className:"unable-expand",id:j.Z.list.BCWList_Middle_UnfoldUnSubscribable.value,onClick:(0,r.trackFn)(j.Z.list.BCWList_Middle_UnfoldUnSubscribable.value,t),children:(0,b.jsx)(m.View,{className:"unable-button",children:(0,b.jsx)(m.View,{className:"unable-button-text ".concat(n?"close":""),children:a})})})}));var xe=l.memo((function(e){var t=e.data,n=e.resultType,a=e.showTrimFilter,i=e.onRetry,o=e.onClearFilter;return wx.j("Fem"),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(m.View,{className:"noResult-tip-content ".concat(t.messageClass),children:[(0,b.jsx)(m.View,{className:"noResult-image"}),(0,b.jsx)(m.Text,{className:"tip-text",children:t.value})]}),4==n&&(0,b.jsx)(m.View,{className:"clear-flex-row",children:(0,b.jsx)(m.View,{className:"clear-button",onClick:(0,r.trackFn)("onRetry--a9b91",i),children:"重试"})}),4!=n&&a&&(0,b.jsx)(m.View,{className:"clear-flex-row",children:(0,b.jsx)(m.View,{className:"clear-button",onClick:(0,r.trackFn)("onClearFilter--7724e",o),children:"清空筛选条件"})})]})})),he=w.uM.withTrace,pe=w.zB.classConfig;var ge=l.memo((function(e){var t=e.mock,n=e.item,a=e.showTagDesc,i=e.clickCost,o=e.showExpand,s=e.onClickLine,c=e.pageIndex,u=e.index;wx.j("EvK");var d=(0,l.useMemo)((function(){return wx.j("XFT"),{FromCityName:n.fromStation,ToCityName:n.toStationShow,Line:"BUS"}}),[n]);return t?null:(0,b.jsxs)(m.View,{className:"list-item ".concat(n.isBookable?"":"disabled"),children:[(0,b.jsx)(m.View,{className:"event-layer",onClick:(0,r.trackFn)(j.Z.list.BCWList_Middle_Shift.buildWith("".concat(c,"_").concat(u)),s),id:j.Z.list.BCWList_Middle_Shift.buildWith("".concat(c,"_").concat(u)),"data-trace":d}),(0,b.jsxs)(m.View,{className:"item-left skeleton-layer",children:[(0,b.jsx)(m.View,{className:"tag-container ".concat(pe.veryLightBakColor," ").concat(pe.mainColor," ").concat(n.tagName&&n.tagName.length>0?"":"hidden"),children:(0,b.jsx)(m.View,{className:"tag-blue ",onClick:(0,r.trackFn)("showTagDesc--748b8",a),children:n.tagName})}),(0,b.jsx)(m.View,{className:"flex-row ",children:n.startTime?(0,b.jsxs)(m.Text,{className:"float-time ",children:[n.startTime,"-",n.endTime||n.fromTime]}):(0,b.jsx)(m.Text,{className:"time ",children:n.fromTime})}),(0,b.jsx)(m.View,{className:"flex-row",children:n.isFloatTime?(0,b.jsx)(m.Text,{className:"float-title ",children:"随时出发"}):(0,b.jsx)(m.Text,{className:"base",children:"1"})}),(0,b.jsx)(m.View,{className:"flex1"}),(0,b.jsxs)(m.View,{className:"cost flex-row ".concat(n.costTime?"block":"hidden"),onClick:(0,r.trackFn)("clickCost--f924b",i),children:[(0,b.jsx)(m.View,{className:"cost tgrey ",children:n.costTime}),(0,b.jsx)(m.View,{className:"icon-font icon-question "})]})]}),(0,b.jsxs)(m.View,{className:"bus-type-container skeleton-layer",children:[(0,b.jsxs)(m.View,{className:"bus-type-img",children:[(0,b.jsx)(m.View,{className:"icon-dot skeleton-item skeleton-square  skeleton-dark "}),(0,b.jsx)(m.View,{className:"line "}),(0,b.jsx)(m.View,{className:"icon-dot "})]}),(0,b.jsx)(m.View,{className:"bustypeContainer bus-type-line ".concat(n.busType?"":"none"),children:(0,b.jsx)(m.View,{className:"icon-font icon-bus "})}),(0,b.jsx)(m.View,{className:"bustypeContainer bus-type-line ".concat(n.passStationDesc?"":"none"),children:(0,b.jsx)(m.View,{className:"icon-font icon-location "})}),(0,b.jsx)(m.View,{className:"bustypeContainer bus-type-line ".concat(n.extraTag?"":"none"),children:(0,b.jsx)(m.View,{className:"ico-xiang "})})]}),(0,b.jsxs)(m.View,{className:"item-center skeleton-layer",children:[(0,b.jsx)(m.View,{className:"stationText ",children:(0,b.jsx)(m.Text,{className:"",children:n.fromStation})}),(0,b.jsx)(m.View,{className:"flex-row",children:(0,b.jsx)(m.Text,{className:"base",children:"1"})}),(0,b.jsx)(m.View,{className:"stationText",children:(0,b.jsx)(m.Text,{className:"",children:n.toStationShow})}),(0,b.jsx)(m.View,{className:"bus-type bus-type-line ".concat(n.busType?"":"none"),children:n.busType||" "}),(0,b.jsxs)(m.View,{className:"bus-type bus-type-line ".concat(n.passStationDesc?"":"none"),children:["途径：",n.passStationDesc||" "]}),(0,b.jsx)(m.View,{className:"bus-type bus-type-line  ".concat(n.extraTag?"":"none"),children:n.extraTag||" "})]}),(0,b.jsxs)(m.View,{className:"item-right skeleton-layer",children:[(0,b.jsx)(m.View,{className:"flex-row",children:!o&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(m.View,{className:"flex1 reduce-price",children:n.reducePrice&&(0,b.jsxs)(m.View,{className:"flex1 reduce-price ",children:[(0,b.jsx)(m.Text,{className:"base",children:"1"}),(0,b.jsx)(m.Text,{className:"dfn torange",children:"¥"}),(0,b.jsx)(m.Text,{className:"strong torange",children:n.showPrice})]})}),(0,b.jsxs)(m.View,{className:"price ",children:[n.cashBack||n.scenicCashBack&&(0,b.jsxs)(m.Text,{className:"tag-orange",style:"font-size:.65rem;",children:["返",n.cashBack||n.scenicCashBack,"元"]}),n.showPrice&&(0,b.jsx)(m.Text,{className:"dfn torange",children:"¥"}),n.reducePrice?(0,b.jsx)(m.Text,{className:"strong torange",children:n.reducePrice}):(0,b.jsx)(m.Text,{className:"strong torange",children:n.showPrice})]})]})}),(0,b.jsx)(m.View,{className:"flex-row flex1",children:!o&&n.discountTagList&&(0,b.jsx)(m.View,{className:"discountPrice",children:(0,b.jsx)(m.Text,{className:"discountPrice-content ",children:n.discountTagList})})}),!o&&(0,b.jsx)(m.View,{className:"tstock  ".concat(1==n.ticketStockStyle||0==n.ticketStockStyle?"tgrey":2==n.ticketStockStyle?"torange":"tred"),children:n.ticketStock})]})]})}));var fe=l.memo((function(e){wx.j("lNh");var t=e.item,n=e.pageIndex,a=e.index,i=e.children,o=e.onClickCost,s=e.onClickTag,c=t.mock,u=(0,l.useCallback)((function(){wx.j("Zfy"),s&&s(t)}),[t,s]),d=(0,l.useCallback)(he((function(){wx.j("Ut2"),e.onClickLine&&e.onClickLine({item:t,pageIndex:n,index:a})})),[t,n,a]),x=(0,l.useCallback)((function(){wx.j("bXT"),o&&o(t)}),[t,o]);return(0,b.jsxs)(m.View,{className:"list-item-container ".concat(c?"loading-mock-skeleton skeleton-shimmer":""),children:[(0,b.jsx)(ge,{pageIndex:n,index:a,item:t,mock:c,onClickLine:(0,r.trackFn)("onClickLine--ea037",d),showTagDesc:u,clickCost:x,showExpand:!!i}),i]})})),we=w.uM.withTrace;var je=l.memo((function(e){wx.j("hMq");var t=e.pageIndex,n=e.index,a=e.item,i=e.onClickLine,o=e.onClickCost,s=e.onClickTag,c=e.onClickOtherItem,u=e.children,d=e.retry,x=e.clearFilter,p=(0,l.useCallback)(we((function(){wx.j("i84"),c&&c({pageIndex:t,index:n,item:a})})),[a,t,a]);switch(a.type){case"top-notice":var g=h.Z.getModelState("busList").busNotice;return(0,b.jsx)(ue,{showNoticeModal:p,notice:g});case"message":var f=h.Z.getModelState("busList"),w=f.busListData,j=f.extraInfo,k=(f.loadFailed,w.busList),C=void 0===k?[]:k,v=w.resultType,T=void 0===v?4:v,N=j.showTrimFilter;return(0,b.jsx)(xe,{data:a,resultType:T,showTrimFilter:0===C.length&&N,onRetry:d,onClearFilter:x});case"showUnableList":var S=h.Z.getModelState("busList").showUnableList;return(0,b.jsx)(me,{onClickShowUnable:(0,r.trackFn)("clickItem--c6672",p),showUnableList:S});case"nearBy":console.log(a);return(0,b.jsxs)(m.View,{className:"nearBy-bus",children:[(0,b.jsx)(m.View,{className:"dot-container",children:[1,2,3].map((function(e,t){return(0,b.jsx)(m.View,{className:"single-dot light-".concat(e)},t)}))}),(0,b.jsx)(m.Text,{children:"为您推荐临近站点"}),(0,b.jsx)(m.Text,{className:"nearBy-station",children:a.value}),(0,b.jsx)(m.Text,{children:"班次"}),(0,b.jsx)(m.View,{className:"dot-container",children:[3,2,1].map((function(e,t){return(0,b.jsx)(m.View,{className:"single-dot light-".concat(e)},t)}))})]})}return(0,b.jsx)(fe,{pageIndex:t,index:n,item:a,onClickLine:(0,r.trackFn)("onClickLine--e7882",i),onClickCost:(0,r.trackFn)("onClickCost--e7882",o),onClickTag:(0,r.trackFn)("onClickTag--e7882",s),children:u})})),be={businessType:"bus",fromCity:"----",toCity:"---",fromStation:"-----",toStation:"-----",fromTime:"--:--",busNumber:"----",ticketUnitSalePrice:0,ticketUnitOriginalPrice:0,serviceFee:0,ticketStock:"----",ticketStockStyle:0,busType:"",shiftType:0,shiftTypeDesc:"----",toStationShow:"----",costTime:"----",isBookable:!0,isPresale:!1,isWayStation:!1,startTime:"",parkType:"1",isNearest:!1,directSch:!1,isTopping:0,labelName:"",labelType:0,ticketChange:"0",rcmdTagList:[],lineTagList:[],discountTagList:"",schTagList:[],fixedPointBusSch:!0,jump2OldVersionPointBus:!1,leftNumber:17,carPool:!1,discountItems:[],overNight:!1,_show:!0,id:"0",showPrice:1,tagName:""},ke=n(28612);var Ce=l.memo((function(e){var t=e.onChangeDate,n=e.loadingStatus,a=e.retry,i=e.clearFilter;wx.j("jH8");var o=h.Z.useModel("busList"),s=(0,d.Z)(o,2),c=s[0],p=s[1],g=(c.busListData,c.listData),f=(c.extraInfo,(0,l.useRef)(null)),j=(0,l.useRef)(null),k=(0,l.useRef)(null);(0,l.useRef)(0),(0,l.useEffect)((function(){wx.j("vJq"),f.current&&f.current.reloadData({dataSource:g,pageSize:5,reloadPage:!1})}),[g]);var C=(0,l.useCallback)((function(e){if(wx.j("s7b"),f.current&&f.current.dragging&&k.current){var t=k.current.pageIndex;k.current=null,f.current&&f.current.reloadPage(t)}}),[]),v=(0,l.useRef)(!1),T=function(e){wx.j("qHv");var t=w.cQ.getUtmSource(),n={deviceFrom:"WeChat",date:e.fromDate,fromCity:e.fromCity,toCity:e.toCity,fromStation:e.fromStation,toStation:e.toStation,symbol:e.symbol,fromDate:e.fromDate,fromTime:e.fromTime,isPointBus:1,utmsource:t,utmSource:t,busType:e.busType||""},a="uat"===w.z4.env?"https://m.uat.qa.nt.ctripcorp.com":"https://m.ctrip.com",i="".concat(a,"/webapp/tourbus/yueche/book?")+w.WE.serializeParams(n);w.cg.navigateTo(i,{},!0),v.current=!1},N=(0,l.useCallback)((function(e){var t=e.item,n=e.pageIndex,a=e.index,i=e.listItem;wx.j("2fl");var o=t||{},s=o.descUrl,c=o.title;if("x_original"!==o.channelName)var r=ne.Z.show({data:t,showCloseIcon:!0,onClickModalOrder:function(){wx.j("Vp0"),S({item:t,listItem:i,pageIndex:n,index:a}),ne.Z.hide(r)},onPressDetail:function(e){if(wx.j("8Vl"),s){var t="uat"===w.z4.env?"https://m.uat.qa.nt.ctripcorp.com":"https://m.ctrip.com",n="".concat(t,"/webapp/bus/support?hideNavbar=1&seo=0&title=").concat(c,"&url=").concat(encodeURIComponent(s));w.cg.navigateTo(n,{},!1)}},onClose:function(){}})}),[]),S=(0,l.useCallback)((function(e){var t=e.item,n=(e.pageIndex,e.index,e.listItem);wx.j("1jL");var a=w.cQ.getUtmSource(),i=h.Z.getModelState("busList"),o=k.current&&k.current.expandXList||[],s=i.pageParams,c={fromCity:n.fromCity,toCity:n.toCity,fromStation:n.fromStation,toStation:n.toStation,fromTime:n.fromTime,busNumber:n.busNumber,date:n.fromDate,fromDate:n.fromDate,isNeedBusInfo:!0,fullPrice:n.ticketUnitOriginalPrice,activityType:n.offsetActivityType,utmSource:a,symbol:n.symbol,scanId:i.scanId||"",offlineOldUser:s.offlineOldUser||""},r={};o.length>0&&(o.forEach((function(e){wx.j("QBS"),e.open=!1})),t&&t.channelName&&(t.open=!0,t.selected=!0,r.selectX=t,r.xList=o,r.hasX=!0)),y(c,r)}),[]),y=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};wx.j("1rB"),w.Y8.showLoading({title:"查询班次..."});var n="newBook";w.fz.getBusDetail(e).then((function(a){wx.j("Nwf");var i=(0,u.Z)((0,u.Z)({},a),t),o=JSON.stringify(i),s=w.fd.genKey("detail");w.fd.save(s,encodeURIComponent(o)),w.Y8.hideLoading(),w.cg.navigateTo(n,(0,u.Z)({bookData:s},e),2,4)})).catch((function(t){wx.j("Tfm"),w.Y8.hideLoading(),w.cg.navigateTo(n,(0,u.Z)({},e),2,4)}))},L=(0,l.useCallback)((function(){wx.j("Tjs");var e=k.current&&k.current.pageIndex||0;k.current=null,f.current&&f.current.reloadPage(e)}),[]),V=function(e){var t=e.item,n=e.pageIndex,a=e.index;wx.j("L0e");var i=w.cQ.getUtmSource(),o=h.Z.getModelState("busList"),s=o.pageParams,c={fromCity:t.fromCity,toCity:t.toCity,fromStation:t.fromStation,toStation:t.toStation,fromTime:t.fromTime,busNumber:t.busNumber,date:t.fromDate,fromDate:t.fromDate,isNeedBusInfo:!0,fullPrice:t.ticketUnitOriginalPrice,activityType:t.offsetActivityType,utmSource:i,symbol:t.symbol,scanId:o.scanId||"",offlineOldUser:s.offlineOldUser||""},r=function(){wx.j("r8r"),function(e){return wx.j("vY3"),w.N$.coffeeBeanWrap(w.N$.activityXList)((0,u.Z)((0,u.Z)({},e),{},{abList:[{abVersion:"220117_BUS_XCXX1",abValue:"I"}]})).then((function(e){return wx.j("stg"),(0,K.NG)(e)})).catch((function(t){return wx.j("5iR"),{xList:[{channelId:"1000014",channelName:"x_original",hallwayTitle:"车站原价预订",tag:"车站原价预订",ticketPrice:e.fullPrice||""}],hasX:!1}}))}(c).then((function(e){if(wx.j("HSR"),e.xList.length>1){var i=k.current;k.current={expandItem:t,expandXList:e.xList,pageIndex:n,index:a},w.Y8.hideLoading(),f.current&&(i&&i.pageIndex!==n&&f.current.reloadPage(i.pageIndex),f.current.scrollToIndexPath({pageIndex:n,index:a,animation:!0}),f.current.reloadPage(n))}else y(c);v.current=!1}))};2!=t.showTicketStyle?(w.Y8.showLoading({title:"检查余票..."}),function(e){return wx.j("nEQ"),w.N$.coffeeBeanWrap(w.N$.checkBook)(e).then((function(e){return wx.j("z5B"),e}))}(c).then((function(e){wx.j("kiD"),r()})).catch((function(e){wx.j("Sew"),v.current=!1,w.Y8.hideLoading(),w.Y8.showModal({title:"提示",content:e.message||"您选择的车次已无票，请重新选择车次",showCancel:!1})}))):r()},Z=(0,l.useCallback)((function(e){if(wx.j("tTG"),f.current&&!f.current.scrolling){var t=e.item||{};if((0,x.EM)(t),!t.isBookable)return void(v.current=!1);if(v.current)return;if("airBus"==t.businessType)return void T(t);if("pointBus"==t.businessType)return void T(t);V(e)}}),[]),F=(0,l.useCallback)((function(e){wx.j("gsz"),w.Y8.showToast({icon:"none",title:"耗时仅供参考，受天气、运行路线以及路况等影响，以实际运行时间为准"})}),[]),D=(0,l.useCallback)((function(e){wx.j("Tre"),console.log(e);var t=(0,ke.ZP)(e);t.length>0&&ae.Z.show({tagInfos:t},{close:{hidden:!0},mask:{enableClose:!0,callback:function(){}}})}),[]),P=(0,l.useCallback)((function(e){wx.j("Hhl"),(0,x.Cu)(e,"date"),t&&t(e.fromDate)}),[t]),M=(0,l.useCallback)((function(e){wx.j("nSl");var t=h.Z.getModelState("busList").pageParams,n=w.cQ.getUtmSource();n&&n.indexOf("_xcx_blurline")<0&&(n+="_xcx_blurline");var a={fromCity:e.from,fromCityID:e.fromCityId,toCity:e.to,toCityID:e.toCityId,date:t.date};(0,x.Cu)(e,"recommend"),w.cg.navigateTo("list",a)}),[]),I=(0,l.useCallback)((function(e){wx.j("rLg");var t=e.item;if("showUnableList"===t.type)p.toggleShowUnableList().then((function(){wx.j("3lL");var e=h.Z.getModelState("busList"),t=e.busListData,n=(e.loadingStatus,e.listData),a=(e.extraInfo,e.showUnableList),i=t.unableList,o=a?n.concat(i):n;f.current&&f.current.reloadData({dataSource:o,pageSize:5,reloadPage:!0})}));else if("top-notice"===t.type){var n=h.Z.getModelState("busList").busNotice;ie.show({notice:n})}}),[]),B=(0,l.useCallback)((function(e){wx.j("1ZZ");var t=e.pageIndex,n=e.index,o=e.item;return(0,b.jsx)(je,{pageIndex:t,index:n,item:o,onClickCost:(0,r.trackFn)("onClickCost--f3b92",F),onClickLine:(0,r.trackFn)("onClickLine--f3b92",Z),onClickTag:(0,r.trackFn)("onClickTag--f3b92",D),onClickOtherItem:(0,r.trackFn)("onClickOtherItem--f3b92",I),retry:a,clearFilter:i,children:k.current&&k.current.pageIndex===t&&k.current.index===n&&k.current.expandItem&&k.current.expandItem===o?(0,b.jsx)(te,{index:n,pageIndex:t,item:o,xList:k.current&&k.current.expandXList||[],onBook:S,showTagModal:N,onCloseExpand:L}):null})}),[]),R=(0,l.useCallback)((function(){return wx.j("pBH"),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(ce,{toRecommendDate:P,toRecommendLine:M}),(0,b.jsx)(re,{})]})}),[]),_=(0,l.useCallback)(l.memo((function(e){var t=e.currentPage,a=e.totalPages;wx.j("PwC");var i=h.Z.useModel("busList"),o=(0,d.Z)(i,1)[0],s=o.showUnableList,c=o.busListData,r=c.unableList,l=void 0===r?[]:r,u=c.busList,x=void 0===u?[]:u;return n>0&&x.length>0&&(l.length>0&&s||0===l.length)&&(0,b.jsxs)(m.View,{className:"list-end",children:[(0,b.jsx)(m.View,{className:"line"}),t>=a-1?(0,b.jsxs)(m.View,{children:["以上共",x.length||0,"个班次"]}):(0,b.jsx)(m.View,{children:"正在加载更多..."}),(0,b.jsx)(m.View,{className:"line"})]})})),[n]);return(0,b.jsx)(m.View,{ref:j,id:"v-list-container",className:"v-list-container",children:(0,b.jsx)(G,{pageSize:5,pageCount:9,loadingMockElement:be,loadingMockSize:9,loading:0===n,list:g,ref:f,className:"v-list",onScroll:(0,r.trackFn)("v-list-container--onScroll--740a9",C),renderFooter:R,renderLoadMore:_,renderItem:B})})})),ve=n(67928);var Te=(0,f.LU)((function(e){var t=e.closeCouponList,n=e.couponData,a=void 0===n?{}:n,i=(e.goUrl,e.hide);wx.j("VE2");var o=a.title,s=a.couponList,c=a.buttonName,u=void 0===c?"开心收下":c,d=a.subTitle,x=(a.notice,(0,l.useCallback)((function(e){wx.j("W4F"),i&&i(),t&&t(e)}),[i,t]));return(0,b.jsxs)(m.View,{className:"coupon-activity-dialog",children:[(0,b.jsx)(m.Image,{mode:"widthFix",className:"head-img",src:"https://pages.c-ctrip.com/bus-images/activity/coupon/coupon-window-header.png"}),(0,b.jsxs)(m.View,{className:"dialog-content",children:[(0,b.jsx)(m.View,{className:"dialog-title",children:o}),!w._.isEmpty(d)&&(0,b.jsx)(m.View,{className:"dialog-subtitle",children:d}),(0,b.jsx)(m.View,{className:"coupon-item-list",children:s.map((function(e,t){return wx.j("fcS"),(0,b.jsxs)(m.View,{className:"coupon-item",children:[(0,b.jsx)(m.View,{className:"price-part",children:(0,b.jsxs)(m.Text,{className:"price",children:[(0,b.jsx)(m.Text,{className:"price-unit",children:"¥"}),e.couponPrice]})}),(0,b.jsxs)(m.View,{className:"detail-part",children:[(0,b.jsx)(m.Text,{className:"coupon-name",children:e.title}),!w._.isEmpty(e.couponDesc)&&(0,b.jsx)(m.Text,{className:"coupon-des",children:e.couponDesc})]})]})}))}),(0,b.jsx)(m.View,{className:"confirm-button",onClick:(0,r.trackFn)("onClick--e9ec4",(function(){return x("confirm")})),children:(0,b.jsx)(m.Text,{children:u})})]}),(0,b.jsx)(m.Image,{className:"close-img",src:"https://pages.c-ctrip.com/bus-images/ship/home/coupon_close2.png",onClick:(0,r.trackFn)("onClick--5aef8",(function(){return x("cancel")}))})]})}),{position:"middle",style:{backgroundColor:"transparent"},close:{close:{hidden:!0}}}),Ne=n(32180).window,Se=(0,ve.R2)(),ye=Se.top,Le={"--safe-padding-bottom":Se.bottom+"px","--status-bar-height":ye+"px","--nav-bar-height":(0,ve.tL)()+"px"};var Ve,Ze=l.memo((function(e){var t=e.pageQuery;wx.j("KQA");var n=h.Z.useModel("busList"),a=(0,d.Z)(n,2),i=a[0],o=a[1],s=(0,l.useState)(0),c=(0,d.Z)(s,2),r=c[0],g=c[1],f=i.pageParams,j=i.extraInfo,b=(void 0===j?{}:j).showFilter,k=void 0!==b&&b,C=f.selectToStationList,v=f.selectFromStationList,T=f.selectTimeRange,N=(0,l.useMemo)((function(){return wx.j("liI"),f.fromCity&&f.toCity?"".concat(f.fromCity,"-").concat(f.toCity):"列表页面"}),[f]),S=(0,l.useMemo)((function(){return wx.j("uAq"),{minDateNum:1*(new Ne.Date).format("yyyyMMdd"),maxDateNum:1*(new Ne.Date).addDays(60).format("yyyyMMdd")}}),[]),L=S.minDateNum,V=S.maxDateNum;(0,l.useLayoutEffect)((function(){wx.j("dVx"),w.cQ.saveUtmSource(w.cQ.getUtmSource(t));var e=(0,x.Oq)(t.date||""),n=(0,u.Z)((0,u.Z)({},t),{},{fromCity:decodeURIComponent(t.fromCity||""),toCity:decodeURIComponent(t.toCity||""),fromStation:decodeURIComponent(t.fromStation||""),toStation:decodeURIComponent(t.toStation||"")},e);return n.fromStation&&n.fromStation.length>0&&(n.selectFromStationList=[n.fromStation]),n.toStation&&n.toStation.length>0&&(n.selectToStationList=[n.toStation]),console.log(n),o.setPageParams(n),g(0),o.refreshData().then((function(e){wx.j("vev");var t=h.Z.getModelState("busList");console.log("listState----",t),g(t.loadFailed?2:1)})),o.getCouponWindowData().then((function(e){wx.j("VV7"),e&&e.couponList&&Te.show({couponData:e,closeCouponList:function(){wx.j("oeG"),o.refreshData()},goUrl:function(e){wx.j("3mF"),w.cg.navigateTo(e,{},!1)}})})),console.log("pageQuery-----",t),function(){wx.j("40H"),o.revert()}}),[t]);var Z=f.date,F=f.curDateNum,P=f.showDate,M=f.displayDate,I=(0,l.useCallback)((function(e){wx.j("ARI");var t=(0,x.Oq)(e),n=(0,u.Z)({},t);o.updatePageParams(n),w.Y8.showLoading({title:"正在加载..."}),g(3),o.refreshData(!0).then((function(){wx.j("QkC"),w.Y8.hideLoading();var e=h.Z.getModelState("busList");g(e.loadFailed?2:1)}))}),[]),B=(0,l.useCallback)((function(){wx.j("z0x");var e=h.Z.getModelState("busList").pageParams,t=new Ne.Date((e.date||"").replace(/\-/g,"/")).format("yyyy-M-d");w.Y8.component.calendar({data:{choosenDate:t,beginDate:(new Ne.Date).format("yyyy-MM-dd"),endDate:(new Ne.Date).addDays(60).format("yyyy-MM-dd"),title:"选择出发日期",bu:"bus",info:{}},immediateCallback:function(e){wx.j("DN9"),I(e)}})}),[]),_=(0,l.useCallback)((function(e){wx.j("EVf");var t=h.Z.getModelState("busList"),n=t.timeRangeList,a=t.fromStationList,i=t.toStationList,s=t.pageParams,c=s.selectToStationList,r=s.selectFromStationList,l=s.selectTimeRange;y.show({fromStationList:a,toStationList:i,timeRangeList:n,selectFromStationList:r,selectToStationList:c,selectTimeRange:l,filterIndex:e,handleConfirm:function(e){var t=e.selectTimeRange,n=e.selectFromStationList,a=e.selectToStationList;wx.j("TPg"),g(3),o.confirmFilter({selectTimeRange:t,selectFromStationList:n,selectToStationList:a}).then((function(e){wx.j("Vrf");var t=h.Z.getModelState("busList");g(t.loadFailed?2:1)}))}})}),[]),E=(0,l.useCallback)((function(){wx.j("3lT"),w.Y8.navigateBack()}),[]),U=(0,l.useCallback)((function(){wx.j("Huw"),h.Z.getModelDispatchers("busList").refreshData().then((function(e){wx.j("s8Z");var t=h.Z.getModelState("busList");g(t.loadFailed?2:1)}))}),[]),W=(0,l.useCallback)((function(){wx.j("23h"),h.Z.getModelDispatchers("busList").confirmFilter({selectTimeRange:[],selectFromStationList:[],selectToStationList:[]}).then((function(){wx.j("Os5");var e=h.Z.getModelState("busList");g(e.loadFailed?2:1)}))}),[]);return l.createElement(l.Fragment,null,l.createElement(p.Z,{className:"mainBackColor list-nav-bar",onBack:E,title:N}),l.createElement(R,{date:Z,showDate:P,displayDate:M,curDateNum:F,minDateNum:L,maxDateNum:V,onChangeDate:I,onShowDate:B}),l.createElement(m.View,{id:"list-container",className:"list-container",style:Le},l.createElement(Ce,{onChangeDate:I,loadingStatus:r,retry:U,clearFilter:W}),0!==r&&k&&l.createElement(D,{selectFromStationList:v,selectToStationList:C,selectTimeRange:T,onItemClick:_})))})),Fe=(0,h.J)(Ve=(0,f._d)(Ve=function(e){function t(e){var n;return(0,i.Z)(this,t),n=(0,s.Z)(this,t,[e]),wx.j("aTH"),n}return(0,c.Z)(t,e),(0,o.Z)(t,[{key:"onLoad",value:function(){}},{key:"onReady",value:function(){}},{key:"render",value:function(){return wx.j("sNd"),l.createElement(l.Fragment,null,l.createElement(Ze,{pageQuery:this.props.pageQuery}),l.createElement("perinfo-protect-float",null))}}])}(l.Component))||Ve)||Ve;Page((0,a.createPageConfig)(Fe,"pages/bus/taro/list/index",{root:{cn:[]}},{usingComponents:{"perinfo-protect-float":"@miniapp/cwx/component/perInfoProtectFloat/index"},navigationStyle:"custom",navigationBarTitleText:"班次列表",enablePullDownRefresh:!1,backgroundColor:"#f4f4f4",navigationBarTextStyle:"white",backgroundTextStyle:"light"}||{}))},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../../cwx/cwx")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")},39270:function(e){e.exports=require("../../../../agreementConfig")},33675:function(e){e.exports=require("../../../../cwx/cwx")},76678:function(e){e.exports=require("../../../../pages/bus/commons/BusDetail.js")},3609:function(e){e.exports=require("../../../../pages/bus/commons/BusRouter.js")},91525:function(e){e.exports=require("../../../../pages/bus/commons/BusShared.js")},23946:function(e){e.exports=require("../../../../pages/bus/commons/PromiseBuilder.js")},93935:function(e){e.exports=require("../../../../pages/bus/commons/Storage.js")},13044:function(e){e.exports=require("../../../../pages/bus/commons/TaskScheduler.js")},23600:function(e){e.exports=require("../../../../pages/bus/commons/URLUtil.js")},84231:function(e){e.exports=require("../../../../pages/bus/commons/Utils.js")},44750:function(e){e.exports=require("../../../../pages/bus/commons/bus.pageConfig.js")},93125:function(e){e.exports=require("../../../../pages/bus/commons/busConfig.js")},87809:function(e){e.exports=require("../../../../pages/bus/commons/createEventManager.js")},57798:function(e){e.exports=require("../../../../pages/bus/commons/date.js")},93850:function(e){e.exports=require("../../../../pages/bus/commons/orderUtils.js")},95524:function(e){e.exports=require("../../../../pages/bus/commons/productservice")},57897:function(e){e.exports=require("../../../../pages/bus/commons/ubt.js")},62408:function(e){e.exports=require("../../../../pages/bus/commons/utils/traceStep.js")}},function(e){e.O(0,[2655,2107,1216,8592],(function(){return t=54089,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/bus/taro/list/index.js'});require("pages/bus/taro/list/index.js");$gwx13_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_7 || [];
function gz$gwx13_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_7=true;
var x=['./pages/bus/taro/passenger/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_7_1()
var aLH=e_[x[0]].i
_ai(aLH,x[1],e_,x[0],1,1)
var tMH=_v()
_(r,tMH)
var eNH=_oz(z,1,e,s,gg)
var bOH=_gd(x[0],eNH,e_,d_)
if(bOH){
var oPH=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
tMH.wxXCkey=3
bOH(oPH,oPH,tMH,gg)
gg.f=cur_globalf
}
else _w(eNH,x[0],2,14)
aLH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_7";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/taro/passenger/index.wxml'] = [$gwx13_XC_7, './pages/bus/taro/passenger/index.wxml'];else __wxAppCode__['pages/bus/taro/passenger/index.wxml'] = $gwx13_XC_7( './pages/bus/taro/passenger/index.wxml' );
	;__wxRoute = "pages/bus/taro/passenger/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/taro/passenger/index.js";define("pages/bus/taro/passenger/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[631],{6360:function(e,t,a){var n=a(32180),r=a(57042),c=a(24460),i=a(20597),s=a(21867),l=(a(91780),a(90201)),o=a(45023),u=a(298),d=a(90129),m=a(71515),p=a(13699),f=a(71148),w=a(26875),x=a(67928),g=a(85169),h={"身份证":1,"护照":2,"回乡证":7,"台胞证":8,"军官证":4},T={1:"身份证",2:"护照",7:"回乡证",8:"台胞证",4:"军官证"};function y(e){return wx.j("3MZ"),T[e]}function E(e){return wx.j("IBF"),h[e]}function k(e,t){wx.j("lfu");var a=y(e);return t.indexOf(a)}var C=a(98482),v={takeChild:0,isChildTicket:0,isTakeChildTicket:0,passengerID:0,cname:"",idcard:{type:1,text:"身份证",CardNo:"",no:""},idcards:[],birth:""},N=[{display:!0,title:"成人票",ticketPrice:0,desc:"有座，成人或身高1.5米以上儿童应购买"},{display:!1,title:"儿童票",ticketPrice:0,desc:"有座，限身高1.5米以下儿童购买"},{display:!1,title:"携童票",ticketPrice:0,desc:"与成人同座，限身高1米2以下儿童购买"}];function b(){return wx.j("DDH"),(0,C.Z)(v)}function V(e,t){wx.j("HEe");var a=function(e){return wx.j("vqH"),e.map((function(e){return wx.j("eB3"),h[e]}))}(t),n=e.idcards.filter((function(e){if(wx.j("3LK"),a.indexOf(parseInt(e.cardType))>=0)return!0}));return a.indexOf(parseInt(e.idcard.type))<0&&(n.length>0?e.idcard=n[0]:e.idcard={type:1,text:"身份证",CardNo:"",no:""}),e}function j(e){var t=e.ticketUnitSalePrice,a=e.childTicketUnitSalePrice,n=e.ticketChild,r=e.ticketTakeChild;wx.j("05r");var c=(0,C.Z)(N);return c[0].ticketPrice=t,1==n?(c[1].display=!0,c[1].ticketPrice=a):(c[1].display=!1,c[1].ticketPrice=t),1==r?(c[2].display=!0,c[2].ticketPrice=0):(c[2].display=!1,c[2].ticketPrice=t),c}a(92954);var I=a(32180).window;function P(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;wx.j("8yR");var n=new I.Date,r=n.getFullYear(),c=n.getMonth(),i=n.getDate(),s=new I.Date;return s.setFullYear(r-e),s.setMonth(c-t),s.setDate(i-a),[s.format("yyyy-MM-dd"),n.format("yyyy-MM-dd")]}var Z=a(1772),S=a(20132),q=a(32180).window;function D(e){var t=e.birth,a=e.isTakeChildTicket,n=e.isChildTicket,r=e.cardType;if(wx.j("VOe"),1!=r&&!t)return 11;var c=1*(new q.Date).format("yyyyMMdd")-1*(t||"").replace(/\-/g,"");return c<=0?4:a&&(c>6e4||c<30)?6:n&&(c>16e4||c<30)?5:0}function M(e,t){wx.j("7sA");if(!e)return 3;if(1==t){if(18!=e.length||!(0,S.tR)(e))return 4}else if(2==t&&!/^[a-z0-9]{6,20}$/i.test(e))return 4;return 0}var B={1:"姓名不能为空",2:"请填写正确的中文姓名",3:"证件号码不能为空",4:"请输入正确的证件号码",5:"出生满30天且小于16周岁才可以购买儿童票。请填写正确的身份证号",6:"小于6周岁才可以购买携童票。请填写正确的身份证号",7:"请输入正确的FIRST NAME",8:"请输入正确的LAST NAME",9:"FIRST NAME不能为空",10:"LAST NAME不能为空",11:"请输入生日日期"};function L(e){return wx.j("V9Y"),B[e]}var R=(0,x.R2)(),F=R.top,U={"--safe-padding-bottom":R.bottom+"px","--status-bar-height":F+"px","--nav-bar-height":(0,x.tL)()+"px"};var $,Y=function(e){var t=e.params;wx.j("4l6");var a=Z.Z.useModel("passengerEdit"),n=(0,d.Z)(a,2),r=n[0],c=n[1],i=(0,l.useRef)(null),s=(0,l.useRef)(!1);(0,l.useLayoutEffect)((function(){wx.j("esX");var e,a=w.WE.parseURLParam(t),n=a.savePasKey,r=void 0===n?"":n,s=a.showOcr,l=a.supportPassengerTypes,o=a.ticketChild,m=a.ticketTakeChild,p=a.ticketUnitSalePrice,f=a.childTicketUnitSalePrice,x=a.fromScan,g=a.autoScan;r&&(e=w.fd.get(r));var h="编辑乘客";e?(e.isChildTicket&&1!=o?w.Y8.showModal({title:"提示",content:"不支持儿童票的车次，编辑后乘客类型会自动变为成人票"}):e.isTakeChildTicket&&1!=m&&w.Y8.showModal({title:"提示",content:"不支持携童票的车次，编辑后乘客类型会自动变为成人票"}),e.isChildTicket=e.isChildTicket&&1==o?1:0,e.isTakeChildTicket=e.isTakeChildTicket&&1==m?1:0):(h="新增乘客",e=b()),e=V(e,l);var T=j({ticketChild:o,ticketTakeChild:m,ticketUnitSalePrice:p,childTicketUnitSalePrice:f}),y=0;e.isChildTicket&&1==o&&(y=1),e.isTakeChildTicket&&1==m&&(y=2),i.current=e;var E=e.idcard,C=k(E.type,l),v={},N=E.type;2==E.type?(v.firstName=e.eNFirstName,v.lastName=e.eNLastName,v.cardNo=E.no,v.birthDay=e.birthday):(v.name=e.cname,v.cardNo=E.no);var I=P(100),Z=(0,d.Z)(I,2),S=Z[0],q=Z[1];c.update((0,u.Z)({ticketTypeList:T,passengerTypeIndex:y,showOcr:s,supportPassengerTypes:l,ticketChild:o,ticketTakeChild:m,ticketUnitSalePrice:p,childTicketUnitSalePrice:f,selectedCardTypeIndex:C,title:h,cardType:N,startDateRange:S,endDateRange:q,fromScan:x},v)),setTimeout((function(){wx.j("mU1"),g&&J()}),50)}),t);var x=r.showOcr,h=r.title,T=r.name,C=r.firstName,v=r.lastName,N=r.cardNo,I=r.birthDay,S=r.startDateRange,q=r.endDateRange,B=r.ticketTypeList,R=r.passengerTypeIndex,F=r.supportPassengerTypes,$=r.selectedCardTypeIndex,Y=r.cardType,A=r.fromScan,O=r.childTicketTips,z=r.takeChildTicketTips;console.log("name---",T);var X=(0,l.useCallback)((function(){wx.j("sFL"),w.Y8.navigateBack()}),[]),G=(0,l.useCallback)((function(){wx.j("CmQ");var e=Z.Z.getModelState("passengerEdit"),t=e.name,a=e.firstName,n=e.lastName,r=e.cardNo,c=e.birthDay,i=e.passengerTypeIndex,s=e.cardType,l=0;if(0!=(l=function(e){return wx.j("m6h"),1===parseInt(e)}(s)&&function(e){return wx.j("82n"),/[a-zA-Z0-9^.$()\xa6*+?]/.test(e)?2:(e=e.replace(/[^\u4e00-\u9fa5]/gi,""))?/^[\u4e00-\u9fa5]+[\u4e00-\u9fa5]{1,14}$/.test(e)?0:2:1}(t)))return l;if(2==s&&0!=(l=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";wx.j("3Xf");var a=/^[a-zA-Z]+$/i;return e?a.test(e)?t?a.test(t)?0:8:10:7:9}(a,n)))return l;if(0!=(l=M(r,s)))return l;var o=c;return 1==s&&(o=function(e){return wx.j("N95"),e.match(/^\d{17}[\dx]$/i)?e.replace(/^\d{6}(\d{4})(\d{2})(\d{2}).+$/,"$1-$2-$3"):e.match(/^\d{15}$/)?e.replace(/^\d{6}(\d{2})(\d{2})(\d{2}).+$/,"19$1-$2-$3"):""}(r)),l=D({birth:o,isTakeChildTicket:i>=2?1:0,isChildTicket:i>=1?1:0,cardType:s})}),[]),H=(0,l.useCallback)((function(e,t){wx.j("XVm"),w.Y8.showLoading({title:"正在提交..."}),function(e,t){wx.j("qTX");var a="";(e.id||e.passengerID)&&(a+=e.id||e.passengerID);var n={birthday:e.birth,cnName:e.cname,enFirstName:e.firstname||"",enLastName:e.lastname||"",id:a,passengerType:e.passengerType},r=e.idcard.CardNo;n.cards=[];var c={cardType:"".concat(e.idcard.type),cardNo:r||"",cardTimeLimit:""};n.cards.push(c);var i={data:n,type:0,confirmedChild:t,version:0};return w.N$.coffeeBeanWrap(w.N$.savePassenger)(i).then((function(e){if(wx.j("Jiw"),1!==e.code)throw e;return e}))}(e,t).then((function(e){wx.j("g5n"),s.current=!1,w.Y8.hideLoading(),w.Y8.showToast("保存成功！"),w.Y8.navigateBack(),Z.Z.getModelDispatchers("passengers").useCommonPassenger()})).catch((function(t){wx.j("V3G"),s.current=!1,w.Y8.hideLoading(),0==t.code&&t.confirmedChild&&wx.showModal({title:"儿童监护人确认",content:t.message,confirmText:"继续保存",cancelText:"暂缓",success:function(t){wx.j("UEb"),t.confirm?H(e,!0):t.cancel}})}))}),[]),K=(0,l.useCallback)((function(){if(wx.j("dl7"),!s.current){s.current=!0;var e=i.current,t=G();if(0!=t)return w.Y8.showModal({title:"提示",content:L(t),showCancel:!1}),void(s.current=!1);var a=Z.Z.getModelState("passengerEdit"),n=(a.showOcr,a.title,a.name),r=a.firstName,c=a.lastName,l=a.cardNo,o=(a.birthDay,a.startDateRange,a.endDateRange,a.ticketTypeList,a.passengerTypeIndex),u=(a.supportPassengerTypes,a.selectedCardTypeIndex,a.cardType),d=(a.fromScan,a.childTicketTips,a.takeChildTicketTips,o>=1?1:0),m=o>=2?1:0;e.isTakeChildTicket=m,e.isChildTicket=d,e.ptypeText=m?" 携童票 ":d?" 儿童票 ":" 成人票 ",e.passengerType=m?"X":d?"C":"A",e.cname=n.replace(/[^\u4e00-\u9fa5]/gi,""),e.EName=r+" "+c,e.firstname=r,e.lastname=c,e.idcard={type:u,cardType:u,text:e.ptypeText,no:l,CardNo:l},e.name=2==e.idcard.type?e.EName||e.cname:e.cname||e.EName,e.idcards.findIndex((function(t){return wx.j("H0a"),t.CardType==e.idcard.CardType}))<0&&e.idcards.push(e.idcard),H(e,!1)}}),[]),J=(0,l.useCallback)((function(){wx.j("85y"),w.Y8.component.ocr({bizType:"BUS",title:"证件识别"},(function(e){if(wx.j("y86"),console.log("ocr result",e),e&&e.idCardNo){var t=k(Y,F);c.update({cardType:1,selectedCardTypeIndex:t,cardNo:e.idCardNo,name:e.name,fromScan:!0})}}))}),[F]),Q=(0,l.useCallback)((function(e){wx.j("arb"),c.update((0,o.Z)({},e.currentTarget.id,e.detail.value))}),[]),W=(0,l.useCallback)((function(e){wx.j("icY"),console.log(e.detail.value);var t,a=E(F[e.detail.value]),n=i.current;n.idcards.forEach((function(e){wx.j("0AK"),parseInt(e.type,10)===a&&(t=e)})),t||(t={type:a,text:y(a),cardNo:"",no:""});var r=t.type,s={};2==t.type?(s.firstName=n.eNFirstName,s.lastName=n.eNLastName,s.cardNo=t.no,s.birthDay=n.birthday):(s.name=n.cname,s.cardNo=t.no),c.update((0,u.Z)((0,u.Z)({},s),{},{cardType:r,selectedCardTypeIndex:e.detail.value}))}),[F]),_=(0,l.useCallback)((function(e){wx.j("XIy"),c.update({passengerTypeIndex:e})}),[]);return l.createElement(m.View,{className:"page-container",style:U},l.createElement(p.Z,{onBack:X,title:h}),l.createElement(m.View,{className:"page-content"},l.createElement(m.View,{class:"passenger-container"},!!x&&l.createElement(m.View,{class:"scan-block",onClick:J},l.createElement(m.View,{class:"flex-row"},l.createElement(m.View,{class:"icon-font icon-camera"}),l.createElement(m.View,{class:"scan-title"},"扫描证件添加")),l.createElement(m.View,{class:"scan-desc"},"仅支持二代身份证")),l.createElement(m.View,{class:"add-block"},l.createElement(m.View,{class:"title"},"选择票种"),l.createElement(m.View,{class:"item-row"},B.map((function(e,t){return wx.j("oBs"),l.createElement(m.View,{key:t,class:"item ".concat(R==t?"selected":""," ").concat(e.display?"":"hidden"),onClick:function(){wx.j("LAC"),_(t)}},l.createElement(m.View,{class:"title-row"},l.createElement(m.View,{class:"title"},e.title),l.createElement(m.View,{class:"flex-row"},l.createElement(m.View,{class:"flex1"}),l.createElement(m.View,{class:"price"},"￥",e.ticketPrice),l.createElement(m.View,{class:"unit"},"/张"))),l.createElement(m.View,{class:"flex-row"},l.createElement(m.View,{class:"desc"},e.desc)),l.createElement(m.View,{class:"select-tag"},l.createElement(m.View,{class:"icon-font icon-check"})))})))),2==Y?l.createElement(m.View,{class:"cell-group"},l.createElement(g.Z,{title:l.createElement(m.View,{class:"flex-row"},l.createElement(m.View,{class:"flex"},"英文姓"))},l.createElement(m.Input,{placeholder:"英文姓/Sur name",type:"text",id:"lastName",value:v,onChange:Q,onInput:Q,onConfirm:Q,onBlur:Q,onFocus:Q,cursor:-1})),l.createElement(g.Z,{title:l.createElement(m.View,{class:"flex-row"},l.createElement(m.View,{class:"flex"},"英文名"))},l.createElement(m.Input,{placeholder:"英文名/Given name",type:"text",id:"firstName",value:C,onChange:Q,onInput:Q,onConfirm:Q,onBlur:Q,onFocus:Q,cursor:-1})),l.createElement(g.Z,{title:l.createElement(m.View,{class:"flex-row"},l.createElement(m.View,{class:"flex"},"证件类型"))},l.createElement(m.Picker,{value:$,mode:"selector",range:F,onChange:W},l.createElement(m.View,{className:"picker"},F[$]||"选择证件类型"))),l.createElement(g.Z,{title:l.createElement(m.View,{class:"flex-row"},l.createElement(m.View,{class:"flex"},"证件号码"))},l.createElement(m.Input,{placeholder:"请填写证件号码",type:"text",id:"cardNo",value:N,onChange:Q,onInput:Q,onConfirm:Q,onBlur:Q,onFocus:Q,cursor:-1})),l.createElement(g.Z,{title:l.createElement(m.View,{class:"flex-row"},l.createElement(m.View,{class:"flex"},"生日"))},l.createElement(m.Picker,{value:I,mode:"date",id:"birthDay",start:S,end:q,onChange:Q},l.createElement(m.View,{className:"picker"},I||"选择日期")))):l.createElement(m.View,{class:"cell-group"},l.createElement(g.Z,{title:l.createElement(m.View,{class:"flex-row"},l.createElement(m.View,{class:"flex"},"姓名"))},l.createElement(m.Input,{placeholder:"请填写姓名",type:"text",id:"name",value:T,onChange:Q,onInput:Q,onConfirm:Q,onBlur:Q,onFocus:Q,cursor:-1})),l.createElement(g.Z,{title:l.createElement(m.View,{class:"flex-row"},l.createElement(m.View,{class:"flex"},"证件类型"))},l.createElement(m.Picker,{value:$,mode:"selector",range:F,onChange:W},l.createElement(m.View,{className:"picker"},F[$]||"选择证件类型"))),l.createElement(g.Z,{title:l.createElement(m.View,{class:"flex-row"},l.createElement(m.View,{class:"flex"},"证件号码"))},l.createElement(m.Input,{placeholder:"请填写证件号码",type:"idcard",id:"cardNo",value:N,onChange:Q,onInput:Q,onConfirm:Q,onBlur:Q,onFocus:Q,cursor:-1})),A&&l.createElement(g.Z,null,l.createElement(m.View,{class:"notice-item"},l.createElement(m.Text,{class:"tip"},l.createElement(m.Text,{class:"icon-font icon-info"}),l.createElement(m.Text,null,"请仔细核对乘客信息，如有错误请及时修改，以免影响出行"))))),1==R?l.createElement(m.View,{className:"content-container"},l.createElement(m.View,{className:"child-tip-info"},l.createElement(m.View,{className:"title"},"儿童票购买说明："),O.map((function(e,t){return wx.j("xE6"),l.createElement(m.View,{key:t,className:"desc"},e)})))):2==R?l.createElement(m.View,{className:"content-container"},l.createElement(m.View,{className:"child-tip-info"},l.createElement(m.View,{className:"title"},"携童票购买说明："),z.map((function(e,t){return wx.j("zv4"),l.createElement(m.View,{key:t,className:"desc"},e)})))):null,l.createElement(m.View,{class:"confirm-content"},l.createElement(m.View,{class:"desc important"},"请您仔细阅读并理解以下内容"),l.createElement(m.View,{class:"desc"},"根据实名制要求，购买汽车票需提交乘客的身份证信息，并需在乘车时出具对应身份证用于验证，请确保录入信息真实有效。携程将通过加密等方式保护您录入的身份证信息，且仅在具体订票过程中授权提供给与您进行交易的商户/承运人")))),l.createElement(f.Z,{className:"passenger-bottom-bar"},l.createElement(m.View,{className:"confirm-button",onClick:K},"确认")))},A=a(81225),O=(0,Z.J)($=(0,A._d)($=function(e){function t(e){var a;return(0,r.Z)(this,t),a=(0,i.Z)(this,t,[e]),wx.j("RRc"),a.state={navbarData:{bgTransparent:!0,iconColor:"white",titleColor:"#ffffff"}},a}return(0,s.Z)(t,e),(0,c.Z)(t,[{key:"render",value:function(){return wx.j("alz"),l.createElement(l.Fragment,null,l.createElement(Y,{params:this.props.pageQuery}),l.createElement("perinfo-protect-float",null))}}])}(l.Component))||$)||$,z=O;Page((0,n.createPageConfig)(z,"pages/bus/taro/passenger/index",{root:{cn:[]}},{navigationStyle:"custom",navigationBarTitleText:"编辑乘客",enablePullDownRefresh:!1,backgroundColor:"#f4f4f4",navigationBarTextStyle:"black",backgroundTextStyle:"dark",navigationBarBackgroundColor:"#ffffff",usingComponents:{"perinfo-protect-float":"@miniapp/cwx/component/perInfoProtectFloat/index"}}||{}))},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../../cwx/cwx")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")},39270:function(e){e.exports=require("../../../../agreementConfig")},33675:function(e){e.exports=require("../../../../cwx/cwx")},76678:function(e){e.exports=require("../../../../pages/bus/commons/BusDetail.js")},3609:function(e){e.exports=require("../../../../pages/bus/commons/BusRouter.js")},91525:function(e){e.exports=require("../../../../pages/bus/commons/BusShared.js")},23946:function(e){e.exports=require("../../../../pages/bus/commons/PromiseBuilder.js")},93935:function(e){e.exports=require("../../../../pages/bus/commons/Storage.js")},13044:function(e){e.exports=require("../../../../pages/bus/commons/TaskScheduler.js")},23600:function(e){e.exports=require("../../../../pages/bus/commons/URLUtil.js")},84231:function(e){e.exports=require("../../../../pages/bus/commons/Utils.js")},44750:function(e){e.exports=require("../../../../pages/bus/commons/bus.pageConfig.js")},93125:function(e){e.exports=require("../../../../pages/bus/commons/busConfig.js")},87809:function(e){e.exports=require("../../../../pages/bus/commons/createEventManager.js")},57798:function(e){e.exports=require("../../../../pages/bus/commons/date.js")},93850:function(e){e.exports=require("../../../../pages/bus/commons/orderUtils.js")},95524:function(e){e.exports=require("../../../../pages/bus/commons/productservice")},57897:function(e){e.exports=require("../../../../pages/bus/commons/ubt.js")},62408:function(e){e.exports=require("../../../../pages/bus/commons/utils/traceStep.js")}},function(e){e.O(0,[2655,2107,1216,8592],(function(){return t=6360,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/bus/taro/passenger/index.js'});require("pages/bus/taro/passenger/index.js");$gwx13_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_8 || [];
function gz$gwx13_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_8=true;
var x=['./pages/bus/web/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_8";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/web/index.wxml'] = [$gwx13_XC_8, './pages/bus/web/index.wxml'];else __wxAppCode__['pages/bus/web/index.wxml'] = $gwx13_XC_8( './pages/bus/web/index.wxml' );
	;__wxRoute = "pages/bus/web/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/web/index.js";define("pages/bus/web/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../index.js");(0,e.CPage)({data:{url:""},onLoad:function(t){var o=e.Utils.getUtmSource(t);this.data.utmSource=o,t.url?this.setData({url:decodeURIComponent(t.url),title:t.title}):this.showMsg("没有找到此页面"),wx.setNavigationBarColor({frontColor:t.fontColor||"#ffffff",backgroundColor:t.naviColor||"#0086F6",animation:!1}),wx.setNavigationBarTitle({title:t.title})},onShareAppMessage:function(t){var o;t.webViewUrl&&(o="pages/bus/web/index?url="+encodeURIComponent(webViewUrl));var r=e.Utils.share.getParam({url:o});return Object.assign({},r)},webViewMessage:function(e){wx.j("ApB"),console.log(e)}});
},{isPage:true,isComponent:true,currentFile:'pages/bus/web/index.js'});require("pages/bus/web/index.js");$gwx13_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_9 || [];
function gz$gwx13_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_9=true;
var x=['./pages/bus/webview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_9";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/webview/index.wxml'] = [$gwx13_XC_9, './pages/bus/webview/index.wxml'];else __wxAppCode__['pages/bus/webview/index.wxml'] = $gwx13_XC_9( './pages/bus/webview/index.wxml' );
	;__wxRoute = "pages/bus/webview/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/webview/index.js";define("pages/bus/webview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../common/index.js"),n=require("../utils/webview").default,t={buildLink:function(n){wx.j("Arp");var t=decodeURIComponent(n.url),s=o.URLUtil.parseURLParam(t);return e(e({},n),{},{needLogin:!0,needSocket:s.needSocket||""})},prePageCallback:function(e){wx.j("F5m"),console.log("options----",e)},onSocketMessage:function(e,n){var t=this;switch(wx.j("pFY"),console.log("message------",e),e.type){case"openOcr":o.cwx.component.ocr({bizType:"BUS",title:"证件识别"},(function(o){wx.j("mnb"),console.log("ocr result",o),o&&o.idCardNo?(t.showToast({icon:"none",message:"识别成功, 请确认信息后保存"}),t.socketClient.send({type:e.type,response:o})):t.showToast({icon:"none",message:"未识别到证件请重试"})}))}},onSocketOpen:function(e,o){wx.j("B2E"),console.log("options------",e)},onSocketClose:function(e,o){wx.j("icT"),console.log("options------",e)},onError:function(e,o){wx.j("Y3w"),console.log("e------",e)}};Object.setPrototypeOf(t,n),t.register();
},{isPage:true,isComponent:true,currentFile:'pages/bus/webview/index.js'});require("pages/bus/webview/index.js");$gwx13_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_10 || [];
function gz$gwx13_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showInter']])
Z([[7],[3,'loadDataFinish']])
Z([3,'city-module'])
Z([3,'city-module_letter'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'currentTabCities']],[3,'cityTags']],[[6],[[6],[[7],[3,'currentTabCities']],[3,'cityTags']],[3,'length']]],[[7],[3,'isShowCurrentPosition']]],[[2,'>'],[[6],[[6],[[7],[3,'currentCity']],[3,'cityName']],[3,'length']],[1,0]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'currentTabCities']],[3,'historyCities']],[3,'length']],[1,0]])
Z([[2,'&&'],[[6],[[7],[3,'currentTabCities']],[3,'hotCities']],[[2,'>'],[[6],[[6],[[7],[3,'currentTabCities']],[3,'hotCities']],[3,'length']],[1,0]]])
Z([3,'handlerScrollLower'])
Z([3,'city-module_list'])
Z([[7],[3,'toView']])
Z([3,'true'])
Z([[2,'?:'],[[7],[3,'showInter']],[1,'top: 182rpx;'],[1,'top: 88rpx;']])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'currentTabCities']],[3,'cityTags']]],[[2,'==='],[[6],[[6],[[7],[3,'currentTabCities']],[3,'cityTags']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'currentTabCities']],[3,'cityTags']],[[6],[[6],[[7],[3,'currentTabCities']],[3,'cityTags']],[3,'length']]],[[7],[3,'isShowCurrentPosition']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'currentCity']],[3,'cityName']],[3,'length']],[1,0]])
Z(z[14])
Z([3,'city-module_items'])
Z([[2,'=='],[[7],[3,'locationType']],[1,1]])
Z([3,'cityTap'])
Z([a,[3,'city-module_item-list '],[[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'currentCity']],[3,'title']],[[7],[3,'selectedCity']]],[[2,'==='],[[6],[[7],[3,'currentCity']],[3,'cityName']],[[7],[3,'selectedCity']]]],[1,'selected'],[1,'']]])
Z([[6],[[7],[3,'currentCity']],[3,'cityName']])
Z([[6],[[7],[3,'currentCity']],[3,'title']])
Z([3,'location'])
Z([[2,'&&'],[[6],[[7],[3,'currentCity']],[3,'title']],[[2,'!=='],[[6],[[7],[3,'currentCity']],[3,'title']],[1,'']]])
Z([[2,'=='],[[7],[3,'locationType']],[1,0]])
Z([3,'row'])
Z([3,'station'])
Z([[2,'||'],[[2,'?:'],[[6],[[7],[3,'currentCity']],[3,'showSlice']],[[6],[[7],[3,'currentCity']],[3,'showStations']],[[6],[[7],[3,'currentCity']],[3,'stations']]],[[4],[[5]]]])
Z(z[25])
Z(z[18])
Z(z[16])
Z([[6],[[7],[3,'station']],[3,'cityName']])
Z([[7],[3,'row']])
Z(z[22])
Z(z[26])
Z([3,'city-module_name'])
Z([[6],[[7],[3,'station']],[3,'distance']])
Z([[6],[[7],[3,'station']],[3,'tag']])
Z([[2,'&&'],[[6],[[7],[3,'currentCity']],[3,'stations']],[[2,'>'],[[6],[[6],[[7],[3,'currentCity']],[3,'stations']],[3,'length']],[1,3]]])
Z([[2,'&&'],[[6],[[7],[3,'currentTabCities']],[3,'historyCities']],[[2,'>'],[[6],[[6],[[7],[3,'currentTabCities']],[3,'historyCities']],[3,'length']],[1,0]]])
Z(z[39])
Z(z[6])
Z(z[6])
Z([3,'i'])
Z([[6],[[7],[3,'currentTabCities']],[3,'cityTags']])
Z([3,'index'])
Z([[7],[3,'isFoldShow']])
Z([3,'item'])
Z([[6],[[6],[[7],[3,'currentTabCities']],[3,'cityMainList']],[[7],[3,'i']]])
Z(z[45])
Z([[2,'=='],[[7],[3,'currentTag']],[[7],[3,'i']]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_10_1
}
function gz$gwx13_XC_10_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_10_2)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_10_2
__WXML_GLOBAL__.ops_cached.$gwx13_XC_10_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isSearchView']])
Z([3,'item'])
Z([[7],[3,'searchResult']])
Z([3,'index'])
Z([3,'cityTap'])
Z([3,'search-list_item-head'])
Z([[6],[[7],[3,'item']],[3,'cityName']])
Z([[7],[3,'index']])
Z([3,'city'])
Z([3,'city-text'])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([[6],[[7],[3,'item']],[3,'province']])
Z([3,'row'])
Z([3,'station'])
Z([[2,'||'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'showSlice']],[[6],[[7],[3,'item']],[3,'showStations']],[[6],[[7],[3,'item']],[3,'stations']]],[[4],[[5]]]])
Z(z[12])
Z(z[4])
Z([3,'search-list_item'])
Z([[6],[[7],[3,'station']],[3,'cityName']])
Z([[7],[3,'row']])
Z(z[7])
Z(z[13])
Z(z[9])
Z([[6],[[7],[3,'station']],[3,'tag']])
Z([[6],[[7],[3,'station']],[3,'dis']])
Z([[6],[[7],[3,'station']],[3,'tagList']])
Z([[6],[[7],[3,'station']],[3,'province']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'stations']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'stations']],[3,'length']],[1,3]]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_10_2);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_10_2
}
function gz$gwx13_XC_10_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_10_3)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_10_3
__WXML_GLOBAL__.ops_cached.$gwx13_XC_10_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'exposureAndClickForCity'])
Z([3,'onSearchData'])
Z([3,'onSeletCity'])
Z([[7],[3,'color']])
Z([[7],[3,'isShowCurrentPosition']])
Z(z[0])
Z([3,'onLoadData'])
Z([3,'startLocation'])
Z(z[2])
Z([3,'onCityTabChange'])
Z(z[3])
Z([[7],[3,'selectedCity']])
Z(z[4])
Z([3,'cwxAuthFloat'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_10_3);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_10_3
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_10=true;
var x=['./pages/bus/city/components/city-list/index.wxml','./pages/bus/city/components/city-search/index.wxml','./pages/bus/city/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_10_1()
var cTH=_v()
_(r,cTH)
if(_oz(z,0,e,s,gg)){cTH.wxVkey=1
}
var hUH=_v()
_(r,hUH)
if(_oz(z,1,e,s,gg)){hUH.wxVkey=1
var oVH=_n('view')
_rz(z,oVH,'class',2,e,s,gg)
var cWH=_n('view')
_rz(z,cWH,'class',3,e,s,gg)
var oXH=_v()
_(cWH,oXH)
if(_oz(z,4,e,s,gg)){oXH.wxVkey=1
}
var lYH=_v()
_(cWH,lYH)
if(_oz(z,5,e,s,gg)){lYH.wxVkey=1
}
var aZH=_v()
_(cWH,aZH)
if(_oz(z,6,e,s,gg)){aZH.wxVkey=1
}
oXH.wxXCkey=1
lYH.wxXCkey=1
aZH.wxXCkey=1
_(oVH,cWH)
var t1H=_mz(z,'scroll-view',['bindscrolltolower',7,'class',1,'scrollIntoView',2,'scrollY',3,'style',4],[],e,s,gg)
var e2H=_v()
_(t1H,e2H)
if(_oz(z,12,e,s,gg)){e2H.wxVkey=1
}
var b3H=_v()
_(t1H,b3H)
if(_oz(z,13,e,s,gg)){b3H.wxVkey=1
var c8H=_v()
_(b3H,c8H)
if(_oz(z,14,e,s,gg)){c8H.wxVkey=1
}
var h9H=_v()
_(b3H,h9H)
if(_oz(z,15,e,s,gg)){h9H.wxVkey=1
var cAI=_n('view')
_rz(z,cAI,'class',16,e,s,gg)
var oBI=_v()
_(cAI,oBI)
if(_oz(z,17,e,s,gg)){oBI.wxVkey=1
var lCI=_mz(z,'view',['bindtap',18,'class',1,'data-cityname',2,'data-citytitle',3,'data-section',4],[],e,s,gg)
var aDI=_v()
_(lCI,aDI)
if(_oz(z,23,e,s,gg)){aDI.wxVkey=1
}
aDI.wxXCkey=1
_(oBI,lCI)
}
else if(_oz(z,24,e,s,gg)){oBI.wxVkey=2
}
else{oBI.wxVkey=3
}
oBI.wxXCkey=1
_(h9H,cAI)
}
var tEI=_v()
_(b3H,tEI)
var eFI=function(oHI,bGI,xII,gg){
var fKI=_mz(z,'view',['bindtap',29,'class',1,'data-cityname',2,'data-row',3,'data-section',4,'data-type',5],[],oHI,bGI,gg)
var cLI=_n('view')
_rz(z,cLI,'class',35,oHI,bGI,gg)
var hMI=_v()
_(cLI,hMI)
if(_oz(z,36,oHI,bGI,gg)){hMI.wxVkey=1
}
var oNI=_v()
_(cLI,oNI)
if(_oz(z,37,oHI,bGI,gg)){oNI.wxVkey=1
}
hMI.wxXCkey=1
oNI.wxXCkey=1
_(fKI,cLI)
_(xII,fKI)
return xII
}
tEI.wxXCkey=2
_2z(z,27,eFI,e,s,gg,tEI,'station','row','row')
var o0H=_v()
_(b3H,o0H)
if(_oz(z,38,e,s,gg)){o0H.wxVkey=1
}
c8H.wxXCkey=1
h9H.wxXCkey=1
o0H.wxXCkey=1
}
var o4H=_v()
_(t1H,o4H)
if(_oz(z,39,e,s,gg)){o4H.wxVkey=1
}
var x5H=_v()
_(t1H,x5H)
if(_oz(z,40,e,s,gg)){x5H.wxVkey=1
}
var o6H=_v()
_(t1H,o6H)
if(_oz(z,41,e,s,gg)){o6H.wxVkey=1
}
var f7H=_v()
_(t1H,f7H)
if(_oz(z,42,e,s,gg)){f7H.wxVkey=1
}
var cOI=_v()
_(t1H,cOI)
var oPI=function(aRI,lQI,tSI,gg){
var bUI=_v()
_(tSI,bUI)
if(_oz(z,46,aRI,lQI,gg)){bUI.wxVkey=1
var oVI=_v()
_(bUI,oVI)
var xWI=function(fYI,oXI,cZI,gg){
var o2I=_v()
_(cZI,o2I)
if(_oz(z,50,fYI,oXI,gg)){o2I.wxVkey=1
}
o2I.wxXCkey=1
return cZI
}
oVI.wxXCkey=2
_2z(z,48,xWI,aRI,lQI,gg,oVI,'item','index','index')
}
else{bUI.wxVkey=2
}
bUI.wxXCkey=1
return tSI
}
cOI.wxXCkey=2
_2z(z,44,oPI,e,s,gg,cOI,'i','index','index')
e2H.wxXCkey=1
b3H.wxXCkey=1
o4H.wxXCkey=1
x5H.wxXCkey=1
o6H.wxXCkey=1
f7H.wxXCkey=1
_(oVH,t1H)
_(hUH,oVH)
}
cTH.wxXCkey=1
hUH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx13_XC_10_2()
var o4I=_v()
_(r,o4I)
if(_oz(z,0,e,s,gg)){o4I.wxVkey=1
var l5I=_v()
_(o4I,l5I)
var a6I=function(e8I,t7I,b9I,gg){
var oBJ=_mz(z,'view',['bindtap',4,'class',1,'data-cityname',2,'data-section',3,'data-type',4],[],e8I,t7I,gg)
var fCJ=_n('view')
_rz(z,fCJ,'class',9,e8I,t7I,gg)
var cDJ=_v()
_(fCJ,cDJ)
if(_oz(z,10,e8I,t7I,gg)){cDJ.wxVkey=1
}
var hEJ=_v()
_(fCJ,hEJ)
if(_oz(z,11,e8I,t7I,gg)){hEJ.wxVkey=1
}
cDJ.wxXCkey=1
hEJ.wxXCkey=1
_(oBJ,fCJ)
_(b9I,oBJ)
var oFJ=_v()
_(b9I,oFJ)
var cGJ=function(lIJ,oHJ,aJJ,gg){
var eLJ=_mz(z,'view',['bindtap',16,'class',1,'data-cityname',2,'data-row',3,'data-section',4,'data-type',5],[],lIJ,oHJ,gg)
var bMJ=_n('view')
_rz(z,bMJ,'class',22,lIJ,oHJ,gg)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,23,lIJ,oHJ,gg)){oNJ.wxVkey=1
}
var xOJ=_v()
_(bMJ,xOJ)
if(_oz(z,24,lIJ,oHJ,gg)){xOJ.wxVkey=1
var fQJ=_v()
_(xOJ,fQJ)
if(_oz(z,25,lIJ,oHJ,gg)){fQJ.wxVkey=1
}
fQJ.wxXCkey=1
}
else{xOJ.wxVkey=2
}
var oPJ=_v()
_(bMJ,oPJ)
if(_oz(z,26,lIJ,oHJ,gg)){oPJ.wxVkey=1
}
oNJ.wxXCkey=1
xOJ.wxXCkey=1
oPJ.wxXCkey=1
_(eLJ,bMJ)
_(aJJ,eLJ)
return aJJ
}
oFJ.wxXCkey=2
_2z(z,14,cGJ,e8I,t7I,gg,oFJ,'station','row','row')
var xAJ=_v()
_(b9I,xAJ)
if(_oz(z,27,e8I,t7I,gg)){xAJ.wxVkey=1
}
xAJ.wxXCkey=1
return b9I
}
l5I.wxXCkey=2
_2z(z,2,a6I,e,s,gg,l5I,'item','index','index')
}
else{o4I.wxVkey=2
}
o4I.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx13_XC_10_3()
var hSJ=_mz(z,'city-search',['bind:cityDate',0,'bindsearch',1,'bindselect',1,'color',2,'showCurrent',3],[],e,s,gg)
_(r,hSJ)
var oTJ=_mz(z,'city-list',['bind:cityDate',5,'bindloaddata',1,'bindlocation',2,'bindselect',3,'bindtabchange',4,'color',5,'selectedCity',6,'showCurrent',7],[],e,s,gg)
_(r,oTJ)
var cUJ=_n('perinfo-protect-float')
_(r,cUJ)
var oVJ=_n('authorizationFloat')
_rz(z,oVJ,'id',13,e,s,gg)
_(r,oVJ)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_10";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/city/components/city-list/index.wxml'] = [$gwx13_XC_10, './pages/bus/city/components/city-list/index.wxml'];else __wxAppCode__['pages/bus/city/components/city-list/index.wxml'] = $gwx13_XC_10( './pages/bus/city/components/city-list/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/city/components/city-search/index.wxml'] = [$gwx13_XC_10, './pages/bus/city/components/city-search/index.wxml'];else __wxAppCode__['pages/bus/city/components/city-search/index.wxml'] = $gwx13_XC_10( './pages/bus/city/components/city-search/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/city/index.wxml'] = [$gwx13_XC_10, './pages/bus/city/index.wxml'];else __wxAppCode__['pages/bus/city/index.wxml'] = $gwx13_XC_10( './pages/bus/city/index.wxml' );
	;__wxRoute = "pages/bus/city/components/city-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/city/components/city-list/index.js";define("pages/bus/city/components/city-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/defineProperty"),i=require("../common/common"),e=require("../../../common/CityListDataUtils"),a=require("../../../common/index"),n=null,r=null,s=null,c=0,o={};wx.getCityListContext=function(t){return wx.j("tiy"),o[t]},Component({properties:{cityListContext:{type:String,value:""},showCurrent:{type:Boolean,value:!1,observer:function(t,i,e){wx.j("6LW"),this.setData({isShowCurrentPosition:t})}},selectedCity:{type:String,value:""},color:{type:String,value:"#0086f6"}},data:{isFoldShow:!1,currentTab:0,currentCity:{cityName:"定位中",stattions:[]},locationType:0,toView:"positon",loadDataFinish:!1,currentTag:"",currentAppend:"",showInter:!1,cityTags:[],isShowCurrentPosition:!0},attached:function(){var t=this;this.context=function(t,e){wx.j("jSM");var a=(0,i.uuid)(8,16),n=Object.create({},{id:{writable:!1,configurable:!1,value:a},didLoadData:{writable:!1,configurable:!1,value:function(i){wx.j("3Zh"),t&&t(i)}},didLoadLocation:{writable:!1,configurable:!1,value:function(t){wx.j("IyH"),e&&e(t)}}});return o[a]=Object.context,n}((function(i){wx.j("aN5"),t._onDataLoaded(i)}),(function(i){wx.j("FSb"),t._onHandleCurrentPosition(i)}))},detached:function(){var t;t=this.context.id,wx.j("iuu"),delete o[t]},ready:function(){var t={context:this.context};this.triggerEvent("loaddata",t,{bubbles:!1}),this.properties.showCurrent&&this.beginLocate()},observers:{currentTab:function(t){wx.j("bzC");var i={context:this.context,currentTab:t};this.triggerEvent("tabchange",i,{bubbles:!1})}},methods:{_onDataLoaded:function(t){wx.j("hS2"),c=0,this._trimeData(t);var i=null;this.data.currentTabCities=null;do{i=this._appendNextSection(this.data.currentAppend)}while(c<30&&null!=i);this.data.loadDataFinish=!0,i?this.setData({currentAppend:this.data.currentAppend,loadDataFinish:this.data.loadDataFinish,currentTabCities:i,showInter:0!=r.cityTags.length,cityTags:s.cityTags}):this.setData({loadDataFinish:this.data.loadDataFinish,currentAppend:this.data.currentAppend}),wx.hideToast()},beginLocate:function(){wx.j("idX"),this.setData({locationType:0});var t={context:this.context};this.triggerEvent("location",t,{})},_trimeData:function(t){wx.j("kwC"),n=t.inlandCities||{},r=t.interCities||{},n.historyCities=n.historyCities||[],r.historyCities=r.historyCities||[];var i=[];for(var e in n.cityMainList){n.cityMainList[e].length>0?i.push(e):delete n.cityMainList[e]}n.cityTags=i;var a=[];for(var e in r.cityMainList){r.cityMainList[e].length>0?a.push(e):delete r.cityMainList[e]}r.cityTags=a,s=n,this.data.currentAppend=i&&i.length&&i[0]},_appendNextSection:function(t){wx.j("ZPN");var e=this.data.currentTabCities;(s=s||{}).cityTags=s.cityTags||[],s.cityMainList=s.cityMainList||{},e?(e.cityMainList=e.cityMainList||{},e.cityTags=e.cityTags||[]):((e=(0,i.deepCopy)(s)).cityMainList={},e.cityTags=[]);var a=s.cityTags.indexOf(t);if(-1==a||e.cityMainList[t]||-1!=e.cityTags.indexOf(t))return console.log("_appendNextSection error：未找到正确的索引"),null;for(var n=s.cityTags,r=0;r<n.length;r++)if(r<=a){var o=n[r];if(!e.cityMainList[o]&&-1==e.cityTags.indexOf(o)){var h=s.cityMainList[o];c+=h.length,e.cityMainList[o]=h,e.cityTags.push(o)}}return a<s.cityTags.length-1&&(this.data.currentAppend=s.cityTags[a+1]),e},inlandTabClick:function(){wx.j("ALU"),s=n,c=0,this.data.currentTab=0,this.data.currentAppend=n.cityTags[0],this.data.currentTabCities=null;var t=null;do{t=this._appendNextSection(this.data.currentAppend)}while(c<30&&null!=t);t&&(this.setData({currentAppend:this.data.currentAppend,currentTab:0,currentTabCities:t,cityTags:s.cityTags}),this.setData({toView:this.data.currentAppend}))},interTabClick:function(){wx.j("cU4"),s=r,c=0,this.data.currentAppend=r.cityTags[0],this.data.currentTab=1,this.data.currentTabCities=null;var t=null;do{t=this._appendNextSection(this.data.currentAppend)}while(c<30&&null!=t);t&&(this.setData({currentAppend:this.data.currentAppend,currentTab:1,currentTabCities:t,cityTags:s.cityTags}),this.setData({toView:this.data.currentAppend}))},handlerScrollLower:function(t){wx.j("FzR");var i=this._appendNextSection(this.data.currentAppend);i&&this.setData({currentTabCities:i})},cityTap:function(i){wx.j("kwr");var e=i.currentTarget.dataset.cityname;if("定位中"!==e)if("定位失败，点击刷新"!==e){var a,n=i.currentTarget.dataset.section,r=i.currentTarget.dataset.row,s="";if("location"===n){var c=i.currentTarget.dataset.type;if("expand"===c)return this.triggerEvent("cityDate",{event:"expand",isShowCurrentPosition:this.data.isShowCurrentPosition}),void this.setData(t({},"currentCity.showSlice",!this.data.currentCity.showSlice));"station"===c?(s="cityTap",a=this.data.currentCity.stations[r]):(s="cityTap",a={cityName:this.data.currentCity.cityName})}else"historyCities"==n?(s="historyCities",a=this.data.currentTabCities.historyCities[r]):"hotCities"==n?(s="hotCities",a=this.data.currentTabCities&&this.data.currentTabCities.hotCities?this.data.currentTabCities.hotCities[r]:{}):"search"==n?a=this.data.searchResult[r]:(s="character",a=this.data.currentTabCities.cityMainList[n][r]);this.triggerEvent("cityDate",{event:s,isShowCurrentPosition:this.data.isShowCurrentPosition});var o={selectCity:a};this.triggerEvent("select",o,{bubbles:!0})}else this.beginLocate()},tagTap:function(t){wx.j("npr");var i=t.currentTarget.dataset.citytag;this.data.isFoldShow&&this.setData({currentTag:i}),this.data.currentAppend=i;var e=this._appendNextSection(this.data.currentAppend);e&&this.setData({currentAppend:this.data.currentAppend,currentTabCities:e}),this.setData({toView:i})},_onHandleCurrentPosition:function(t){if(wx.j("ltK"),null===t)return this.data.currentCity={cityName:"定位失败，点击刷新"},void this.setData({currentCity:this.data.currentCity,locationType:2});t.stations&&t.stations.length>3&&(t.showSlice=!0,t.showStations=t.stations.slice(0,3));var i={currentCity:t,locationType:1};t.hot&&(i["currentTabCities.hotCities"]=t.hot),this.setData(i)},onDeleteHistory:function(){wx.j("sZe");var t=JSON.parse(JSON.stringify(this.data.currentTabCities));t.historyCities=[];var i=this.data.isShowCurrentPosition?e.BUS_KEY_HISTORY_FROM:e.BUS_KEY_HISTORY_TO;a.cwx.setStorage({key:i,data:[]}),this.setData({currentTabCities:t})}}});
},{isPage:false,isComponent:true,currentFile:'pages/bus/city/components/city-list/index.js'});require("pages/bus/city/components/city-list/index.js");;__wxRoute = "pages/bus/city/components/city-search/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/city/components/city-search/index.js";define("pages/bus/city/components/city-search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/defineProperty"),a=e(require("../../../common/debounce"));Component({properties:{color:{type:String,value:"#0086f6"},showCurrent:{type:Boolean,value:!1,observer:function(e){wx.j("y9x"),this.setData({isShowCurrentPosition:e})}}},data:{searchValue:"",inputKeyword:"",isSearchView:!1,loadDataFinish:!1},attached:function(){},detached:function(){},ready:function(){this.debouncedSearch=(0,a.default)(this.searchData,400,{trailing:!0})},methods:{gotoSearch:function(e){wx.j("NC1"),this.triggerEvent("cityDate",{event:"goToSearch",isShowCurrentPosition:this.data.isShowCurrentPosition}),this.data.isSearchView||this.setData({isSearchView:!0})},searchInput:function(e){wx.j("KnJ");var t=e.detail.value;this.setData({inputKeyword:t}),this.debouncedSearch(t,this._onHandleSearchResult.bind(this))},searchData:function(e,t){wx.j("klg");var a={searchValue:e,searchCallback:t};this.triggerEvent("search",a,{bubbles:!1})},searchClear:function(e){wx.j("TRn"),this.setData({inputKeyword:""}),this._onHandleSearchResult([])},searchCancel:function(e){wx.j("vcN"),this.setData({isSearchView:!1,inputKeyword:""}),this._onHandleSearchResult([]),wx.hideKeyboard()},_onHandleSearchResult:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];wx.j("gz0"),console.log("search result",e);var t=e.map((function(e){return wx.j("UOC"),e.stations&&e.stations.length>3&&(e.showStations=e.stations.slice(0,3),e.showSlice=!0),e}));this.setData({searchResult:t})},cityTap:function(e){wx.j("lZT");e.currentTarget.dataset.cityname;var a=e.currentTarget.dataset.section,r=e.currentTarget.dataset.row,i=e.currentTarget.dataset.type,s=this.data.searchResult[a];if("expand"===i)return s.showSlice=!s.showSlice,void this.setData(t({},"searchResult[".concat(a,"]"),s));var n={selectCity:"city"==i?s:s.stations[r]};this.triggerEvent("select",n,{bubbles:!0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/bus/city/components/city-search/index.js'});require("pages/bus/city/components/city-search/index.js");;__wxRoute = "pages/bus/city/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/city/index.js";define("pages/bus/city/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../index");(0,t.CPage)({pageId:"10320654345",data:{title:"请选择城市",isShowCurrentPosition:!0,currentCity:{cityName:"定位中"},selectedCity:"",color:"#0086f6"},onReady:function(){t.cwx.setNavigationBarTitle({title:this.title})},onLoad:function(t){this.title=t.data.title||this.data.title;var i=this.data.isShowCurrentPosition;void 0!==t.data.isShowCurrentPosition&&(i=t.data.isShowCurrentPosition);var e=t.data.selectedCityName;e=e||"",this.setData({isShowCurrentPosition:i,currentCity:{cityName:"定位中"},selectedCity:e}),this.loadData=t.data.loadData||function(){},this.currentTab=0,this.handleSearch=t.data.handleSearch,this.handleCurrentPosition=t.data.handleCurrentPosition},onLoadData:function(i){wx.j("Jay"),t.cwx.showLoading({title:"正在加载...",duration:1e4}),this.loadData((function(e){wx.j("hEe"),i.detail.context&&i.detail.context.didLoadData(e),t.cwx.hideLoading()}))},startLocation:function(i){var e=this;wx.j("1Vj");var o=t.cwx.locate.getCachedGeoPoint(),a=function(t){wx.j("hsk"),"function"==typeof e.handleCurrentPosition&&e.handleCurrentPosition(t,(function(t){wx.j("2ie"),e._onHandleCurrentPosition(i.detail.context,t)}))};if(o)a(o);else{var n=this;t.cwx.locate.startGetGeoPoint({success:a,fail:function(t){wx.j("t1w"),n._onHandleCurrentPosition(i.detail.context,null),console.log("cwx.locate.startGetGeoPoint error ",t)}})}},_onHandleCurrentPosition:function(t,i){wx.j("OxF"),t.didLoadLocation&&t.didLoadLocation(i)},onSeletCity:function(i){wx.j("YNw");var e=i.detail.selectCity;this.invokeCallback&&"function"==typeof this.invokeCallback&&this.invokeCallback(e),this.navigateBack&&"function"==typeof this.navigateBack?this.navigateBack():t.cwx.navigateBack()},onCityTabChange:function(t){wx.j("TCX");var i=t.detail.currentTab;this.currentTab=i},onSearchData:function(t){wx.j("JhK");var i=t.detail,e=i.searchValue,o=i.searchCallback;this.isShowCurrentPosition=this.data.isShowCurrentPosition,this.handleSearch(e,this.currentTab,o)},exposureAndClickForCity:function(t){wx.j("m8V"),console.log("城市列表页 点击e",JSON.stringify(t));var i=t.detail,e=i.isShowCurrentPosition?"10650067388":"10650067390";if("goToSearch"===i.event){var o=i.isShowCurrentPosition?"fromsuggest_search":"tosuggest_search",a=i.isShowCurrentPosition?"出发城市选择页搜索框":"到达城市选择页搜索框";this.onUbtTrace("click",o,a,"",e)}else if("cityTap"===i.event){var n=i.isShowCurrentPosition?"fromsuggest_lacation":"tosuggest_lacation",s=i.isShowCurrentPosition?"出发城市选择页当前（城市&车站）":"到达城市选择页当前（城市&车站）";this.onUbtTrace("click",n,s,"",e)}else if("expand"===i.event)i.isShowCurrentPosition&&this.onUbtTrace("click","fromsuggest_lacation_more_button","出发城市选择页当前（城市&车站） 更多出发车站","",e);else if("historyCities"===i.event){var r=i.isShowCurrentPosition?"fromsuggest_historySelect":"tosuggest_historySelect",c=i.isShowCurrentPosition?"出发城市选择页历史":"到达城市选择页历史";this.onUbtTrace("click",r,c,"",e)}else if("hotCities"===i.event){var h=i.isShowCurrentPosition?"fromsuggest_hotCity":"tosuggest_hotCity",l=i.isShowCurrentPosition?"出发城市选择页热门":"到达城市选择页热门";this.onUbtTrace("click",h,l,"",e)}else if("character"===i.event){var u=i.isShowCurrentPosition?"fromsuggest_character":"tosuggest_character",d=i.isShowCurrentPosition?"出发城市选择页首字母":"到达城市选择页首字母";this.onUbtTrace("click",u,d,"",e)}},onUbtTrace:function(t,i,e,o,a){wx.j("ct4");var n="click"===t?"bus_ctrip_wxxcx_allpage_click":"bus_ctrip_wxxcx_allpage_show",s={keyid:"click"===t?"200534":"200558",key_des:"click"===t?"汽车票小程序点击全埋点":"汽车票小程序曝光全埋点",pageId:a,type:"ctripwxxcx",typeSnd:i,utmSource:this.data.utmSource||"",comment:e};o&&(s.content=o),this.ubtTrace(n,s)}});
},{isPage:true,isComponent:true,currentFile:'pages/bus/city/index.js'});require("pages/bus/city/index.js");$gwx13_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_11 || [];
function gz$gwx13_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_11=true;
var x=['./pages/bus/common/template/expirationCoupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_11";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/common/template/expirationCoupon.wxml'] = [$gwx13_XC_11, './pages/bus/common/template/expirationCoupon.wxml'];else __wxAppCode__['pages/bus/common/template/expirationCoupon.wxml'] = $gwx13_XC_11( './pages/bus/common/template/expirationCoupon.wxml' );
	;__wxRoute = "pages/bus/common/template/expirationCoupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/common/template/expirationCoupon.js";define("pages/bus/common/template/expirationCoupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{expireCouponDate:{type:Object,observer:function(t){wx.j("bqm"),console.log("expireCouponDate.deductionAmount",t.deductionAmount),this.setData({price:t.deductionAmount}),this.renderInterval(!0)}}},data:{expireCouponDate:{},interval:{},price:""},methods:{calculateTime:function(t){wx.j("y04");var e=t;return{interval:{h:Math.floor(e/3600)<10?"0".concat(Math.floor(e/3600)):Math.floor(e/3600),m:Math.floor(e/60%60)<10?"0".concat(Math.floor(e/60%60)):Math.floor(e/60%60),s:Math.floor(e%60)<10?"0".concat(Math.floor(e%60)):Math.floor(e%60)},seconds:e}},renderInterval:function(t){var e=this;wx.j("x3T");var a=this.data.expireCouponDate.expireTime,o=void 0===a?86400:a;if(this.interval&&clearInterval(this.interval),this.interval=null,t){var n=this.calculateTime(o);n.seconds<1?this.setData({expireCouponDate:{}}):this.setData({interval:n.interval,seconds:n.seconds})}o&&t&&(this.interval=setInterval((function(){wx.j("gbE"),o-=1;var t=e.calculateTime(o);t.seconds<1&&(e.setData({interval:{}}),e.interval=null),e.setData({interval:t.interval,seconds:t.seconds})}),1e3))}}});
},{isPage:false,isComponent:true,currentFile:'pages/bus/common/template/expirationCoupon.js'});require("pages/bus/common/template/expirationCoupon.js");$gwx13_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_12 || [];
function gz$gwx13_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([[7],[3,'navbarData']])
Z([3,'coupon-list-content'])
Z([3,'true'])
Z([3,'index'])
Z([[7],[3,'couponList']])
Z([[7],[3,'index']])
Z([3,'coupon-item'])
Z([3,'onSelectCoupon'])
Z([a,[3,'coupon-item-top '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'canCheck']],[1,''],[1,'disabled']]])
Z([[6],[[7],[3,'item']],[1,'couponCode']])
Z(z[6])
Z([[6],[[7],[3,'item']],[3,'deductionAmount']])
Z([3,'openRemark'])
Z([3,'coupon-item-bottom'])
Z(z[6])
Z([[6],[[7],[3,'item']],[3,'canCheck']])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'remark']],[3,'length']],[1,30]],[[2,'!'],[[6],[[7],[3,'item']],[3,'showRemark']]]])
Z([[6],[[7],[3,'item']],[3,'showRemark']])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'unUsedMessage']],[3,'length']],[1,18]],[[2,'!'],[[6],[[7],[3,'item']],[3,'showMessage']]]])
Z([[6],[[7],[3,'item']],[3,'showMessage']])
Z([[7],[3,'isIPhoneX']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_12=true;
var x=['./pages/bus/coupon/coupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_12_1()
var tYJ=_mz(z,'nav-bar',['bindback',0,'navbarData',1],[],e,s,gg)
_(r,tYJ)
var eZJ=_mz(z,'scroll-view',['class',2,'scrollY',1],[],e,s,gg)
var o2J=_v()
_(eZJ,o2J)
var x3J=function(f5J,o4J,c6J,gg){
var o8J=_n('view')
_rz(z,o8J,'class',7,f5J,o4J,gg)
var c9J=_mz(z,'view',['bindtap',8,'class',1,'data-id',2,'data-index',3],[],f5J,o4J,gg)
var o0J=_v()
_(c9J,o0J)
if(_oz(z,12,f5J,o4J,gg)){o0J.wxVkey=1
}
o0J.wxXCkey=1
_(o8J,c9J)
var lAK=_mz(z,'view',['bindtap',13,'class',1,'data-index',2],[],f5J,o4J,gg)
var aBK=_v()
_(lAK,aBK)
if(_oz(z,16,f5J,o4J,gg)){aBK.wxVkey=1
var tCK=_v()
_(aBK,tCK)
if(_oz(z,17,f5J,o4J,gg)){tCK.wxVkey=1
}
var eDK=_v()
_(aBK,eDK)
if(_oz(z,18,f5J,o4J,gg)){eDK.wxVkey=1
}
tCK.wxXCkey=1
eDK.wxXCkey=1
}
else{aBK.wxVkey=2
var bEK=_v()
_(aBK,bEK)
if(_oz(z,19,f5J,o4J,gg)){bEK.wxVkey=1
}
var oFK=_v()
_(aBK,oFK)
if(_oz(z,20,f5J,o4J,gg)){oFK.wxVkey=1
}
bEK.wxXCkey=1
oFK.wxXCkey=1
}
aBK.wxXCkey=1
_(o8J,lAK)
_(c6J,o8J)
return c6J
}
o2J.wxXCkey=2
_2z(z,5,x3J,e,s,gg,o2J,'item','index','{{index}}')
var b1J=_v()
_(eZJ,b1J)
if(_oz(z,21,e,s,gg)){b1J.wxVkey=1
}
b1J.wxXCkey=1
_(r,eZJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_12";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/coupon/coupon.wxml'] = [$gwx13_XC_12, './pages/bus/coupon/coupon.wxml'];else __wxAppCode__['pages/bus/coupon/coupon.wxml'] = $gwx13_XC_12( './pages/bus/coupon/coupon.wxml' );
	;__wxRoute = "pages/bus/coupon/coupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/coupon/coupon.js";define("pages/bus/coupon/coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../index.js");(0,e.CPage)({customStyle:"custom",data:{navbarData:{customHome:!1,customBack:!0,showCapsule:!1,showBack:!1,showColor:!1,navigationBarColor:"#ffffff"},couponList:[],unUseChecked:!1},onLoad:function(a){var o=this,t=e.BusShared.get(a.couponList),s=e.BusShared.get(a.usedCoupon);if(t&&t.length>0){var n=[];t.forEach((function(e){wx.j("0jQ");var a=new Date(e.couponEndDate.replace(/\-/g,"/"));e.couponEndDate=a.format("yyyy-MM-dd hh:mm"),e.canCheck=!e._unavailable&&(e._aviable&&e._canuse),e.unUsedMessage=e._unavailable?e.unavailableReason:e.alartMessage.join(";"),e.checked=!1,s&&s.couponCode===e.couponCode&&(e.checked=!0,n.push(e))})),this.setData({usedCoupon:n,couponList:t},(function(){wx.j("uVN"),e.BusShared.save("usedCoupon",o.data.usedCoupon)}))}s||this.onUnUseCoupon()},onBack:function(){wx.j("Yz7"),this.navigateBack(),e.BusShared.save("usedCoupon",this.data.usedCoupon)},openRemark:function(e){wx.j("52b");var a=this.data.couponList,o=e.currentTarget.dataset.index,t=a[o];t.canCheck?t.remark.length>30&&(a[o].showRemark=!a[o].showRemark,this.setData({couponList:a})):t.unUsedMessage.length>18&&(a[o].showMessage=!a[o].showMessage,this.setData({couponList:a}))},deleteCoupon:function(){wx.j("w1y");var e=this.data.couponList;e.forEach((function(e){wx.j("gHW"),e.checked=!1})),this.setData({couponList:e})},onUnUseCoupon:function(){var a=this;wx.j("xIy"),this.data.unUseChecked||(this.deleteCoupon(),this.setData({usedCoupon:[]},(function(){wx.j("c7M"),e.BusShared.save("usedCoupon",a.data.usedCoupon)}))),this.setData({unUseChecked:!this.data.unUseChecked})},onSelectCoupon:function(a){var o=this;wx.j("EDt");var t=this.data.couponList,s=a.currentTarget.dataset.index,n=t[s];if(n.canCheck&&!n.checked){this.deleteCoupon(),this.setData({unUseChecked:!1}),t[s].checked=!t[s].checked;var u=[],c=a.currentTarget.dataset.id||"";(this.data.couponList||[]).forEach((function(e){wx.j("bRA"),c===e.couponCode&&u.push(e)})),this.setData({usedCoupon:u,couponList:t},(function(){wx.j("mw5"),e.BusShared.save("usedCoupon",o.data.usedCoupon)}))}}});
},{isPage:true,isComponent:true,currentFile:'pages/bus/coupon/coupon.js'});require("pages/bus/coupon/coupon.js");$gwx13_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_13 || [];
function gz$gwx13_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showNavbar']])
Z([a,[3,'padding-top:'],[[2,'+'],[[7],[3,'statusBarHeight']],[[7],[3,'titleBarHeight']]],[3,'px']])
Z([[6],[[7],[3,'navibarData']],[3,'showColor']])
Z([a,[3,'title-bar-group '],[[2,'?:'],[[2,'^'],[[6],[[7],[3,'navibarData']],[3,'showBack']],[[6],[[7],[3,'navibarData']],[3,'showCapsule']]],[1,'only-group-icon'],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'navibarData']],[3,'showBack']],[[6],[[7],[3,'navibarData']],[3,'showCapsule']]],[1,''],[1,'no-group-icon']]]])
Z([[6],[[7],[3,'navibarData']],[3,'showBack']])
Z([[2,'&&'],[[6],[[7],[3,'navibarData']],[3,'showBack']],[[6],[[7],[3,'navibarData']],[3,'showCapsule']]])
Z([[6],[[7],[3,'navibarData']],[3,'showCapsule']])
Z([a,z[3][1],z[3][2]])
Z(z[4])
Z(z[5])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_13=true;
var x=['./pages/bus/cwx/component/navbar/navbar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_13_1()
var oHK=_v()
_(r,oHK)
if(_oz(z,0,e,s,gg)){oHK.wxVkey=1
var fIK=_n('view')
_rz(z,fIK,'style',1,e,s,gg)
var cJK=_v()
_(fIK,cJK)
if(_oz(z,2,e,s,gg)){cJK.wxVkey=1
var hKK=_n('view')
_rz(z,hKK,'class',3,e,s,gg)
var oLK=_v()
_(hKK,oLK)
if(_oz(z,4,e,s,gg)){oLK.wxVkey=1
}
var cMK=_v()
_(hKK,cMK)
if(_oz(z,5,e,s,gg)){cMK.wxVkey=1
}
var oNK=_v()
_(hKK,oNK)
if(_oz(z,6,e,s,gg)){oNK.wxVkey=1
}
oLK.wxXCkey=1
cMK.wxXCkey=1
oNK.wxXCkey=1
_(cJK,hKK)
}
else{cJK.wxVkey=2
var lOK=_n('view')
_rz(z,lOK,'class',7,e,s,gg)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,8,e,s,gg)){aPK.wxVkey=1
}
var tQK=_v()
_(lOK,tQK)
if(_oz(z,9,e,s,gg)){tQK.wxVkey=1
}
var eRK=_v()
_(lOK,eRK)
if(_oz(z,10,e,s,gg)){eRK.wxVkey=1
}
aPK.wxXCkey=1
tQK.wxXCkey=1
eRK.wxXCkey=1
_(cJK,lOK)
}
cJK.wxXCkey=1
_(oHK,fIK)
}
oHK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_13";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/cwx/component/navbar/navbar.wxml'] = [$gwx13_XC_13, './pages/bus/cwx/component/navbar/navbar.wxml'];else __wxAppCode__['pages/bus/cwx/component/navbar/navbar.wxml'] = $gwx13_XC_13( './pages/bus/cwx/component/navbar/navbar.wxml' );
	;__wxRoute = "pages/bus/cwx/component/navbar/navbar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/cwx/component/navbar/navbar.js";define("pages/bus/cwx/component/navbar/navbar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../../@babel/runtime/helpers/typeof"),t=require("../../index.js").cwx;Component({properties:{navbarData:{type:Object,value:{},observer:function(t,e,r){if(wx.j("t7v"),null==t&&"object"==a(e))try{var i={},s={overrideDefined:!1,statusBarHeight:"",titleBarHeight:"",navbarData:{showCapsule:1,showBack:1,showColor:1,navigationBarColor:"#0086F6"}};i.navibarData=s.navbarData,i.overrideDefined=s.overrideDefined,this.setData(i)}catch(a){}else{var o={};Object.keys(t).forEach((function(a){wx.j("2k0"),o["".concat("navibarData",".").concat(a)]=t[a]})),this.setData(o)}}}},data:{overrideDefined:!0,statusBarHeight:"",titleBarHeight:"",showNavbar:"",navibarData:{showCapsule:0,showBack:1,showColor:1,navigationBarColor:"#0086F6"}},attached:function(){-1!=wx.getSystemInfoSync().platform.toLowerCase().indexOf("devtools")?this.setData({showNavbar:!0}):function(a,t){wx.j("mWB"),a=a.split("."),t=t.split(".");for(var e=Math.max(a.length,t.length);a.length<e;)a.push("0");for(;t.length<e;)t.push("0");for(var r=0;r<e;r++){var i=parseInt(a[r]),s=parseInt(t[r]);if(i>s)return 1;if(i<s)return-1}return 0}(wx.getSystemInfoSync().version,"7.0.0")>=0?this.setData({showNavbar:!0}):this.setData({showNavbar:!1});console.error(1111,t._pageStack),this.setData({statusBarHeight:global.globalData.statusBarHeight,titleBarHeight:global.globalData.titleBarHeight})},ready:function(){try{var a={};0==this.data.overrideDefined?t._wxGetCurrentPages.length>1?(a.showBack=!0,a.showCapsule=!0):(a.showBack=!1,t._wxGetCurrentPages[0].__route__!==__wxConfig.pages[0]?a.showCapsule=!0:a.showCapsule=!1):t._wxGetCurrentPages.length>1?a.showBack=!0:a.showBack=!1,this.setData({navibarData:Object.assign({},{title:__wxConfig.page[t._wxGetCurrentPages[t._wxGetCurrentPages.length-1].__route__+".html"].window.navigationBarTitleText},this.data.navibarData,a)})}catch(a){}},methods:{_backhome:function(a){if(wx.j("q1Q"),this.data.navibarData.customHome)this.triggerEvent("home",a.detail,{});else __wxConfig.tabBar&&__wxConfig.tabBar.list.length>0?t.switchTab({url:"/"+__wxConfig.pages[0]}):t.redirectTo({url:"/"+__wxConfig.pages[0]})},_backlast:function(a){if(wx.j("hWo"),this.data.navibarData.customBack)this.triggerEvent("back",a.detail,{});else t.navigateBack()}},pageLifetimes:{show:function(){},hide:function(){},resize:function(a){}}});
},{isPage:false,isComponent:true,currentFile:'pages/bus/cwx/component/navbar/navbar.js'});require("pages/bus/cwx/component/navbar/navbar.js");$gwx13_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_14 || [];
function gz$gwx13_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_1
}
function gz$gwx13_XC_14_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_2)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_2
__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'out-container'])
Z([3,'rgb(250, 49, 78)'])
Z([[6],[[7],[3,'atmosphereData']],[3,'expireTime']])
Z([3,'coupon-container'])
Z([a,[3,'background: '],[[6],[[7],[3,'backColor']],[3,'background']],[3,';background-size: '],[[6],[[7],[3,'bs']],[3,'backgroundSize']],[3,';background-repeat: '],[[6],[[7],[3,'bs']],[3,'backgroundRepeat']],[3,';']])
Z([[6],[[7],[3,'atmosphereData']],[3,'url']])
Z([[6],[[7],[3,'atmosphereData']],[3,'prizeList']])
Z([3,'index'])
Z([3,'coupon-bg'])
Z([a,z[4][1],[[6],[[7],[3,'couponBg']],[3,'background']],z[4][3],z[4][4],z[4][5],z[4][6],z[4][7]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'prizeType']],[1,'freeOrder']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'prizeType']],[1,'coupon']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_2);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_2
}
function gz$gwx13_XC_14_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_3)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_3
__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'moreLine']],[[2,'>'],[[6],[[7],[3,'moreLine']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_3);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_3
}
function gz$gwx13_XC_14_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_4)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_4
__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_4);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_4
}
function gz$gwx13_XC_14_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_5)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_5
__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'shipTabs']],[[2,'>'],[[6],[[7],[3,'shipTabs']],[3,'length']],[1,0]]])
Z([3,'ship-recommend'])
Z([[7],[3,'shipTabs']])
Z([3,'recommendtabs'])
Z([3,'toSwitchShipTab'])
Z([a,[3,'recommend-tabs-item '],[[2,'?:'],[[2,'==='],[[7],[3,'selectedShipTab']],[[6],[[7],[3,'item']],[3,'type']]],[1,'active'],[1,'']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'==='],[[7],[3,'selectedShipTab']],[[6],[[7],[3,'item']],[3,'type']]])
Z([[2,'!=='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'shipTabs']],[3,'length']],[1,1]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'selectedShipTab']],[1,'hot']],[[7],[3,'recommendData']]],[[6],[[7],[3,'recommendData']],[3,'hotBoatLine']]],[[6],[[6],[[7],[3,'recommendData']],[3,'hotBoatLine']],[3,'cityList']]],[[6],[[6],[[6],[[7],[3,'recommendData']],[3,'hotBoatLine']],[3,'cityList']],[3,'length']]])
Z([[2,'==='],[[7],[3,'selectedShipTab']],[1,'hot']])
Z([[8],'selectedBoatList',[[7],[3,'selectedBoatList']]])
Z([3,'boatlist'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'selectedShipTab']],[1,'cheaper']],[[7],[3,'recommendData']]],[[6],[[7],[3,'recommendData']],[3,'topLine']]],[[6],[[6],[[7],[3,'recommendData']],[3,'topLine']],[3,'length']]])
Z([[8],'recommendData',[[7],[3,'recommendData']]])
Z([3,'topline'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'selectedShipTab']],[1,'cheaper']],[[7],[3,'recommendData']]],[[6],[[7],[3,'recommendData']],[3,'bottomLine']]],[[6],[[6],[[7],[3,'recommendData']],[3,'bottomLine']],[3,'length']]])
Z(z[15])
Z([3,'bottomline'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'selectedShipTab']],[1,'island']],[[7],[3,'recommendData']]],[[6],[[7],[3,'recommendData']],[3,'islandLine']]],[[6],[[6],[[7],[3,'recommendData']],[3,'bottomLine']],[3,'length']]])
Z(z[15])
Z([3,'islandline'])
Z(z[13])
Z([[7],[3,'selectedBoatList']])
Z(z[13])
Z([3,'onJump'])
Z([3,'boat-list-item card-item'])
Z(z[7])
Z([[2,'<'],[[6],[[7],[3,'item']],[3,'cheaperPrice']],[[6],[[7],[3,'item']],[3,'price']]])
Z(z[16])
Z([[6],[[7],[3,'recommendData']],[3,'topLine']])
Z(z[16])
Z([3,'jumpShipList'])
Z([3,'card-item'])
Z(z[7])
Z(z[29])
Z(z[19])
Z([[6],[[7],[3,'recommendData']],[3,'bottomLine']])
Z(z[19])
Z(z[33])
Z([3,'bottom-item'])
Z(z[7])
Z(z[29])
Z(z[22])
Z([[6],[[7],[3,'recommendData']],[3,'islandLine']])
Z(z[16])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'tagList']],[[6],[[6],[[7],[3,'item']],[3,'tagList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_5);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_5
}
function gz$gwx13_XC_14_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_6)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_6
__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([3,'onHome'])
Z([[7],[3,'navbarData']])
Z([3,'reportSubmitFromID'])
Z([3,'index-container'])
Z([[7],[3,'reportSubmit']])
Z([[7],[3,'notice']])
Z([[7],[3,'isShowGuidetoAdd']])
Z([[2,'/'],[[2,'*'],[[6],[[7],[3,'newAdvertiseData']],[3,'width']],[1,160]],[1,375]])
Z([[7],[3,'impId']])
Z([[7],[3,'showSign']])
Z([[7],[3,'slideVideo']])
Z([[6],[[7],[3,'newAdvertiseData']],[3,'width']])
Z([3,'index-blockcontainer index-blockcontainer-top'])
Z([[2,'==='],[[7],[3,'selectedTab']],[1,0]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[7],[3,'hasBusNotice']],[[7],[3,'isShowExpireCoupon']]],[[7],[3,'isShowNewUseBanner']]],[[7],[3,'isShowOldUseBanner']]])
Z([1,true])
Z(z[16])
Z([3,'banner'])
Z([1,0])
Z([1,1])
Z([1,500])
Z([1,false])
Z([1,3000])
Z(z[16])
Z([[7],[3,'hasBusNotice']])
Z([[8],'busNoticeData',[[7],[3,'busNoticeData']]])
Z([3,'busnotice'])
Z([[7],[3,'isShowExpireCoupon']])
Z([[7],[3,'expireCouponDate']])
Z([[7],[3,'isShowNewUseBanner']])
Z([[9],[[9],[[9],[[8],'isNewActivity',[1,true]],[[8],'bannerDesc',[[7],[3,'newUseBannerDesc']]]],[[8],'isShowBgColor',[[7],[3,'isShowBgColor']]]],[[8],'openNewUserCoupon',[1,'showNewUserCoupon']]])
Z([3,'newUserBanner'])
Z([[7],[3,'isShowOldUseBanner']])
Z([[9],[[9],[[9],[[8],'isNewActivity',[1,false]],[[8],'bannerDesc',[[7],[3,'oldUseBannerDesc']]]],[[8],'isShowBgColor',[[7],[3,'isShowBgColor']]]],[[8],'openNewUserCoupon',[1,'showOldUserCoupon']]])
Z(z[32])
Z([[2,'==='],[[7],[3,'selectedTab']],[1,1]])
Z([[2,'&&'],[[7],[3,'shipNoticeData']],[[6],[[7],[3,'shipNoticeData']],[3,'length']]])
Z([[8],'shipNoticeData',[[7],[3,'shipNoticeData']]])
Z([3,'shipnotice'])
Z([3,'searchBlock'])
Z([3,'infoBlock flex algin-center'])
Z(z[36])
Z(z[36])
Z([[6],[[7],[3,'homeCouponNotice']],[3,'notice']])
Z([3,'onTapDebug'])
Z([3,'index-historyList'])
Z([[2,'>'],[[6],[[7],[3,'historyList']],[3,'length']],[1,0]])
Z(z[47])
Z(z[14])
Z([[2,'>'],[[6],[[7],[3,'bannerConfigList']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'otherEnterance']],[3,'length']],[1,0]])
Z([[8],'enteranceList',[[7],[3,'otherEnterance']]])
Z([3,'otherenterance'])
Z([[6],[[7],[3,'homeOrder']],[3,'orderNumber']])
Z([[9],[[9],[[10],[[7],[3,'homeOrder']]],[[8],'isHome',[1,true]]],[[8],'axtCountDown',[[7],[3,'axtCountDown']]]])
Z([3,'ordercard'])
Z(z[36])
Z([[7],[3,'showBanner']])
Z([[7],[3,'atmosphereData']])
Z([3,'getBookModalEvent'])
Z([[7],[3,'shipRecommendData']])
Z([[7],[3,'shipTabs']])
Z([[7],[3,'isIPhoneX']])
Z([[7],[3,'showBottomBar']])
Z([3,'slogan-container'])
Z([[7],[3,'showSlogan']])
Z([[7],[3,'displayPrivacyPolicy']])
Z([[2,'&&'],[[7],[3,'displayLogout']],[[7],[3,'isLogin']]])
Z(z[63])
Z(z[64])
Z([3,'index-order'])
Z([[2,'?:'],[[7],[3,'isIPhoneX']],[1,'padding-bottom:68rpx;'],[1,'']])
Z([[6],[[6],[[7],[3,'tabs']],[[7],[3,'selectedTab']]],[3,'menus']])
Z([[6],[[7],[3,'item']],[3,'action']])
Z([3,'button-noborder column'])
Z([3,'submit'])
Z([3,'button-hover'])
Z([[2,'?:'],[[7],[3,'isOpenTagForJifen']],[1,'position: relative;overflow: visible;'],[1,'']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'title']],[1,'我的积分']],[[7],[3,'isOpenTagForJifen']]])
Z([[7],[3,'isDebug']])
Z([3,'debugwindow'])
Z([[7],[3,'showCouponWindow']])
Z([[9],[[9],[[8],'coupon',[[7],[3,'mCoupon']]],[[8],'onUseCoupon',[1,'onUseCoupon']]],[[8],'onHide',[1,'hiddenCouponWindow']]])
Z([3,'newUserCoupon'])
Z(z[16])
Z([3,'cwxAuthFloat'])
Z([[7],[3,'showShipBookModal']])
Z([3,'onCancelModal'])
Z([[7],[3,'moreShipLineData']])
Z([[7],[3,'showShipNoticeModal']])
Z([[9],[[8],'shipNoticeContent',[[7],[3,'shipNoticeContent']]],[[8],'shipNoticeTitle',[[7],[3,'shipNoticeTitle']]]])
Z([3,'shipnoticemodal'])
Z([[7],[3,'showBusNoticeModal']])
Z(z[26])
Z([3,'busnoticemodal'])
Z([[7],[3,'isShowNewUserCoupon']])
Z([[9],[[9],[[9],[[8],'coupon',[[7],[3,'newUserCoupon']]],[[8],'showPolicy',[1,'showNewPolicy']]],[[8],'onUseCoupon',[1,'onNewUserCoupon']]],[[8],'onHide',[1,'closeNewUserCoupon']]])
Z(z[84])
Z([[7],[3,'isShowOldUserCoupon']])
Z([[9],[[9],[[9],[[8],'coupon',[[7],[3,'oldUserCoupon']]],[[8],'showPolicy',[1,'showOldPolicy']]],[[8],'onUseCoupon',[1,'onOldUserCoupon']]],[[8],'onHide',[1,'closeOldUserCoupon']]])
Z(z[84])
Z(z[53])
Z([[7],[3,'enteranceList']])
Z([3,'index'])
Z([3,'onOtherEnterance'])
Z([3,'button-noborder item'])
Z([[7],[3,'index']])
Z([[2,'+'],[1,'home_other_enterance_'],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'link']])
Z(z[76])
Z(z[77])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z(z[56])
Z([[7],[3,'canPay']])
Z(z[39])
Z(z[92])
Z([[2,'&&'],[[7],[3,'showPop']],[[2,'==='],[[7],[3,'selectedTab']],[1,1]]])
Z(z[59])
Z([3,'closePop'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_6);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_6
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_14=true;
var x=['./pages/bus/index/components/AtmosphereBanner/index.wxml','./pages/bus/index/components/AtmospherePop/atmospherePop.wxml','./pages/bus/index/components/BookModal/index.wxml','./pages/bus/index/components/CountDown/index.wxml','./pages/bus/index/components/ShipRecommend/index.wxml','./pages/bus/index/index.wxml','../common/template/Modal.wxml','../common/template/tipMask.wxml','../common/template/newUserCoupon.wxml','../common/template/Debug.wxml','../common/template/busNotice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx13_XC_14_2()
var xUK=_n('view')
_rz(z,xUK,'class',0,e,s,gg)
var oVK=_mz(z,'countDown',['color',1,'dataList',1],[],e,s,gg)
_(xUK,oVK)
var fWK=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var cXK=_v()
_(fWK,cXK)
if(_oz(z,5,e,s,gg)){cXK.wxVkey=1
}
var hYK=_v()
_(fWK,hYK)
var oZK=function(o2K,c1K,l3K,gg){
var t5K=_mz(z,'view',['class',8,'style',1],[],o2K,c1K,gg)
var e6K=_v()
_(t5K,e6K)
if(_oz(z,10,o2K,c1K,gg)){e6K.wxVkey=1
}
var b7K=_v()
_(t5K,b7K)
if(_oz(z,11,o2K,c1K,gg)){b7K.wxVkey=1
}
e6K.wxXCkey=1
b7K.wxXCkey=1
_(l3K,t5K)
return l3K
}
hYK.wxXCkey=2
_2z(z,6,oZK,e,s,gg,hYK,'item','index','index')
cXK.wxXCkey=1
_(xUK,fWK)
_(r,xUK)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx13_XC_14_3()
var x9K=_v()
_(r,x9K)
if(_oz(z,0,e,s,gg)){x9K.wxVkey=1
}
x9K.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx13_XC_14_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["boatlist"]=function(e,s,r,gg){
var z=gz$gwx13_XC_14_5()
var b=x[4]+':boatlist'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/index/components/ShipRecommend/index.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_mz(z,'view',['bindtap',26,'class',1,'data-item',2],[],fE,oD,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,29,fE,oD,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
_(cF,oH)
return cF
}
oB.wxXCkey=2
_2z(z,24,xC,e,s,gg,oB,'item','index','boatlist')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["topline"]=function(e,s,r,gg){
var z=gz$gwx13_XC_14_5()
var b=x[4]+':topline'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/index/components/ShipRecommend/index.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_mz(z,'view',['bindtap',33,'class',1,'data-item',2],[],fE,oD,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,36,fE,oD,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
_(cF,oH)
return cF
}
oB.wxXCkey=2
_2z(z,31,xC,e,s,gg,oB,'item','index','topline')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["bottomline"]=function(e,s,r,gg){
var z=gz$gwx13_XC_14_5()
var b=x[4]+':bottomline'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/index/components/ShipRecommend/index.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_mz(z,'view',['bindtap',40,'class',1,'data-item',2],[],fE,oD,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,43,fE,oD,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
_(cF,oH)
return cF
}
oB.wxXCkey=2
_2z(z,38,xC,e,s,gg,oB,'item','index','bottomline')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["islandline"]=function(e,s,r,gg){
var z=gz$gwx13_XC_14_5()
var b=x[4]+':islandline'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/index/components/ShipRecommend/index.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
if(_oz(z,47,fE,oD,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
return cF
}
oB.wxXCkey=2
_2z(z,45,xC,e,s,gg,oB,'item','index','topline')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx13_XC_14_5()
var cBL=_v()
_(r,cBL)
if(_oz(z,0,e,s,gg)){cBL.wxVkey=1
var hCL=_n('view')
_rz(z,hCL,'class',1,e,s,gg)
var tIL=_v()
_(hCL,tIL)
var eJL=function(oLL,bKL,xML,gg){
var fOL=_mz(z,'view',['bindtap',4,'class',1,'data-index',2,'data-item',3],[],oLL,bKL,gg)
var cPL=_v()
_(fOL,cPL)
if(_oz(z,8,oLL,bKL,gg)){cPL.wxVkey=1
}
var hQL=_v()
_(fOL,hQL)
if(_oz(z,9,oLL,bKL,gg)){hQL.wxVkey=1
}
cPL.wxXCkey=1
hQL.wxXCkey=1
_(xML,fOL)
return xML
}
tIL.wxXCkey=2
_2z(z,2,eJL,e,s,gg,tIL,'item','index','recommendtabs')
var oDL=_v()
_(hCL,oDL)
if(_oz(z,10,e,s,gg)){oDL.wxVkey=1
}
var cEL=_v()
_(hCL,cEL)
if(_oz(z,11,e,s,gg)){cEL.wxVkey=1
var oRL=_v()
_(cEL,oRL)
var cSL=_oz(z,13,e,s,gg)
var oTL=_gd(x[4],cSL,e_,d_)
if(oTL){
var lUL=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
oRL.wxXCkey=3
oTL(lUL,lUL,oRL,gg)
gg.f=cur_globalf
}
else _w(cSL,x[4],18,57)
}
var oFL=_v()
_(hCL,oFL)
if(_oz(z,14,e,s,gg)){oFL.wxVkey=1
var aVL=_v()
_(oFL,aVL)
var tWL=_oz(z,16,e,s,gg)
var eXL=_gd(x[4],tWL,e_,d_)
if(eXL){
var bYL=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
aVL.wxXCkey=3
eXL(bYL,bYL,aVL,gg)
gg.f=cur_globalf
}
else _w(tWL,x[4],19,134)
}
var lGL=_v()
_(hCL,lGL)
if(_oz(z,17,e,s,gg)){lGL.wxVkey=1
var oZL=_v()
_(lGL,oZL)
var x1L=_oz(z,19,e,s,gg)
var o2L=_gd(x[4],x1L,e_,d_)
if(o2L){
var f3L=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
oZL.wxXCkey=3
o2L(f3L,f3L,oZL,gg)
gg.f=cur_globalf
}
else _w(x1L,x[4],20,140)
}
var aHL=_v()
_(hCL,aHL)
if(_oz(z,20,e,s,gg)){aHL.wxVkey=1
var c4L=_v()
_(aHL,c4L)
var h5L=_oz(z,22,e,s,gg)
var o6L=_gd(x[4],h5L,e_,d_)
if(o6L){
var c7L=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
c4L.wxXCkey=3
o6L(c7L,c7L,c4L,gg)
gg.f=cur_globalf
}
else _w(h5L,x[4],21,139)
}
oDL.wxXCkey=1
cEL.wxXCkey=1
oFL.wxXCkey=1
lGL.wxXCkey=1
aHL.wxXCkey=1
_(cBL,hCL)
}
cBL.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["otherenterance"]=function(e,s,r,gg){
var z=gz$gwx13_XC_14_6()
var b=x[5]+':otherenterance'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/index/index.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_mz(z,'button',['bindtap',105,'class',1,'data-index',2,'data-ubt-key',3,'data-url',4,'formType',5,'hoverClass',6],[],fE,oD,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,112,fE,oD,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
_(cF,oH)
return cF
}
oB.wxXCkey=2
_2z(z,103,xC,e,s,gg,oB,'item','index','index')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[5]]["ordercard"]=function(e,s,r,gg){
var z=gz$gwx13_XC_14_6()
var b=x[5]+':ordercard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/index/index.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,114,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[5]]["shipnotice"]=function(e,s,r,gg){
var z=gz$gwx13_XC_14_6()
var b=x[5]+':shipnotice'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/index/index.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[5]]["shipnoticemodal"]=function(e,s,r,gg){
var z=gz$gwx13_XC_14_6()
var b=x[5]+':shipnoticemodal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/index/index.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx13_XC_14_6()
var l9L=e_[x[5]].i
_ai(l9L,x[6],e_,x[5],1,1)
_ai(l9L,x[7],e_,x[5],2,2)
_ai(l9L,x[8],e_,x[5],3,2)
_ai(l9L,x[9],e_,x[5],4,2)
_ai(l9L,x[10],e_,x[5],5,2)
var oFM=_mz(z,'nav-bar',['bindback',0,'bindhome',1,'navbarData',1],[],e,s,gg)
_(r,oFM)
var fGM=_mz(z,'form',['bindsubmit',3,'class',1,'reportSubmit',2],[],e,s,gg)
var oJM=_v()
_(fGM,oJM)
if(_oz(z,6,e,s,gg)){oJM.wxVkey=1
}
var cKM=_v()
_(fGM,cKM)
if(_oz(z,7,e,s,gg)){cKM.wxVkey=1
}
var tOM=_mz(z,'ad-sdk',['height',8,'impId',1,'showSign',2,'slideVideo',3,'width',4],[],e,s,gg)
_(fGM,tOM)
var ePM=_n('view')
_rz(z,ePM,'class',13,e,s,gg)
var bQM=_v()
_(ePM,bQM)
if(_oz(z,14,e,s,gg)){bQM.wxVkey=1
var xSM=_v()
_(bQM,xSM)
if(_oz(z,15,e,s,gg)){xSM.wxVkey=1
var oTM=_mz(z,'swiper',['autoplay',16,'circular',1,'class',2,'current',3,'displayMultipleItems',4,'duration',5,'indicatorDots',6,'interval',7,'vertical',8],[],e,s,gg)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,25,e,s,gg)){fUM.wxVkey=1
var cYM=_v()
_(fUM,cYM)
var oZM=_oz(z,27,e,s,gg)
var l1M=_gd(x[5],oZM,e_,d_)
if(l1M){
var a2M=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
cYM.wxXCkey=3
l1M(a2M,a2M,cYM,gg)
gg.f=cur_globalf
}
else _w(oZM,x[5],70,42)
}
var cVM=_v()
_(oTM,cVM)
if(_oz(z,28,e,s,gg)){cVM.wxVkey=1
var t3M=_n('expiration-coupon')
_rz(z,t3M,'expireCouponDate',29,e,s,gg)
_(cVM,t3M)
}
var hWM=_v()
_(oTM,hWM)
if(_oz(z,30,e,s,gg)){hWM.wxVkey=1
var e4M=_v()
_(hWM,e4M)
var b5M=_oz(z,32,e,s,gg)
var o6M=_gd(x[5],b5M,e_,d_)
if(o6M){
var x7M=_1z(z,31,e,s,gg) || {}
var cur_globalf=gg.f
e4M.wxXCkey=3
o6M(x7M,x7M,e4M,gg)
gg.f=cur_globalf
}
else _w(b5M,x[5],77,42)
}
var oXM=_v()
_(oTM,oXM)
if(_oz(z,33,e,s,gg)){oXM.wxVkey=1
var o8M=_v()
_(oXM,o8M)
var f9M=_oz(z,35,e,s,gg)
var c0M=_gd(x[5],f9M,e_,d_)
if(c0M){
var hAN=_1z(z,34,e,s,gg) || {}
var cur_globalf=gg.f
o8M.wxXCkey=3
c0M(hAN,hAN,o8M,gg)
gg.f=cur_globalf
}
else _w(f9M,x[5],81,42)
}
fUM.wxXCkey=1
cVM.wxXCkey=1
cVM.wxXCkey=3
hWM.wxXCkey=1
oXM.wxXCkey=1
_(xSM,oTM)
}
xSM.wxXCkey=1
xSM.wxXCkey=3
}
var oRM=_v()
_(ePM,oRM)
if(_oz(z,36,e,s,gg)){oRM.wxVkey=1
var oBN=_v()
_(oRM,oBN)
if(_oz(z,37,e,s,gg)){oBN.wxVkey=1
var cCN=_v()
_(oBN,cCN)
var oDN=_oz(z,39,e,s,gg)
var lEN=_gd(x[5],oDN,e_,d_)
if(lEN){
var aFN=_1z(z,38,e,s,gg) || {}
var cur_globalf=gg.f
cCN.wxXCkey=3
lEN(aFN,aFN,cCN,gg)
gg.f=cur_globalf
}
else _w(oDN,x[5],90,22)
}
oBN.wxXCkey=1
}
var tGN=_n('view')
_rz(z,tGN,'class',40,e,s,gg)
var bIN=_n('view')
_rz(z,bIN,'class',41,e,s,gg)
var oJN=_v()
_(bIN,oJN)
if(_oz(z,42,e,s,gg)){oJN.wxVkey=1
}
var xKN=_v()
_(bIN,xKN)
if(_oz(z,43,e,s,gg)){xKN.wxVkey=1
}
oJN.wxXCkey=1
xKN.wxXCkey=1
_(tGN,bIN)
var eHN=_v()
_(tGN,eHN)
if(_oz(z,44,e,s,gg)){eHN.wxVkey=1
}
var oLN=_mz(z,'view',['bind:tap',45,'class',1],[],e,s,gg)
var fMN=_v()
_(oLN,fMN)
if(_oz(z,47,e,s,gg)){fMN.wxVkey=1
}
var cNN=_v()
_(oLN,cNN)
if(_oz(z,48,e,s,gg)){cNN.wxVkey=1
}
fMN.wxXCkey=1
cNN.wxXCkey=1
_(tGN,oLN)
eHN.wxXCkey=1
_(ePM,tGN)
bQM.wxXCkey=1
bQM.wxXCkey=3
oRM.wxXCkey=1
_(fGM,ePM)
var oLM=_v()
_(fGM,oLM)
if(_oz(z,49,e,s,gg)){oLM.wxVkey=1
var hON=_v()
_(oLM,hON)
if(_oz(z,50,e,s,gg)){hON.wxVkey=1
}
var oPN=_v()
_(oLM,oPN)
if(_oz(z,51,e,s,gg)){oPN.wxVkey=1
var oRN=_v()
_(oPN,oRN)
var lSN=_oz(z,53,e,s,gg)
var aTN=_gd(x[5],lSN,e_,d_)
if(aTN){
var tUN=_1z(z,52,e,s,gg) || {}
var cur_globalf=gg.f
oRN.wxXCkey=3
aTN(tUN,tUN,oRN,gg)
gg.f=cur_globalf
}
else _w(lSN,x[5],228,18)
}
var cQN=_v()
_(oLM,cQN)
if(_oz(z,54,e,s,gg)){cQN.wxVkey=1
var eVN=_v()
_(cQN,eVN)
var bWN=_oz(z,56,e,s,gg)
var oXN=_gd(x[5],bWN,e_,d_)
if(oXN){
var xYN=_1z(z,55,e,s,gg) || {}
var cur_globalf=gg.f
eVN.wxXCkey=3
oXN(xYN,xYN,eVN,gg)
gg.f=cur_globalf
}
else _w(bWN,x[5],234,30)
}
hON.wxXCkey=1
oPN.wxXCkey=1
cQN.wxXCkey=1
}
else if(_oz(z,57,e,s,gg)){oLM.wxVkey=2
var oZN=_v()
_(oLM,oZN)
if(_oz(z,58,e,s,gg)){oZN.wxVkey=1
var f1N=_n('atmosphereBanner')
_rz(z,f1N,'atmosphereData',59,e,s,gg)
_(oZN,f1N)
}
var c2N=_mz(z,'ship-recommend',['catch:myevent',60,'shipRecommendData',1,'shipTabs',2],[],e,s,gg)
_(oLM,c2N)
oZN.wxXCkey=1
oZN.wxXCkey=3
}
var lMM=_v()
_(fGM,lMM)
if(_oz(z,63,e,s,gg)){lMM.wxVkey=1
}
var aNM=_v()
_(fGM,aNM)
if(_oz(z,64,e,s,gg)){aNM.wxVkey=1
}
oJM.wxXCkey=1
cKM.wxXCkey=1
oLM.wxXCkey=1
oLM.wxXCkey=3
lMM.wxXCkey=1
aNM.wxXCkey=1
var h3N=_n('view')
_rz(z,h3N,'class',65,e,s,gg)
var o4N=_v()
_(h3N,o4N)
if(_oz(z,66,e,s,gg)){o4N.wxVkey=1
}
var c5N=_v()
_(h3N,c5N)
if(_oz(z,67,e,s,gg)){c5N.wxVkey=1
}
var o6N=_v()
_(h3N,o6N)
if(_oz(z,68,e,s,gg)){o6N.wxVkey=1
}
o4N.wxXCkey=1
c5N.wxXCkey=1
o6N.wxXCkey=1
_(fGM,h3N)
var cHM=_v()
_(fGM,cHM)
if(_oz(z,69,e,s,gg)){cHM.wxVkey=1
}
var hIM=_v()
_(fGM,hIM)
if(_oz(z,70,e,s,gg)){hIM.wxVkey=1
var l7N=_mz(z,'view',['class',71,'style',1],[],e,s,gg)
var e0N=_v()
_(l7N,e0N)
var bAO=function(xCO,oBO,oDO,gg){
var cFO=_mz(z,'button',['bindtap',74,'class',1,'formType',2,'hoverClass',3,'style',4],[],xCO,oBO,gg)
var hGO=_v()
_(cFO,hGO)
if(_oz(z,79,xCO,oBO,gg)){hGO.wxVkey=1
}
hGO.wxXCkey=1
_(oDO,cFO)
return oDO
}
e0N.wxXCkey=2
_2z(z,73,bAO,e,s,gg,e0N,'item','index','')
var a8N=_v()
_(l7N,a8N)
if(_oz(z,80,e,s,gg)){a8N.wxVkey=1
var oHO=_v()
_(a8N,oHO)
var cIO=_oz(z,81,e,s,gg)
var oJO=_gd(x[5],cIO,e_,d_)
if(oJO){
var lKO={}
var cur_globalf=gg.f
oHO.wxXCkey=3
oJO(lKO,lKO,oHO,gg)
gg.f=cur_globalf
}
else _w(cIO,x[5],307,14)
}
var t9N=_v()
_(l7N,t9N)
if(_oz(z,82,e,s,gg)){t9N.wxVkey=1
var aLO=_v()
_(t9N,aLO)
var tMO=_oz(z,84,e,s,gg)
var eNO=_gd(x[5],tMO,e_,d_)
if(eNO){
var bOO=_1z(z,83,e,s,gg) || {}
var cur_globalf=gg.f
aLO.wxXCkey=3
eNO(bOO,bOO,aLO,gg)
gg.f=cur_globalf
}
else _w(tMO,x[5],309,14)
}
a8N.wxXCkey=1
t9N.wxXCkey=1
_(hIM,l7N)
}
var oPO=_n('perinfo-protect-float')
_rz(z,oPO,'forceExitMiniapp',85,e,s,gg)
_(fGM,oPO)
var xQO=_n('authorizationFloat')
_rz(z,xQO,'id',86,e,s,gg)
_(fGM,xQO)
cHM.wxXCkey=1
hIM.wxXCkey=1
_(r,fGM)
var a0L=_v()
_(r,a0L)
if(_oz(z,87,e,s,gg)){a0L.wxVkey=1
var oRO=_mz(z,'book-modal',['catch:myevent',88,'moreLineData',1],[],e,s,gg)
_(a0L,oRO)
}
var tAM=_v()
_(r,tAM)
if(_oz(z,90,e,s,gg)){tAM.wxVkey=1
var fSO=_v()
_(tAM,fSO)
var cTO=_oz(z,92,e,s,gg)
var hUO=_gd(x[5],cTO,e_,d_)
if(hUO){
var oVO=_1z(z,91,e,s,gg) || {}
var cur_globalf=gg.f
fSO.wxXCkey=3
hUO(oVO,oVO,fSO,gg)
gg.f=cur_globalf
}
else _w(cTO,x[5],323,10)
}
var eBM=_v()
_(r,eBM)
if(_oz(z,93,e,s,gg)){eBM.wxVkey=1
var cWO=_v()
_(eBM,cWO)
var oXO=_oz(z,95,e,s,gg)
var lYO=_gd(x[5],oXO,e_,d_)
if(lYO){
var aZO=_1z(z,94,e,s,gg) || {}
var cur_globalf=gg.f
cWO.wxXCkey=3
lYO(aZO,aZO,cWO,gg)
gg.f=cur_globalf
}
else _w(oXO,x[5],327,10)
}
var bCM=_v()
_(r,bCM)
if(_oz(z,96,e,s,gg)){bCM.wxVkey=1
var t1O=_v()
_(bCM,t1O)
var e2O=_oz(z,98,e,s,gg)
var b3O=_gd(x[5],e2O,e_,d_)
if(b3O){
var o4O=_1z(z,97,e,s,gg) || {}
var cur_globalf=gg.f
t1O.wxXCkey=3
b3O(o4O,o4O,t1O,gg)
gg.f=cur_globalf
}
else _w(e2O,x[5],330,18)
}
var oDM=_v()
_(r,oDM)
if(_oz(z,99,e,s,gg)){oDM.wxVkey=1
var x5O=_v()
_(oDM,x5O)
var o6O=_oz(z,101,e,s,gg)
var f7O=_gd(x[5],o6O,e_,d_)
if(f7O){
var c8O=_1z(z,100,e,s,gg) || {}
var cur_globalf=gg.f
x5O.wxXCkey=3
f7O(c8O,c8O,x5O,gg)
gg.f=cur_globalf
}
else _w(o6O,x[5],334,18)
}
var xEM=_v()
_(r,xEM)
if(_oz(z,117,e,s,gg)){xEM.wxVkey=1
var h9O=_mz(z,'atmospherePop',['atmosphereData',118,'bind:closePop',1],[],e,s,gg)
_(xEM,h9O)
}
a0L.wxXCkey=1
a0L.wxXCkey=3
tAM.wxXCkey=1
eBM.wxXCkey=1
bCM.wxXCkey=1
oDM.wxXCkey=1
xEM.wxXCkey=1
xEM.wxXCkey=3
l9L.pop()
l9L.pop()
l9L.pop()
l9L.pop()
l9L.pop()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[x[6],x[7],x[8],x[9],x[10]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_14";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/index/components/AtmosphereBanner/index.wxml'] = [$gwx13_XC_14, './pages/bus/index/components/AtmosphereBanner/index.wxml'];else __wxAppCode__['pages/bus/index/components/AtmosphereBanner/index.wxml'] = $gwx13_XC_14( './pages/bus/index/components/AtmosphereBanner/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/index/components/AtmospherePop/atmospherePop.wxml'] = [$gwx13_XC_14, './pages/bus/index/components/AtmospherePop/atmospherePop.wxml'];else __wxAppCode__['pages/bus/index/components/AtmospherePop/atmospherePop.wxml'] = $gwx13_XC_14( './pages/bus/index/components/AtmospherePop/atmospherePop.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/index/components/BookModal/index.wxml'] = [$gwx13_XC_14, './pages/bus/index/components/BookModal/index.wxml'];else __wxAppCode__['pages/bus/index/components/BookModal/index.wxml'] = $gwx13_XC_14( './pages/bus/index/components/BookModal/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/index/components/CountDown/index.wxml'] = [$gwx13_XC_14, './pages/bus/index/components/CountDown/index.wxml'];else __wxAppCode__['pages/bus/index/components/CountDown/index.wxml'] = $gwx13_XC_14( './pages/bus/index/components/CountDown/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/index/components/ShipRecommend/index.wxml'] = [$gwx13_XC_14, './pages/bus/index/components/ShipRecommend/index.wxml'];else __wxAppCode__['pages/bus/index/components/ShipRecommend/index.wxml'] = $gwx13_XC_14( './pages/bus/index/components/ShipRecommend/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/index/index.wxml'] = [$gwx13_XC_14, './pages/bus/index/index.wxml'];else __wxAppCode__['pages/bus/index/index.wxml'] = $gwx13_XC_14( './pages/bus/index/index.wxml' );
	;__wxRoute = "pages/bus/index/components/AtmosphereBanner/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/index/components/AtmosphereBanner/index.js";define("pages/bus/index/components/AtmosphereBanner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{atmosphereData:{type:Object,value:{}}},observers:{atmosphereData:function(e){wx.j("Oaw"),this.setData({backImg:{background:"url(".concat(e.homeBannerBg,") no-repeat 100% 100%"),backgroundSize:"100% 100%"}})}},data:{backImg:{}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/bus/index/components/AtmosphereBanner/index.js'});require("pages/bus/index/components/AtmosphereBanner/index.js");;__wxRoute = "pages/bus/index/components/AtmospherePop/atmospherePop";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/index/components/AtmospherePop/atmospherePop.js";define("pages/bus/index/components/AtmospherePop/atmospherePop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../mock"),t=require("../../../index.js");Component({properties:{atmosphereData:{type:Object,value:{}},closePop:{type:Object,value:function(){}}},observers:{atmosphereData:function(t){var e,a;wx.j("K4Z"),this.setData({backColor:{background:"linear-gradient(-180deg, ".concat(null===(e=t.contentColorList)||void 0===e?void 0:e[0]," 0%, ").concat(null===(a=t.contentColorList)||void 0===a?void 0:a[1]," 100%)")},headPic:{background:"url(".concat(null==t?void 0:t.headUrl,")")},title:{background:"url(".concat(null==t?void 0:t.titleUrl,")")},countDown:{background:"url(".concat(null==t?void 0:t.countDownUrl,")")},buttonUrl:{background:"url(".concat(null==t?void 0:t.buttonUrl,")")},couponBg:{background:"url(".concat(null==t?void 0:t.prizeItemBg,")")},expireUrl:{background:"url(".concat(null===o.atmosphereData||void 0===o.atmosphereData?void 0:o.atmosphereData.expireUrl,")")}})}},data:{atmosphereData:o.atmosphereData,bs:{backgroundSize:"100% 100%",backgroundRepeat:"no-repeat"},backColor:{},headPic:{},title:{},countDown:{},buttonUrl:{},couponBg:{},expireUrl:{}},methods:{goToDetail:function(){wx.j("rtU");var o=this.properties.atmosphereData.url;t.BusRouter.navigateTo(o,{},!1)},closePop:function(){wx.j("bJK"),this.triggerEvent("closePop")}}});
},{isPage:false,isComponent:true,currentFile:'pages/bus/index/components/AtmospherePop/atmospherePop.js'});require("pages/bus/index/components/AtmospherePop/atmospherePop.js");;__wxRoute = "pages/bus/index/components/BookModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/index/components/BookModal/index.js";define("pages/bus/index/components/BookModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../index");Component({properties:{moreLineData:{type:Array,observer:function(t){wx.j("Zdn"),console.log("lineData",JSON.stringify(t)),console.log(Object.prototype.toString.call(t)),this.setData({moreLine:t})}},showModal:{type:Boolean,observer:function(t){wx.j("cEB"),this.setData({showModal:t})}}},data:{moreLine:[],showModal:!1},methods:{onCancel:function(){wx.j("Y7t"),this.triggerEvent("myevent")},onBook:function(e){wx.j("KjB"),this.onCancel();var o=e.currentTarget.dataset.item,n="https://m.ctrip.com/webapp/ship/index.html?utmSource=ship_index_wechat#/pages/newship/list/index?__navigator=0&fromCity=".concat(o.fromCity,"&toCity=").concat(o.toCity,"&depDate=").concat(o.recommendDate);t.BusRouter.navigateTo(n,{},0)}}});
},{isPage:false,isComponent:true,currentFile:'pages/bus/index/components/BookModal/index.js'});require("pages/bus/index/components/BookModal/index.js");;__wxRoute = "pages/bus/index/components/CountDown/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/index/components/CountDown/index.js";define("pages/bus/index/components/CountDown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";getApp();var t=0;Component({properties:{color:String,dataList:String,day:11},data:{selectedIndex:0,d:0,h:0,m:0,s:0,result:"",lastTime:""},lifetimes:{attached:function(){var t=this;console.log("123123",this.properties),this.setData({lastTime:this.initTime(this.properties).lastTime},(function(){wx.j("1dO"),t.tick(),t.defaultFormat(t.data.lastTime)}))},detached:function(){clearTimeout(t)}},methods:{defaultFormat:function(t){wx.j("mvO");var e=864e5,a=Math.floor(t/e),i=Math.floor((t-a*e)/36e5),n=Math.floor((t-a*e-36e5*i)/6e4),o=Math.floor((t-a*e-36e5*i-6e4*n)/1e3);this.setData({d:a,h:i<10?"0"+i:i,m:n<10?"0"+n:n,s:o<10?"0"+o:o})},tick:function(){var e=this;wx.j("pNh");var a=this.data.lastTime;t=setTimeout((function(){wx.j("2Ih"),a<1e3?(clearTimeout(t),e.setData({lastTime:0,result:""},(function(){wx.j("Bcx"),e.defaultFormat(a),e.onEnd&&e.onEnd()}))):(a-=1e3,e.setData({lastTime:a,result:a},(function(){wx.j("iux"),e.defaultFormat(a),e.tick()})))}),1e3)},initTime:function(t){wx.j("W2U");var e,a=(new Date).getTime();return null!=t.dataList&&(a=t.dataList),{lastTime:(e=new Date(a).getTime()-(new Date).getTime())<0?0:e}},onEnd:function(){wx.j("egm"),this.triggerEvent("onEnd")}}});
},{isPage:false,isComponent:true,currentFile:'pages/bus/index/components/CountDown/index.js'});require("pages/bus/index/components/CountDown/index.js");;__wxRoute = "pages/bus/index/components/ShipRecommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/index/components/ShipRecommend/index.js";define("pages/bus/index/components/ShipRecommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../index");Component({properties:{shipRecommendData:{type:Object,observer:function(t){wx.j("hcx");var e=t.hotBoatLine&&t.hotBoatLine.cityList&&t.hotBoatLine.cityList.length>0&&t.hotBoatLine.boatList&&t.hotBoatLine.boatList.length>0,a=t.topLine&&t.topLine.length>0||t.bottomLine&&t.bottomLine.length>0,i=t.islandLine&&t.islandLine.length>0,o=this.data,n=o.selectedShipTab,s=o.selectedCity,c=o.boatData,r=o.selectedBoatList;"hot"===n&&(e?n="hot":a?n="cheaper":i&&(n="island")),e&&!s&&(s=t.hotBoatLine.cityList[0],t.hotBoatLine.boatList.forEach((function(t){wx.j("aio"),c[t.cityName]=t.boatLine})),r=c[s]),this.setData({recommendData:t,selectedShipTab:n,selectedCity:s,boatData:c,selectedBoatList:r})}},shipTabs:{type:Array,observer:function(t){wx.j("C5g"),this.setData({shipTabs:t})}}},data:{recommendData:{},shipTabs:[],selectedShipTab:"hot",selectedCity:null,boatData:{},selectedBoatList:[],moreLine:[],showModal:!1},methods:{jumpShipList:function(e){wx.j("pK2");var a=e.currentTarget.dataset.item,i="https://m.ctrip.com/webapp/ship/index.html?utmSource=ship_index_wechat#/pages/newship/list/index?__navigator=0&fromCity=".concat(a.fromCity,"&toCity=").concat(a.toCity,"&depDate=").concat(a.recommendDate);t.BusRouter.navigateTo(i,{},0)},toSwitchShipTab:function(t){wx.j("szf");var e=t.currentTarget.dataset.item;this.setData({selectedShipTab:e.type})},toSwitchCityTab:function(t){wx.j("3mY");var e=t.currentTarget.dataset.city,a=this.data.boatData;this.setData({selectedCity:e,selectedBoatList:a[e]})},onJump:function(e){wx.j("puO");var a=e.currentTarget.dataset.item,i=a.fromCity,o=a.toCity,n=a.recommendDate,s=a.website,c=a.fromStation,r=a.toStation,h="https://m.ctrip.com/webapp/ship/index.html#/pages/newship/list/index?shiptype=new&fromCity=".concat(i,"&toCity=").concat(o,"&depDate=").concat(n,"&website=").concat(s,"&fromStationName=").concat(c,"&toStationName=").concat(r);t.BusRouter.navigateTo(h,{},0)},onBook:function(e){wx.j("Dus");var a=e.currentTarget.dataset.item;if(a.moreLine&&1===a.moreLine.length){var i=a.moreLine[0],o=i.fromCity,n=i.toCity,s=i.recommendDate,c="https://m.ctrip.com/webapp/ship/index.html?utmSource=ship_index_wechat#/pages/newship/list/index?shiptype=new&fromCity=".concat(o,"&toCity=").concat(n,"&depDate=").concat(s);t.BusRouter.navigateTo(c,{},0)}else this.triggerEvent("myevent",{moreLine:a.moreLine})},lookMore:function(e){wx.j("tb3");var a=e.currentTarget.dataset.item,i=a.fromCity,o=a.toCity,n=a.recommendDate,s="https://m.ctrip.com/webapp/newship/index.html#/pages/newship/island/index?shiptype=new&fromCity=".concat(i,"&toCity=").concat(o,"&recommendDate=").concat(n);t.BusRouter.navigateTo(s,{},0)}}});
},{isPage:false,isComponent:true,currentFile:'pages/bus/index/components/ShipRecommend/index.js'});require("pages/bus/index/components/ShipRecommend/index.js");;__wxRoute = "pages/bus/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/index/index.js";define("pages/bus/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,o=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../index.js"),s=e(require("../common/template/Debug")),r=e(require("../common/template/tipMask")),c=e(require("../common/extend")),u=(n.cwx.bus,null),h=null,d=n.cwx.getSystemInfoSync();(0,n.CPage)({customStyle:{frontColor:"#000000"},pageId:"10320614135",_DAY1:["周日","周一","周二","周三","周四","周五","周六"],data:{navbarData:{customBack:!0,customHome:!0,showCapsule:!0,showBack:!1,showColor:!1,navigationBarColor:"#ffffff"},showCustomNaviBar:(0,n.showCustomNaviBar)(),statusBarHeight:global.globalData.statusBarHeight,titleBarHeight:global.globalData.titleBarHeight,loading:!0,from:" ",fromCity:" ",fromCityID:"",fromStation:"",to:" ",toCity:" ",toCityID:"",toStation:"",date:"",showDate:"",displayDate:"",notice:"",isEx:!1,utmSource:"",isShowNotesDetail:!1,busNotice:{},otherEnterance:[],historyList:[],homeOrder:{},daySymbol:"",homePopupData:{popUpImg:"",showShareLogo:!1,showSharePopup:!1},showCouponWindow:!1,homeCouponNotice:{},isDebug:!1,didTip:!1,showBottomBar:n.BusConfig.showBottomBar,displayPrivacyPolicy:n.BusConfig.displayPrivacyPolicy,displayLogout:n.BusConfig.displayLogout,selectedTab:0,tabs:[{key:"bus",name:"汽车票",action:"switch",icon:"https://pic.c-ctrip.com/bus/resource/index/exchange_bus.png",cityBlock:{from:{desc:"出发城市",action:"fromCityAction"},to:{desc:"到达城市",action:"toCityAction"}},menus:[{title:"我的订单",action:"toOrderList",icon:"https://pages.c-ctrip.com/bus-images/bus/order.png"},{title:"我的优惠券",action:"toCouponList",icon:"https://pages.c-ctrip.com/bus-images/bus/coupon.png"},{title:"我的积分",action:"toIntegrationModule",icon:"https://pic.c-ctrip.com/bus/resource/index/jifen.png"}]},{key:"ship",name:"船票",action:"switch",url:"/pages/ship/index/index?utmsource=ctripbus_home_direct",icon:"https://pages.c-ctrip.com/bus-images/ship/wechat/exchange_ship.png",cityBlock:{from:{desc:"出发港口",action:"fromShipCityAction"},to:{desc:"到达港口",action:"toShipCityAction"}},menus:[{title:"在线咨询",action:"toServicechat",icon:"https://pages.c-ctrip.com/bus-images/bus/servicechat.png"},{title:"优惠券",action:"toShipCouponList",icon:"https://pages.c-ctrip.com/bus-images/bus/coupon.png"},{title:"游船",action:"toShipCityList",icon:"https://pages.c-ctrip.com/bus-images/bus/youchuan.png"},{title:"兑换券",action:"toShipCouponactList",icon:"https://pages.c-ctrip.com/bus-images/bus/couponcat.png"},{title:"我的订单",action:"toShipOrderList",icon:"https://pages.c-ctrip.com/bus-images/bus/order.png"}]},{name:"旅游专线",action:"jump",url:"https://m.ctrip.com/webapp/tourbus/index?popup=close&autowake=close&deviceFrom=WeChat",icon:"https://pic.c-ctrip.com/bus/resource/index/exchange_bus.png"},{name:"机场专线",action:"jump",url:"https://m.ctrip.com/webapp/tourbus/airportBusIndex?goback=close&popup=close&autowake=close&deviceFrom=WeChat",icon:"https://pic.c-ctrip.com/bus/resource/index/exchange_bus.png"}],homeBannerConfigList:[],homePushTemplateIds:[],mCoupon:{},renderLottery:!1,fanXianActivity:{},productName:null,shipRecommendData:{},shipTabs:[],showShipBookModal:!1,moreShipLineData:[],shipNoticeContent:"",shipNoticeTitle:"",shipCouponNotice:"",shipNoticeData:[],showShipNoticeModal:!1,isShowGuidetoAdd:!0,isOpenTagForJifen:!0,bannerConfigList:[],appName:n.BusConfig.appName,newAdvertiseData:{width:d.windowWidth},slideVideo:{delayTime:5e3,dotShow:!0,dotWidthAndHeight:[5,5],dotMargin:4,dotCurrentColor:"#fff",dotCurrentType:"pencil",dotColor:"#fff",dotOpacity:.4,dotCurrentOpacity:1,dotPosition:"center",bottom:48*d.windowWidth/375,left:10,right:10},busNoticeData:{},showBusNoticeModal:!1,hasBusNotice:!1,fromSchemeData:{isFromScheme:!1},isShowNewUserCoupon:!1,newUserCoupon:{},expireCouponDate:{},newUseBannerDesc:[],impId:"05QCNVOG0549YSMBZNKWJQLH",isShowOldUserCoupon:!1,offlineOldUser:"",axtCountDown:{},atmosphereData:{},showPop:!1,showBanner:!1},beforOnload:function(t){wx.j("v7f"),console.log(t)},handleTap1:function(t){wx.j("YUW"),console.log(t)},onShareAppMessage:function(){return{title:"汽车票查询_汽车票预订【携程汽车票】",desc:"携程汽车票订购中心，为您提供汽车票网上订票服务，汽车票余票查询，汽车票价，预订长途汽车票。",path:"/pages/bus/index/index"}},onReachBottom:function(){},onPullDownRefresh:function(){this.otherHomeInfo(),this.getShipHomeInfo()},onReady:function(){var t=this;n.cwx.mkt.getUnion((function(e){wx.j("9g4"),t.unionData=e||{}}))},onLoad:function(t){var e=this;n.BusRouter.isLogin(!0).then((function(t){var o=t.isLogin;wx.j("NkN"),e.setData({isLogin:o})})),this.initPage(t),n.cwx.Observer.addObserverForKeyOnly("__bus_ship_cwebmesssage__",(function(t){if(wx.j("hD6"),console.log("==========webview observer=========",t),t.options&&t.options.detail&&t.options.detail.data&&t.options.detail.data.length&&t.options.detail.data[0].shipline){var o=t.options.detail.data[0].shipline,i=o.fromCity,a=o.toCity,s=(o.depDate,o.productName),r=o.utmSource,c={from:i,to:a,fromCity:i,fromCityID:"",toCity:a,toCityID:"",fromStation:"",toStation:"",BUS_SEARCH_KEY:"BUS_SEARCH"+e.getKeySuffix(e.data.selectedTab),productName:s||null};e.setData(c),r&&e.setData({utmSource:r}),n.CityListDataUtils.saveSInfo(c)}})),this.getAtmosphereData(),this.isFirstOpen(),this.onShowTagForJifen(),this.onShowGuide(),this.getSearchButtonSkin()},onShow:function(){var t=this;n.BusRouter.isLogin(!0).then((function(e){var o=e.isLogin;wx.j("w8D"),console.log(o,"isLogin---"),t.setData({isLogin:o,renderLottery:!0})})),this.getAtmosphereData(),this.otherHomeInfo(),this.getShipHomeInfo(),this.getGuestActivity()},onHide:function(){clearTimeout(u),this.setData({renderLottery:!1})},onUnload:function(){clearTimeout(u),this.didUnload=!0},navigateToMainMini:function(t){wx.j("SaN"),n.cwx.user.getToken((function(e){wx.j("aNN"),0==t.indexOf("http")&&(t='/cwx/component/cwebview/cwebview?data={"url":"'.concat(encodeURIComponent(t),'","needLogin":true,"isNavigate":false}')),n.cwx.navigateToMiniProgram({appId:"wx0e6ed4f51db9d078",path:n.URLUtil.serializeURL(t,{__userToken:e}),envVersion:"release",extraData:{auth:n.cwx.user.auth||""},complete:function(){}})}))},onBack:function(){wx.j("eT1"),"wx0e6ed4f51db9d078"!==n.__global.appId?this.navigateToMainMini("pages/home/homepage"):this.navigateBack()},onHome:function(){wx.j("Scg"),"wx0e6ed4f51db9d078"!==n.__global.appId?this.navigateToMainMini("pages/home/homepage"):n.cwx.switchTab({url:"/pages/home/homepage"})},getKeySuffix:function(t){wx.j("tVn");var e=this.data.tabs[t].key;return e?"_"+e:""},initPage:function(t){var e=this;wx.j("Img");var o=t.fromCity,i=t.toCity,c=t.fromStation,u=t.toStation,h=t.fromCityID,d=t.toCityID,p=t.date,l=parseInt(t.selectedTab)||0,m="BUS_SEARCH"+this.getKeySuffix(l),g=n.cwx.getStorageSync(m)||{},f=n.cwx.getStorageSync("BUS_HISTORY_LIST"+this.getKeySuffix(l))||[];o&&(g.fromCity=o,g.from=o,g.fromStation=c||"",g.fromCityID=h||""),i&&(g.toCity=i,g.to=i,g.toStation=u||"",g.toCityID=d||""),this.data.isPromotion&&this.ubtTrace(100880,{utmsource:this.data.utmSource||""});var w,y=new Date;if((w=p?new Date(p):g.date?new Date(g.date):y)<=y&&(w=y),y=w,g.date=w.format("yyyy-MM-dd"),!this.data.isPromotion){y.getDate();var x=new Date;y.getDate()===x.getDate()&&y.getHours()>=15&&(y=y.addDays(1))}var C=t.website||"",b=t.bizType||"bus",S=t.bigChannel||"";this.setData({from:g.from||"",fromCity:g.fromCity||"",fromCityID:g.fromCityID||"",fromStation:g.fromStation||"",to:g.to||"",toCity:g.toCity||"",toCityID:g.toCityID||"",toStation:g.toStation||"",selectedTab:l,date:y.format("yyyy-MM-dd"),showDate:y.format("MM月dd日"),daySymbol:y.getDaySymbol(),displayDate:this._DAY1[y.getDay()],historyList:f,loading:!1,offlineOldUser:t.offlineOldUser||"",website:C,bizType:b,bigChannel:S},(function(){wx.j("IeU"),e.data.fromCity||e.data.isPromotion||e.setData({}),n.CityListDataUtils.locateCity().then((function(t){wx.j("c2m");var o={locateCity:t.cityName};e.data.fromCity||e.data.isPromotion||(o=a(a({},o),{},{from:t.cityName,fromCity:t.cityName})),e.setData(o)}))})),new r.default(this,g.fromStation),new s.default(this),n.CityListDataUtils.saveSInfo(a(a({},g),{},{BUS_SEARCH_KEY:m})),"mcoupon"===t.fromPage&&this.loadMcoupon(t),this.getHomeCoupon()},onCouponIconMove:function(t){wx.j("RFp"),console.log(t)},otherHomeInfo:function(){var t=this;wx.j("FmE"),this.updateHomeOrder().then((function(){return t.updateHomeNotice()})).then((function(){return t.updateHomeConfig()})).then((function(e){wx.j("vOb"),t.setData(a({},e)),wx.stopPullDownRefresh()})),this.getBusNoticeData(),this.getCouponExpireNotice()},getSearchButtonConfig:function(t){return wx.j("Ib9"),n.Pservice.getSearchButtonUrl({pageSource:t}).then((function(t){wx.j("0Ve");var e={};return 1===t.code&&(t.buttonUrl&&(e.buttonUrl=t.buttonUrl),t.transButtonUrl&&(e.transButtonUrl=t.transButtonUrl)),e})).catch((function(t){return wx.j("tB5"),{}}))},getSearchButtonSkin:(t=i(o().mark((function t(){var e,i,s,r,c,u,h,d;return o().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("r99"),e=n.cwx.getStorageSync("BUS_HOME_BUTTON_CONFIG")||{},i=(new Date).getTime()/1e3,s=e&&e.time||0,!(i-s>864e3)){t.next=14;break}return t.next=7,this.getSearchButtonConfig(1);case 7:return r=t.sent,t.next=10,this.getSearchButtonConfig(2);case 10:c=t.sent,e.busConfig=r,e.shipConfig=c,n.cwx.setStorageSync("BUS_HOME_BUTTON_CONFIG",a(a({},e),{},{time:i}));case 14:u=e.busConfig,h=e.shipConfig,(d=this.data.tabs).forEach((function(t,e){wx.j("Rpv"),"bus"===t.key?t.buttonSkin=u:"ship"===t.key&&(t.buttonSkin=h)})),this.setData({tabs:d});case 18:case"end":return t.stop()}}),t,this)}))),function(){return t.apply(this,arguments)}),updateHomeNotice:function(){},getEventData:function(t){var e=this;wx.j("4iZ");var o=t.detail.activityData.activityId,i=this.data.homeOrder;if(!o)return this.showLoading("创建活动"),n.Pservice.cashBackCreate({orderNumber:i.orderNumber}).then((function(t){wx.j("9qt");var o=t.data||{};e.hideLoading(),n.BusRouter.navigateTo("sharePage",{activityId:o.activityId},2)})).catch((function(t){wx.j("eCl"),e.hideLoading(),console.log(t,"err")}));n.BusRouter.navigateTo("sharePage",{activityId:o},2)},updateHomeOrder:function(){var t=this;return wx.j("09R"),n.Pservice.getHomeOrder({debug:0}).then((function(t){return wx.j("al7"),t.homeOrder})).catch((function(t){return wx.j("07o"),{}})).then((function(e){wx.j("iVt"),t.updateHomeCard(e)}))},updateHomeConfig:function(){wx.j("gqU");var t="wx0e6ed4f51db9d078"===n.__global.appId?"ctrip_xcx_home_marketing":"2017081708237081"===n.__global.appId?"ctrip_ali_xcx_home_marketing":"ctrip_bus_xcx_home_marketing";return n.Pservice.getConfigInfo({keyName:"test",keyList:["newWeChatEntrance","homeBannerConfigList","ctrip_xcx_message_push_config",t]}).then((function(e){wx.j("2KU");var o,i,a=e.result||{},n=a.newWeChatEntrance||"[]",s=a.homeBannerConfigList||"[]",r=a.ctrip_xcx_message_push_config||"[]",c=a[t]||"[]";return i=JSON.parse(n),o=JSON.parse(s),{otherEnterance:i,homePushTemplateIds:JSON.parse(r),homeBannerConfigList:o,bannerConfigList:JSON.parse(c)}})).catch((function(t){return wx.j("sdM"),{}}))},getEasyStatusText:function(t){wx.j("Rq3");var e="免费领";switch(t){case 0:e="免费领";break;case 1:e="去邀请";break;case 2:case 3:e="去查看";break;default:e="免费领"}return e},updateHomeCard:function(t){var e=this;wx.j("nuv"),clearTimeout(u);if(t.orderNumber){var o=t.departTime.replace(/\-/g,"/"),i=new Date(o),s=i.format("MM月dd日")+" "+this._DAY1[i.getDay()]+" "+i.format("hh:mm")+" 出发";t.fromDateString=s;var r=parseInt(t.lastPayDateTime||"0");r>0?function t(o){if(wx.j("edf"),clearTimeout(u),o>0){var i=n.cDate.formatCountDown(o);e.setData({homeOrder:a(a({},e.data.homeOrder),{},{countDown:i})}),u=setTimeout((function(){wx.j("vdi"),t(o-1e3)}),1e3)}else e.setData({homeOrder:a(a({},e.data.homeOrder),{},{countDown:""})}),e.updateHomeOrder()}(1e3*r):t.countDown=""}t.easyRefund&&(t.easyRefund.buttonTitle=this.getEasyStatusText(t.easyRefund.status),t.easyRefund.activityBannerDesc=n.Utils.formatHighLight(t.easyRefund.bannerDesc),this.onUbtTrace("exposure","home_tripCard_axtBanner_show","首页-待出行卡片安心退banner曝光","")),t.easyRefund&&t.easyRefund.leftTime&&1===t.easyRefund.status&&this.renderInterval(t.easyRefund.leftTime),this.setData({homeOrder:a({},t)},(function(){})),this.exposureOnLoad()},loadMcoupon:function(t){var e=this;wx.j("sXY");var o={};try{o=JSON.parse(decodeURIComponent(t.sendCouponParam))}catch(t){console.log(JSON.stringify(t))}o.openid=n.cwx.cwx_mkt.openid||"",n.Pservice.machineSendCoupon(o).then((function(t){wx.j("FZo");var o=t.data||{},i=[];if(!(o.list&&o.list.length>0))throw{};o.list.forEach((function(t){wx.j("GXu");var e={couponPrice:t.couponMoney,title:t.couponName,couponDesc:t.subTitle,unit:t.unit,url:t.linkUrl};i.push(e)})),e.setData({showCouponWindow:!0,mCoupon:{rule:!1,title:o.title,subTitle:o.subTitle,buttonText:o.buttonName||"查看所有红包",buttonUrl:o.buttonUrl,couponList:i}})})).catch((function(t){wx.j("esl"),n.cwx.showModal({title:"提示",content:t.result,showCancel:!1}),console.log(JSON.stringify(t))}))},homeOrderAction:function(t){var e=this;wx.j("oay"),"待支付"===this.data.homeOrder.status?this.onUbtTrace("click","home_topay_button","首页待支付-我的订单",""):this.onUbtTrace("click","home_totravel_button","首页待出行-我的订单","");var o=t.currentTarget.dataset;if("pay"==o.type){var i=this.data.homeOrder;i.canPay&&(this.showLoading("正在支付"),n.Pservice.orderDetail({orderNumber:i.orderNumber}).then((function(t){return wx.j("5SS"),t.return})).then((function(t){return wx.j("5uo"),n.orderUtils.pay(t)})).then((function(t){wx.j("ZHp"),e.showToast("支付成功",(function(){wx.j("tao"),e.navigateTo({url:"/pages/bus/orderdetail/orderdetail?oid="+i.orderNumber+"&fromPage=booking"})}))})).catch((function(t){wx.j("EYm"),e.showToast({message:0==t.type?"支付取消":"支付失败",icon:"warn"},(function(){}))})))}else this.navigateTo({url:o.path})},clearDebugControl:function(t){var e=this;wx.j("Wil"),this.openDebugControlTimer&&clearTimeout(this.openDebugControlTimer),this.openDebugControlTimer=setTimeout((function(){wx.j("dox"),e.openDebugControl=0}),5e3)},onTapDebug:function(t){wx.j("5gW"),console.log("e点击事件",t),this.openDebugControl+=1,this.openDebugControl>10&&this.setData({isDebug:!0}),this.clearDebugControl()},onTapBanner:function(t){wx.j("V0A"),console.log("e点击事件",t);var e=t.detail.landingURL;n.BusRouter.navigateTo(e,{},0)},onOtherEnterance:function(t){wx.j("l85");var e=t.currentTarget.dataset.url,o=t.currentTarget.dataset.index,i=[{typeSnd:"home_kingPointbusAirport_button",comment:"首页金刚位-机场专线"},{typeSnd:"home_kingPointbusScenic_button",comment:"首页金刚位-旅游专线"},{typeSnd:"home_kingShip_button",comment:"首页金刚位-船票"},{typeSnd:"home_kingTrain_button",comment:"首页金刚位-火车票"}];if(this.onUbtTrace("click",i[o].typeSnd,i[o].comment,""),-1!==e.indexOf("appid")){var a=new RegExp("appid=([^&]*)(&|$)","i"),s=e.match(a),r=unescape(s[1]);n.cwx.navigateToMiniProgram({appId:r,path:e,envVersion:"release",extraData:{auth:n.cwx.user.auth||""}})}else 0!==e.indexOf("http")&&"wx0e6ed4f51db9d078"!==n.__global.appId?this.navigateToMainMini(e):n.BusRouter.navigateTo(e,{},0)},onGoEasyRefundActivity:function(t){wx.j("DLk");var e=t.currentTarget.dataset;this.onUbtTrace("click","home_tripCard_axtBanner_click","首页-待出行卡片安心退banner点击",""),this.navigateTo({url:e.path})},changeTab:function(t){wx.j("33i");var e=n.cwx.getStorageSync("BUS_SEARCH"+this.getKeySuffix(t))||{},o=n.cwx.getStorageSync("BUS_HISTORY_LIST"+this.getKeySuffix(t))||[],i=new Date;if(e.date){var a=new Date(e.date);a<i&&(a=i,e.date=a.format("yyyy-MM-dd")),i=a}this.setData({from:e.from||"",fromCity:e.fromCity||"",fromCityID:e.fromCityID||"",fromStation:e.fromStation||"",to:e.to||"",toCity:e.toCity||"",toCityID:e.toCityID||"",toStation:e.toStation||"",selectedTab:t,date:i.format("yyyy-MM-dd"),showDate:i.format("MM月dd日"),daySymbol:i.getDaySymbol(),displayDate:this._DAY1[i.getDay()],historyList:o,loading:!1})},tapSwitchTab:function(t){wx.j("EW8");var e=t.currentTarget.dataset.index,o=this.data.tabs[e];if(this.onUbtTrace("click",["home_bus_tab","home_ship_tab","home_pointbusScenic_tab","home_pointbusAirport_tab"][e],"首页tab-".concat(o.name),""),"switch"===o.action)parseInt(e)!==this.data.selectedTab&&this.changeTab(parseInt(e));else if("jump"===o.action){var i=o.url,a=n.Utils.getUtmSource(),s=this.data.website;n.BusRouter.navigateTo(i,{website:s,utmSource:a},0)}},showNotes:function(t){wx.j("9GY"),this.setData({isShowNotesDetail:!0})},hiddenNotice:function(t){wx.j("6he"),this.setData({isShowNotesDetail:!1})},setNotice:function(t){wx.j("F2E");var e=t.title||t.content;e&&this.setData({notice:e,busNotice:t})},exchange:function(){if(wx.j("AVT"),this.onUbtTrace("click","home_changeFromTo_button","首页出发-到达城市对调",""),!this.data.isEx){var t=this.data.toCity,e=this.data.toCity,o=this.data.toStation,i=this.data.toCityID||"",a=this.data.toCityType||"",s=this.data.fromCity,r=this.data.fromCity,c=this.data.fromStation,u=this.data.fromCityID||"",h=this.data.fromCityType||"";this.setData({isEx:!0}),n._.delay(function(){wx.j("VxN"),this.setData({from:t,fromCity:e,fromStation:o,fromCityID:i,fromCityType:a,to:s,toCity:r,toStation:c,toCityID:u,toCityType:h,isEx:!1})}.bind(this),300);var d="BUS_SEARCH"+this.getKeySuffix(this.data.selectedTab);n.CityListDataUtils.saveSInfo({BUS_SEARCH_KEY:d,from:t,fromCity:e,fromStation:o,fromCityID:i,fromCityType:a,to:s,toCity:r,toStation:c,toCityID:u,toCityType:h})}},fromCityAction:function(t){var e=this;wx.j("N5I"),this.onUbtTrace("click","home_fromInput_button","首页出发城市框","");var o="BUS_SEARCH"+this.getKeySuffix(this.data.selectedTab);n.CityListDataUtils.showFromCityPage({page:this,params:{locateCity:this.data.locateCity||"",currentCity:this.data.fromCity||"",BUS_SEARCH_KEY:o},callback:function(t){wx.j("FX1"),t.fromCity&&e.onUbtTrace("click","fromsuggest_citySelectresult","出发城市选择页结果选择城市",t.fromCity),t.fromStation&&e.onUbtTrace("click","fromsuggest_stationSelectresult","出发城市选择页结果选择站点",t.fromStation),e.setData(t)}})},toCityAction:function(t){var e=this;if(wx.j("Dsr"),this.onUbtTrace("click","home_toInput_button","首页到达城市框",""),this.data.fromCity){var o="BUS_SEARCH"+this.getKeySuffix(this.data.selectedTab);n.CityListDataUtils.showToCityPage({page:this,params:{fromCity:this.data.fromCity||"",fromStation:this.data.fromStation||"",currentCity:this.data.toCity||"",BUS_SEARCH_KEY:o},callback:function(t){wx.j("QMr"),t.toCity&&e.onUbtTrace("click","tosuggest_citySelectresult","到达城市选择页结果选择城市",t.toCity),t.toStation&&e.onUbtTrace("click","tosuggest_stationSelectresult","到达城市选择页结果选择站点",t.toStation),e.setData(t)}})}else this.showToast({message:"请先选择出发城市",icon:"none"})},toShip:function(t){wx.j("uJ1"),n.BusRouter.navigateTo("ship",{utmSource:"ctripbus_home_direct"})},toOrderList:function(t){wx.j("sjx"),this.onUbtTrace("click","home_bottomMyorder_button","首页底部tab-我的订单",""),n.BusRouter.checkLogin(2).then((function(t){var e=t.isLogin;if(wx.j("SbU"),e){var o=n.BusRouter.map("order",{data:{id:"bus",biz:"QiChe",name:"汽车票"},hideFilter:"yes"});n.cwx.navigateTo({url:o})}}))},toMyWallet:function(t){var e=this;wx.j("YCq"),n.BusRouter.checkLogin(2).then((function(t){var o=t.isLogin;wx.j("VDi"),e.setData({isLogin:o}),o&&n.BusRouter.navigateTo("wallet",{},1)}))},dateAction:function(t){var e=this;wx.j("XcQ"),this.onUbtTrace("click","home_fromDate_button","首页出行日期框","");this.ubtTrace&&this.ubtTrace(100872,{});var o=new Date(this.data.date.replace(/\-/g,"/")).format("yyyy-M-d");n.cwx.component.calendar({data:{choosenDate:o,beginDate:(new Date).format("yyyy-M-d"),endDate:(new Date).addDays(60).format("yyyy-M-d"),title:"选择出发日期",info:{}},immediateCallback:function(t){wx.j("pIZ");var o=new Date(t.replace(/\-/g,"/")),i="BUS_SEARCH"+e.getKeySuffix(e.data.selectedTab),a={date:o.format("yyyy-MM-dd"),showDate:o.format("MM月dd日"),displayDate:e._DAY1[o.getDay()],daySymbol:o.getDaySymbol(),BUS_SEARCH_KEY:i,from:e.data.fromCity,to:e.data.toCity,fromCity:e.data.fromCity,toCity:e.data.toCity,productName:e.data.productName||null};e.setData(a),n.CityListDataUtils.saveSInfo(a)},navComplete:function(){}})},inLoading:!1,onSearch:function(t){var e=this;wx.j("JZ1");var o=this.data,i=o.selectedTab,a=o.tabs,s=o.fromCity,r=o.toCity,c=o.productName,u=o.bizType,h=o.bigChannel,d={bus:{typeSnd:"home_busSearch_icon",comment:"首页汽车查询按钮"},ship:{typeSnd:"home_shipSearch_icon",comment:"首页船票查询按钮"}},p=a[i].key?a[i].key:"bus";if(this.onUbtTrace("click",d[p].typeSnd,d[p].comment,""),"ship"!==a[i].key){if(!this.inLoading)if(this.data.fromCity)if(this.data.toCity){this.ubtTrace&&this.ubtTrace(100873,this.data),this.inLoading=!0;var l=new Date(this.data.date.replace(/\-/g,"/")).format("yyyy-MM-dd-hh-mm"),m={fromCity:this.data.fromCity,fromCityID:this.data.fromCityID,fromStation:this.data.fromStation,toCity:this.data.toCity,toCityID:this.data.toCityID,toStation:this.data.toStation,date:l,utmsource:this.data.utmSource,didTip:this.data.didTip,bizType:u,bigChannel:h};n.Pservice.getBusListType(m).then((function(t){wx.j("oKH"),1==t.return.busListType&&t.return.url?n.BusRouter.navigateTo(t.return.url,{},0):e.searchLine(m),e.inLoading=!1})).catch((function(t){wx.j("5zW"),e.searchLine(m),e.inLoading=!1}))}else this.showMsg("到达城市不能为空");else this.showMsg("出发城市不能为空")}else{if(!this.data.fromCity)return void this.showMsg("出发港口不能为空");if(!this.data.toCity)return void this.showMsg("到达港口不能为空");var g="BUS_HISTORY_LIST"+this.getKeySuffix(this.data.selectedTab);n.CityListDataUtils.saveHistoryList({fromCity:s,fromCityID:"",toCity:r,toCityID:"",BUS_HISTORY_LIST_KEY:g,productName:c||null},(function(t){wx.j("jqN"),e.setData({historyList:t})}));var f=this.unionData.allianceid||"",w=this.unionData.sid||"",y="https://m.ctrip.com/webapp/ship/index.html#/pages/newship/list/index?shiptype=new&fromCity=".concat(s,"&toCity=").concat(r,"&depDate=").concat(this.data.date,"&utmSource=").concat(this.data.utmSource,"&productName=").concat(c,"&allianceid=").concat(f,"&sid=").concat(w);n.BusRouter.navigateTo(y,{},0)}},searchLine:function(t){var e=this;wx.j("qmg");var o=t,i="pointbus"==o.fromCityType||"pointbus"==o.toCityType?3:1;o.busMixType=i,o.offlineOldUser=this.data.offlineOldUser,n.BusRouter.navigateTo("newlist",o);var a="BUS_HISTORY_LIST"+this.getKeySuffix(this.data.selectedTab);n.CityListDataUtils.saveHistoryList({fromCity:o.fromCity,fromCityID:o.fromCityID||"",toCity:o.toCity,toCityID:o.toCityID||"",BUS_HISTORY_LIST_KEY:a},(function(t){wx.j("cJs"),e.setData({historyList:t})}))},onHistory:function(t){var e=this;wx.j("Gtk"),this.onUbtTrace("click","home_historySearch_icon","首页查询按钮下的历史搜索","");var o=t.currentTarget.dataset.data;this.ubtTrace&&this.ubtTrace(100875,o);var i="BUS_SEARCH"+this.getKeySuffix(this.data.selectedTab),a={from:o.fromCity,to:o.toCity,fromCity:o.fromCity,fromCityID:o.fromCityID||"",toCity:o.toCity,toCityID:o.toCityID||"",fromStation:"",toStation:"",BUS_SEARCH_KEY:i,productName:o.productName||null};this.setData(a,(function(){wx.j("KXa"),e.onSearch()})),n.CityListDataUtils.saveSInfo(a)},hiddenCouponWindow:function(t){wx.j("xj9"),this.AfterShowCouponWindow()},AfterShowCouponWindow:function(){wx.j("p7D"),this.setData({showCouponWindow:!1})},onUseCoupon:function(t){if(wx.j("iEl"),t.currentTarget.dataset.link){var e=t.currentTarget.dataset.link;n.BusRouter.navigateTo(e,{},2)}this.AfterShowCouponWindow()},toCouponList:function(){wx.j("mA6"),this.onUbtTrace("click","home_bottomMycoupon_button","首页底部tab-我的优惠券",""),n.BusRouter.navigateTo("/pages/market/promocode/index/index?dded=222",{},2)},getAtmosphereData:function(){var t=this;wx.j("eiz");var e=this.data.utmSource;console.log("utmSourceIs",e),n.Pservice.getAtmospherePop({activityName:"ship_new_user_2023",source:"home",utmSource:e}).then((function(o){wx.j("GCR"),o&&1===o.code&&o.data&&o.data.bigIconUrl&&o.data.prizeList&&(t.setData({atmosphereData:o.data,showBanner:!0}),t.ubtTrace("SCAHome_OrderFreeBanner_exposure",{utmsource:e||"",PageId:t.pageId,IsNew:o.data.isNewGest?1:0}),o.data.showCouponDialog&&(t.setData({showPop:!0}),t.ubtTrace("SCAHome_NewPopup_exposure",{utmsource:e||"",PageId:t.pageId,IsNew:o.data.isNewGest?1:0}))),console.log("atmosphereIs",o)})).catch((function(t){return console.log("atmosErr",t)}))},closePop:function(){wx.j("vgd"),this.setData({showPop:!1})},goToDetail:function(t){wx.j("G4P"),n.BusRouter.navigateTo(t,{},!0)},getHomeCoupon:function(){var t=this;wx.j("li1");var e=this.options&&this.options.wxMpSubscribe||0;if(1===parseInt(e)){var o=this.data.utmSource;n.Pservice.getCouponList({type:0,utmSource:o}).then((function(e){wx.j("a0t"),console.log("res---",e);var o=e.data;if(!(o.couponList.length>0))throw e;t.setData({showCouponWindow:!0,mCoupon:{rule:!1,title:o.title,subTitle:o.subTitle,buttonText:"查看优惠券列表",buttonUrl:"/pages/market/promocode/index/index?dded=222",couponList:o.couponList}}),t.onUbtTrace("exposure","home_officialAccountsCouponPop_show","首页-公众号召回优惠券弹窗曝光","")})).catch((function(e){wx.j("ZS0"),console.log("res---",e),e&&"2"==e.code&&e.message&&t.showToast({message:e.message,icon:"none"})}))}},getShipHomeInfo:function(){wx.j("Qk7"),this.getShipRecommend(),this.getShipNoticeAndCouponData()},getShipNoticeAndCouponData:function(){var t=this;return i(o().mark((function e(){var i,a,s;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.j("zbK"),i=[],a=wx.getSystemInfoSync(),s={app:n.BusConfig.app,bigChannel:"ship",smallChannel:n.BusConfig.smallchannel,operatSystem:a.platform+n.BusConfig.suffix,bigClientType:n.BusConfig.big_client_type,clientVersion:n.BusConfig.client_version||a.version},n.Pservice.getShipCouponData({baseCommonTypes:n.Utils.getBaseCommonTypes(),basicParams:s}).then((function(e){if(wx.j("BeX"),e&&1===e.code&&e.data){var o=e.data.couponNotice;o&&i.push({content:o,icon:"https://pages.c-ctrip.com/bus-images/ship/home2/ship_coupon.png",title:"",type:"coupon"}),t.setData({shipNoticeData:i})}})).catch((function(t){wx.j("nqI"),console.log(t)})),n.Pservice.getShipNotice({location:1,basicParams:s}).then((function(e){if(wx.j("W21"),e&&1===e.code&&e.data){var o=e.data,a=o.content,n=o.title;i.push({content:a,icon:"https://pages.c-ctrip.com/bus-images/ship/home2/ship_notice.png",title:n,type:"notice"}),t.setData({shipNoticeContent:a,shipNoticeTitle:n,shipNoticeData:i})}})).catch((function(t){wx.j("XO4"),console.log(t)}));case 6:case"end":return e.stop()}}),e)})))()},getShipRecommend:function(){var t=this;return wx.j("Abq"),n.Pservice.getShipRecommend({baseCommonTypes:n.Utils.getBaseCommonTypes()}).then((function(e){wx.j("2wd");var o={},i=[];if(e&&1===e.code&&e.data){var a=e.data,n=a.hotBoatLine&&a.hotBoatLine.cityList&&a.hotBoatLine.cityList.length>0&&a.hotBoatLine.boatList&&a.hotBoatLine.boatList.length>0,s=a.cheaperLine&&a.cheaperLine.topLine&&a.cheaperLine.topLine.length>0||a.cheaperLine.bottomLine&&a.cheaperLine.bottomLine.length>0,r=a.islandLine&&a.islandLine.length>0;n&&(o.hotBoatLine=a.hotBoatLine,i.push({name:"热门游船",icon:"https://pages.c-ctrip.com/bus-images/ship/miniprograms/home/hotboat_icon.png",type:"hot"})),s&&(o.topLine=a.cheaperLine.topLine,o.bottomLine=a.cheaperLine.bottomLine,i.push({name:"特惠船票",icon:"https://pages.c-ctrip.com/bus-images/ship/miniprograms/home/cheapticket_icon.png",type:"cheaper"})),r&&(o.islandLine=a.islandLine,i.push({name:"海岛推荐",icon:"https://pages.c-ctrip.com/bus-images/ship/miniprograms/home/island_icon.png",type:"island"})),t.setData({shipRecommendData:o,shipTabs:i})}})).catch((function(t){wx.j("lfg"),console.log(t)}))},getBookModalEvent:function(t){wx.j("9ww"),this.setData({showShipBookModal:!0,moreShipLineData:t.detail.moreLine})},onCancelModal:function(){wx.j("rPJ"),this.setData({showShipBookModal:!1})},onShipNoticeClick:function(t){wx.j("ndj"),"coupon"===t.currentTarget.dataset.item.type?this.toShipCouponList():this.setData({showShipNoticeModal:!0})},onCloseShipNoticeModal:function(){wx.j("jup"),this.setData({showShipNoticeModal:!1})},toShipOrderList:function(){wx.j("FkH"),n.BusRouter.checkLogin(2).then((function(t){var e=t.isLogin;if(wx.j("1hs"),e){var o=n.BusRouter.map("order",{data:{id:"ship",biz:"Ship",name:"船票"},hideFilter:"yes"});n.cwx.navigateTo({url:o})}}))},toShipCouponactList:function(){wx.j("APL");n.BusRouter.navigateTo("https://m.ctrip.com/webapp/shipcm/couponact/order",{},!0)},toShipCouponList:function(){wx.j("myW");n.BusRouter.navigateTo("https://m.ctrip.com/webapp/newship/index.html#/pages/newship/coupon/index",{},!0)},toShipCityList:function(){wx.j("H4t");var t=this.data,e=t.date,o=t.utmSource,i=this.unionData.allianceid||"",a=this.unionData.sid||"",s="https://m.ctrip.com/webapp/ship/index.html#/pages/newship/citylist/index?index=3&comeFrom=index&depDate=".concat(e,"&utmSource=").concat(o,"&allianceid=").concat(i,"&sid=").concat(a);n.BusRouter.navigateTo(s,{},0)},toServicechat:function(){wx.j("k66");n.BusRouter.navigateTo("https://m.ctrip.com/webapp/servicechatv2/?bizType=1351&pageCode=600003988&channel=CBEFORESHIP&isPreSale=1&isHideNavBar=YES",{},!0)},fromShipCityAction:function(){wx.j("rZI");var t=this.unionData.allianceid||"",e=this.unionData.sid||"",o=this.data,i=o.date,a=o.utmSource,s="https://m.ctrip.com/webapp/ship/index.html#/pages/newship/citylist/index?__navigator=0&depDate=".concat(i,"&comeFrom=index&utmSource=").concat(a,"&allianceid=").concat(t,"&sid=").concat(e),r='/cwx/component/cwebview/cwebview?data={"url":"'.concat(encodeURIComponent(s),'","needLogin":',!1,',"isNavigate":true, "observerKey":"__bus_ship_cwebmesssage__"}');n.cwx.navigateTo({url:r})},toShipCityAction:function(){wx.j("5nU");var t=this.unionData.allianceid||"",e=this.unionData.sid||"",o=this.data,i=o.date,a=o.fromCity,s=o.utmSource,r="https://m.ctrip.com/webapp/ship/index.html#/pages/newship/citylist/index?__navigator=0&depDate=".concat(i,"&fromCity=").concat(a,"&comeFrom=index&utmSource=").concat(s,"&allianceid=").concat(t,"&sid=").concat(e),c='/cwx/component/cwebview/cwebview?data={"url":"'.concat(encodeURIComponent(r),'","needLogin":',!1,',"isNavigate":true, "observerKey":"__bus_ship_cwebmesssage__"}');n.cwx.navigateTo({url:c})},onClickBanner:function(t){wx.j("vZU");var e=[{typeSnd:"home_marketFirst_banner",comment:"首页固定营销入口banner"},{typeSnd:"home_marketSecond_banner",comment:"首页0元坐汽车"},{typeSnd:"home_travelReminder_banner",comment:"首页出行提醒"}],o=t.currentTarget.dataset.index;this.onUbtTrace("click",e[o].typeSnd,e[o].comment,"");var i=this.data.bannerConfigList[o];if(i.url){var a=i.url;n.BusRouter.navigateTo(a,{},0)}if(i.templateIds){var s=i.templateIds;s.length>0&&c.default.saveTemplateMessage(s)}},onClickToCloseGuidetoAdd:function(){wx.j("sfe"),this.delayCloseGuidetoAddModal(!1),n.cwx.setStorageSync("closeGuideToAdd",!0)},delayCloseGuidetoAddModal:function(t){var e=this;wx.j("HY6"),t?setTimeout((function(){wx.j("Po4"),e.setData({isShowGuidetoAdd:!1})}),5e3):this.setData({isShowGuidetoAdd:!1})},showGuidetoAddModalInDay:function(t){wx.j("fR8");var e=new Date,o=n.cwx.getStorageSync("firstOpenTimeForCollect");if(o){var i=o.getDate();e.getDate()-i<t?this.delayCloseGuidetoAddModal(!1):(n.cwx.setStorageSync("firstOpenTimeForCollect",e),this.delayCloseGuidetoAddModal(!0))}else n.cwx.setStorageSync("firstOpenTimeForCollect",e),this.delayCloseGuidetoAddModal(!0)},isFirstOpen:function(){wx.j("Yek"),n.cwx.getStorageSync("closeGuideToAdd")?this.showGuidetoAddModalInDay(30):this.showGuidetoAddModalInDay(1)},toIntegrationModule:function(){var t=this;if(wx.j("lQK"),this.onUbtTrace("click","home_bottomMyintegral_button","首页底部tab-我的积分",""),n.BusRouter.navigateTo("/pages/market/signIn/index?innersid=882",{},2),this.data.isOpenTagForJifen){var e=new Date;n.cwx.setStorageSync("clickTagForJifenTime",e),setTimeout((function(){wx.j("vT4"),t.setData({isOpenTagForJifen:!1})}),6e3)}},onShowTagForJifen:function(){wx.j("OKB");var t=n.cwx.getStorageSync("clickTagForJifenTime"),e=new Date;if(t){Math.floor((e.getTime()-t.getTime())/864e5)<7?this.setData({isOpenTagForJifen:!1}):(this.setData({isOpenTagForJifen:!0}),n.cwx.setStorageSync("clickTagForJifenTime",""))}},onShowGuide:function(){wx.j("znE"),"汽车票大管家"===this.data.appName&&this.setData({impId:"05QCNVOG0549YSMBZNYHACGY"})},getBusNoticeData:function(){var t=this;wx.j("Qi2"),n.Pservice.getShipNotice({location:1}).then((function(e){if(wx.j("Der"),e&&1===e.code&&e.data){var o=e.data,i=o.content,a=o.title;t.setData({busNoticeData:{noticeContentWidth:560,busNoticeContent:i,busNoticeTitle:a},hasBusNotice:!0})}})).catch((function(t){wx.j("KAF"),console.log(t)}))},onBusNoticeClick:function(t){wx.j("jnx"),this.setData({showBusNoticeModal:!0})},onClosebusNoticeModal:function(){wx.j("oOk"),this.setData({showBusNoticeModal:!1})},exposureOnLoad:function(){wx.j("79o"),console.log("待出行卡片曝光"),this.data.homeOrder.orderNumber&&("待支付"===this.data.homeOrder.status?this.onUbtTrace("exposure","home_topay_button","首页待支付-我的订单",""):this.onUbtTrace("exposure","home_totravel_button","首页待出行-我的订单",""))},onUbtTrace:function(t,e,o,i){wx.j("fnW");var a="click"===t?"bus_ctrip_wxxcx_allpage_click":"bus_ctrip_wxxcx_allpage_show",s={keyid:"click"===t?"200534":"200558",key_des:"click"===t?"汽车票小程序点击全埋点":"汽车票小程序曝光全埋点",pageId:this.pageId,type:n.BusConfig.traceType||"ctripwxxcx",typeSnd:e,comment:o},r=this.data.utmSource||"";o.indexOf("新人")>=0&&(r="wxxcx_xrhd",s.isNew=this.data.offlineOldUser?"0":"1"),s.utmSource=r,i&&(s.content=i),this.ubtTrace(a,s)},getShowEntryForLottery:function(t){wx.j("my2"),console.log("index e",JSON.stringify(t));var e=t.detail,o=e.type,i=e.showEntry,a=e.isHide;this.data.isLogin&&("click"===o?this.onUbtTrace("click","home_theFreshLottry_banner","首页新人抽奖banner",""):"exposure"===o&&(i?this.onUbtTrace("exposure","home_theFreshLottry_banner","首页新人抽奖banner",""):!i&&a&&this.onUbtTrace("exposure","home__thefresh_lottery_countdown_banner","首页新人抽奖banner倒计时","")))},showPolicy:function(t){wx.j("mHG");var e=t.currentTarget.dataset.type;"accountsAgreement"===e?n.Utils.sendClickTrace("home_buttom_serviceAgreement_click",{comment:"首页-底部服务协议点击"}):n.Utils.sendClickTrace("home_buttom_personalnfoPolicy_click",{comment:"首页-个人信息保护政策点击"});var o=require("../../../agreementConfig").getAgreementPath(e);n.BusRouter.navigateTo(o)},onDeleteHistory:function(){wx.j("fEq");var t="BUS_HISTORY_LIST"+this.getKeySuffix(this.data.selectedTab);n.cwx.setStorage({key:t,data:[]}),this.setData({historyList:[]})},getNewGuestActivity:function(t){var e=this;return wx.j("mUd"),n.Pservice.getNewGuestActivity({type:t}).then((function(o){if(wx.j("zQW"),1===o.code)if(1===t){var i=o.data.giftPackageData||[],a=[],s="去购票";e.data.isLogin?e.onUbtTrace("exposure","home_login_newerPop_show","首页-新人弹窗已登录曝光",""):(s="登录领取新人礼",e.onUbtTrace("exposure","home_notLogin_newerPop_show","首页-新人弹窗未登录曝光","")),n.cwx.getStorageSync("showNewGuestCouponTime")||n.cwx.setStorageSync("showNewGuestCouponTime",new Date),i.forEach((function(t){wx.j("ym1");var e={couponPrice:t.price,title:t.name,couponDesc:t.desc,unit:t.unit,state:t.state};a.push(e)})),e.setData({isNewUser:!!o.data.newUser,isShowNewUserCoupon:!0,newUserCoupon:{rule:!0,title:"Hi~新乘客，首次购票免费享",couponList:a,buttonText:s}})}else if(2===t){e.onUbtTrace("exposure","home_newerBanner_show","首页-新人活动banner曝光","");var r=o.data.bannerDesc||[];e.setData({isShowBgColor:!0,isShowNewUseBanner:!0,newUseBannerDesc:r})}return o})).catch((function(o){return wx.j("OyI"),2===t&&e.setData({isShowNewUseBanner:!1,newUseBannerDesc:[]}),o}))},getCouponExpireNotice:function(){var t=this;wx.j("HzT"),n.Pservice.getCouponExpireNotice().then((function(e){wx.j("DaB"),t.onUbtTrace("exposure","home_couponOverdue_banner_show","首页-优惠券即将过期banner曝光","");var o=e.data;t.setData({isShowExpireCoupon:!0,expireCouponDate:o})})).catch((function(t){wx.j("K1z"),console.log(t)}))},onNewUserCoupon:function(){var t=this;wx.j("ewL"),this.data.isLogin?this.onUbtTrace("click","home_login_newerPop_click","首页-新人弹窗已登录-去购票点击",""):(this.onUbtTrace("click","home_notlogin_newerPop_click","首页-新人弹窗未登录-登录领取新人礼点击",""),n.BusRouter.checkLogin(2).then((function(e){var o=e.isLogin;wx.j("2v9"),t.setData({isLogin:o}),o&&t.getNewGuestActivity(1).then((function(e){wx.j("gDJ"),e.data.newUser?t.showToast({message:"您已成功激活新人礼包，开始购票吧",icon:"none"}):(t.showToast({message:"抱歉您不是汽车票新用户，暂无法领取",icon:"none"}),t.getNewGuestActivity(2))}))}))),this.closeNewUserCoupon()},closeNewUserCoupon:function(){wx.j("ciq"),this.setData({isShowNewUserCoupon:!1})},showNewUserCoupon:function(){wx.j("w7d"),this.getNewGuestActivity(1)},showNewPolicy:function(t){wx.j("lVU"),n.BusRouter.navigateTo("web",{url:encodeURIComponent("https://pages.c-ctrip.com/bus-resource/bus_insurance/%E5%B0%8F%E7%A8%8B%E5%BA%8F%E6%96%B0%E4%BA%BA%E6%B4%BB%E5%8A%A8%E8%A7%84%E5%88%99.html"),title:"规则",naviColor:this.data.colorConfig.headerBgColor||""})},showOldPolicy:function(t){wx.j("uCF"),n.BusRouter.navigateTo("web",{url:encodeURIComponent("https://pages.c-ctrip.com/bus-resource/bus_insurance/%E7%BA%BF%E4%B8%8B%E8%BD%AC%E7%BA%BF%E4%B8%8A%E8%80%81%E5%AE%A2%E6%B4%BB%E5%8A%A8%E8%A7%84%E5%88%99.html"),title:"规则",naviColor:this.data.colorConfig.headerBgColor||""})},onGetNewGuestActivity:function(){var t=this;wx.j("bb9"),n.BusRouter.isLogin(!1).then((function(e){var o=e.isLogin;wx.j("n99"),t.setData({isLogin:o});var i=n.cwx.getStorageSync("showNewGuestCouponTime");if(i){i.getTime()-(new Date).getTime()>=6048e5&&(n.cwx.setStorageSync("showNewGuestCouponTime",""),t.getNewGuestActivity(1))}else t.getNewGuestActivity(1)})),this.getNewGuestActivity(2)},onGetOldGuestActivity:function(){var t=this;wx.j("yR3"),n.BusRouter.isLogin(!1).then((function(e){var o=e.isLogin;wx.j("lIq"),t.setData({isLogin:o});var i=n.cwx.getStorageSync("showOldGuestCouponTime");if(i){i.getTime()-(new Date).getTime()>=6048e5&&(n.cwx.setStorageSync("showOldGuestCouponTime",""),t.getOldGuestActivity(1))}else t.getOldGuestActivity(1)})),this.getOldGuestActivity(2)},getGuestActivity:function(){wx.j("oDo"),this.data.offlineOldUser?this.onGetOldGuestActivity():this.onGetNewGuestActivity()},getOldGuestActivity:function(t){var e=this;return wx.j("Wwo"),n.Pservice.getOldGuestActivity({type:t}).then((function(o){if(wx.j("arx"),1===o.code)if(1===t){var i=o.data.giftPackageData||[];if(i.length>0){var a=[],s="去购票";e.data.isLogin?e.onUbtTrace("exposure","home_login_newerPop_show","首页-新人弹窗已登录曝光",""):(s="登录领取",e.onUbtTrace("exposure","home_notLogin_newerPop_show","首页-新人弹窗未登录曝光","")),n.cwx.getStorageSync("showOldGuestCouponTime")||n.cwx.setStorageSync("showOldGuestCouponTime",new Date),i.forEach((function(t){wx.j("Trb");var e={couponPrice:t.price,title:t.name,couponDesc:t.desc,unit:t.unit,state:t.state};a.push(e)})),e.setData({isShowOldUserCoupon:!0,oldUserCoupon:{rule:!0,title:"车站用户专享",couponList:a,buttonText:s}})}}else if(2===t){e.onUbtTrace("exposure","home_newerBanner_show","首页-新人活动banner曝光","");var r=o.data.bannerDesc||[];e.setData({isShowBgColor:!0,isShowOldUseBanner:!0,oldUseBannerDesc:r})}return o})).catch((function(o){return wx.j("2xj"),2===t&&e.setData({isShowOldUseBanner:!1,oldUseBannerDesc:[]}),o}))},onOldUserCoupon:function(){var t=this;wx.j("Z7a"),this.data.isLogin?this.onUbtTrace("click","home_login_newerPop_click","首页-新人弹窗已登录-去购票点击",""):(this.onUbtTrace("click","home_notlogin_newerPop_click","首页-新人弹窗未登录-登录领取新人礼点击",""),n.BusRouter.checkLogin(2).then((function(e){var o=e.isLogin;wx.j("hP7"),t.setData({isLogin:o}),o&&t.getOldGuestActivity(1).then((function(e){wx.j("eHJ"),console.log("getOldGuestActivity res",e),e.data.toast?t.showToast({message:e.data.toast,icon:"none"}):t.getOldGuestActivity(2)}))}))),this.closeOldUserCoupon()},closeOldUserCoupon:function(){wx.j("raT"),this.setData({isShowOldUserCoupon:!1})},showOldUserCoupon:function(){var t=this;wx.j("Ejt"),this.getOldGuestActivity(1).then((function(e){wx.j("kli"),e.data.toast&&t.showToast({message:e.data.toast,icon:"none"})}))},calculateTime:function(t){wx.j("FSp");var e=t,o=e%86400;return{interval:{h:Math.floor(o/3600)<10?"0".concat(Math.floor(o/3600)):Math.floor(o/3600),m:Math.floor(e/60%60)<10?"0".concat(Math.floor(e/60%60)):Math.floor(e/60%60),s:Math.floor(e%60)<10?"0".concat(Math.floor(e%60)):Math.floor(e%60)},seconds:e}},renderInterval:function(t){var e=this;wx.j("gQe");var o=t;h&&clearInterval(h),h=null;var i=this.calculateTime(o);i.seconds<1?(this.setData({axtCountDown:{}}),this.updateHomeOrder()):this.setData({axtCountDown:i.interval,seconds:i.seconds}),o&&(h=setInterval((function(){wx.j("2ey"),o-=1;var t=e.calculateTime(o);t.seconds<1&&(e.setData({axtCountDown:{}}),clearInterval(h),h=null,e.updateHomeOrder()),e.setData({axtCountDown:t.interval,seconds:t.seconds})}),1e3))},onLogout:function(){wx.j("ijQ"),n.cwx.user.logout?n.cwx.user.logout():n.cwx.user.auth="",this.setData({isLogin:!1})}});
},{isPage:true,isComponent:true,currentFile:'pages/bus/index/index.js'});require("pages/bus/index/index.js");$gwx13_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_15 || [];
function gz$gwx13_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'navbarData']])
Z([1,true])
Z([3,'cwxAuthFloat'])
Z([[10],[[7],[3,'scopeData']]])
Z([[2,'?:'],[[2,'&&'],[[2,'>='],[[7],[3,'expandPage']],[1,0]],[[2,'>='],[[7],[3,'expandIndex']],[1,0]]],[1,'onTouchExpand'],[1,'']])
Z([3,'list-container'])
Z([[7],[3,'isShowSwiper']])
Z(z[1])
Z(z[1])
Z([3,'banner'])
Z([1,0])
Z([1,1])
Z([1,500])
Z([1,false])
Z([1,3000])
Z(z[1])
Z([[7],[3,'hasBusNotice']])
Z([[8],'busNoticeData',[[7],[3,'busNoticeData']]])
Z([3,'busnotice'])
Z([[7],[3,'isShowExpireCoupon']])
Z([[7],[3,'expireCouponDate']])
Z([[7],[3,'isShowNewUseBanner']])
Z([[9],[[9],[[9],[[8],'isNewActivity',[1,true]],[[8],'bannerDesc',[[7],[3,'newUseBannerDesc']]]],[[8],'isShowBgColor',[[7],[3,'isShowBgColor']]]],[[8],'openNewUserCoupon',[1,'showNewUserCoupon']]])
Z([3,'newUserBanner'])
Z([[7],[3,'isShowOldUseBanner']])
Z([[9],[[9],[[9],[[8],'isNewActivity',[1,false]],[[8],'bannerDesc',[[7],[3,'oldUseBannerDesc']]]],[[8],'isShowBgColor',[[7],[3,'isShowBgColor']]]],[[8],'openNewUserCoupon',[1,'showOldUserCoupon']]])
Z(z[23])
Z([[7],[3,'showBusNoticeModal']])
Z(z[17])
Z([3,'busnoticemodal'])
Z([[7],[3,'inLoading']])
Z([3,'skeleton'])
Z([[7],[3,'loadFailed']])
Z([3,'onListScroll'])
Z([3,'reachPageBottom'])
Z([3,'reachPageTop'])
Z([3,'endTouchScroll'])
Z([3,'onTouchScroll'])
Z([a,[3,'bus-list '],[[2,'?:'],[[7],[3,'isShowSwiper']],[1,'bus-list-new'],[1,'']]])
Z([3,'true'])
Z([3,'100'])
Z([[7],[3,'scrollToView']])
Z([[7],[3,'scrollTo']])
Z([[7],[3,'scrollWithAnimation']])
Z(z[39])
Z(z[40])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showRecovery']],[[2,'==='],[[6],[[7],[3,'anotherDates']],[3,'length']],[1,0]]],[[2,'==='],[[6],[[7],[3,'recommendA']],[3,'length']],[1,0]]])
Z([[2,'||'],[[2,'==='],[[7],[3,'resultType']],[1,2]],[[2,'&&'],[[2,'==='],[[7],[3,'resultType']],[1,3]],[[2,'!'],[[6],[[7],[3,'extraInfo']],[3,'descUrl']]]]])
Z([[6],[[7],[3,'extraInfo']],[3,'descUrl']])
Z([[2,'>'],[[7],[3,'listLength']],[1,0]])
Z([3,'page'])
Z([3,'subList'])
Z([[7],[3,'list']])
Z([a,[3,'listpage-'],[[7],[3,'page']]])
Z([[2,'&&'],[[2,'>='],[[2,'-'],[[7],[3,'page']],[[7],[3,'currentPage']]],[[2,'-'],[1,1]]],[[2,'<='],[[2,'-'],[[7],[3,'page']],[[7],[3,'currentPage']]],[1,1]]])
Z([[7],[3,'subList']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'page',[[7],[3,'page']]]],[[8],'index',[[7],[3,'index']]]],[[8],'classConfig',[[7],[3,'classConfig']]]],[[8],'colorConfig',[[7],[3,'colorConfig']]]],[[8],'isLogin',[[7],[3,'isLogin']]]],[[8],'showExpand',[[2,'&&'],[[2,'=='],[[7],[3,'expandPage']],[[7],[3,'page']]],[[2,'=='],[[7],[3,'expandIndex']],[[7],[3,'index']]]]]],[[8],'expandXList',[[7],[3,'expandXList']]]],[[8],'selectedExpandTab',[[7],[3,'selectedExpandTab']]]],[[8],'selectedExpandItem',[[7],[3,'selectedExpandItem']]]],[[8],'isShowUnableList',[[7],[3,'isShowUnableList']]]],[[8],'busXAbVersion',[[7],[3,'busXAbVersion']]]])
Z([3,'buslistitem'])
Z([[2,'&&'],[[2,'>'],[[7],[3,'listLength']],[1,0]],[[7],[3,'isShowUnableList']]])
Z([[2,'>'],[[6],[[7],[3,'anotherDates']],[3,'length']],[1,0]])
Z([[6],[[7],[3,'recommendA']],[3,'length']])
Z([[7],[3,'recommendA']])
Z(z[57])
Z([3,'toRecommendLine'])
Z([3,'button-noborder plain'])
Z([[6],[[7],[3,'item']],[3,'from']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'price']])
Z([[6],[[7],[3,'item']],[3,'to']])
Z([3,'submit'])
Z(z[67])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'recommendA']],[3,'length']],[1,1]],[[2,'!=='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'recommendA']],[3,'length']],[1,1]]]])
Z([[2,'&&'],[[2,'||'],[[2,'>'],[[6],[[7],[3,'selectFromList']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'selectToList']],[3,'length']],[1,0]]],[[2,'==='],[[7],[3,'listLength']],[1,0]]])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z(z[37])
Z([a,z[38][1],z[38][2]])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[39])
Z([3,''])
Z(z[40])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'notes']],[[6],[[7],[3,'notes']],[3,'title']]],[[2,'>'],[[7],[3,'listLength']],[1,0]]])
Z([[7],[3,'message']])
Z(z[50])
Z(z[51])
Z(z[52])
Z([a,z[53][1],z[53][2]])
Z(z[54])
Z(z[55])
Z(z[56])
Z(z[57])
Z(z[58])
Z([[7],[3,'showSlogan']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showMask']]],[[2,'||'],[[2,'>'],[[6],[[7],[3,'fromStationList']],[3,'length']],[1,1]],[[2,'>'],[[6],[[7],[3,'toStationList']],[3,'length']],[1,1]]]])
Z([[9],[[9],[[9],[[9],[[9],[[8],'showFilter',[[2,'||'],[[2,'>'],[[6],[[7],[3,'fromStationList']],[3,'length']],[1,1]],[[2,'>'],[[6],[[7],[3,'toStationList']],[3,'length']],[1,1]]]],[[8],'hasFilter',[[2,'||'],[[2,'||'],[[2,'>'],[[6],[[7],[3,'selectFromList']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'selectToList']],[3,'length']],[1,0]]],[[2,'>'],[[6],[[7],[3,'selectTimeList']],[3,'length']],[1,0]]]]],[[8],'hasSort',[[2,'?:'],[[7],[3,'sortType']],[1,true],[1,false]]]],[[8],'isIPhoneX',[[7],[3,'isIPhoneX']]]],[[8],'classConfig',[[7],[3,'classConfig']]]],[[8],'colorConfig',[[7],[3,'colorConfig']]]])
Z([3,'filterbutton'])
Z([[7],[3,'showMask']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'isIPhoneX',[[7],[3,'isIPhoneX']]],[[8],'fromStationList',[[7],[3,'fromStationList']]]],[[8],'toStationList',[[7],[3,'toStationList']]]],[[8],'timePeroidListMap',[[7],[3,'timePeroidListMap']]]],[[8],'selectTimeList',[[7],[3,'selectTimeList']]]],[[8],'filterType',[[7],[3,'filterType']]]],[[8],'selectFromList',[[7],[3,'selectFromList']]]],[[8],'selectToList',[[7],[3,'selectToList']]]],[[8],'currentListMap',[[7],[3,'currentListMap']]]],[[8],'hiddenAnimation',[[7],[3,'hiddenAnimation']]]],[[8],'classConfig',[[7],[3,'classConfig']]]],[[8],'colorConfig',[[7],[3,'colorConfig']]]])
Z([3,'filtercomponent'])
Z([[7],[3,'showTagdesc']])
Z([[9],[[9],[[10],[[7],[3,'tagDescInfo']]],[[8],'classConfig',[[7],[3,'classConfig']]]],[[8],'colorConfig',[[7],[3,'colorConfig']]]])
Z([3,'flowcomponent'])
Z([[10],[[7],[3,'customModalData']]])
Z([3,'custommodal'])
Z([[7],[3,'showInsuranceModal']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'selectedExpandItem',[[7],[3,'selectedExpandItem']]],[[8],'selectedExpandIndex',[[7],[3,'selectedExpandIndex']]]],[[8],'page',[[7],[3,'page']]]],[[8],'index',[[7],[3,'index']]]],[[8],'insuranceText',[[7],[3,'insuranceText']]]],[[8],'hiddenInsuranceAnimation',[[7],[3,'hiddenInsuranceAnimation']]]])
Z([3,'insuranceModal'])
Z([[7],[3,'isShowNewUserCoupon']])
Z([[9],[[9],[[9],[[8],'coupon',[[7],[3,'newUserCoupon']]],[[8],'showPolicy',[1,'showPolicy']]],[[8],'onUseCoupon',[1,'onNewUserCoupon']]],[[8],'onHide',[1,'closeNewUserCoupon']]])
Z([3,'newUserCoupon'])
Z([[7],[3,'isShowOldUserCoupon']])
Z([[9],[[9],[[9],[[8],'coupon',[[7],[3,'oldUserCoupon']]],[[8],'showPolicy',[1,'showOldPolicy']]],[[8],'onUseCoupon',[1,'onOldUserCoupon']]],[[8],'onHide',[1,'closeOldUserCoupon']]])
Z(z[115])
Z(z[101])
Z([a,[3,'filter-button '],[[6],[[7],[3,'classConfig']],[3,'mainColor']]])
Z([[2,'?:'],[[7],[3,'isIPhoneX']],[1,'bottom:98rpx'],[1,'']])
Z([[7],[3,'showFilter']])
Z([3,'onShowFilter'])
Z(z[120][2])
Z(z[69])
Z([[7],[3,'hasFilter']])
Z([3,'onSortType'])
Z(z[120][2])
Z(z[69])
Z([[7],[3,'hasSort']])
Z(z[57])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'isShowExpendunable']],[[2,'!'],[[6],[[7],[3,'item']],[3,'isBookable']]]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'isBookable']],[[7],[3,'isShowUnableList']]])
Z([3,'checkBook'])
Z([a,[3,'button-noborder item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isBookable']],[1,''],[1,'disabled']],[3,' '],[[2,'?:'],[[7],[3,'mock']],[1,'mock'],[1,'']]])
Z(z[66])
Z([[7],[3,'item']])
Z(z[53][2])
Z([[7],[3,'mock']])
Z(z[69])
Z([3,'item-hover'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'buslist_item_'],[[7],[3,'page']]],[1,'_']],[[7],[3,'index']]])
Z([3,'buslistitembutton'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'page',[[7],[3,'page']]]],[[8],'index',[[7],[3,'index']]]],[[8],'classConfig',[[7],[3,'classConfig']]]],[[8],'colorConfig',[[7],[3,'colorConfig']]]],[[8],'showExpand',[[7],[3,'showExpand']]]],[[8],'mock',[[7],[3,'mock']]]],[[8],'expandXList',[[7],[3,'expandXList']]]],[[8],'selectedExpandTab',[[7],[3,'selectedExpandTab']]]],[[8],'selectedExpandItem',[[7],[3,'selectedExpandItem']]]],[[8],'busXAbVersion',[[7],[3,'busXAbVersion']]]])
Z([3,'buslistitemview'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'isShowExpendunable']],[[6],[[7],[3,'item']],[3,'isBookable']]])
Z(z[145])
Z([3,'item-view'])
Z([3,'flex-row '])
Z([3,'item-left'])
Z([[6],[[7],[3,'item']],[3,'isFloatTime']])
Z([[6],[[7],[3,'item']],[3,'startTime']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'shiftType']],[1,1]])
Z(z[139])
Z([[2,'!'],[[7],[3,'showExpand']]])
Z([[6],[[7],[3,'item']],[3,'reducePrice']])
Z(z[137])
Z(z[155])
Z([3,'price'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'cashBack']],[[6],[[7],[3,'item']],[3,'scenicCashBack']]])
Z([[2,'=='],[[2,'*'],[[6],[[7],[3,'item']],[3,'offsetActivityType']],[1,1]],[1,3]])
Z(z[137])
Z([3,'flex-row'])
Z(z[139])
Z([3,'icon-zhong'])
Z([[6],[[7],[3,'item']],[3,'isWayStation']])
Z(z[166])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showExpand']]],[[6],[[7],[3,'item']],[3,'discountTagList']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showExpand']]],[[2,'>'],[[6],[[7],[3,'item']],[3,'rewardFee']],[1,0]]])
Z(z[163])
Z([[6],[[7],[3,'item']],[3,'_tagName']])
Z(z[155])
Z([[6],[[7],[3,'item']],[3,'extraTag']])
Z(z[173])
Z([[6],[[7],[3,'item']],[3,'passStationDesc']])
Z(z[175])
Z([[7],[3,'showExpand']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'page',[[7],[3,'page']]]],[[8],'index',[[7],[3,'index']]]],[[8],'expandXList',[[7],[3,'expandXList']]]],[[8],'colorConfig',[[7],[3,'colorConfig']]]],[[8],'classConfig',[[7],[3,'classConfig']]]],[[8],'selectedExpandTab',[[7],[3,'selectedExpandTab']]]],[[8],'selectedExpandItem',[[7],[3,'selectedExpandItem']]]],[[8],'busXAbVersion',[[7],[3,'busXAbVersion']]]])
Z([3,'expand-xview'])
Z(z[104])
Z([3,'empty'])
Z([a,[3,'filter-view '],[[7],[3,'hiddenAnimation']]])
Z([3,'top-bar'])
Z([[2,'>'],[[6],[[7],[3,'fromStationList']],[3,'length']],[1,0]])
Z([3,'showFromCityFilter'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'filterType']],[1,'from']],[1,''],[1,'noshow']])
Z(z[69])
Z([[6],[[7],[3,'selectFromList']],[3,'length']])
Z([[2,'>'],[[6],[[7],[3,'toStationList']],[3,'length']],[1,0]])
Z([3,'showToCityFilter'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'filterType']],[1,'to']],[1,''],[1,'noshow']])
Z(z[69])
Z([[6],[[7],[3,'selectToList']],[3,'length']])
Z([3,'showTimeFilter'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'filterType']],[1,'time']],[1,''],[1,'noshow']])
Z(z[69])
Z([[6],[[7],[3,'selectTimeList']],[3,'length']])
Z(z[107])
Z(z[181])
Z([a,z[182][1],z[182][2]])
Z(z[183])
Z([[7],[3,'isWayStation']])
Z([[7],[3,'isShitBus']])
Z([3,'list'])
Z([[2,'=='],[[7],[3,'checkIndex']],[1,0]])
Z([[7],[3,'wayStationList']])
Z([[2,'!=='],[[7],[3,'index']],[1,0]])
Z(z[179])
Z([3,'onTouchExpand'])
Z([3,'expand-mask'])
Z([[2,'!='],[[7],[3,'busXAbVersion']],[1,'I']])
Z([3,'price x-price'])
Z(z[160])
Z(z[161])
Z(z[137])
Z(z[181])
Z([3,'expand-view'])
Z([[2,'||'],[[2,'==='],[[7],[3,'busXAbVersion']],[1,'E']],[[2,'==='],[[7],[3,'busXAbVersion']],[1,'F']]])
Z([3,'expand-content'])
Z([[7],[3,'expandXList']])
Z([3,'index'])
Z([3,'tapSwitchTab'])
Z([a,[3,'switchtab '],[[2,'?:'],[[2,'==='],[[7],[3,'selectedExpandTab']],[[7],[3,'index']]],[[6],[[7],[3,'classConfig']],[3,'mainColor']],[1,'gray-back']]])
Z(z[66])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'selectedExpandItem']],[3,'payShowPrice']],[1,0]],[[2,'==='],[[7],[3,'selectedExpandTab']],[[7],[3,'index']]]],[[2,'==='],[[7],[3,'busXAbVersion']],[1,'F']]])
Z([[6],[[7],[3,'item']],[3,'recommendTitle']])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'selectedExpandItem']],[3,'payShowPrice']],[1,0]],[[2,'==='],[[7],[3,'busXAbVersion']],[1,'E']]])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'busXAbVersion']],[1,'G']],[[2,'==='],[[7],[3,'busXAbVersion']],[1,'H']]],[[2,'==='],[[7],[3,'busXAbVersion']],[1,'I']]])
Z([3,'selectedExpandIndex'])
Z([3,'selectedExpandItem'])
Z(z[220])
Z(z[221])
Z([[2,'==='],[[7],[3,'busXAbVersion']],[1,'G']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'selectedExpandIndex',[[7],[3,'selectedExpandIndex']]],[[8],'selectedExpandItem',[[7],[3,'selectedExpandItem']]]],[[8],'busXAbVersion',[[7],[3,'busXAbVersion']]]],[[8],'page',[[7],[3,'page']]]],[[8],'index',[[7],[3,'index']]]],[[8],'item',[[7],[3,'item']]]])
Z([3,'xitemg'])
Z([[2,'==='],[[7],[3,'busXAbVersion']],[1,'H']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'selectedExpandIndex',[[7],[3,'selectedExpandIndex']]],[[8],'selectedExpandItem',[[7],[3,'selectedExpandItem']]]],[[8],'busXAbVersion',[[7],[3,'busXAbVersion']]]],[[8],'page',[[7],[3,'page']]]],[[8],'index',[[7],[3,'index']]]],[[8],'item',[[7],[3,'item']]]])
Z([3,'xitemh'])
Z([[2,'==='],[[7],[3,'busXAbVersion']],[1,'I']])
Z(z[237])
Z([3,'xitemi'])
Z(z[235])
Z([[2,'!=='],[[6],[[7],[3,'selectedExpandItem']],[3,'type']],[1,'fiveMin']])
Z([3,'expand-tag-content'])
Z([[2,'>'],[[6],[[7],[3,'selectedExpandItem']],[3,'payShowPrice']],[1,0]])
Z(z[227])
Z(z[238])
Z(z[243])
Z([3,'h-version'])
Z([[2,'==='],[[6],[[7],[3,'selectedExpandItem']],[3,'type']],[1,'insurance']])
Z([a,[3,'expand gVersion-expand hVersion-expand '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'selectedExpandItem']],[3,'type']],[1,'insurance']],[1,'insurance-color'],[1,'']]])
Z(z[245])
Z(z[244])
Z([[2,'&&'],[[6],[[7],[3,'selectedExpandItem']],[3,'extraMap']],[[6],[[6],[[7],[3,'selectedExpandItem']],[3,'extraMap']],[3,'tagH']]])
Z([[2,'&&'],[[6],[[7],[3,'selectedExpandItem']],[3,'extraMap']],[[6],[[6],[[7],[3,'selectedExpandItem']],[3,'extraMap']],[3,'tagDescH']]])
Z(z[227])
Z(z[241])
Z(z[243])
Z(z[249])
Z(z[250])
Z([a,z[251][1],z[251][2]])
Z(z[137])
Z([3,'onShowInsuranceModal'])
Z(z[244])
Z(z[66])
Z(z[53][2])
Z(z[250])
Z([[7],[3,'selectedExpandIndex']])
Z([3,'main-title'])
Z(z[268])
Z(z[245])
Z([[2,'&&'],[[6],[[7],[3,'selectedExpandItem']],[3,'extraMap']],[[6],[[6],[[7],[3,'selectedExpandItem']],[3,'extraMap']],[3,'tagI']]])
Z([[2,'&&'],[[6],[[7],[3,'selectedExpandItem']],[3,'extraMap']],[[6],[[6],[[7],[3,'selectedExpandItem']],[3,'extraMap']],[3,'tagDescI']]])
Z(z[227])
Z(z[112])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_15=true;
var x=['./pages/bus/list/list.wxml','../common/template/CustomModal.wxml','list.skeleton.wxml','../common/template/busNotice.wxml','../common/template/newUserCoupon.wxml'];d_[x[0]]={}
d_[x[0]]["filterbutton"]=function(e,s,r,gg){
var z=gz$gwx13_XC_15_1()
var b=x[0]+':filterbutton'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/list/list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',120,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,122,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'button',['bindtap',123,'class',1,'formType',2],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,126,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(xC,oD)
}
var cF=_mz(z,'button',['bindtap',127,'class',1,'formType',2],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,130,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
_(oB,cF)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["buslistitem"]=function(e,s,r,gg){
var z=gz$gwx13_XC_15_1()
var b=x[0]+':buslistitem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/list/list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,132,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,133,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'view',['catchtap',134,'class',1,'data-index',2,'data-item',3,'data-page',4,'disabled',5,'formType',6,'hoverClass',7,'id',8],[],e,s,gg)
var cF=_v()
_(fE,cF)
var hG=_oz(z,145,e,s,gg)
var oH=_gd(x[0],hG,e_,d_)
if(oH){
var cI=_1z(z,144,e,s,gg) || {}
var cur_globalf=gg.f
cF.wxXCkey=3
oH(cI,cI,cF,gg)
gg.f=cur_globalf
}
else _w(hG,x[0],393,22)
_(xC,fE)
}
var oD=_v()
_(r,oD)
if(_oz(z,146,e,s,gg)){oD.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["buslistitemview"]=function(e,s,r,gg){
var z=gz$gwx13_XC_15_1()
var b=x[0]+':buslistitemview'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/list/list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var xC=_n('view')
_rz(z,xC,'class',148,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',149,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',150,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,151,e,s,gg)){oJ.wxVkey=1
}
else if(_oz(z,152,e,s,gg)){oJ.wxVkey=2
}
else{oJ.wxVkey=3
var aL=_v()
_(oJ,aL)
if(_oz(z,153,e,s,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,154,e,s,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(cF,cI)
var hG=_v()
_(cF,hG)
if(_oz(z,155,e,s,gg)){hG.wxVkey=1
var tM=_v()
_(hG,tM)
if(_oz(z,156,e,s,gg)){tM.wxVkey=1
var eN=_v()
_(tM,eN)
if(_oz(z,157,e,s,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
}
tM.wxXCkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,158,e,s,gg)){oH.wxVkey=1
var bO=_n('view')
_rz(z,bO,'class',159,e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,160,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,161,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(bO,oR)
if(_oz(z,162,e,s,gg)){oR.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
oR.wxXCkey=1
_(oH,bO)
}
hG.wxXCkey=1
oH.wxXCkey=1
_(xC,cF)
var fS=_n('view')
_rz(z,fS,'class',163,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,164,e,s,gg)){cT.wxVkey=1
}
var cW=_n('view')
_rz(z,cW,'class',165,e,s,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,166,e,s,gg)){oX.wxVkey=1
}
var lY=_v()
_(cW,lY)
if(_oz(z,167,e,s,gg)){lY.wxVkey=1
}
oX.wxXCkey=1
lY.wxXCkey=1
_(fS,cW)
var hU=_v()
_(fS,hU)
if(_oz(z,168,e,s,gg)){hU.wxVkey=1
}
var oV=_v()
_(fS,oV)
if(_oz(z,169,e,s,gg)){oV.wxVkey=1
}
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
_(xC,fS)
var aZ=_n('view')
_rz(z,aZ,'class',170,e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,171,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,172,e,s,gg)){e2.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
_(xC,aZ)
var oD=_v()
_(xC,oD)
if(_oz(z,173,e,s,gg)){oD.wxVkey=1
var b3=_v()
_(oD,b3)
if(_oz(z,174,e,s,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,175,e,s,gg)){fE.wxVkey=1
var o4=_v()
_(fE,o4)
if(_oz(z,176,e,s,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,177,e,s,gg)){oB.wxVkey=1
var x5=_v()
_(oB,x5)
var o6=_oz(z,179,e,s,gg)
var f7=_gd(x[0],o6,e_,d_)
if(f7){
var c8=_1z(z,178,e,s,gg) || {}
var cur_globalf=gg.f
x5.wxXCkey=3
f7(c8,c8,x5,gg)
gg.f=cur_globalf
}
else _w(o6,x[0],564,22)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["filtercomponent"]=function(e,s,r,gg){
var z=gz$gwx13_XC_15_1()
var b=x[0]+':filtercomponent'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/list/list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',181,'class',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',183,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,184,e,s,gg)){oD.wxVkey=1
var cF=_mz(z,'button',['bindtap',185,'class',1,'formType',2],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,188,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
_(oD,cF)
}
var fE=_v()
_(xC,fE)
if(_oz(z,189,e,s,gg)){fE.wxVkey=1
var oH=_mz(z,'button',['bindtap',190,'class',1,'formType',2],[],e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,193,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
_(fE,oH)
}
var oJ=_mz(z,'button',['bindtap',194,'class',1,'formType',2],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,197,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
_(xC,oJ)
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["flowcomponent"]=function(e,s,r,gg){
var z=gz$gwx13_XC_15_1()
var b=x[0]+':flowcomponent'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/list/list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',199,'class',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',201,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,202,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,203,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
var cF=_n('view')
_rz(z,cF,'class',204,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,205,e,s,gg)){hG.wxVkey=1
var oH=_v()
_(hG,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_v()
_(aL,eN)
if(_oz(z,207,lK,oJ,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
return aL
}
oH.wxXCkey=2
_2z(z,206,cI,e,s,gg,oH,'item','index','')
}
else{hG.wxVkey=2
}
hG.wxXCkey=1
_(oB,cF)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["expand-xview"]=function(e,s,r,gg){
var z=gz$gwx13_XC_15_1()
var b=x[0]+':expand-xview'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/list/list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['hoverStopPropagation',-1,'catchtap',209,'class',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,211,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',212,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,213,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,214,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(oD,hG)
if(_oz(z,215,e,s,gg)){hG.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,oD)
}
xC.wxXCkey=1
_(r,oB)
var oH=_mz(z,'view',['hoverStopPropagation',-1,'catchtap',216,'class',1],[],e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,218,e,s,gg)){cI.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',219,e,s,gg)
var aL=_v()
_(oJ,aL)
var tM=function(bO,eN,oP,gg){
var oR=_mz(z,'view',['catchtap',222,'class',1,'data-index',2],[],bO,eN,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,225,bO,eN,gg)){fS.wxVkey=1
}
var cT=_v()
_(oR,cT)
if(_oz(z,226,bO,eN,gg)){cT.wxVkey=1
}
fS.wxXCkey=1
cT.wxXCkey=1
_(oP,oR)
return oP
}
aL.wxXCkey=2
_2z(z,220,tM,e,s,gg,aL,'item','index','')
var lK=_v()
_(oJ,lK)
if(_oz(z,227,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
_(cI,oJ)
}
else if(_oz(z,228,e,s,gg)){cI.wxVkey=2
var hU=_v()
_(cI,hU)
var oV=function(oX,cW,lY,gg){
var t1=_v()
_(lY,t1)
if(_oz(z,233,oX,cW,gg)){t1.wxVkey=1
var e2=_v()
_(t1,e2)
var b3=_oz(z,235,oX,cW,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,234,oX,cW,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],796,26)
}
else if(_oz(z,236,oX,cW,gg)){t1.wxVkey=2
var o6=_v()
_(t1,o6)
var f7=_oz(z,238,oX,cW,gg)
var c8=_gd(x[0],f7,e_,d_)
if(c8){
var h9=_1z(z,237,oX,cW,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[0],799,26)
}
else if(_oz(z,239,oX,cW,gg)){t1.wxVkey=3
var o0=_v()
_(t1,o0)
var cAB=_oz(z,241,oX,cW,gg)
var oBB=_gd(x[0],cAB,e_,d_)
if(oBB){
var lCB=_1z(z,240,oX,cW,gg) || {}
var cur_globalf=gg.f
o0.wxXCkey=3
oBB(lCB,lCB,o0,gg)
gg.f=cur_globalf
}
else _w(cAB,x[0],802,26)
}
t1.wxXCkey=1
return lY
}
hU.wxXCkey=2
_2z(z,231,oV,e,s,gg,hU,'selectedExpandItem','selectedExpandIndex','')
}
cI.wxXCkey=1
_(r,oH)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["xitemg"]=function(e,s,r,gg){
var z=gz$gwx13_XC_15_1()
var b=x[0]+':xitemg'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/list/list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,243,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',244,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,245,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,246,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["xitemh"]=function(e,s,r,gg){
var z=gz$gwx13_XC_15_1()
var b=x[0]+':xitemh'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/list/list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,248,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',249,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,250,e,s,gg)){oD.wxVkey=1
}
var fE=_n('view')
_rz(z,fE,'class',251,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,252,e,s,gg)){cF.wxVkey=1
}
var hG=_n('view')
_rz(z,hG,'class',253,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,254,e,s,gg)){oH.wxVkey=1
var oJ=_v()
_(oH,oJ)
if(_oz(z,255,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,256,e,s,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(fE,hG)
cF.wxXCkey=1
_(xC,fE)
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["xitemi"]=function(e,s,r,gg){
var z=gz$gwx13_XC_15_1()
var b=x[0]+':xitemi'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/list/list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,258,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',259,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,260,e,s,gg)){oD.wxVkey=1
}
var fE=_n('view')
_rz(z,fE,'class',261,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,262,e,s,gg)){cF.wxVkey=1
}
var hG=_mz(z,'view',['bindtap',263,'class',1,'data-index',2,'data-page',3,'data-type',4,'data-xindex',5],[],e,s,gg)
var cI=_mz(z,'view',['class',269,'data-index',1],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,271,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,272,e,s,gg)){lK.wxVkey=1
var aL=_v()
_(lK,aL)
if(_oz(z,273,e,s,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,274,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(fE,hG)
cF.wxXCkey=1
_(xC,fE)
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["insuranceModal"]=function(e,s,r,gg){
var z=gz$gwx13_XC_15_1()
var b=x[0]+':insuranceModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/bus/list/list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_15_1()
var cAP=e_[x[0]].i
_ai(cAP,x[1],e_,x[0],1,1)
_ai(cAP,x[2],e_,x[0],2,2)
_ai(cAP,x[3],e_,x[0],3,2)
_ai(cAP,x[4],e_,x[0],4,2)
var aDP=_n('nav-bar')
_rz(z,aDP,'navbarData',0,e,s,gg)
_(r,aDP)
var tEP=_n('perinfo-protect-float')
_rz(z,tEP,'forceExitMiniapp',1,e,s,gg)
_(r,tEP)
var eFP=_n('authorizationFloat')
_rz(z,eFP,'id',2,e,s,gg)
_(r,eFP)
var bGP=_n('wx-scope')
_rz(z,bGP,'wx:scope-data',3,e,s,gg)
var oHP=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var xIP=_v()
_(oHP,xIP)
if(_oz(z,6,e,s,gg)){xIP.wxVkey=1
var oPP=_mz(z,'swiper',['autoplay',7,'circular',1,'class',2,'current',3,'displayMultipleItems',4,'duration',5,'indicatorDots',6,'interval',7,'vertical',8],[],e,s,gg)
var lQP=_v()
_(oPP,lQP)
if(_oz(z,16,e,s,gg)){lQP.wxVkey=1
var bUP=_v()
_(lQP,bUP)
var oVP=_oz(z,18,e,s,gg)
var xWP=_gd(x[0],oVP,e_,d_)
if(xWP){
var oXP=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
bUP.wxXCkey=3
xWP(oXP,oXP,bUP,gg)
gg.f=cur_globalf
}
else _w(oVP,x[0],45,34)
}
var aRP=_v()
_(oPP,aRP)
if(_oz(z,19,e,s,gg)){aRP.wxVkey=1
var fYP=_n('expiration-coupon')
_rz(z,fYP,'expireCouponDate',20,e,s,gg)
_(aRP,fYP)
}
var tSP=_v()
_(oPP,tSP)
if(_oz(z,21,e,s,gg)){tSP.wxVkey=1
var cZP=_v()
_(tSP,cZP)
var h1P=_oz(z,23,e,s,gg)
var o2P=_gd(x[0],h1P,e_,d_)
if(o2P){
var c3P=_1z(z,22,e,s,gg) || {}
var cur_globalf=gg.f
cZP.wxXCkey=3
o2P(c3P,c3P,cZP,gg)
gg.f=cur_globalf
}
else _w(h1P,x[0],52,34)
}
var eTP=_v()
_(oPP,eTP)
if(_oz(z,24,e,s,gg)){eTP.wxVkey=1
var o4P=_v()
_(eTP,o4P)
var l5P=_oz(z,26,e,s,gg)
var a6P=_gd(x[0],l5P,e_,d_)
if(a6P){
var t7P=_1z(z,25,e,s,gg) || {}
var cur_globalf=gg.f
o4P.wxXCkey=3
a6P(t7P,t7P,o4P,gg)
gg.f=cur_globalf
}
else _w(l5P,x[0],56,34)
}
lQP.wxXCkey=1
aRP.wxXCkey=1
aRP.wxXCkey=3
tSP.wxXCkey=1
eTP.wxXCkey=1
_(xIP,oPP)
}
var oJP=_v()
_(oHP,oJP)
if(_oz(z,27,e,s,gg)){oJP.wxVkey=1
var e8P=_v()
_(oJP,e8P)
var b9P=_oz(z,29,e,s,gg)
var o0P=_gd(x[0],b9P,e_,d_)
if(o0P){
var xAQ=_1z(z,28,e,s,gg) || {}
var cur_globalf=gg.f
e8P.wxXCkey=3
o0P(xAQ,xAQ,e8P,gg)
gg.f=cur_globalf
}
else _w(b9P,x[0],64,14)
}
var fKP=_v()
_(oHP,fKP)
if(_oz(z,30,e,s,gg)){fKP.wxVkey=1
var oBQ=_v()
_(fKP,oBQ)
var fCQ=_oz(z,31,e,s,gg)
var cDQ=_gd(x[0],fCQ,e_,d_)
if(cDQ){
var hEQ={}
var cur_globalf=gg.f
oBQ.wxXCkey=3
cDQ(hEQ,hEQ,oBQ,gg)
gg.f=cur_globalf
}
else _w(fCQ,x[0],66,18)
}
else{fKP.wxVkey=2
var oFQ=_v()
_(fKP,oFQ)
if(_oz(z,32,e,s,gg)){oFQ.wxVkey=1
var cGQ=_mz(z,'scroll-view',['bindscroll',33,'bindscrolltolower',1,'bindscrolltoupper',2,'bindtouchend',3,'bindtouchstart',4,'class',5,'enableBackToTop',6,'lowerThreshold',7,'scrollIntoView',8,'scrollTop',9,'scrollWithAnimation',10,'scrollY',11,'upperThreshold',12],[],e,s,gg)
var oHQ=_v()
_(cGQ,oHQ)
if(_oz(z,46,e,s,gg)){oHQ.wxVkey=1
}
var lIQ=_v()
_(cGQ,lIQ)
if(_oz(z,47,e,s,gg)){lIQ.wxVkey=1
}
var aJQ=_v()
_(cGQ,aJQ)
if(_oz(z,48,e,s,gg)){aJQ.wxVkey=1
}
var tKQ=_v()
_(cGQ,tKQ)
if(_oz(z,49,e,s,gg)){tKQ.wxVkey=1
var xOQ=_v()
_(tKQ,xOQ)
var oPQ=function(cRQ,fQQ,hSQ,gg){
var cUQ=_n('view')
_rz(z,cUQ,'id',53,cRQ,fQQ,gg)
var oVQ=_v()
_(cUQ,oVQ)
if(_oz(z,54,cRQ,fQQ,gg)){oVQ.wxVkey=1
var lWQ=_v()
_(oVQ,lWQ)
var aXQ=function(eZQ,tYQ,b1Q,gg){
var x3Q=_v()
_(b1Q,x3Q)
var o4Q=_oz(z,57,eZQ,tYQ,gg)
var f5Q=_gd(x[0],o4Q,e_,d_)
if(f5Q){
var c6Q=_1z(z,56,eZQ,tYQ,gg) || {}
var cur_globalf=gg.f
x3Q.wxXCkey=3
f5Q(c6Q,c6Q,x3Q,gg)
gg.f=cur_globalf
}
else _w(o4Q,x[0],142,38)
return b1Q
}
lWQ.wxXCkey=2
_2z(z,55,aXQ,cRQ,fQQ,gg,lWQ,'item','index','')
}
else{oVQ.wxVkey=2
}
oVQ.wxXCkey=1
_(hSQ,cUQ)
return hSQ
}
xOQ.wxXCkey=2
_2z(z,52,oPQ,e,s,gg,xOQ,'subList','page','')
var oNQ=_v()
_(tKQ,oNQ)
if(_oz(z,58,e,s,gg)){oNQ.wxVkey=1
}
oNQ.wxXCkey=1
}
var eLQ=_v()
_(cGQ,eLQ)
if(_oz(z,59,e,s,gg)){eLQ.wxVkey=1
}
var bMQ=_v()
_(cGQ,bMQ)
if(_oz(z,60,e,s,gg)){bMQ.wxVkey=1
var h7Q=_v()
_(bMQ,h7Q)
var o8Q=function(o0Q,c9Q,lAR,gg){
var tCR=_mz(z,'view',['bindtap',63,'class',1,'data-from',2,'data-index',3,'data-price',4,'data-to',5,'formType',6],[],o0Q,c9Q,gg)
var eDR=_v()
_(tCR,eDR)
if(_oz(z,70,o0Q,c9Q,gg)){eDR.wxVkey=1
}
var bER=_v()
_(tCR,bER)
if(_oz(z,71,o0Q,c9Q,gg)){bER.wxVkey=1
}
eDR.wxXCkey=1
bER.wxXCkey=1
_(lAR,tCR)
return lAR
}
h7Q.wxXCkey=2
_2z(z,61,o8Q,e,s,gg,h7Q,'item','index','buslistitem')
}
oHQ.wxXCkey=1
lIQ.wxXCkey=1
aJQ.wxXCkey=1
tKQ.wxXCkey=1
eLQ.wxXCkey=1
bMQ.wxXCkey=1
_(oFQ,cGQ)
}
else if(_oz(z,72,e,s,gg)){oFQ.wxVkey=2
}
else{oFQ.wxVkey=3
var oFR=_mz(z,'scroll-view',['bindscroll',73,'bindscrolltolower',1,'bindscrolltoupper',2,'bindtouchend',3,'bindtouchstart',4,'class',5,'enableBackToTop',6,'lowerThreshold',7,'scrollIntoView',8,'scrollTop',9,'scrollWithAnimation',10,'scrollY',11,'style',12,'upperThreshold',13],[],e,s,gg)
var xGR=_v()
_(oFR,xGR)
if(_oz(z,87,e,s,gg)){xGR.wxVkey=1
}
var oHR=_v()
_(oFR,oHR)
if(_oz(z,88,e,s,gg)){oHR.wxVkey=1
}
var hKR=_v()
_(oFR,hKR)
var oLR=function(oNR,cMR,lOR,gg){
var tQR=_n('view')
_rz(z,tQR,'id',92,oNR,cMR,gg)
var eRR=_v()
_(tQR,eRR)
if(_oz(z,93,oNR,cMR,gg)){eRR.wxVkey=1
var bSR=_v()
_(eRR,bSR)
var oTR=function(oVR,xUR,fWR,gg){
var hYR=_v()
_(fWR,hYR)
var oZR=_oz(z,96,oVR,xUR,gg)
var c1R=_gd(x[0],oZR,e_,d_)
if(c1R){
var o2R=_1z(z,95,oVR,xUR,gg) || {}
var cur_globalf=gg.f
hYR.wxXCkey=3
c1R(o2R,o2R,hYR,gg)
gg.f=cur_globalf
}
else _w(oZR,x[0],279,34)
return fWR
}
bSR.wxXCkey=2
_2z(z,94,oTR,oNR,cMR,gg,bSR,'item','index','')
}
else{eRR.wxVkey=2
}
eRR.wxXCkey=1
_(lOR,tQR)
return lOR
}
hKR.wxXCkey=2
_2z(z,91,oLR,e,s,gg,hKR,'subList','page','')
var fIR=_v()
_(oFR,fIR)
if(_oz(z,97,e,s,gg)){fIR.wxVkey=1
}
var cJR=_v()
_(oFR,cJR)
if(_oz(z,98,e,s,gg)){cJR.wxVkey=1
}
xGR.wxXCkey=1
oHR.wxXCkey=1
fIR.wxXCkey=1
cJR.wxXCkey=1
_(oFQ,oFR)
}
oFQ.wxXCkey=1
}
var l3R=_n('coupon-float')
_(oHP,l3R)
var cLP=_v()
_(oHP,cLP)
if(_oz(z,99,e,s,gg)){cLP.wxVkey=1
var a4R=_v()
_(cLP,a4R)
var t5R=_oz(z,101,e,s,gg)
var e6R=_gd(x[0],t5R,e_,d_)
if(e6R){
var b7R=_1z(z,100,e,s,gg) || {}
var cur_globalf=gg.f
a4R.wxXCkey=3
e6R(b7R,b7R,a4R,gg)
gg.f=cur_globalf
}
else _w(t5R,x[0],311,10)
}
var hMP=_v()
_(oHP,hMP)
if(_oz(z,102,e,s,gg)){hMP.wxVkey=1
var o8R=_v()
_(hMP,o8R)
var x9R=_oz(z,104,e,s,gg)
var o0R=_gd(x[0],x9R,e_,d_)
if(o0R){
var fAS=_1z(z,103,e,s,gg) || {}
var cur_globalf=gg.f
o8R.wxXCkey=3
o0R(fAS,fAS,o8R,gg)
gg.f=cur_globalf
}
else _w(x9R,x[0],315,10)
}
var oNP=_v()
_(oHP,oNP)
if(_oz(z,105,e,s,gg)){oNP.wxVkey=1
var cBS=_v()
_(oNP,cBS)
var hCS=_oz(z,107,e,s,gg)
var oDS=_gd(x[0],hCS,e_,d_)
if(oDS){
var cES=_1z(z,106,e,s,gg) || {}
var cur_globalf=gg.f
cBS.wxXCkey=3
oDS(cES,cES,cBS,gg)
gg.f=cur_globalf
}
else _w(hCS,x[0],319,10)
}
var oFS=_v()
_(oHP,oFS)
var lGS=_oz(z,109,e,s,gg)
var aHS=_gd(x[0],lGS,e_,d_)
if(aHS){
var tIS=_1z(z,108,e,s,gg) || {}
var cur_globalf=gg.f
oFS.wxXCkey=3
aHS(tIS,tIS,oFS,gg)
gg.f=cur_globalf
}
else _w(lGS,x[0],322,18)
var cOP=_v()
_(oHP,cOP)
if(_oz(z,110,e,s,gg)){cOP.wxVkey=1
var eJS=_v()
_(cOP,eJS)
var bKS=_oz(z,112,e,s,gg)
var oLS=_gd(x[0],bKS,e_,d_)
if(oLS){
var xMS=_1z(z,111,e,s,gg) || {}
var cur_globalf=gg.f
eJS.wxXCkey=3
oLS(xMS,xMS,eJS,gg)
gg.f=cur_globalf
}
else _w(bKS,x[0],325,10)
}
xIP.wxXCkey=1
xIP.wxXCkey=3
oJP.wxXCkey=1
fKP.wxXCkey=1
cLP.wxXCkey=1
hMP.wxXCkey=1
oNP.wxXCkey=1
cOP.wxXCkey=1
_(bGP,oHP)
_(r,bGP)
var oBP=_v()
_(r,oBP)
if(_oz(z,113,e,s,gg)){oBP.wxVkey=1
var oNS=_v()
_(oBP,oNS)
var fOS=_oz(z,115,e,s,gg)
var cPS=_gd(x[0],fOS,e_,d_)
if(cPS){
var hQS=_1z(z,114,e,s,gg) || {}
var cur_globalf=gg.f
oNS.wxXCkey=3
cPS(hQS,hQS,oNS,gg)
gg.f=cur_globalf
}
else _w(fOS,x[0],331,18)
}
var lCP=_v()
_(r,lCP)
if(_oz(z,116,e,s,gg)){lCP.wxVkey=1
var oRS=_v()
_(lCP,oRS)
var cSS=_oz(z,118,e,s,gg)
var oTS=_gd(x[0],cSS,e_,d_)
if(oTS){
var lUS=_1z(z,117,e,s,gg) || {}
var cur_globalf=gg.f
oRS.wxXCkey=3
oTS(lUS,lUS,oRS,gg)
gg.f=cur_globalf
}
else _w(cSS,x[0],335,18)
}
oBP.wxXCkey=1
lCP.wxXCkey=1
cAP.pop()
cAP.pop()
cAP.pop()
cAP.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_15";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/list/list.wxml'] = [$gwx13_XC_15, './pages/bus/list/list.wxml'];else __wxAppCode__['pages/bus/list/list.wxml'] = $gwx13_XC_15( './pages/bus/list/list.wxml' );
	;__wxRoute = "pages/bus/list/list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/list/list.js";define("pages/bus/list/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/defineProperty"),i=require("../../../@babel/runtime/helpers/objectWithoutProperties"),o=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../index.js"),s=t(require("../common/template/CustomModal")),n=t(require("../common/extend")),r=require("../commons/utils/getBusTagName.js"),c=["data","message","near","recommend"],l=wx.getSystemInfoSync().screenHeight,u={pageId:"10320614136",customStyle:"custom",mockData:null,mockFiltered:[],mockList:[],pagedList:[],extraInfo:{},pageSize:20,listLength:0,_currentPage:0,_DAY1:["周日","周一","周二","周三","周四","周五","周六"],data:{inLoading:!0,timePeroid:["00:00-06:00","06:00-12:00","12:00-18:00","18:00-24:00"],scopeData:{},minDateNum:1*(new Date).format("yyyyMMdd"),maxDateNum:1*(new Date).addDays(60).format("yyyyMMdd"),curDateNum:0,date:"",message:"",list:[],recommendA:[],anotherDates:[],showDate:"",displayDate:"",notes:{},isPrev:!0,isNext:!0,loadMsg:"",modalContent:"",fromStationList:[],toStationList:[],showMask:!1,filterType:"from",selectFromList:[],selectToList:[],selectTimeList:[],pageEnd:!1,pageFrame:[],renderLottery:!1,busNoticeData:{},showBusNoticeModal:!1,hasBusNotice:!1,fromSchemeData:{isFromScheme:!1},newUserCoupon:{},expandPage:-1,expandIndex:-1,expandXList:[],selectedExpandTab:0,selectedExpandItem:void 0,isShowUnableList:!0,showInsuranceModal:!1,xModalInfo:{},insuranceText:""},onShareAppMessage:function(){var t=this.loadInfo.fromCity,e=this.loadInfo.toCity;return{title:t+"到"+e+"汽车票【携程汽车票】",desc:"携程为您提供"+t+"到"+e+"汽车票网上预订订票服务，汽车票余票查询，汽车票票价，预订长途汽车票。",path:"/pages/bus/list/list?fromCity="+t+"&toCity="+e}},hasPromised:!1,onLoad:function(t){var e=this;if("h5Scheme"===t.utmSource){var i=t.allianceid,n=t.sid;this.schemeToH5(i,n)}this.__defineGetter__("currentPage",(function(){return wx.j("QZX"),this._currentPage})),this.__defineSetter__("currentPage",(function(t){wx.j("vS9"),this.setData({pageEnd:!(t<this.pagedList.length-1)}),this._currentPage=t})),this.__defineGetter__("hasPromised",(function(){wx.j("hLo");var t=(a.cwx.getStorageSync("BUS:UserPromiseCheckVirus")||{}).date;return!!t&&!((new Date).getTime()-t>432e5)})),this.__defineSetter__("hasPromised",(function(t){wx.j("Uhb"),a.cwx.setStorageSync("BUS:UserPromiseCheckVirus",{date:""+(new Date).getTime()})})),new s.default(this),console.log(t),this.data.isPromotion&&this.ubtTrace(100880,{utmsource:this.data.utmSource||""}),this.loadInfo=o(o({},t),{},{fromCity:decodeURIComponent(t.fromCity),toCity:decodeURIComponent(t.toCity),fromStation:decodeURIComponent(t.fromStation),toStation:decodeURIComponent(t.toStation)}),this.getBusNoticeData(this.loadInfo.fromCity,this.loadInfo.toCity),this.getGuestActivity(),this.getCouponExpireNotice(),this.loadInfo.fromStation&&(this.selectFromList=[this.loadInfo.fromStation]),this.loadInfo.toStation&&(this.selectToList=[this.loadInfo.toStation]),this.setDateInfo(this.loadInfo.date),a.BusRouter.isLogin(!1).then((function(t){var i=t.isLogin;wx.j("8Ym"),e.setData({scopeData:{from_city:e.loadInfo.fromCity,to_city:e.loadInfo.toCity,service_type:13},isLogin:i,didTip:e.loadInfo.didTip||!1},(function(){})),e.reloadData().then((function(){}))})),console.log("cwx flag",a.cwx.flag)},setDateInfo:function(t){var e;wx.j("H28");var i="";if(t){var o=t.substring(0,10);i=t.substr(11,5).replace(/\-/g,":");var a=o.replace(/\-/g,"/");e=new Date(a);var s=new Date;e<s&&(e=s)}else e=new Date;var n=e.format("yyyy-MM-dd");this.data.date=n,this.setData({curDateNum:1*n.replace(/\-/g,""),date:n,time:i||"",showDate:e.format("MM-dd"),displayDate:this._DAY1[e.getDay()]}),this.options.date=n,this.loadInfo.date=n},getData:function(t){var e=this;wx.j("VAq");var i=this.data.utmSource,o={fromCity:t.fromCity,fromCityId:t.fromCityID,toCity:t.toCity,toCityId:t.toCityID,fromDate:t.date,utmsource:i,toStation:t.toStation?t.toStation:"",fromStationList:this.selectFromList||[],toStationList:this.selectToList||[],busListExtendParams:{busMixType:2},fromTimeList:this.selectTimeList.map((function(t){return wx.j("x3v"),e.data.timePeroid.indexOf(t)+1}))||[]};return a.Pservice.busListV2(o).then((function(t){wx.j("3Wc"),t.message&&e.onUbtTrace("exposure","list_noResult","列表页无结果","");var i=t.data.bus.data,o={return:i,message:t.message};if(i.busList&&i.busList!==[]){var s=i.busList||[],n=s.filter((function(t){return t.isBookable})),r=s.filter((function(t){return!t.isBookable}));if(r.length>0&&(e.setData({isShowUnableList:!1}),n.length>0?n[n.length-1].isShowExpendunable=!0:r[0].isShowExpendunable=!0,a.Utils.sendExposeTrace("list_unSubscribableButton_show",{comment:"列表页-点击不可预订班次按钮曝光"})),o.return.busList=n.concat(r),o.return.abList=n,o.return.unableList=r,n.length>0)return o;throw o}throw o}))},checkLineRecoverSubscribe:function(){var t=this;wx.j("Eub");var e=this.loadInfo;a.Pservice.lineRecoverSubscribeStatus({fromCity:e.fromCity,toCity:e.toCity,subscribe:2,pageSource:1,utmSource:this.data.utmSource||""}).then((function(e){wx.j("bhu"),t.setData({recoverSubscribeStatus:e.subscribeStatus,showRecovery:!0,templateId:e&&e.data&&e.data.templateId||[]}),t.onUbtTrace("show","list_followLineMessage_show","列表页-线路恢复通知订阅曝光","")})).catch((function(e){wx.j("hm1"),t.setData({recoverSubscribeStatus:0,showRecovery:!1})}))},processNoBusResult:function(t,e){var s=this;wx.j("J6Y");var n=!1,r=!1,l=function(t,e){var a=t.data,l=t.message,u=t.near,h=t.recommend,d=i(t,c);if(wx.j("dzw"),u&&(n=u),h&&(r=h),s.hideLoading(),a&&a.busList&&a.busList.length>0){var f=s._formatData(a);s.pageListData(f.busList),s.setData(o(o({},d),{},{message:l||"",loadFailed:!0}))}else s.setData(o(o({},d),{},{list:[],listLength:0,inLoading:!1,note:"",message:a.message||"",loadFailed:!0}));!e||d.anotherDates&&d.anotherDates.length>0||s.checkLineRecoverSubscribe()},u=e.return||e.data||{},h=u.extraInfo||void 0,d=u.resultType||0,f={data:u,message:e.message||"",extraInfo:h||{},resultType:d};if(null==h||h.needBookDates){var m=this.data.utmSource,p={fromCity:t.fromCity,fromCityId:t.fromCityID,toCity:t.toCity,toCityId:t.toCityID,fromDate:t.date,utmsource:m};this.requestNearDate(p).then((function(t){wx.j("3AN"),f.message||(f.message="此线路为隔日发车，\n游游建议您选择以下有班次的日期"),l(o(o({},f),{},{anotherDates:t,near:!0}),!0),t&&s.logUserTrace("其他日期推荐")})).catch((function(t){wx.j("zgi"),l(o(o({},f),{},{near:!0}),!0)}))}else n=!0;var g=a.cwx.ABTestingManager.valueForKeySync("210413_BUS_near")||"";null==h||h.hasPlanA?a.Pservice.getNoResultRecommend({fromCity:t.fromCity,fromCityId:t.fromCityID,toCity:t.toCity,toCityId:t.toCityID,date:t.date,abList:[{abVersion:"210413_BUS_near",abValue:g}]}).then((function(t){wx.j("5yK");var e=t.planA.planAList||[];e.length>0?(l(o(o({},f),{},{recommendA:e,recommend:!0})),s.logUserTrace("临近大巴推荐")):l(o(o({},f),{},{recommend:!0}))})).catch((function(t){wx.j("zjh"),l(o(o({},f),{},{recommend:!0}))})):r=!0,n&&r&&l(f)},reloadData:function(){var t=this;return wx.j("cYW"),this.scanId=a.Utils.uuid(),this.setData({isShowUnableList:!0}),this.getData(this.loadInfo).then((function(e){wx.j("3lC"),t.setData({loadFailed:!1}),t.setListView(o(o({},e.return),{},{message:e.message}),(function(){wx.j("ZZ3"),t.hideLoading()})),t.fromCityNames=e.return.fromCityNames||[]})).catch((function(e){wx.j("o5w"),t.processNoBusResult(t.loadInfo,e)}))},showNotes:function(t){wx.j("Hu4");var e=this.data.notes,i={richTextMessage:'<div style="text-align:left">'.concat(e.content,"</div>"),title:e.title,color:"#666666",buttons:[{buttonTitle:"知道了",buttonColor:"#ffffff",buttonTextColor:"#888888",action:function(){}}]};this.showCustomModal(i)},subscribe:function(){var t=this;wx.j("1hJ");var e=this.loadInfo;a.Pservice.lineRecoverSubscribe({fromCity:e.fromCity,toCity:e.toCity,subscribe:2,pageSource:1,utmSource:this.data.utmSource||""}).then((function(e){wx.j("qRE"),console.log(e),t.showToast({icon:"none",message:"订阅成功"}),t.checkLineRecoverSubscribe()})).catch((function(e){wx.j("Qfm"),t.showToast({icon:"none",message:"订阅失败"})}))},subscribeLineRecover:function(t){var e=this;wx.j("E4s");this.loadInfo;var i=this.data.templateId||[];i.length>0?a.CPage.subscribeTemplateMessage(i,(function(t){wx.j("Mub"),t?e.subscribe():e.showToast({icon:"none",message:"订阅失败"})})):this.subscribe(),this.onUbtTrace("click","list_followLineMessage_click","列表页-线路恢复通知订阅曝光","")},hiddenNotice:function(t){wx.j("kDX"),this.setData({isShowNotesDetail:!1})},requestNearDate:function(t){var e=this;return wx.j("XJw"),a.Pservice.checkBookDate({fromCity:t.fromCity,toCity:t.toCity,fromDate:t.fromDate}).then((function(t){var i;if(wx.j("QK4"),console.log(t),t.return.forEach((function(t){wx.j("uZU"),t.date=new Date(t.fromDate.replace(/\-/g,"/")).format("MM-dd"),t.price=t&&t.lowerPrice&&t.lowerPrice.length>0?"".concat(1*(t.lowerPrice-0)):"";var o=new Date(t.fromDate).getDaySymbol();o||(o=e._DAY1[new Date(t.fromDate).getDay()]),t.day=o,"无票"!==t.cnt&&t.canBook&&(i=!0)})),i)return t.return;throw t}))},toSaveImage:function(t){wx.j("Zrw");var e=t.currentTarget.dataset.url;console.log(e),this.onSaveImg(t)},toExtrapage:function(t){wx.j("nmB");var e=t.currentTarget.dataset.url;a.BusRouter.navigateTo(e)},onSwitchDate:function(t){wx.j("R7Z");var e=t.currentTarget.dataset,i=e.date,o=e.price;a.Utils.sendClickTrace("list_noRuseltModule_click",{comment:"列表页-搜索结果模块点击",recommentType:"其他日期推荐",scanId:this.scanId,lines:{realFromDate:i,realFromStation:this.loadInfo.fromStation||this.loadInfo.fromCity,realToStation:this.loadInfo.toStation||this.loadInfo.toCity,price:o}},"wjgtj"),this.setDateInfo(i);this.showLoading(),this.reloadData()},_formatData:function(t){var e=arguments.length>1&&void 0!==arguments[1]&&arguments[1];wx.j("nYd");var i=t&&t.busList||[],a=!1,s=this.loadInfo||{},n=s.reductPrice;return i.forEach((function(t){if(wx.j("rY1"),t._show=!0,"pointBus"==t.businessType&&t.extraJsonData){JSON.parse(t.extraJsonData).showDiscount&&(t.offsetActivityType=3)}else{var e=+(t.reductPriceInfo&&t.reductPriceInfo.reductPriceType||"0");t.offsetActivityType=e}if(n&&(t.reductPrice=n),t._tagName=(0,r.getBusTagName)(t),"pointBus"==t.businessType&&(a=!0),t.toStationList&&t.toStationList.length){var i=t.toStationList.length;t._toStationName=t.toStationList[i-1].stationAddress}else t._toStationName=t.toStationShow||t.toStation;try{var o=JSON.parse(t.tempFields.extraJsonData);t.isFloatTime="3"==o.fromTimeType,t.passStationDesc=o.pathStation||"";var s=o.tag.map((function(t){return wx.j("CRu"),t.tagName})).join(" ");t.extraTag=s}catch(t){console.log(t)}})),t.busList=i,this.mockData=t,o(o({},t),{},{needPv:a&&e})},setTitle:function(){wx.j("ScY"),this.loadInfo.fromCity&&this.setNavigationBarTitle({title:this.loadInfo.fromCity+" - "+this.loadInfo.toCity})},onReady:function(){this.setTitle()},onShow:function(){this.setTitle(),this.setData({renderLottery:!0})},onHide:function(){this.setData({renderLottery:!1})},dateAction:function(){var t=this;wx.j("kDz"),this.onUbtTrace("click","list_calendar_button","列表页顶部日历","");var e=new Date(this.data.date.replace(/\-/g,"/")).format("yyyy-M-d");a.cwx.component.calendar({chooseDate:e,beginDate:(new Date).format("yyyy-M-d"),endDate:(new Date).addDays(60).format("yyyy-M-d"),title:"选择出发日期",bu:"bus",info:{}},(function(e){wx.j("BIt");var i=new Date(e.replace(/\-/g,"/"));t.setDateInfo(i.format("yyyy-MM-dd")),t.showLoading(),t.reloadData()}))},changeDay:function(t){wx.j("zDd");var e=1*t.currentTarget.dataset.day;if(-1==e&&this.onUbtTrace("click","list_dayBefore_button","列表页顶部切换日期（前一天）",""),1==e&&this.onUbtTrace("click","list_dayAfter_button","列表页顶部切换日期（后一天）",""),!(-1==e&&this.data.curDateNum<=this.data.minDateNum||1==e&&this.data.curDateNum>=this.data.maxDateNum)){var i=new Date(this.data.date.replace(/\-/g,"/")).addDays(e).format("yyyy-MM-dd");this.setDateInfo(i);this.showLoading(),this.reloadData()}},setListView:function(t,e){var i=this,o=arguments.length>2&&void 0!==arguments[2]&&arguments[2];wx.j("jE5");var a=this._formatData(t,o),s=a.busList;a.needPv&&this.ubtSendPV({pageId:"10650009857"});var n=(a.fromStationInfoList||[]).map((function(t){return t.name}));this.setData({fromStationList:n,toStationList:a.toStationList||[],message:t.message||"",extraInfo:a.extraInfo||{}},(function(){wx.j("Pa6"),i.pageListData(s),e&&e()}))},checkBook:function(t){var e=this;wx.j("GWQ");var i=t.currentTarget.dataset,o=i.index,a=i.page;if(void 0!==o&&void 0!==a){var s=10*a+o;this.onUbtTrace("click","list_station_".concat(s),"列表页班次","");var n=this.pagedList[a][o];if(n.isBookable&&!this.inLoading&&n){this.inLoading=!0;n.tempFields.stationNoBusinessDesc?function(){wx.j("1xz");var t=n.tempFields.stationNoBusinessDesc.split("|"),i="";t.forEach((function(t){wx.j("ALX"),i+='<p style="text-align:left">'.concat(t,"</p>")}));var o={richTextMessage:"<div>".concat(i,"</div>"),title:"温馨提示",color:"#666666",buttons:[{buttonTitle:"选择其他",buttonColor:"#ffffff",buttonTextColor:"#888888",action:function(){wx.j("Pk0"),e.inLoading=!1}},{buttonTitle:"依然选择",buttonColor:"#FF9A14",buttonTextColor:"#ffffff",action:function(){var t;wx.j("KUf"),t=1==n.shiftType&&n.endTime||n.fromTime;var i=e.data.date.replace(/\-/g,"/")+" "+t,o=new Date(i),a=new Date;if(o.getTime()-a.getTime()<18e5){var s={richTextMessage:'<div style="text-align:left">您选择的车票距开车时间很近了，请确保有足够的时间抵达车站，以免耽误您的旅行</div>',title:"温馨提示",color:"#666666",buttons:[{buttonTitle:"选择其他",buttonColor:"#ffffff",buttonTextColor:"#888888",action:function(){}},{buttonTitle:"依然选择",buttonColor:"#FF9A14",buttonTextColor:"#ffffff",action:function(){wx.j("CrP"),e.doBooking(n)}}]};setTimeout((function(){wx.j("6x9"),e.showCustomModal(s)}),200)}else n&&e.doBooking(n)}}]};setTimeout((function(){wx.j("0Fx"),e.showCustomModal(o)}),200)}():this.doBooking(n),this.lastActionItem={page:a,index:o,item:n}}}},toRecommendLine:function(t){wx.j("lwV");var e=t.currentTarget.dataset,i=e.from,o=e.to,s=e.fromCityId,n=e.toCityId,r=e.price;a.Utils.sendClickTrace("list_noRuseltModule_click",{comment:"列表页-搜索结果模块点击",recommentType:"临近大巴推荐",scanId:this.scanId,lines:{realFromDate:this.loadInfo.date,realFromStation:i,realToStation:o,price:r}},"wjgtj");var c=this.data.utmSource;c&&c.indexOf("_xcx_blurline")<0&&(c+="_xcx_blurline");var l={fromCity:i,fromCityID:s,toCity:o,toCityID:n,date:this.loadInfo.date,utmsource:c,offlineOldUser:this.loadInfo.offlineOldUser};a.BusRouter.navigateTo("list",l)},showTagdesc:function(t){wx.j("LFm");var e=t.currentTarget.dataset,i=e.index,o=e.page;if(void 0!==i&&void 0!==o){var a=this.pagedList[o][i];if(a)if(1==a.shiftType||a.isWayStation){var s=[];if(s.push({name:a.fromStation,isWay:!0,type:"上车站"}),a.endStation){var n=a.endStation===a.toStation;s.push({name:a.toStation,isWay:!0,lastWay:!0,type:"下车站"}),n||s.push({name:a.endStation,isWay:n,lastWay:!1,type:"终点站"})}var r={isWayStation:a.isWayStation&&(a.startStation||a.endStation),wayStationList:s,isShitBus:1==a.shiftType&&(a.shiftTypeDesc||"").length>0,shiftDesc:a.shiftTypeDesc||"流水班"};r.checkIndex=r.isWayStation?0:1,this.setData({showTagdesc:!0,tagDescInfo:r})}else this.checkBook(t)}},onCancelTagDesc:function(t){wx.j("f0x"),this.setData({showTagdesc:!1})},changeTagIndex:function(t){wx.j("Pl4");var e=t.currentTarget.dataset.index;this.setData({"tagDescInfo.checkIndex":e})},inLoading:!1,doBooking:function(t){var e=this;wx.j("0zN");var i=this.data.utmSource;if(t.isBookable){var o=this.data.date;if("airBus"==t.businessType){var s={lineNo:t.busNumber,from:t.fromCity,to:t.toCity,startSite:t.fromStation,endSite:t.toStation,beginTime:t.fromTime,endTime:t.endTime,date:o,utmSource:i};return a.BusRouter.navigateTo("airbusbook",s,2),void(this.inLoading=!1)}if("pointBus"==t.businessType){s={deviceFrom:"WeChat",date:o,fromCity:t.fromCity,toCity:t.toCity,fromStation:t.fromStation,toStation:t.toStation,symbol:t.busNumber,fromDate:t.fromDate,fromTime:t.fromTime,isPointBus:1,utmsource:i||"",busType:t.busType||""};var n="uat"===a.__global.env?"https://m.uat.qa.nt.ctripcorp.com":"https://m.ctrip.com",r="".concat(n,"/webapp/tourbus/yueche/book?")+a.URLUtil.serializeParams(s);return a.BusRouter.navigateTo(r,{},!0),void(this.inLoading=!1)}s={fromCity:t.fromCity,toCity:t.toCity,fromStation:t.fromStation,toStation:t.toStation,fromTime:t.fromTime,busNumber:t.busNumber,date:o,fromDate:o,isNeedBusInfo:!0,fullPrice:t.ticketUnitOriginalPrice,activityType:t.offsetActivityType,utmSource:i,symbol:t.symbol,isShowX:t.tempFields&&t.tempFields.isShowX||!1,abTest:[{name:"160818_crm_nwpkg",version:"B"}],scanId:this.scanId,offlineOldUser:this.loadInfo.offlineOldUser};if(2!=t.showTicketStyle){var c={fromCity:t.fromCity,toCity:t.toCity,fromStation:t.fromStation,toStation:t.toStation,busNumber:t.busNumber,fromDate:this.data.date,fromTime:t.fromTime,utmSource:i,symbol:t.symbol};this.showLoading("检查有无票");var l=function(){wx.j("su1"),a.Pservice.checkBook(c).then((function(t){wx.j("XIn"),e.toBook(s)})).catch((function(t){wx.j("2ZM"),e.inLoading=!1,e.hideLoading(),a.cwx.showModal({title:"提示",content:t.message||"您选择的车次已无票，请重新选择车次",showCancel:!1})}))};this.hasPromised?l():(a.Pservice.confirmPromise({fromStationName:c.fromStation}).then((function(t){if(wx.j("XtP"),e.hideLoading(),t.data&&t.data.title){var i={richTextMessage:'<div style="text-align:left">'.concat(t.data.content,"</div>"),title:t.data.title,color:"#666666",buttons:[{buttonTitle:"取消",buttonColor:"#ffffff",buttonTextColor:"#888888",action:function(){wx.j("VSx"),e.inLoading=!1}},{buttonTitle:"确认",buttonColor:"#FF9A14",buttonTextColor:"#ffffff",action:function(){wx.j("qVw"),e.hasPromised=!0,a.Pservice.submitConfirmPromise({vid:a.__global.vid||""}).catch((function(t){})),l()}}]};setTimeout((function(){wx.j("8Jd"),e.showCustomModal(i)}),0)}else l();console.log(t)})).catch((function(t){wx.j("JNt"),l()})),this.logListClick(t))}else this.toBook(s)}else this.inLoading=!1},toBook:function(t){wx.j("PfM"),this.showLoading("正在加载...");var e=a.cwx.ABTestingManager.valueForKeySync("220117_BUS_XCXX1")||"";this.busXAbVersion=e,this.setData({busXAbVersion:this.busXAbVersion}),"B"===e?(a.BusRouter.navigateTo("x",o({},t),2,4),this.inLoading=!1):"E"===e||"F"===e||"G"===e||"H"===e||"I"===e?this.getXlist(t):(a.BusRouter.navigateTo("book",o({},t),2,4),this.inLoading=!1)},getXlist:function(t){var e=this;wx.j("IE0");var i={fromCity:t.fromCity,toCity:t.toCity,fromStation:t.fromStation,toStation:t.toStation,busNumber:t.busNumber,fromDate:t.date,fromTime:t.fromTime,symbol:t.symbol,utmSource:t.utmSource,fullPrice:t.fullPrice,bookable:t.bookable||1,abList:[{abVersion:"200917_DSJT_tpsxf",abValue:"B"}]};a.BusDetail.getXList(i).then((function(i){wx.j("p5W"),i.xList&&i.xList.length>0&&i.xList[0].payPrice>0?e.expandItem(o(o({},e.lastActionItem||{}),{},{expandXList:i.xList})):a.BusRouter.navigateTo("book",o({},t),2,4),e.inLoading=!1,e.hideLoading()})).catch((function(i){wx.j("7ra"),e.inLoading=!1,e.hideLoading(),console.log("no xlist"),a.BusRouter.navigateTo("book",o({},t),2,4)}))},expandItem:function(t){wx.j("xPp");var e=t.expandXList[0];if("G"===this.busXAbVersion||"H"===this.busXAbVersion||"I"===this.busXAbVersion)for(var i=0;i<t.expandXList.length;i++){var s=t.expandXList[i];"fiveMin"!==s.type&&a.Utils.sendExposeTrace("xcx_x_channel_show",{comment:"列表页x通道曝光上报",abVersion:this.busXAbVersion,channelName:s.channelName||""})}else a.Utils.sendExposeTrace("xcx_x_channel_show",{comment:"列表页x通道曝光上报",abVersion:this.busXAbVersion,channelName:e.channelName||""});var n="".concat(e.channelName||"","_reserve_show"),r="".concat(e.hallwayTitle,"通道曝光");this.onUbtTrace("show",n,r,this.busXAbVersion),console.log("selectedExpandItem----",e),this.setData({expandPage:t.page,expandIndex:t.index,expandXList:t.expandXList.map((function(t,e){return wx.j("civ"),o(o({},t),{},{xPosition:"list"})})),scrollToView:"buslist_item_".concat(t.page,"_").concat(t.index),scrollWithAnimation:!0,selectedExpandTab:0,selectedExpandItem:e})},tapSwitchTab:function(t){wx.j("YxU");var e=t.currentTarget.dataset.index;console.log("tapSwitchTab",e);var i=this.data.expandXList[e];a.Utils.sendExposeTrace("xcx_x_channel_show",{comment:"列表页x通道曝光上报",abVersion:this.busXAbVersion,channelName:i.channelName||""});var o="".concat(i.channelName||"","_reserve_show"),s="".concat(i.hallwayTitle,"通道曝光");this.onUbtTrace("show",o,s,this.busXAbVersion),this.setData({selectedExpandTab:e,selectedExpandItem:i})},onBook:function(t){var e=this;wx.j("RxT");var i=t.currentTarget.dataset,s=i.xindex,n=i.index,r=i.page;if("insuranceModal"===i.type&&(s=this.data.xModalInfo.xindex,n=this.data.xModalInfo.index,r=this.data.xModalInfo.page,this.setData({showInsuranceModal:!1})),void 0!==n&&void 0!==r){var c=this.pagedList[r][n],l=this.data.expandXList[s],u=this.data.date,h={fromCity:c.fromCity,toCity:c.toCity,fromStation:c.fromStation,toStation:c.toStation,busNumber:c.busNumber,fromDate:u,fromTime:c.fromTime,symbol:c.symbol,utmSource:this.data.utmSource,fullPrice:c.fullPrice,bookable:c.bookable||1,abList:[{abVersion:"200917_DSJT_tpsxf",abValue:"B"}]};l&&l.channelName&&(a.Utils.sendClickTrace("xcx_x_reserve_button_click",{comment:"列表页x预定按钮点击上报",abVersion:this.busXAbVersion,channelName:l.channelName||""}),this.onUbtTrace("click","".concat(l.channelName||"","_reserve_button_click"),"".concat(l.hallwayTitle,"通道预定按钮点击"))),this.data.expandXList&&this.data.expandXList.length>0&&this.data.expandXList.forEach((function(t){wx.j("Znn"),t.open=!1})),a.BusDetail.getBusDetail(h).then((function(t){wx.j("MaR");var i=o(o({},t),{},{xList:e.data.expandXList,hasX:!0});l&&l.channelName&&(l.open=!0,i.selectX=l);var s=JSON.stringify(i),n=a.BusShared.genKey("detail");a.BusShared.save(n,encodeURIComponent(s)),a.BusRouter.navigateTo("book",o({bookData:n},h),2,4),e.onTouchExpand()})).catch((function(t){wx.j("Aos"),e.onTouchExpand(),a.BusRouter.navigateTo("book",o({},h),2,4)}))}},mapListData:function(t){return wx.j("LQV"),(t=t||[]).map((function(t){var e;wx.j("X9m");var i=t.ticketUnitOriginalPrice||t.ticketUnitSalePrice,o=t.ticketUnitReducedPrice,a=t.discountTagList&&t.discountTagList.length?t.discountTagList[0]:"";return{isBookable:t.isBookable,isFloatTime:t.isFloatTime,businessType:t.businessType,startTime:t.startTime,endTime:t.endTime,_tagName:t._tagName,rewardFee:t.isPresale?0:(null===(e=t.tempFields)||void 0===e?void 0:e.rewardFee)||0,cashBack:t.cashBack,serviceFee:t.serviceFee,isWayStation:t.isWayStation,scenicCashBack:t.scenicCashBack,offsetActivityType:t.offsetActivityType,ticketUnitSalePrice:t.ticketUnitSalePrice,ticketUnitOriginalPrice:t.ticketUnitOriginalPrice,fromStation:t.fromStation,ticketStockStyle:t.ticketStockStyle,ticketStock:t.ticketStock,toStation:t.toStationShow||t.toStation,busType:t.busType,costTime:t.costTime,passStationDesc:t.passStationDesc,breakLine:t.breakLine,extraTag:t.extraTag,fromTime:t.fromTime,reductPrice:t.reductPrice,isShowExpendunable:t.isShowExpendunable||!1,showPrice:i,reducePrice:o,discountTagList:a}}))},pageListData:function(t){wx.j("hFB"),this.mockList=t;this.pagedList=function(t,e){wx.j("9el");for(var i=t.length,o=[],a=0;a<i;a+=e)o.push(t.slice(a,a+e));return o}(t,this.pageSize),this.currentPage=0,this.inPageUpdate=!1,this.setData({currentPage:this.currentPage,listLength:t.length,allListLength:this.mockData.busList.length,list:[this.mapListData(this.pagedList[this.currentPage])],selectFromList:this.selectFromList.slice(),selectToList:this.selectToList.slice(),needScroll:!0,scrollTo:0,inLoading:!1}),this.logListDataExpose(t)},logListClick:function(t){wx.j("Xh4");var e=this.loadInfo,i={pageId:this.pageId,utmSource:this.data.utmSource||"",type:a.BusConfig.traceType||"ctripwxxcx",fromDate:e.date||"",scanId:this.scanId||"",typeSnd:"list_hasRuseltModule_click",comment:"列表页-班次点击"},o=(t.tempFields&&t.tempFields.runMinutes||0)/60;i.lines=[{fromTime:t.fromTime,min_take_time:o,bus_type:t.busLineTypeInfo&&t.busLineTypeInfo.busType||t.busType||"",price:t.ticketUnitSalePrice,discount:(t.discountTagList||[]).join(","),payPrice:t.ticketUnitSalePrice,realFromCity:t.fromCity,realToCity:t.toCity,realFromStation:t.fromStation,realToStation:t.toStation,productLine:"bus"==t.businessType?1:3}],console.log(i),console.log(i),console.log(i),console.log("  console.log(traceInfo);",i.lines),this.ubtTrace("155489",i)},logListDataExpose:function(t){wx.j("SV7");var e=this.loadInfo;if(t.length>0){var i={pageId:this.pageId,utmSource:this.data.utmSource||"",type:a.BusConfig.traceType||"ctripwxxcx",userFromCity:e.fromCity||"",userToCity:e.toCity||"",fromDate:e.date||"",scanId:this.scanId||"",isHasResult:1,typeSnd:"list_hasRuseltModule_show",comment:"列表页-班次曝光"};i.lines=t.map((function(t){wx.j("MCp");var e=(t.tempFields&&t.tempFields.runMinutes||0)/60;return{fromTime:t.fromTime,min_take_time:e,bus_type:t.busLineTypeInfo&&t.busLineTypeInfo.busType||t.busType||"",price:t.ticketUnitSalePrice,discount:(t.discountTagList||[]).join(","),payPrice:t.ticketUnitSalePrice,realFromCity:t.fromCity,realToCity:t.toCity,realFromStation:t.fromStation,realToStation:t.toStation,productLine:"bus"==t.businessType?1:3}})),this.ubtTrace("138763",i)}},inPageUpdate:!1,inPageLoading:!1,reachPageTop:function(){wx.j("ArI"),!this.inPageUpdate&&this.data.isShowUnableList&&this.currentPage},onTouchScroll:function(t){wx.j("RMS"),this.onScroll=!0},endTouchScroll:function(t){wx.j("02m"),this.onScroll=!1},onTouchExpand:function(t){wx.j("qk9"),t&&(t.stopPropagation&&t.stopPropagation(),t.preventDefault&&t.preventDefault()),this.setData({expandIndex:-1,expandPage:-1,expandXList:[],selectedExpandTab:0})},clearXData:function(){wx.j("03W"),this.onScroll&&this.data.expandIndex>=0&&this.data.expandPage>=0&&this.onTouchExpand()},onListScroll:function(t){var e=this;if(wx.j("nwv"),!this.inPageLoading){var i=t.detail.scrollTop,o=this.data.pageFrame[this.currentPage];if(this.currentPage>0){var a=this.data.pageFrame[this.currentPage-1];a&&i+l-a.lastBottom<-200&&(this.inPageUpdate=!0,this.currentPage-=1,this.setData({currentPage:this.currentPage},(function(){wx.j("sSN"),e.inPageUpdate=!1})))}o&&i-o.lastBottom>200&&(this.inPageUpdate=!0,this.currentPage+=1,this.setData({currentPage:this.currentPage},(function(){wx.j("8V4"),e.inPageUpdate=!1}))),this.clearXData()}},reachPageBottom:function(){var t=this;if(wx.j("gva"),!this.data.isShowUnableList){var i=this.flatMap(this.data.list).every((function(t){return t.isBookable}));if(this.setData({isCanLoading:i}),!i)return}if(!this.inPageLoading)if(this.inPageLoading=!0,this.inPageUpdate=!0,this.currentPage<this.pagedList.length-1){var o=this,a=this.currentPage;wx.createSelectorQuery().select("#listpage-"+this.currentPage).boundingClientRect((function(t){wx.j("0sl");var i=t?t.height:0;if(a>0){var s=o.data.pageFrame[a-1]||{lastBottom:i};t.lastBottom=s.lastBottom+i}else t.lastBottom=i;o.setData(e({},"pageFrame[".concat(a,"]"),t))})).exec(),this.currentPage=this.currentPage+1;var s=this.mapListData(this.pagedList[this.currentPage]),n={};n["list[".concat(this.currentPage,"]")]=s,n.currentPage=this.currentPage,console.log(n),this.setData(n,(function(){wx.j("6HW"),t.inPageLoading=!1,t.inPageUpdate=!1}))}else this.setData({pageEnd:!0},(function(){wx.j("LBl"),t.inPageLoading=!1,t.inPageUpdate=!1}))},inFilter:!1,mapSelectList:function(t,e){return wx.j("lfN"),t.map((function(t){return wx.j("vjK"),{name:t,selected:e.indexOf(t)>=0}}))},sortList:function(t,e){return wx.j("UJz"),new Promise((function(i,o){wx.j("IlB");var a=t.slice();"time"==e&&(a=a.sort((function(t,e){if(wx.j("jhr"),t.isBookable&&e.isBookable){var i=t.tempFields&&t.tempFields.runMinutes||1e7,o=e.tempFields&&e.tempFields.runMinutes||1e7;return i<o?-1:i==o?0:1}return t.isBookable?-1:e.isBookable?1:0}))),i(a)})).catch((function(e){return wx.j("ly5"),console.log("sort err---",e),t}))},onSortType:function(t){var e=this;if(wx.j("KHJ"),this.onUbtTrace("click","list_tripdurationRank_button","列表页耗时排序",""),!this.inFilter){var i=this.data.sortType;i="time"==i?"":"time",this.inFilter=!0,this.sortList(this.mockData.busList,i).then((function(t){wx.j("9gY"),e.inFilter=!1,e.pageListData(t),e.setData({sortType:i})}))}},selectFromList:[],selectToList:[],selectTimeList:[],onShowFilter:function(t){wx.j("8it"),this.onUbtTrace("click","list_filter_button","列表页筛选按钮");var e=this.data.filterType,i=this.data.fromStationList,o=this.data.toStationList,a=this.data.timePeroid;if(i.length<=1&&o.length<=1)this.showMsg("无可筛选车站");else{i.length<=1&&(e="to");var s=this.mapSelectList(i,this.selectFromList),n=this.mapSelectList(o,this.selectToList),r=this.mapSelectList(a,this.selectTimeList),c="from"==e?s:n;this.setData({hiddenAnimation:"",showFilter:!0,showMask:!0,filterType:e,selectFromList:this.selectFromList.slice(),selectToList:this.selectToList.slice(),selectTimeList:this.selectTimeList.slice(),fromStationListMap:s,toStationListMap:n,timePeroidListMap:r,currentListMap:c})}},hiddenFilter:function(){var t=this;wx.j("zRR"),this.setData({hiddenAnimation:"hidden"},(function(){wx.j("wey"),setTimeout((function(){wx.j("TAQ"),t.setData({showMask:!1})}),200)}))},showFromCityFilter:function(t){wx.j("4LK"),this.onUbtTrace("click","list_filterFromStation_tab","列表页筛选-出发车站-tab",""),this.setData({filterType:"from",currentListMap:this.data.fromStationListMap})},showToCityFilter:function(t){wx.j("OrE"),this.onUbtTrace("click","list_filterToStation_tab","列表页筛选-到达车站-tab",""),this.setData({filterType:"to",currentListMap:this.data.toStationListMap})},showTimeFilter:function(t){wx.j("TVK"),this.onUbtTrace("click","list_filterFromDate_tab","列表页筛选-出发时间-tab",""),this.setData({filterType:"time"})},selectFilterItem:function(t){wx.j("3Nr");var e=t.currentTarget.dataset.type,i=t.currentTarget.dataset.item,o=t.currentTarget.dataset.index,a=function(t,e){wx.j("8pm");var i=t.indexOf(e);return i>=0?t.splice(i,1):t.push(e),t},s=[];"from"==e?(this.onUbtTrace("click","list_filterFromStation_".concat(1+o),"列表页筛选里出发车站按钮",""),s=a(this.data.selectFromList,i.name)):"to"==e?(this.onUbtTrace("click","list_filterToStation_".concat(1+o),"列表页筛选里到达车站按钮",""),s=a(this.data.selectToList,i.name)):"time"==e&&(this.onUbtTrace("click","list_filterFromDate_".concat(1+o),"列表页筛选里出发时间按钮",""),s=a(this.data.selectTimeList,i.name)),this.updateSelectFilter(e,s)},updateSelectFilter:function(t,e){if(wx.j("Wa4"),"from"==t){var i=this.mapSelectList(this.data.fromStationList,e);this.setData({selectFromList:e,fromStationListMap:i,currentListMap:i})}else if("to"==t){var o=this.mapSelectList(this.data.toStationList,e);this.setData({selectToList:e,toStationListMap:o,currentListMap:o})}else if("time"==t){var a=this.mapSelectList(this.data.timePeroid,e);this.setData({selectTimeList:e,timePeroidListMap:a})}},clearCurrentChoose:function(t){wx.j("Wue");var e=t.currentTarget.dataset.type;this.updateSelectFilter(e,[]);var i={from:{typeSnd:"list_filterFromStation_0",comment:"列表页筛选里出发车站按钮"},to:{typeSnd:"list_filterToStation_0",comment:"列表页筛选里到达车站按钮"},time:{typeSnd:"list_filterFromDate_0",comment:"列表页筛选里出发时间按钮"}};this.onUbtTrace("click",i[e].typeSnd,i[e].comment,"")},clearAllFilter:function(t){var e=this;wx.j("pUm"),this.selectFromList=[],this.selectToList=[],this.selectTimeList=[],this.setData({selectFromList:this.selectFromList,selectToList:this.selectToList,selectTimeList:this.selectTimeList},(function(){wx.j("Gqy"),e.confirmFilter()}))},onCancelFilter:function(t){var e=this;wx.j("lhO"),this.setData({selectFromList:this.selectFromList,selectToList:this.selectToList,selectTimeList:this.selectTimeList},(function(){wx.j("D4r"),e.hiddenFilter()}))},confirmFilter:function(t){var e=this;wx.j("8uA");var i=this.data.selectFromList,o=this.data.selectToList;this.selectFromList=i,this.selectToList=o,this.selectTimeList=this.data.selectTimeList,this.showLoading(),this.getData(this.loadInfo).then((function(t){wx.j("Zpw");var i=e._formatData(t.return),o=i.busList;e.pageListData(o),e.setData({message:t.message||"",extraInfo:i.extraInfo||{},loadFailed:!1}),e.hiddenFilter(),e.hideLoading()})).catch((function(t){wx.j("zaJ"),e.processNoBusResult(e.loadInfo,t),e.hiddenFilter()}))},breakDesc:function(t){wx.j("DuM");var i=t.currentTarget,o=i.dataset,a=o.index,s=o.page,n=i.dataset;a=n.index,s=n.page;if(void 0!==a&&void 0!==s){var r=this.pagedList[s][a];if(r){r.breakLine=!0;var c="list[".concat(s,"][").concat(a,"]");this.setData(e({},c,r))}}},getBusNoticeData:function(t,e){var i=this;wx.j("RbR");a.Pservice.getShipNotice({location:2,fromCity:t,toCity:e}).then((function(t){if(wx.j("wRF"),t&&1===t.code&&t.data){var e=t.data,o=e.content,a=e.title;i.setData({busNoticeData:{noticeContentWidth:618,busNoticeContent:o,busNoticeTitle:a},hasBusNotice:!0,isShowSwiper:!0}),t.data.type&&1===t.data.type&&i.setData({showBusNoticeModal:!0})}})).catch((function(t){wx.j("Fnv"),console.log(t)}))},onBusNoticeClick:function(t){wx.j("Ql2"),this.setData({showBusNoticeModal:!0})},onClosebusNoticeModal:function(){wx.j("ZTe"),this.setData({showBusNoticeModal:!1})},onUbtTrace:function(t,e,i,o){wx.j("FSZ");var s="click"===t?"bus_ctrip_wxxcx_allpage_click":"bus_ctrip_wxxcx_allpage_show",n={keyid:"click"===t?"200534":"200558",key_des:"click"===t?"汽车票小程序点击全埋点":"汽车票小程序曝光全埋点",pageId:this.pageId,type:a.BusConfig.traceType||"ctripwxxcx",typeSnd:e,comment:i},r=this.data.utmSource||"";if(i.indexOf("新人")>=0){r="wxxcx_xrhd";var c=this.loadInfo.offlineOldUser?"0":"1";n.isNew=c}n.utmSource=r,o&&(n.abVersion=o),this.ubtTrace(s,n)},getShowEntryForLotteryList:function(t){wx.j("0MW");var e=t.detail,i=e.type,o=e.showEntry,a=e.isHide;this.data.isLogin&&("click"===i?this.onUbtTrace("click","list__thefresh_lottery_banner","列表页新人抽奖banner",""):"exposure"===i&&(o?this.onUbtTrace("exposure","list__thefresh_lottery_banner","列表页新人抽奖banner",""):!o&&a&&this.onUbtTrace("exposure","list__thefresh_lottery_countdown_banner","列表页新人抽奖banner倒计时","")))},schemeToH5:function(t,e){var i=this;wx.j("0gd"),a.BusRouter.checkLogin(2).then((function(o){var a=o.isLogin;if(wx.j("x97"),i.setData({isLogin:a}),a){var s={isFromScheme:!0,aid:t,sid:e};i.setData({renderLottery:!0,fromSchemeData:s})}}))},onHasOpenH5:function(t){if(wx.j("O04"),t.detail.openUrlToH5){this.setData({fromSchemeData:{isFromScheme:!1},aid:"",sid:""})}},getCouponExpireNotice:function(){var t=this;wx.j("l3m"),a.Pservice.getCouponExpireNotice().then((function(e){wx.j("X50"),t.onUbtTrace("exposure","list_couponOverdue_banner_show","列表页-优惠券即将过期banner曝光","");var i=e.data;t.setData({isShowSwiper:!0,isShowExpireCoupon:!0,expireCouponDate:i})})).catch((function(t){wx.j("qoZ"),console.log(t)}))},getNewGuestActivity:function(t){var e=this;return wx.j("XVt"),a.Pservice.getNewGuestActivity({type:t}).then((function(i){if(wx.j("BAJ"),1===i.code)if(1===t){var o=i.data.giftPackageData||[],a=[],s="去购票";e.data.isLogin?e.onUbtTrace("exposure","list_login_newerPop_show","列表页-新人弹窗已登录曝光",""):(s="登录领取新人礼",e.onUbtTrace("exposure","list_notLogin_newerPop_show","列表页-新人弹窗未登录曝光","")),o.forEach((function(t){wx.j("tfW");var e={couponPrice:t.price,title:t.name,couponDesc:t.desc,unit:t.unit,state:t.state};a.push(e)})),e.setData({isNewUser:!!i.data.newUser,isShowNewUserCoupon:!0,newUserCoupon:{rule:!0,title:"Hi~新乘客，首次购票免费享",couponList:a,buttonText:s}})}else if(2===t){e.onUbtTrace("exposure","list_newerBanner_show","列表页-新人活动banner曝光","");var n=i.data.bannerDesc||[];e.setData({isShowSwiper:!0,isShowNewUseBanner:!0,newUseBannerDesc:n})}return i})).catch((function(i){return wx.j("yX7"),2===t&&(e.data.hasBusNotice||e.data.isShowExpireCoupon?e.setData({isShowSwiper:!0}):e.setData({isShowSwiper:!1,isShowNewUseBanner:!1,newUseBannerDesc:[]})),i}))},showNewPolicy:function(t){wx.j("T99"),a.BusRouter.navigateTo("web",{url:encodeURIComponent("https://pages.c-ctrip.com/bus-resource/bus_insurance/%E5%B0%8F%E7%A8%8B%E5%BA%8F%E6%96%B0%E4%BA%BA%E6%B4%BB%E5%8A%A8%E8%A7%84%E5%88%99.html"),title:"规则",naviColor:this.data.colorConfig.headerBgColor||""})},showOldPolicy:function(t){wx.j("cdQ"),a.BusRouter.navigateTo("web",{url:encodeURIComponent("https://pages.c-ctrip.com/bus-resource/bus_insurance/%E7%BA%BF%E4%B8%8B%E8%BD%AC%E7%BA%BF%E4%B8%8A%E8%80%81%E5%AE%A2%E6%B4%BB%E5%8A%A8%E8%A7%84%E5%88%99.html"),title:"规则",naviColor:this.data.colorConfig.headerBgColor||""})},onNewUserCoupon:function(){var t=this;wx.j("z6J"),this.data.isLogin?this.onUbtTrace("click","list_login_newerPop_click","列表页-新人弹窗已登录-去购票点击",""):(this.onUbtTrace("click","list_notlogin_newerPop_click","列表页-新人弹窗已登录-登录领取新人礼点击",""),a.BusRouter.checkLogin(2).then((function(e){var i=e.isLogin;wx.j("Uo7"),t.setData({isLogin:i}),i&&t.getNewGuestActivity(1).then((function(e){throw wx.j("hFt"),e.data.newUser?t.showToast({message:"您已成功激活新人礼包，开始购票吧",icon:"none"}):(t.showToast({message:"抱歉您不是汽车票新用户，暂无法领取",icon:"none"}),t.getNewGuestActivity(2)),e}))}))),this.closeNewUserCoupon()},closeNewUserCoupon:function(){wx.j("M6q"),this.setData({isShowNewUserCoupon:!1})},showNewUserCoupon:function(){wx.j("rUL"),this.getNewGuestActivity(1)},closeShareCoupon:function(){wx.j("SGZ"),this.setData({isShowShareCoupon:!1})},remindCoupon:function(){if(wx.j("WIy"),this.data.remindTemplateId&&this.data.remindTemplateId.length>0){var t=this.data.remindTemplateId;n.default.saveTemplateMessage(t)}this.closeShareCoupon()},getConfigInfo:function(){var t=this;return wx.j("5XA"),a.Pservice.getConfigInfo({keyName:"test",keyList:["ctrip_xcx_coupon_remind_config"]}).then((function(e){wx.j("CFW");var i,o=(e.result||{}).ctrip_xcx_coupon_remind_config||"[]";i=JSON.parse(o),t.setData({remindTemplateId:i})})).catch((function(t){}))},onShowUnableList:function(){var t=this;wx.j("4Ue"),this.data.isShowUnableList||a.Utils.sendClickTrace("list_unSubscribableButton_click",{comment:"列表页-点击不可预订班次按钮点击"}),this.setData({isShowUnableList:!this.data.isShowUnableList},(function(){if(wx.j("ioV"),!t.data.isShowUnableList){for(var e=[],i=t.currentPage,o=0;o<i+1;o++)e.push(t.mapListData(t.pagedList[o]));t.setData({list:e,currentPage:t.currentPage},(function(){wx.j("zP5"),t.inPageLoading=!1,t.inPageUpdate=!1}))}}))},logUserTrace:function(t){wx.j("vxc");var e=[];this.data.list.length>0&&(e=this.flatMap(this.data.list));var i=e.filter((function(t){return!t.isBookable})),o=this.loadInfo,s=[];if(i.length>0)for(var n=0;n<i.length;n++){var r=i[n],c={real_from_station:r.fromStation,real_to_station:r.toStation,noResult_reason:r.ticketStock};s.push(c)}a.Utils.sendExposeTrace("list_noRuseltModule_show",{comment:"列表页-搜索结果模块曝光",userFromCont:o.fromStation||o.fromCity,userToCont:o.toStation||o.toCity,userFromContAtrr:o.userFromContAtrr||"站点",userToContAtrr:o.userToContAtrr||"站点",userFromCity:o.fromCity,userToCity:o.toCity,fromDate:this.data.date,scanId:this.scanId,isHasResult:0,noResultType:e.length>0?"有资源返回但不可预订":"无资源返回",recommentType:t,lines:s},"wjgtj")},flatMap:function(t){wx.j("7dD");for(var e=[],i=0;i<t.length;i++){var o=t[i];if(Array.isArray(o)){var a=this.flatMap(o);e=e.concat(a)}else e.push(o)}return e},getGuestActivity:function(){wx.j("cmU"),this.loadInfo.offlineOldUser?this.getOldGuestActivity(2):this.getNewGuestActivity(2)},getOldGuestActivity:function(t){var e=this;return wx.j("2VE"),a.Pservice.getOldGuestActivity({type:t}).then((function(i){if(wx.j("fO8"),1===i.code)if(1===t){var o=i.data.giftPackageData||[];if(o.length>0){var a=[],s="去购票";e.data.isLogin?e.onUbtTrace("exposure","list_login_newerPop_show","列表页-新人弹窗已登录曝光",""):(s="登录领取",e.onUbtTrace("exposure","list_notLogin_newerPop_show","列表页-新人弹窗未登录曝光","")),o.forEach((function(t){wx.j("PZ2");var e={couponPrice:t.price,title:t.name,couponDesc:t.desc,unit:t.unit,state:t.state};a.push(e)})),e.setData({isShowOldUserCoupon:!0,oldUserCoupon:{rule:!0,title:"车站用户专享",couponList:a,buttonText:s}})}}else if(2===t){e.onUbtTrace("exposure","list_newerBanner_show","列表页-新人活动banner曝光","");var n=i.data.bannerDesc||[];e.setData({isShowSwiper:!0,isShowBgColor:!0,isShowOldUseBanner:!0,oldUseBannerDesc:n})}return i})).catch((function(i){return wx.j("Ejm"),2===t&&(e.data.hasBusNotice||e.data.isShowExpireCoupon?e.setData({isShowSwiper:!0}):e.setData({isShowSwiper:!1,isShowNewUseBanner:!1,newUseBannerDesc:[]})),i}))},onOldUserCoupon:function(){var t=this;wx.j("BZd"),this.data.isLogin?this.onUbtTrace("click","home_login_newerPop_click","列表页-新人弹窗已登录-去购票点击",""):(this.onUbtTrace("click","home_notlogin_newerPop_click","列表页-新人弹窗未登录-登录领取新人礼点击",""),a.BusRouter.checkLogin(2).then((function(e){var i=e.isLogin;wx.j("c4x"),t.setData({isLogin:i}),i&&t.getOldGuestActivity(1).then((function(e){wx.j("dX2"),e.data.toast?t.showToast({message:e.data.toast,icon:"none"}):t.getOldGuestActivity(2)}))}))),this.closeOldUserCoupon()},closeOldUserCoupon:function(){wx.j("Fd8"),this.setData({isShowOldUserCoupon:!1})},showOldUserCoupon:function(){var t=this;wx.j("DJW"),this.getOldGuestActivity(1).then((function(e){wx.j("UHu"),e.data.toast&&t.showToast({message:e.data.toast,icon:"none"})}))},onShowInsuranceModal:function(t){wx.j("Cqf");var e=t.currentTarget.dataset,i=e.xindex,o=e.index,a=e.page;e.type&&this.setData({showInsuranceModal:!0,xModalInfo:{xindex:i,index:o,page:a},insuranceText:"本模块为投保页面，由携程保险代理有限公司管理并运营。请仔细阅读投保须知等内容，并知晓承保保险公司和产品条款内容，为确保您的投保权益，您的投保信息轨迹将被记录。"})},onCancelInsuranceModal:function(){wx.j("t7L"),this.setData({showInsuranceModal:!1})},onGoDesc:function(t){wx.j("bqQ");var e=t.currentTarget.dataset.url;a.BusRouter.navigateTo("web",{url:encodeURIComponent(e),title:"产品说明"})}};(0,a.CPage)(u);
},{isPage:true,isComponent:true,currentFile:'pages/bus/list/list.js'});require("pages/bus/list/list.js");$gwx13_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_16 || [];
function gz$gwx13_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_16=true;
var x=['./pages/bus/obook/obook.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_16_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_16";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/obook/obook.wxml'] = [$gwx13_XC_16, './pages/bus/obook/obook.wxml'];else __wxAppCode__['pages/bus/obook/obook.wxml'] = $gwx13_XC_16( './pages/bus/obook/obook.wxml' );
	;__wxRoute = "pages/bus/obook/obook";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/obook/obook.js";define("pages/bus/obook/obook.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";
},{isPage:true,isComponent:true,currentFile:'pages/bus/obook/obook.js'});require("pages/bus/obook/obook.js");$gwx13_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_17 || [];
function gz$gwx13_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_17=true;
var x=['./pages/bus/orderdetail/orderdetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_17_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_17";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/orderdetail/orderdetail.wxml'] = [$gwx13_XC_17, './pages/bus/orderdetail/orderdetail.wxml'];else __wxAppCode__['pages/bus/orderdetail/orderdetail.wxml'] = $gwx13_XC_17( './pages/bus/orderdetail/orderdetail.wxml' );
	;__wxRoute = "pages/bus/orderdetail/orderdetail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/orderdetail/orderdetail.js";define("pages/bus/orderdetail/orderdetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../common/index.js"),i=require("../utils/webview").default,r={type:"bus_order_detail",buildLink:function(i){wx.j("jJJ");var r=i.fromPage||"",t=i.oid||"";console.log("options",JSON.stringify(i));var a={oid:t,showCoupon:1,bShow:!0,miniProgramPath:encodeURIComponent(o.BusRouter.map("orderdetail",{oid:t,fromPage:r})),fromPage:"".concat(r,"&")},n="uat"===o.__global.env?"https://m.uat.qa.nt.ctripcorp.com":"https://m.ctrip.com",d=o.URLUtil.serializeURL("".concat(n,"/webapp/bus/offlineOrder?t=1&appId=").concat(o.__global.appId),a);if(o.cwx.mkt.getUnion()){var c=o.cwx.mkt.getUnion();c.allianceid&&(d=d+"&allianceid="+c.allianceid),c.sid&&(d=d+"&sid="+c.sid),c.sourceid&&(d=d+"&sourceid="+c.sourceid),c.ouid&&(d=d+"&ouid="+c.ouid)}return e(e({},i),{},{doRefreshWhileBack:!0,url:encodeURIComponent(d)})}};Object.setPrototypeOf(r,i),r.register();
},{isPage:true,isComponent:true,currentFile:'pages/bus/orderdetail/orderdetail.js'});require("pages/bus/orderdetail/orderdetail.js");