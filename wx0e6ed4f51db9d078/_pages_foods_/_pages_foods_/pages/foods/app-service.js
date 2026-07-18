var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/foods/foodsList/foodsList',{"navigationBarTitleText":"全城餐厅","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black"});__wxCodeSpace__.addComponentStaticConfig('pages/foods/home/home',{"backgroundTextStyle":"light","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","backgroundColor":"#efefef","navigationBarTitleText":"携程美食","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/foods/resDetail/resDetail',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black"});__wxCodeSpace__.addComponentStaticConfig('pages/foods/specialDishList/specialDishList',{"onReachBottomDistance":50,"navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"white","navigationBarTitleText":"本地特色菜","navigationStyle":"custom","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/foods/transit/transit',{"navigationBarTitleText":"携程点评","navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","enablePullDownRefresh":false,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("pages/foods/chunk_0",["pages/foods/foodsList/foodsList"]);__wxCodeSpace__.initializeCodeChunk("pages/foods/chunk_1",["pages/foods/home/home"]);__wxCodeSpace__.initializeCodeChunk("pages/foods/chunk_2",["pages/foods/resDetail/resDetail"]);__wxCodeSpace__.initializeCodeChunk("pages/foods/chunk_3",["pages/foods/specialDishList/specialDishList"]);__wxCodeSpace__.initializeCodeChunk("pages/foods/chunk_4",["pages/foods/transit/transit"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18 || [];
__WXML_GLOBAL__.ops_set.$gwx18=z;
__WXML_GLOBAL__.ops_init.$gwx18=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx18();$gwx18_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_0 || [];
function gz$gwx18_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_0=true;
var x=['./pages/foods/foodsList/foodsList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/foods/foodsList/foodsList.wxml'] = [$gwx18_XC_0, './pages/foods/foodsList/foodsList.wxml'];else __wxAppCode__['pages/foods/foodsList/foodsList.wxml'] = $gwx18_XC_0( './pages/foods/foodsList/foodsList.wxml' );
	;__wxRoute = "pages/foods/foodsList/foodsList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/foods/foodsList/foodsList.js";define("pages/foods/foodsList/foodsList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js");(0,e.CPage)({pageId:"10650016805",data:{},onLoad:function(a){wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]});var t=("uat"===e.__global.env.toLowerCase()?"https://m.uat.qa.nt.ctripcorp.com":"https://m.ctrip.com")+"/webapp/gourmet/food/homeList/address.html?new=1&seo=0&isHideNavBar=YES&ishideheader=true";e.cwx.component.cwebview({data:{url:encodeURIComponent(t),needLogin:!1,isNavigate:!1,hideShare:!1}})}});
},{isPage:true,isComponent:true,currentFile:'pages/foods/foodsList/foodsList.js'});require("pages/foods/foodsList/foodsList.js");$gwx18_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_1 || [];
function gz$gwx18_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_1=true;
var x=['./pages/foods/home/home.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/foods/home/home.wxml'] = [$gwx18_XC_1, './pages/foods/home/home.wxml'];else __wxAppCode__['pages/foods/home/home.wxml'] = $gwx18_XC_1( './pages/foods/home/home.wxml' );
	;__wxRoute = "pages/foods/home/home";__wxRouteBegin = true;__wxAppCurrentFile__="pages/foods/home/home.js";define("pages/foods/home/home.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js");(0,e.CPage)({pageId:"10650016802",data:{},onLoad:function(a){wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]});var t=("uat"===e.__global.env.toLowerCase()?"https://m.uat.qa.nt.ctripcorp.com":"https://m.ctrip.com")+"/webapp/gourmet/food/homeList/"+a.districtId+".html?seo=0&isHideNavBar=YES&ishideheader=true";e.cwx.component.cwebview({data:{url:encodeURIComponent(t),needLogin:!1,isNavigate:!1,hideShare:!1}})}});
},{isPage:true,isComponent:true,currentFile:'pages/foods/home/home.js'});require("pages/foods/home/home.js");$gwx18_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_2 || [];
function gz$gwx18_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPage']])
Z([a,[3,'page-content '],[[2,'?:'],[[7],[3,'overhide']],[1,'ohidden'],[1,'']]])
Z([[2,'>'],[[6],[[7],[3,'resMsg']],[3,'ShiMeiLinType']],[1,0]])
Z([3,'star-detail'])
Z([[2,'==='],[[7],[3,'showTips']],[1,2]])
Z([[2,'==='],[[7],[3,'showTips']],[1,1]])
Z([[2,'!'],[[7],[3,'isShowOpenAppPopUpBoxNum']]])
Z([3,'true'])
Z([3,'swiperChange'])
Z([3,'false'])
Z([3,'res-banner'])
Z([[7],[3,'show_index']])
Z([3,'500'])
Z([3,'#fff'])
Z([[7],[3,'bannerUrls']])
Z([3,'*this'])
Z([[2,'<'],[[7],[3,'index']],[1,4]])
Z(z[14])
Z(z[15])
Z([[2,'==='],[[7],[3,'index']],[1,4]])
Z([3,'res-baseinfo'])
Z([3,'baseinfo-top'])
Z([3,'res_name'])
Z([[6],[[7],[3,'resMsg']],[3,'SecondName']])
Z([[7],[3,'score']])
Z([3,'info-des'])
Z([3,'res-label'])
Z([[6],[[6],[[7],[3,'resMsg']],[3,'Labels']],[3,'length']])
Z([[6],[[6],[[7],[3,'resMsg']],[3,'Cuisine']],[3,'length']])
Z([[2,'&&'],[[6],[[7],[3,'resMsg']],[3,'AveragePrice']],[[2,'>'],[[6],[[7],[3,'resMsg']],[3,'AveragePrice']],[1,0]]])
Z([[6],[[7],[3,'resMsg']],[3,'LocalCurrency']])
Z([[2,'=='],[1,0],[1,1]])
Z([[7],[3,'totalCount']])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'ugc']]]],[[2,'>'],[[6],[[7],[3,'ugc']],[3,'length']],[1,0]]])
Z([[2,'!='],[[7],[3,'sourcefrom']],[1,'xunWeiVote']])
Z([[7],[3,'featureText']])
Z([[7],[3,'showHeight']])
Z([[7],[3,'QueueStatus']])
Z([[2,'=='],[[6],[[7],[3,'resMsg']],[3,'ShiMeiLinType']],[1,0]])
Z([a,[3,'common-detail '],[[2,'?:'],[[2,'>='],[[6],[[7],[3,'bannerUrls']],[3,'length']],[1,3]],[1,''],[1,'gray-bg']]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'resMsg']],[3,'OpenStatus']]]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'resMsg']],[3,'OpenStatus']]],[[2,'==='],[[7],[3,'showTips']],[1,2]]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'resMsg']],[3,'OpenStatus']]],[[2,'==='],[[7],[3,'showTips']],[1,1]]])
Z([[2,'>='],[[6],[[7],[3,'bannerUrls']],[3,'length']],[1,3]])
Z([3,'banner'])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[21])
Z(z[23])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[31])
Z([[2,'||'],[[6],[[7],[3,'resMsg']],[3,'CommentScore']],[[6],[[7],[3,'resMsg']],[3,'CommentCount']]])
Z([3,'comment-score'])
Z(z[24])
Z(z[32])
Z([3,'one-pic-money'])
Z(z[29])
Z(z[30])
Z([[6],[[7],[3,'resMsg']],[3,'Feature']])
Z(z[37])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'autoPrefenceList']],[3,'length']],[1,0]],[[2,'!='],[[7],[3,'sourcefrom']],[1,'xunWeiVote']]])
Z([3,'prefence-section'])
Z([[2,'?:'],[[7],[3,'autoHeight']],[[7],[3,'autoPrefenceList']],[[7],[3,'prefenceList']]])
Z([3,'Title'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'SourceType']],[1,'DingCityPackage']])
Z([3,'goMenuList'])
Z([3,'prefence-item'])
Z([[6],[[7],[3,'item']],[3,'Id']])
Z([[6],[[7],[3,'item']],[3,'SubId']])
Z([3,'i'])
Z([3,'tag'])
Z([[6],[[7],[3,'item']],[3,'myTags']])
Z([3,'menu'])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'SubTitle']]]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'Currency']]]]])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'myTags']],[3,'length']],[1,1]],[[2,'!=='],[[7],[3,'i']],[[2,'-'],[[6],[[6],[[7],[3,'item']],[3,'myTags']],[3,'length']],[1,1]]]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'SalesVolume']],[[6],[[7],[3,'item']],[3,'SellingCount']]])
Z([3,'goPrePage'])
Z(z[79])
Z(z[80])
Z([[6],[[7],[3,'item']],[3,'SourceType']])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'item']],[3,'LinkUrl']],[[6],[[7],[3,'item']],[3,'MiniProgramUrl']]],[[6],[[7],[3,'item']],[3,'H5Url']]])
Z([3,'prefence-des'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'TagList']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'TagList']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'item']],[3,'TagList']])
Z(z[15])
Z([[2,'>'],[[7],[3,'index']],[1,0]])
Z([3,'prefence-price'])
Z([[6],[[7],[3,'item']],[3,'OriginPrice']])
Z([[6],[[7],[3,'item']],[3,'Discount']])
Z(z[88])
Z([[2,'&&'],[[2,'!'],[[7],[3,'autoHeight']]],[[2,'>'],[[6],[[7],[3,'autoPrefenceList']],[3,'length']],[1,3]]])
Z([[7],[3,'autoHeight']])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'resMsg']],[3,'ShiMeiLinType']],[1,0]],[[7],[3,'restaurantMenu']]])
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'recomeurls']],[3,'length']],[1,0]],[[2,'>'],[[6],[[6],[[7],[3,'resMsg']],[3,'Foods']],[3,'length']],[1,0]]])
Z([3,'res_detail_recommend_food'])
Z([[2,'>'],[[6],[[7],[3,'recomeurls']],[3,'length']],[1,0]])
Z([3,'rf-scroll pic_box'])
Z([[7],[3,'recomeurls']])
Z(z[76])
Z([3,'looktuijianPic'])
Z([3,'pic_list'])
Z([[6],[[7],[3,'item']],[3,'OriginalImageUrl']])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([[2,'<'],[[6],[[7],[3,'recomeurls']],[3,'length']],[1,3]])
Z([[2,'>'],[[6],[[6],[[7],[3,'resMsg']],[3,'Foods']],[3,'length']],[1,0]])
Z([[2,'&&'],[[7],[3,'commentList']],[[2,'>'],[[6],[[7],[3,'commentList']],[3,'length']],[1,0]]])
Z([3,'msl_new_comment_container'])
Z([3,'msl_new_comment_title'])
Z(z[24])
Z(z[32])
Z([[7],[3,'showAddComment']])
Z([3,'res-info none-recome'])
Z([[2,'!'],[[7],[3,'authType']]])
Z([[7],[3,'authType']])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'commentList']],[3,'length']],[1,0]],[[2,'=='],[[6],[[7],[3,'commentList']],[3,'length']],[[7],[3,'totalCount']]]])
Z([3,'swiperTab'])
Z([[7],[3,'currentTab']])
Z([3,'300'])
Z([[2,'>'],[[6],[[7],[3,'aroundRestaurants']],[3,'length']],[1,0]])
Z([[7],[3,'aroundRestaurants']])
Z([3,'Name'])
Z([[2,'<'],[[7],[3,'index']],[1,2]])
Z([[2,'>'],[[6],[[7],[3,'aroundHotel']],[3,'length']],[1,0]])
Z([[7],[3,'aroundHotel']])
Z(z[133])
Z([[2,'<'],[[7],[3,'index']],[1,2]])
Z([[2,'>'],[[6],[[7],[3,'aroundSights']],[3,'length']],[1,0]])
Z([[7],[3,'aroundSights']])
Z(z[133])
Z(z[138])
Z([[7],[3,'showPopup']])
Z([[7],[3,'isShowOpenAppPopUpBox']])
Z([[7],[3,'showSavePop']])
Z(z[34])
Z([[7],[3,'topShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_2=true;
var x=['./pages/foods/resDetail/resDetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_2_1()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',1,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,2,e,s,gg)){hG.wxVkey=1
var oR=_n('view')
_rz(z,oR,'class',3,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,4,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(oR,cT)
if(_oz(z,5,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(oR,hU)
if(_oz(z,6,e,s,gg)){hU.wxVkey=1
var cW=_mz(z,'swiper',['autoplay',7,'bindchange',1,'circular',2,'class',3,'current',4,'duration',5,'indicatorActiveColor',6],[],e,s,gg)
var oX=_v()
_(cW,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
if(_oz(z,16,t1,aZ,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
return e2
}
oX.wxXCkey=2
_2z(z,14,lY,e,s,gg,oX,'item','index','*this')
var x5=_v()
_(cW,x5)
var o6=function(c8,f7,h9,gg){
var cAB=_v()
_(h9,cAB)
if(_oz(z,19,c8,f7,gg)){cAB.wxVkey=1
}
cAB.wxXCkey=1
return h9
}
x5.wxXCkey=2
_2z(z,17,o6,e,s,gg,x5,'item','index','*this')
_(hU,cW)
}
else{hU.wxVkey=2
}
var oBB=_n('view')
_rz(z,oBB,'class',20,e,s,gg)
var aDB=_n('view')
_rz(z,aDB,'class',21,e,s,gg)
var bGB=_n('view')
_rz(z,bGB,'class',22,e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,23,e,s,gg)){oHB.wxVkey=1
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,24,e,s,gg)){xIB.wxVkey=1
}
oHB.wxXCkey=1
xIB.wxXCkey=1
_(aDB,bGB)
var oJB=_n('view')
_rz(z,oJB,'class',25,e,s,gg)
var cLB=_n('view')
_rz(z,cLB,'class',26,e,s,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,27,e,s,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(cLB,oNB)
if(_oz(z,28,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(cLB,cOB)
if(_oz(z,29,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(cLB,oPB)
if(_oz(z,30,e,s,gg)){oPB.wxVkey=1
}
var lQB=_v()
_(cLB,lQB)
if(_oz(z,31,e,s,gg)){lQB.wxVkey=1
}
hMB.wxXCkey=1
oNB.wxXCkey=1
cOB.wxXCkey=1
oPB.wxXCkey=1
lQB.wxXCkey=1
_(oJB,cLB)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,32,e,s,gg)){fKB.wxVkey=1
}
fKB.wxXCkey=1
_(aDB,oJB)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,33,e,s,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,34,e,s,gg)){eFB.wxVkey=1
}
tEB.wxXCkey=1
eFB.wxXCkey=1
_(oBB,aDB)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,35,e,s,gg)){lCB.wxVkey=1
var aRB=_v()
_(lCB,aRB)
if(_oz(z,36,e,s,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
}
lCB.wxXCkey=1
_(oR,oBB)
var oV=_v()
_(oR,oV)
if(_oz(z,37,e,s,gg)){oV.wxVkey=1
}
fS.wxXCkey=1
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
_(hG,oR)
}
var oH=_v()
_(cF,oH)
if(_oz(z,38,e,s,gg)){oH.wxVkey=1
var tSB=_n('view')
_rz(z,tSB,'class',39,e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,40,e,s,gg)){eTB.wxVkey=1
}
var bUB=_v()
_(tSB,bUB)
if(_oz(z,41,e,s,gg)){bUB.wxVkey=1
}
var oVB=_v()
_(tSB,oVB)
if(_oz(z,42,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(tSB,xWB)
if(_oz(z,43,e,s,gg)){xWB.wxVkey=1
var cZB=_n('view')
_rz(z,cZB,'class',44,e,s,gg)
var o2B=_n('view')
_rz(z,o2B,'class',45,e,s,gg)
var c3B=_n('view')
_rz(z,c3B,'class',46,e,s,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,47,e,s,gg)){o4B.wxVkey=1
}
var l5B=_v()
_(c3B,l5B)
if(_oz(z,48,e,s,gg)){l5B.wxVkey=1
}
o4B.wxXCkey=1
l5B.wxXCkey=1
_(o2B,c3B)
var a6B=_n('view')
_rz(z,a6B,'class',49,e,s,gg)
var e8B=_n('view')
_rz(z,e8B,'class',50,e,s,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,51,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(e8B,o0B)
if(_oz(z,52,e,s,gg)){o0B.wxVkey=1
}
var xAC=_v()
_(e8B,xAC)
if(_oz(z,53,e,s,gg)){xAC.wxVkey=1
}
var oBC=_v()
_(e8B,oBC)
if(_oz(z,54,e,s,gg)){oBC.wxVkey=1
}
var fCC=_v()
_(e8B,fCC)
if(_oz(z,55,e,s,gg)){fCC.wxVkey=1
}
b9B.wxXCkey=1
o0B.wxXCkey=1
xAC.wxXCkey=1
oBC.wxXCkey=1
fCC.wxXCkey=1
_(a6B,e8B)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,56,e,s,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
_(o2B,a6B)
_(cZB,o2B)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,57,e,s,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
_(xWB,cZB)
}
else{xWB.wxVkey=2
var cDC=_n('view')
_rz(z,cDC,'class',58,e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,59,e,s,gg)){hEC.wxVkey=1
}
var cGC=_n('view')
_rz(z,cGC,'class',60,e,s,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,61,e,s,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(cGC,lIC)
if(_oz(z,62,e,s,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(cGC,aJC)
if(_oz(z,63,e,s,gg)){aJC.wxVkey=1
}
oHC.wxXCkey=1
lIC.wxXCkey=1
aJC.wxXCkey=1
_(cDC,cGC)
var oFC=_v()
_(cDC,oFC)
if(_oz(z,64,e,s,gg)){oFC.wxVkey=1
var tKC=_n('view')
_rz(z,tKC,'class',65,e,s,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,66,e,s,gg)){eLC.wxVkey=1
}
var bMC=_v()
_(tKC,bMC)
if(_oz(z,67,e,s,gg)){bMC.wxVkey=1
}
eLC.wxXCkey=1
bMC.wxXCkey=1
_(oFC,tKC)
}
var oNC=_n('view')
_rz(z,oNC,'class',68,e,s,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,69,e,s,gg)){xOC.wxVkey=1
}
var oPC=_v()
_(oNC,oPC)
if(_oz(z,70,e,s,gg)){oPC.wxVkey=1
}
xOC.wxXCkey=1
oPC.wxXCkey=1
_(cDC,oNC)
hEC.wxXCkey=1
oFC.wxXCkey=1
_(xWB,cDC)
}
var oXB=_v()
_(tSB,oXB)
if(_oz(z,71,e,s,gg)){oXB.wxVkey=1
}
var fYB=_v()
_(tSB,fYB)
if(_oz(z,72,e,s,gg)){fYB.wxVkey=1
}
eTB.wxXCkey=1
bUB.wxXCkey=1
oVB.wxXCkey=1
xWB.wxXCkey=1
oXB.wxXCkey=1
fYB.wxXCkey=1
_(oH,tSB)
}
var cI=_v()
_(cF,cI)
if(_oz(z,73,e,s,gg)){cI.wxVkey=1
var fQC=_n('view')
_rz(z,fQC,'class',74,e,s,gg)
var oTC=_v()
_(fQC,oTC)
var cUC=function(lWC,oVC,aXC,gg){
var eZC=_n('view')
var b1C=_v()
_(eZC,b1C)
if(_oz(z,77,lWC,oVC,gg)){b1C.wxVkey=1
var o2C=_mz(z,'view',['bindtap',78,'class',1,'data-productid',2,'data-subid',3],[],lWC,oVC,gg)
var o4C=_v()
_(o2C,o4C)
var f5C=function(h7C,c6C,o8C,gg){
var o0C=_v()
_(o8C,o0C)
if(_oz(z,86,h7C,c6C,gg)){o0C.wxVkey=1
var lAD=_v()
_(o0C,lAD)
if(_oz(z,87,h7C,c6C,gg)){lAD.wxVkey=1
}
lAD.wxXCkey=1
}
o0C.wxXCkey=1
return o8C
}
o4C.wxXCkey=2
_2z(z,84,f5C,lWC,oVC,gg,o4C,'tag','i','menu')
var x3C=_v()
_(o2C,x3C)
if(_oz(z,88,lWC,oVC,gg)){x3C.wxVkey=1
}
x3C.wxXCkey=1
_(b1C,o2C)
}
else{b1C.wxVkey=2
var aBD=_mz(z,'view',['bindtap',89,'class',1,'data-id',2,'data-source',3,'data-url',4],[],lWC,oVC,gg)
var eDD=_n('view')
_rz(z,eDD,'class',94,lWC,oVC,gg)
var bED=_v()
_(eDD,bED)
if(_oz(z,95,lWC,oVC,gg)){bED.wxVkey=1
var oFD=_v()
_(bED,oFD)
var xGD=function(fID,oHD,cJD,gg){
var oLD=_v()
_(cJD,oLD)
if(_oz(z,98,fID,oHD,gg)){oLD.wxVkey=1
}
oLD.wxXCkey=1
return cJD
}
oFD.wxXCkey=2
_2z(z,96,xGD,lWC,oVC,gg,oFD,'item','index','*this')
}
var cMD=_n('view')
_rz(z,cMD,'class',99,lWC,oVC,gg)
var oND=_v()
_(cMD,oND)
if(_oz(z,100,lWC,oVC,gg)){oND.wxVkey=1
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,101,lWC,oVC,gg)){lOD.wxVkey=1
}
oND.wxXCkey=1
lOD.wxXCkey=1
_(eDD,cMD)
bED.wxXCkey=1
_(aBD,eDD)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,102,lWC,oVC,gg)){tCD.wxVkey=1
}
tCD.wxXCkey=1
_(b1C,aBD)
}
b1C.wxXCkey=1
_(aXC,eZC)
return aXC
}
oTC.wxXCkey=2
_2z(z,75,cUC,e,s,gg,oTC,'item','index','Title')
var cRC=_v()
_(fQC,cRC)
if(_oz(z,103,e,s,gg)){cRC.wxVkey=1
}
var hSC=_v()
_(fQC,hSC)
if(_oz(z,104,e,s,gg)){hSC.wxVkey=1
}
cRC.wxXCkey=1
hSC.wxXCkey=1
_(cI,fQC)
}
var oJ=_v()
_(cF,oJ)
if(_oz(z,105,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cF,lK)
if(_oz(z,106,e,s,gg)){lK.wxVkey=1
var aPD=_n('view')
_rz(z,aPD,'class',107,e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,108,e,s,gg)){tQD.wxVkey=1
var eRD=_n('view')
var oTD=_n('view')
_rz(z,oTD,'class',109,e,s,gg)
var oVD=_v()
_(oTD,oVD)
var fWD=function(hYD,cXD,oZD,gg){
var o2D=_mz(z,'view',['bindtap',112,'class',1,'data-img',2],[],hYD,cXD,gg)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,115,hYD,cXD,gg)){l3D.wxVkey=1
}
l3D.wxXCkey=1
_(oZD,o2D)
return oZD
}
oVD.wxXCkey=2
_2z(z,110,fWD,e,s,gg,oVD,'item','index','Title')
var xUD=_v()
_(oTD,xUD)
if(_oz(z,116,e,s,gg)){xUD.wxVkey=1
}
xUD.wxXCkey=1
_(eRD,oTD)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,117,e,s,gg)){bSD.wxVkey=1
}
bSD.wxXCkey=1
_(tQD,eRD)
}
else{tQD.wxVkey=2
}
tQD.wxXCkey=1
_(lK,aPD)
}
var aL=_v()
_(cF,aL)
if(_oz(z,118,e,s,gg)){aL.wxVkey=1
var a4D=_n('view')
_rz(z,a4D,'class',119,e,s,gg)
var e6D=_n('view')
_rz(z,e6D,'class',120,e,s,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,121,e,s,gg)){b7D.wxVkey=1
}
var o8D=_v()
_(e6D,o8D)
if(_oz(z,122,e,s,gg)){o8D.wxVkey=1
}
b7D.wxXCkey=1
o8D.wxXCkey=1
_(a4D,e6D)
var t5D=_v()
_(a4D,t5D)
if(_oz(z,123,e,s,gg)){t5D.wxVkey=1
}
t5D.wxXCkey=1
_(aL,a4D)
}
else{aL.wxVkey=2
var x9D=_n('view')
_rz(z,x9D,'class',124,e,s,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,125,e,s,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(x9D,fAE)
if(_oz(z,126,e,s,gg)){fAE.wxVkey=1
}
o0D.wxXCkey=1
fAE.wxXCkey=1
_(aL,x9D)
}
var tM=_v()
_(cF,tM)
if(_oz(z,127,e,s,gg)){tM.wxVkey=1
var cBE=_mz(z,'swiper',['bindchange',128,'current',1,'duration',2],[],e,s,gg)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,131,e,s,gg)){hCE.wxVkey=1
var oFE=_v()
_(hCE,oFE)
var lGE=function(tIE,aHE,eJE,gg){
var oLE=_v()
_(eJE,oLE)
if(_oz(z,134,tIE,aHE,gg)){oLE.wxVkey=1
}
oLE.wxXCkey=1
return eJE
}
oFE.wxXCkey=2
_2z(z,132,lGE,e,s,gg,oFE,'item','index','Name')
}
var oDE=_v()
_(cBE,oDE)
if(_oz(z,135,e,s,gg)){oDE.wxVkey=1
var xME=_v()
_(oDE,xME)
var oNE=function(cPE,fOE,hQE,gg){
var cSE=_v()
_(hQE,cSE)
if(_oz(z,138,cPE,fOE,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
return hQE
}
xME.wxXCkey=2
_2z(z,136,oNE,e,s,gg,xME,'item','index','Name')
}
var cEE=_v()
_(cBE,cEE)
if(_oz(z,139,e,s,gg)){cEE.wxVkey=1
var oTE=_v()
_(cEE,oTE)
var lUE=function(tWE,aVE,eXE,gg){
var oZE=_v()
_(eXE,oZE)
if(_oz(z,142,tWE,aVE,gg)){oZE.wxVkey=1
}
oZE.wxXCkey=1
return eXE
}
oTE.wxXCkey=2
_2z(z,140,lUE,e,s,gg,oTE,'item','index','Name')
}
hCE.wxXCkey=1
oDE.wxXCkey=1
cEE.wxXCkey=1
_(tM,cBE)
}
var eN=_v()
_(cF,eN)
if(_oz(z,143,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(cF,bO)
if(_oz(z,144,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(cF,oP)
if(_oz(z,145,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(cF,xQ)
if(_oz(z,146,e,s,gg)){xQ.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
_(oD,cF)
}
var fE=_v()
_(r,fE)
if(_oz(z,147,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/foods/resDetail/resDetail.wxml'] = [$gwx18_XC_2, './pages/foods/resDetail/resDetail.wxml'];else __wxAppCode__['pages/foods/resDetail/resDetail.wxml'] = $gwx18_XC_2( './pages/foods/resDetail/resDetail.wxml' );
	;__wxRoute = "pages/foods/resDetail/resDetail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/foods/resDetail/resDetail.js";define("pages/foods/resDetail/resDetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js");(0,e.CPage)({pageId:"10650016804",data:{},onLoad:function(a){wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]});var t=("uat"===e.__global.env.toLowerCase()?"https://m.uat.qa.nt.ctripcorp.com":"https://m.ctrip.com")+"/webapp/gourmet/food/fooddetail/"+a.districtId+"/"+a.id+".html?seo=0&isHideNavBar=YES&ishideheader=true";e.cwx.component.cwebview({data:{url:encodeURIComponent(t),needLogin:!1,isNavigate:!1,hideShare:!1}})}});
},{isPage:true,isComponent:true,currentFile:'pages/foods/resDetail/resDetail.js'});require("pages/foods/resDetail/resDetail.js");$gwx18_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_3 || [];
function gz$gwx18_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_3=true;
var x=['./pages/foods/specialDishList/specialDishList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/foods/specialDishList/specialDishList.wxml'] = [$gwx18_XC_3, './pages/foods/specialDishList/specialDishList.wxml'];else __wxAppCode__['pages/foods/specialDishList/specialDishList.wxml'] = $gwx18_XC_3( './pages/foods/specialDishList/specialDishList.wxml' );
	;__wxRoute = "pages/foods/specialDishList/specialDishList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/foods/specialDishList/specialDishList.js";define("pages/foods/specialDishList/specialDishList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js");(0,e.CPage)({pageId:"10650031645",data:{},onLoad:function(o){wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]});var a=("uat"===e.__global.env.toLowerCase()?"https://m.uat.qa.nt.ctripcorp.com":"https://m.ctrip.com")+"/webapp/gourmet/food/specialFood/"+o.districtId+".html?seo=0&foodId="+o.foodId+"&destFoodId="+o.destFoodId+"&ishideheader=true&isHideNavBar=YES&navBarStyle=white";e.cwx.component.cwebview({data:{url:encodeURIComponent(a),needLogin:!1,isNavigate:!1,hideShare:!1}})}});
},{isPage:true,isComponent:true,currentFile:'pages/foods/specialDishList/specialDishList.js'});require("pages/foods/specialDishList/specialDishList.js");$gwx18_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_4 || [];
function gz$gwx18_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jumpToCtrip'])
Z([3,'btn'])
Z([3,'c_writeComments'])
Z([[7],[3,'showCountDown']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_4=true;
var x=['./pages/foods/transit/transit.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_4_1()
var f3E=_mz(z,'view',['bindtap',0,'class',1,'data-ubt-key',1],[],e,s,gg)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,3,e,s,gg)){c4E.wxVkey=1
}
c4E.wxXCkey=1
_(r,f3E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/foods/transit/transit.wxml'] = [$gwx18_XC_4, './pages/foods/transit/transit.wxml'];else __wxAppCode__['pages/foods/transit/transit.wxml'] = $gwx18_XC_4( './pages/foods/transit/transit.wxml' );
	;__wxRoute = "pages/foods/transit/transit";__wxRouteBegin = true;__wxAppCurrentFile__="pages/foods/transit/transit.js";define("pages/foods/transit/transit.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js");e.cwx.config.init(),(0,e.CPage)({pageId:"",checkPerformance:!0,data:{viewClicked:!1,type:"",poiId:0,poiType:0,districtId:0,restId:0,source:""},onLoad:function(e){console.log("options",e);var t="https://pages.c-ctrip.com/you/livestream/gs-dianping-home2.jpg";this.isIphonex()&&(t="https://pages.c-ctrip.com/you/livestream/gs-dianping-home-x2.jpg");var i=e.type?e.type:"uploadImg",o=e.poiId?parseInt(e.poiId):0,c=e.poiType?parseInt(e.poiType):0,s=e.districtId?parseInt(e.districtId):0,n=e.restId?e.restId:0,a=e.source?e.source:"";this.setData({type:i,poiId:o,poiType:c,districtId:s,restId:n,source:a,backgroundImage:t})},isIphonex:function(){wx.j("knN");var t=e.cwx.getSystemInfoSync();return"android"!==t.platform?t.statusBarHeight>25:t.windowWidth/t.windowHeight>750/1206},jumpToCtrip:function(){wx.j("7ro");var t=this,i=t.data,o=(i.type,i.poiId),c=(i.poiType,i.districtId),s=i.restId;i.source;i.viewClicked||(t.setData({viewClicked:!0}),setTimeout((function(){wx.j("lXe"),t.setData({viewClicked:!1})}),1e3),e.cwx.user.getToken((function(t){wx.j("nX3"),e.cwx.cwx_navigateToMiniProgram({appId:"wxd8c133444ecfdec8",path:"/pages/comment/add?BusinessId=".concat(s,"&BusinessType=12&PoiId=").concat(o,"&districtId=").concat(c,"&type=food&token=").concat(t),envVersion:"trial",complete:function(){wx.j("BqA"),console.log("cwx_navigateToMiniProgram complete ======")},success:function(e){},fail:function(e){}})})))}});
},{isPage:true,isComponent:true,currentFile:'pages/foods/transit/transit.js'});require("pages/foods/transit/transit.js");