var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/aggregate/index',{"navigationBarTitleText":"携程酒店","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/aggregate/main',{"navigationBarTitleText":"","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{"mp-navigation-bar":"/cwx/component/weui-miniprogram/navigation-bar/navigation-bar","waterfall":"/pages/hotelplanning/components/waterfall/waterfall","storeservice":"/pages/hotelplanning/components/storeservice/storeservice","roomlist":"/pages/hotelplanning/components/roomlist/index","mealpack":"/pages/hotelplanning/components/mealpack/mealpack","yoyocard":"/pages/hotelplanning/components/yoyocard/index","webp":"/pages/hotelplanning/components/webp/webp","coupon":"/pages/hotelplanning/components/coupon/coupon","qrCodeToast":"/pages/hotelplanning/components/qrCodeToast/qrCodeToast","frontDeskQrCodeToast":"/pages/hotelplanning/components/frontDeskQrCodeToast/frontDeskQrCodeToast","mediapreviewer":"/pages/hotelplanning/components/mediapreviewer/mediapreviewer","cModal":"/pages/hotelplanning/common/components/cModal/cModal","weWorkToast":"/pages/hotelplanning/components/weWorkToast/index","yoyo-toast":"/pages/hotelplanning/components/yoyoToast/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"restartStrategy":"homePageAndLatestPage","disableScroll":true});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/aggregate/wifiaggregate',{"navigationBarTitleText":"携程酒店","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/autosall/buy/index',{"navigationBarTitleText":"","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{"mp-navigation-bar":"/cwx/component/weui-miniprogram/navigation-bar/navigation-bar","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/autosall/login/index',{"navigationBarTitleText":"","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{"mp-navigation-bar":"/cwx/component/weui-miniprogram/navigation-bar/navigation-bar","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/cinvoice/index',{"navigationBarTitleText":"携程发票","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{"mp-navigation-bar":"/cwx/component/weui-miniprogram/navigation-bar/navigation-bar","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/common/components/cMask/cMask',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/common/components/cModal/cModal',{"component":true,"usingComponents":{"cMask":"/pages/hotelplanning/common/components/cMask/cMask","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/common/components/cToast/cToast',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/carModel/carModel',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/coupon/coupon',{"component":true,"usingComponents":{"roomlist":"../roomlist/index","real-name-pop":"/pages/hotelplanning/components/realnamepop/realnamepop","expan-coupon":"/pages/hotelplanning/components/expanCoupon/expanCoupon","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/expanCoupon/expanCoupon',{"component":true,"usingComponents":{"yoyo-toast":"/pages/hotelplanning/components/yoyoToast/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/frontDeskQrCodeToast/frontDeskQrCodeToast',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/giftinfo/giftinfo',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/mealpack/mealpack',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/mediapreviewer/mediapreviewer',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/nearbyScenic/nearbyScenic',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/pricedesc/pricedesc',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/pricetagnew/pricetagnew',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/qrCodeToast/qrCodeToast',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/realnamepop/realnamepop',{"component":true,"usingComponents":{"cModal":"/pages/hotelplanning/common/components/cModal/cModal","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/roomlayer/roomlayer',{"component":true,"usingComponents":{"gift-info":"/pages/hotelplanning/components/giftinfo/giftinfo","room-special":"/pages/hotelplanning/components/specialroom/specialroom","cimage":"/cwx/component/cimage/cimage","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/roomlist/index',{"component":true,"usingComponents":{"roomlayer":"/pages/hotelplanning/components/roomlayer/roomlayer","price-tag-new":"/pages/hotelplanning/components/pricetagnew/pricetagnew","real-name-pop":"/pages/hotelplanning/components/realnamepop/realnamepop","pricedesc":"/pages/hotelplanning/components/pricedesc/pricedesc","cimage":"/cwx/component/cimage/cimage","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"disableScroll":true});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/specialroom/specialroom',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/storeservice/storeservice',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/waterfall/waterfall',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/weWorkToast/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/webp/webp',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/yoyoToast/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/components/yoyocard/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/feedback/index',{"navigationBarTitleText":"","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{"mp-navigation-bar":"/cwx/component/weui-miniprogram/navigation-bar/navigation-bar","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"disableScroll":true});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/guestservice/index',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/guidelogin/index',{"navigationBarTitleText":"","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{"mp-navigation-bar":"/cwx/component/weui-miniprogram/navigation-bar/navigation-bar","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/location/index',{"navigationBarTitleText":"携程酒店","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/market/assistcutprice/components/assist-button/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/market/assistcutprice/components/checkpoint-swiper/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/market/assistcutprice/components/countdown/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/market/assistcutprice/components/friends-poster/index',{"component":true,"disableScroll":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/market/assistcutprice/components/guest/index',{"usingComponents":{"component-assist-button":"../assist-button/index","component-hotel-waterfall":"../hotel-waterfall/index","component-jump":"../jump/index","component-loading":"../loading/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/market/assistcutprice/components/hotel-waterfall/index',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/market/assistcutprice/components/jump/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/market/assistcutprice/components/loading/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/market/assistcutprice/components/ranking/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/market/assistcutprice/index',{"navigationBarTitleText":"订酒店 用携程","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","usingComponents":{"guest":"./components/guest/index","jump":"./components/jump/index","ranking":"./components/ranking/index","component-assist-button":"./components/assist-button/index","checkpoint-swiper":"./components/checkpoint-swiper/index","countdown":"./components/countdown/index","captcha":"../../../../commonComponent/captcha_min/captcha","captcha-placeholder":"../../../../cwx/component/captcha/captcha","friends-poster":"./components/friends-poster/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","webp":"/pages/hotelplanning/components/webp/webp","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"captcha":"captcha-placeholder"},"enablePullDownRefresh":true});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/market/authorize/index',{"navigationBarTitleText":"携程酒店","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/market/wifi/index',{"navigationBarTitleText":"","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{"mp-navigation-bar":"/cwx/component/weui-miniprogram/navigation-bar/navigation-bar","waterfall":"/pages/hotelplanning/components/waterfall/waterfall","storeservice":"/pages/hotelplanning/components/storeservice/storeservice","coupon":"/pages/hotelplanning/components/coupon/coupon","carModel":"/pages/hotelplanning/components/carModel/carModel","nearbyScenic":"/pages/hotelplanning/components/nearbyScenic/nearbyScenic","qrCodeToast":"/pages/hotelplanning/components/qrCodeToast/qrCodeToast","yoyocard":"/pages/hotelplanning/components/yoyocard/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","yoyo-toast":"/pages/hotelplanning/components/yoyoToast/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"restartStrategy":"homePageAndLatestPage","disableScroll":true});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/roomorder/index',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/roomservice/index',{"navigationBarTitleText":"","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{"mp-navigation-bar":"/cwx/component/weui-miniprogram/navigation-bar/navigation-bar","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/router/index',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/videovip/index',{"usingComponents":{"cToast":"/pages/hotelplanning/common/components/cToast/cToast","mp-navigation-bar":"/cwx/component/weui-miniprogram/navigation-bar/navigation-bar","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"navigationStyle":"custom"});__wxCodeSpace__.addComponentStaticConfig('pages/hotelplanning/weworklanding/index',{"navigationBarTitleText":"添加企微好友","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","navigationStyle":"custom","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addTemplateDependencies("pages/hotelplanning/aggregate/index",["pages/hotelplanning/aggregate/revealPage/index"]);__wxCodeSpace__.addTemplateDependencies("pages/hotelplanning/aggregate/main",["pages/hotelplanning/aggregate/benefit"]);__wxCodeSpace__.addTemplateDependencies("pages/hotelplanning/aggregate/wifiaggregate",["pages/hotelplanning/aggregate/revealPage/index"]);__wxCodeSpace__.addTemplateDependencies("pages/hotelplanning/components/coupon/coupon",["pages/hotelplanning/components/calendar/calendar"]);__wxCodeSpace__.addTemplateDependencies("pages/hotelplanning/components/expanCoupon/expanCoupon",["pages/hotelplanning/components/mangoCard/index"]);__wxCodeSpace__.addTemplateDependencies("pages/hotelplanning/components/mealpack/mealpack",["pages/hotelplanning/components/mealpack/card_templates","pages/hotelplanning/components/mealpack/meal_templates","pages/hotelplanning/components/mealpack/pack_templates"]);__wxCodeSpace__.addTemplateDependencies("pages/hotelplanning/components/roomlayer/roomlayer",["pages/hotelplanning/components/roomlist/templates/deposit/deposit","pages/hotelplanning/components/roomlist/templates/pricedetail/pricedetail","pages/hotelplanning/components/roomlist/templates/roompackage/package"]);__wxCodeSpace__.addTemplateDependencies("pages/hotelplanning/components/roomlist/index",["pages/hotelplanning/components/calendar/calendar","pages/hotelplanning/components/roomlist/templates/filter/filter","pages/hotelplanning/components/roomlist/templates/pricedetail/pricedetail","pages/hotelplanning/components/roomlist/templates/roompackage/package","pages/hotelplanning/components/roomlist/templates/rooms/rooms"]);__wxCodeSpace__.addTemplateDependencies("pages/hotelplanning/components/roomlist/templates/rooms/rooms",["pages/hotelplanning/components/roomlist/templates/roompackage/package"]);__wxCodeSpace__.addTemplateDependencies("pages/hotelplanning/components/storeservice/storeservice",["pages/hotelplanning/components/hotelTitle/hotelTitle"]);__wxCodeSpace__.addTemplateDependencies("pages/hotelplanning/components/yoyoToast/index",["pages/hotelplanning/components/mangoCard/index"]);__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("__COMMON__",["pages/hotelplanning/aggregate/benefit","pages/hotelplanning/aggregate/revealPage/index","pages/hotelplanning/components/calendar/calendar","pages/hotelplanning/components/hotelTitle/hotelTitle","pages/hotelplanning/components/mangoCard/index","pages/hotelplanning/components/mealpack/card_templates","pages/hotelplanning/components/mealpack/meal_templates","pages/hotelplanning/components/mealpack/pack_templates","pages/hotelplanning/components/roomlist/templates/deposit/deposit","pages/hotelplanning/components/roomlist/templates/filter/filter","pages/hotelplanning/components/roomlist/templates/pricedetail/pricedetail","pages/hotelplanning/components/roomlist/templates/roompackage/package","pages/hotelplanning/components/roomlist/templates/rooms/rooms"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_0",["pages/hotelplanning/aggregate/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_1",["pages/hotelplanning/aggregate/main","pages/hotelplanning/components/frontDeskQrCodeToast/frontDeskQrCodeToast","pages/hotelplanning/components/mealpack/mealpack","pages/hotelplanning/components/mediapreviewer/mediapreviewer","pages/hotelplanning/components/weWorkToast/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_10",["pages/hotelplanning/feedback/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_11",["pages/hotelplanning/guestservice/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_12",["pages/hotelplanning/guidelogin/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_13",["pages/hotelplanning/location/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_14",["pages/hotelplanning/market/assistcutprice/components/assist-button/index","pages/hotelplanning/market/assistcutprice/components/checkpoint-swiper/index","pages/hotelplanning/market/assistcutprice/components/countdown/index","pages/hotelplanning/market/assistcutprice/components/friends-poster/index","pages/hotelplanning/market/assistcutprice/components/guest/index","pages/hotelplanning/market/assistcutprice/components/hotel-waterfall/index","pages/hotelplanning/market/assistcutprice/components/jump/index","pages/hotelplanning/market/assistcutprice/components/loading/index","pages/hotelplanning/market/assistcutprice/components/ranking/index","pages/hotelplanning/market/assistcutprice/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_15",["pages/hotelplanning/market/authorize/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_16",["pages/hotelplanning/roomorder/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_17",["pages/hotelplanning/roomservice/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_18",["pages/hotelplanning/router/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_19",["pages/hotelplanning/weworklanding/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_2",["pages/hotelplanning/aggregate/wifiaggregate"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_3",["pages/hotelplanning/autosall/buy/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_4",["pages/hotelplanning/autosall/login/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_5",["pages/hotelplanning/cinvoice/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_6",["pages/hotelplanning/common/components/cMask/cMask","pages/hotelplanning/common/components/cModal/cModal","pages/hotelplanning/components/coupon/coupon","pages/hotelplanning/components/expanCoupon/expanCoupon","pages/hotelplanning/components/giftinfo/giftinfo","pages/hotelplanning/components/pricedesc/pricedesc","pages/hotelplanning/components/pricetagnew/pricetagnew","pages/hotelplanning/components/qrCodeToast/qrCodeToast","pages/hotelplanning/components/realnamepop/realnamepop","pages/hotelplanning/components/roomlayer/roomlayer","pages/hotelplanning/components/roomlist/index","pages/hotelplanning/components/specialroom/specialroom","pages/hotelplanning/components/storeservice/storeservice","pages/hotelplanning/components/waterfall/waterfall","pages/hotelplanning/components/yoyoToast/index","pages/hotelplanning/components/yoyocard/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_7",["pages/hotelplanning/common/components/cToast/cToast","pages/hotelplanning/videovip/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_8",["pages/hotelplanning/components/carModel/carModel","pages/hotelplanning/components/nearbyScenic/nearbyScenic","pages/hotelplanning/market/wifi/index"]);__wxCodeSpace__.initializeCodeChunk("pages/hotelplanning/chunk_9",["pages/hotelplanning/components/webp/webp"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21 || [];
function gz$gwx21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_1)return __WXML_GLOBAL__.ops_cached.$gwx21_1
__WXML_GLOBAL__.ops_cached.$gwx21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'new-right-vip-card'])
Z([[7],[3,'showGetVipCardModal']])
Z([3,'noop'])
Z([3,'right-vip-card-modal'])
Z([[2,'&&'],[[7],[3,'lotteryImg']],[[7],[3,'showLottery']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_1);return __WXML_GLOBAL__.ops_cached.$gwx21_1
}
function gz$gwx21_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_2)return __WXML_GLOBAL__.ops_cached.$gwx21_2
__WXML_GLOBAL__.ops_cached.$gwx21_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'landing'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_2);return __WXML_GLOBAL__.ops_cached.$gwx21_2
}
function gz$gwx21_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_3)return __WXML_GLOBAL__.ops_cached.$gwx21_3
__WXML_GLOBAL__.ops_cached.$gwx21_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'calendar'])
Z([3,'showCalender'])
Z([a,[3,'date-box '],[[2,'&&'],[[7],[3,'isBaseDate']],[1,'date-box-wifi']]])
Z([3,'xcx_hotel_detail_date'])
Z([3,'autotest_xcx_hotel_detail_date'])
Z([[2,'!'],[[7],[3,'isBaseDate']]])
Z([[2,'>='],[[7],[3,'days']],[1,0]])
Z([[7],[3,'showMorningOutTips']])
Z([[7],[3,'showMorningTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_3);return __WXML_GLOBAL__.ops_cached.$gwx21_3
}
function gz$gwx21_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_4)return __WXML_GLOBAL__.ops_cached.$gwx21_4
__WXML_GLOBAL__.ops_cached.$gwx21_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hotel-title'])
Z([3,'hotel-info-container'])
Z([[7],[3,'hotellstar']])
Z([[6],[[7],[3,'multiPointInfo']],[3,'isMultiPointHotel']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_4);return __WXML_GLOBAL__.ops_cached.$gwx21_4
}
function gz$gwx21_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_5)return __WXML_GLOBAL__.ops_cached.$gwx21_5
__WXML_GLOBAL__.ops_cached.$gwx21_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mango-card'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_5);return __WXML_GLOBAL__.ops_cached.$gwx21_5
}
function gz$gwx21_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_6)return __WXML_GLOBAL__.ops_cached.$gwx21_6
__WXML_GLOBAL__.ops_cached.$gwx21_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'multiple-card'])
Z(z[0])
Z([[2,'>'],[[7],[3,'multipleCardLen']],[1,1]])
Z([3,'pack'])
Z([[7],[3,'multipleCardList']])
Z([3,'pack.basicInfo.productId'])
Z([[9],[[9],[[9],[[8],'pack',[[7],[3,'pack']]],[[8],'canSwiper',[1,true]]],[[8],'last',[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'multipleCardList']],[3,'length']],[1,1]]]]],[[8],'index',[[7],[3,'index']]]])
Z([3,'card-item'])
Z([[9],[[8],'pack',[[6],[[7],[3,'multipleCardList']],[1,0]]],[[8],'index',[1,0]]])
Z(z[7])
Z([[2,'>'],[[7],[3,'multipleCardLen']],[1,3]])
Z(z[7])
Z([3,'gotoProductDetail'])
Z([a,[3,'card-wrapper '],[[2,'&&'],[[2,'&&'],[[7],[3,'canSwiper']],[[2,'!'],[[7],[3,'last']]]],[1,'item-right']],[3,' '],[[2,'&&'],[[6],[[7],[3,'pack']],[3,'hasSave']],[1,'hide-border']]])
Z([3,'1'])
Z([[7],[3,'index']])
Z([3,'2'])
Z([[6],[[7],[3,'pack']],[3,'urlInfo']])
Z([[6],[[7],[3,'pack']],[3,'hasSave']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_6);return __WXML_GLOBAL__.ops_cached.$gwx21_6
}
function gz$gwx21_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_7)return __WXML_GLOBAL__.ops_cached.$gwx21_7
__WXML_GLOBAL__.ops_cached.$gwx21_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'meal-modal'])
Z([3,'index'])
Z([3,'meal'])
Z([[6],[[7],[3,'highStarData']],[3,'mealProductList']])
Z([3,'gotoProductDetail'])
Z([3,'content'])
Z([3,'2'])
Z([[7],[3,'index']])
Z([3,'1'])
Z([[6],[[7],[3,'meal']],[3,'urlInfo']])
Z([3,'content-left'])
Z([3,'center-info'])
Z([[2,'>'],[[6],[[6],[[7],[3,'meal']],[3,'basicInfo']],[3,'soldQuantity']],[1,0]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'meal']],[3,'productPriceInfo']],[3,'originalPrice']],[[2,'!=='],[[6],[[6],[[7],[3,'meal']],[3,'productPriceInfo']],[3,'originalPrice']],[[6],[[6],[[7],[3,'meal']],[3,'productPriceInfo']],[3,'actualPrice']]]])
Z([[2,'||'],[[6],[[6],[[7],[3,'meal']],[3,'productPriceInfo']],[3,'discount']],[[6],[[6],[[7],[3,'meal']],[3,'productPriceInfo']],[3,'reducedAmount']]])
Z([a,[3,'discount-wrapper '],[[2,'&&'],[[6],[[6],[[7],[3,'meal']],[3,'basicInfo']],[3,'isSoldOut']],[1,'sold-out-text sold-out-label']]])
Z([[6],[[6],[[7],[3,'meal']],[3,'productPriceInfo']],[3,'discount']])
Z([[6],[[6],[[7],[3,'meal']],[3,'productPriceInfo']],[3,'reducedAmount']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_7);return __WXML_GLOBAL__.ops_cached.$gwx21_7
}
function gz$gwx21_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_8)return __WXML_GLOBAL__.ops_cached.$gwx21_8
__WXML_GLOBAL__.ops_cached.$gwx21_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pack-modal'])
Z([3,'index'])
Z([3,'pack'])
Z([[6],[[7],[3,'highStarData']],[3,'packProductList']])
Z([3,'gotoProductDetail'])
Z([3,'content-box'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'pack']],[3,'urlInfo']])
Z([3,'content-info'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,1]],[1,'border:none;'],[1,'']])
Z([3,'mealenjoy-wrapper'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'pack']],[3,'basicInfo']],[3,'roomName']],[[6],[[7],[3,'pack']],[3,'mealInfosText']]])
Z([[6],[[6],[[7],[3,'pack']],[3,'basicInfo']],[3,'xItemInfo']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'pack']],[3,'basicInfo']],[3,'roomName']],[[6],[[6],[[7],[3,'pack']],[3,'basicInfo']],[3,'xItemInfo']]])
Z([3,'content-left'])
Z([3,'center-info'])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'pack']],[3,'basicInfo']],[3,'soldQuantity']],[1,0]],[[6],[[6],[[7],[3,'pack']],[3,'basicInfo']],[3,'excitationDesc']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'pack']],[3,'productPriceInfo']],[3,'originalPrice']],[[2,'!=='],[[6],[[6],[[7],[3,'pack']],[3,'productPriceInfo']],[3,'originalPrice']],[[6],[[6],[[7],[3,'pack']],[3,'productPriceInfo']],[3,'actualPrice']]]])
Z([[2,'||'],[[6],[[6],[[7],[3,'pack']],[3,'productPriceInfo']],[3,'discount']],[[6],[[6],[[7],[3,'pack']],[3,'productPriceInfo']],[3,'reducedAmount']]])
Z([a,[3,'discount-wrapper '],[[2,'&&'],[[6],[[6],[[7],[3,'pack']],[3,'basicInfo']],[3,'isSoldOut']],[1,'sold-out-text sold-out-label']]])
Z([[6],[[6],[[7],[3,'pack']],[3,'productPriceInfo']],[3,'discount']])
Z([[6],[[6],[[7],[3,'pack']],[3,'productPriceInfo']],[3,'reducedAmount']])
Z([[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'pack']],[3,'basicInfo']],[3,'isCanReserveNow']]],[[6],[[6],[[7],[3,'pack']],[3,'basicInfo']],[3,'defectiveDesc']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_8);return __WXML_GLOBAL__.ops_cached.$gwx21_8
}
function gz$gwx21_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_9)return __WXML_GLOBAL__.ops_cached.$gwx21_9
__WXML_GLOBAL__.ops_cached.$gwx21_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'deposit-policy-table'])
Z([[6],[[7],[3,'depositPolicyTable']],[3,'rows']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_9);return __WXML_GLOBAL__.ops_cached.$gwx21_9
}
function gz$gwx21_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_10)return __WXML_GLOBAL__.ops_cached.$gwx21_10
__WXML_GLOBAL__.ops_cached.$gwx21_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'quick-filter'])
Z([[6],[[7],[3,'quickFilterIds']],[3,'length']])
Z([3,'dt-filter'])
Z([3,'hotel_filters'])
Z([3,'qs-box'])
Z([[6],[[7],[3,'priceFilter']],[3,'isShown']])
Z([3,'fkey'])
Z([[7],[3,'quickFilterIds']])
Z(z[6])
Z([[6],[[7],[3,'filterSummary']],[[7],[3,'fkey']]])
Z([3,'showFilterLayer'])
Z([3,'filter-btn'])
Z([[7],[3,'hasSelectedItem']])
Z([3,'filter-layer'])
Z([3,'closeFilterLayer'])
Z([3,'noop'])
Z([3,'cmask'])
Z([[2,'!'],[[7],[3,'showFilterLayer']]])
Z([3,'bFilter'])
Z([[7],[3,'filterInfo']])
Z([3,'data.filterId'])
Z([[6],[[7],[3,'bFilter']],[3,'subItems']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_10);return __WXML_GLOBAL__.ops_cached.$gwx21_10
}
function gz$gwx21_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_11)return __WXML_GLOBAL__.ops_cached.$gwx21_11
__WXML_GLOBAL__.ops_cached.$gwx21_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price-detail'])
Z([[7],[3,'showPriceDetail']])
Z([3,'closePriceDetail'])
Z([3,'noop'])
Z([3,'cmask'])
Z(z[3])
Z([3,'price-detail-layer'])
Z([[2,'!'],[[6],[[7],[3,'priceDetail']],[3,'isHourRoom']]])
Z([3,'pd-body'])
Z([3,'content'])
Z([[6],[[7],[3,'priceDetail']],[3,'roomNo']])
Z([[9],[[10],[[7],[3,'priceDetail']]],[[8],'showUnitText',[[2,'&&'],[[2,'>'],[[6],[[7],[3,'dateInfo']],[3,'days']],[1,1]],[[2,'!'],[[6],[[7],[3,'dateInfo']],[3,'isLongRent']]]]]])
Z([3,'cost-detail'])
Z(z[12])
Z([3,'op-box'])
Z([3,'price-item'])
Z([[7],[3,'showUnitText']])
Z([[6],[[7],[3,'priceFloatInfo']],[3,'price']])
Z([[6],[[6],[[6],[[7],[3,'priceFloatInfo']],[3,'roomPrice']],[3,'taxDesc']],[3,'desc']])
Z([[2,'&&'],[[7],[3,'priceCalcItems']],[[6],[[7],[3,'priceCalcItems']],[3,'length']]])
Z([3,'index'])
Z([3,'priceDiscount'])
Z([[6],[[6],[[7],[3,'priceFloatInfo']],[3,'roomPrice']],[3,'priceSections']])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z(z[16])
Z([3,'tr price-avg'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'priceFloatInfo']],[3,'roomPrice']],[3,'priceSum']],[[6],[[6],[[6],[[7],[3,'priceFloatInfo']],[3,'roomPrice']],[3,'priceSum']],[3,'extraTitle']]])
Z([[2,'!=='],[[6],[[6],[[6],[[7],[3,'priceFloatInfo']],[3,'roomPrice']],[3,'priceSum']],[3,'beforeEqualPrice']],[[6],[[6],[[6],[[7],[3,'priceFloatInfo']],[3,'roomPrice']],[3,'priceSum']],[3,'price']]])
Z([[2,'&&'],[[2,'!=='],[[6],[[6],[[6],[[7],[3,'priceFloatInfo']],[3,'roomPrice']],[3,'priceSum']],[3,'beforeEqualPrice']],[[6],[[6],[[6],[[7],[3,'priceFloatInfo']],[3,'roomPrice']],[3,'priceSum']],[3,'price']]],[[6],[[6],[[6],[[7],[3,'priceFloatInfo']],[3,'roomPrice']],[3,'priceSum']],[3,'tips']]])
Z([[9],[[10],[[7],[3,'priceFloatInfo']]],[[8],'showUnitText',[[7],[3,'showUnitText']]]])
Z([3,'tax-module'])
Z(z[30])
Z([[6],[[7],[3,'taxFee']],[3,'priceSum']])
Z([3,'tax-box'])
Z(z[16])
Z([[6],[[7],[3,'taxFee']],[3,'priceSections']])
Z(z[35])
Z([[6],[[7],[3,'item']],[3,'priceItems']])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([[7],[3,'priceSum']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_11);return __WXML_GLOBAL__.ops_cached.$gwx21_11
}
function gz$gwx21_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_12)return __WXML_GLOBAL__.ops_cached.$gwx21_12
__WXML_GLOBAL__.ops_cached.$gwx21_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'packageDesc'])
Z([[2,'&&'],[[7],[3,'roomPackageInfo']],[[6],[[7],[3,'roomPackageInfo']],[3,'packageInfoList']]])
Z([[6],[[7],[3,'roomPackageInfo']],[3,'packageInfoList']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,3]],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,2]],[[6],[[7],[3,'item']],[3,'extension']]],[[6],[[6],[[7],[3,'item']],[3,'extension']],[3,'meal']]]])
Z([3,'packageDetailLayer'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'xItem']],[3,'menuTitle']],[[6],[[7],[3,'xItem']],[3,'menuInfos']]],[[6],[[6],[[7],[3,'xItem']],[3,'menuInfos']],[3,'length']]])
Z([3,'midx'])
Z([3,'menu'])
Z([[6],[[7],[3,'xItem']],[3,'menuInfos']])
Z([[7],[3,'showMoreMenu']])
Z([[6],[[7],[3,'menu']],[3,'limitTips']])
Z([3,'idx'])
Z([3,'xElement'])
Z([[6],[[7],[3,'xItem']],[3,'elements']])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'xElement']],[3,'type']],[1,'7']],[[2,'>'],[[6],[[6],[[7],[3,'xElement']],[3,'value']],[3,'length']],[1,26]]],[[7],[3,'showToggleBtn']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_12);return __WXML_GLOBAL__.ops_cached.$gwx21_12
}
function gz$gwx21_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_13)return __WXML_GLOBAL__.ops_cached.$gwx21_13
__WXML_GLOBAL__.ops_cached.$gwx21_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tilingroom'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'fromLS']],[[2,'==='],[[6],[[7],[3,'subRoom']],[3,'status']],[1,1]]],[1,'toBooking'],[1,'showRoomLayer']])
Z([3,'tilling-room'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'keyMap']],[3,'key']])
Z([[6],[[7],[3,'keyMap']],[3,'skey']])
Z([[7],[3,'type']])
Z([3,'xcx_hotel_detail_sellroomdetail'])
Z([3,'autotest_xcx_hotel_detail_sellroomdetail'])
Z([3,'room-item'])
Z([3,'showRoomImgLayer'])
Z([3,'room-img'])
Z(z[4])
Z([3,'noImageTrace'])
Z([[6],[[7],[3,'room']],[3,'id']])
Z([3,'baseroom'])
Z([3,'scaleToFill'])
Z([[2,'||'],[[6],[[7],[3,'room']],[3,'logo']],[1,'/default.jpg']])
Z([[7],[3,'isGuessLike']])
Z([[6],[[7],[3,'subRoom']],[3,'roomNo']])
Z([[2,'&&'],[[6],[[7],[3,'room']],[3,'pictureList']],[[6],[[6],[[7],[3,'room']],[3,'pictureList']],[3,'length']]])
Z([a,[3,'c multi '],[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'subRoom']],[3,'status']],[1,1]],[1,'gray-filter'],[1,'']],[3,' ml176']])
Z([3,'h3 clamp2'])
Z([[6],[[7],[3,'subRoom']],[3,'isCalendarSuite']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'subRoom']],[3,'isCalendarSuite']]],[[6],[[7],[3,'room']],[3,'titleIcon']]])
Z([[6],[[7],[3,'subRoom']],[3,'hourRoomDuration']])
Z([[6],[[7],[3,'subRoom']],[3,'headTag']])
Z([[2,'&&'],[[6],[[7],[3,'subRoom']],[3,'isFriendRecommendRoom']],[[7],[3,'isShareShow']]])
Z([[6],[[7],[3,'subRoom']],[3,'hourInfoName']])
Z([3,'txt-item dt-cell-v f-wrap'])
Z([[6],[[7],[3,'room']],[3,'houseTypeDesc']])
Z([[6],[[7],[3,'subRoom']],[3,'bed']])
Z([[6],[[7],[3,'subRoom']],[3,'maxNum']])
Z([[6],[[7],[3,'room']],[3,'area']])
Z([[6],[[7],[3,'subRoom']],[3,'defectWindow']])
Z([3,'breakfast-area dt-cell-v f-wrap mb0'])
Z([[8],'breakfast',[[2,'||'],[[2,'&&'],[[6],[[7],[3,'subRoom']],[3,'isShowReward']],[[6],[[6],[[7],[3,'subRoom']],[3,'rewardMealInfo']],[3,'mealSummaryDesc']]],[[6],[[7],[3,'subRoom']],[3,'breakfast']]]])
Z([3,'breakfast'])
Z([[8],'cancelPolicyInfo',[[2,'||'],[[6],[[7],[3,'subRoom']],[3,'limitCancelDesc']],[[6],[[7],[3,'subRoom']],[3,'cancelPolicyInfo']]]])
Z([3,'cancelDesc'])
Z([[9],[[8],'roomPackageInfo',[[6],[[7],[3,'subRoom']],[3,'roomPackageInfo']]],[[8],'isGray',[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'subRoom']],[3,'status']],[1,1]],[1,'gray-'],[1,'']]]])
Z([3,'packageDesc'])
Z([3,'layout-reset f-nowrap'])
Z([3,'left-shrink cell-column ft-0'])
Z([3,'width:0'])
Z([[8],'giftInfoList',[[6],[[6],[[7],[3,'subRoom']],[3,'giftInfo']],[3,'packageInfoList']]])
Z([3,'giftTitle'])
Z([3,'cell cell-star f-wrap'])
Z([a,[3,'dt-flexs '],[[2,'?:'],[[6],[[7],[3,'subRoom']],[3,'disAdvantageTag']],[1,'width-95'],[1,'']],[3,' tag-limit pb-14']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[6],[[6],[[7],[3,'subRoom']],[3,'featureTags']],[3,'length']],[[7],[3,'showPresalePackage']]],[[7],[3,'showPlanetStyle']]],[[6],[[7],[3,'subRoom']],[3,'memberBenefits']]],[[6],[[7],[3,'subRoom']],[3,'roomMultiPointInfo']]])
Z([3,'tags-wrap tags-line'])
Z([[8],'roomMultiPointInfo',[[6],[[7],[3,'subRoom']],[3,'roomMultiPointInfo']]])
Z([3,'multiPointTag'])
Z([[9],[[8],'tags',[[6],[[7],[3,'subRoom']],[3,'memberBenefits']]],[[8],'status',[[6],[[7],[3,'subRoom']],[3,'status']]]])
Z([3,'benefitsTag'])
Z([[7],[3,'showPlanetStyle']])
Z([[7],[3,'showPresalePackage']])
Z([3,'ftag'])
Z([[6],[[7],[3,'subRoom']],[3,'featureTags']])
Z([[6],[[7],[3,'ftag']],[3,'icon']])
Z([[8],'room',[[7],[3,'subRoom']]])
Z([3,'roomExtraDesc'])
Z([[6],[[7],[3,'subRoom']],[3,'fromBooking']])
Z([[6],[[7],[3,'subRoom']],[3,'canUseMacaoCoupon']])
Z([[2,'!'],[[7],[3,'hasLogin']]])
Z([[8],'status',[[6],[[7],[3,'subRoom']],[3,'status']]])
Z([3,'notLoginPriceTxt'])
Z([[2,'==='],[[6],[[7],[3,'subRoom']],[3,'status']],[1,1]])
Z([3,'price-layout ln cell-self-end dt-flexs mr16 ml16'])
Z([3,'price2 price-cell f-nowrap'])
Z([[6],[[7],[3,'dateInfo']],[3,'isLongRent']])
Z([[6],[[7],[3,'subRoom']],[3,'priceLabelDesc']])
Z([[2,'>'],[[6],[[7],[3,'subRoom']],[3,'originPrice']],[1,0]])
Z([3,'lnum dt-flexs constant-color'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'dateInfo']],[3,'days']],[1,1]],[[2,'!'],[[6],[[7],[3,'dateInfo']],[3,'isLongRent']]]])
Z([[10],[[7],[3,'subRoom']]])
Z([3,'roomPrice'])
Z([[9],[[9],[[8],'priceLabelExtraDesc',[[6],[[7],[3,'subRoom']],[3,'priceLabelExtraDesc']]],[[8],'keyMap',[[7],[3,'keyMap']]]],[[8],'fromLS',[[7],[3,'fromLS']]]])
Z([3,'taxExtraDesc'])
Z([[2,'&&'],[[6],[[7],[3,'dateInfo']],[3,'isLongRent']],[[6],[[7],[3,'subRoom']],[3,'priceAvg']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hasLogin']],[[6],[[7],[3,'subRoom']],[3,'priceTags']]],[[6],[[6],[[7],[3,'subRoom']],[3,'priceTags']],[3,'length']]])
Z([[2,'?:'],[[7],[3,'fromLS']],[1,''],[1,'starPriceDetailInfo']])
Z([3,'cell-v-end mr16'])
Z(z[4])
Z(z[5])
Z([3,'hotelRoom'])
Z([3,'xcx_xqy_jgdj'])
Z([3,'autotest_xcx_xqy_jgdj'])
Z([[2,'?:'],[[6],[[7],[3,'subRoom']],[3,'isHourRoom']],[1,false],[[7],[3,'fromLS']]])
Z([[6],[[7],[3,'subRoom']],[3,'priceTags']])
Z([[6],[[7],[3,'subRoom']],[3,'roomMultiPointInfo']])
Z([[7],[3,'scanPriceTag']])
Z([[7],[3,'hasLogin']])
Z([[9],[[9],[[9],[[9],[[8],'subRoom',[[7],[3,'subRoom']]],[[8],'keyMap',[[7],[3,'keyMap']]]],[[8],'type',[[7],[3,'type']]]],[[8],'index',[[7],[3,'index']]]],[[8],'fromLS',[[7],[3,'fromLS']]]])
Z([3,'bookingBtn'])
Z(z[15])
Z([3,'room-item room-top'])
Z([a,[3,'b'],z[4]])
Z([a,[3,'top: '],[[7],[3,'mpNavHeight']],[3,'px']])
Z(z[10])
Z(z[11])
Z(z[3])
Z(z[4])
Z(z[6])
Z([3,'xcx_jdxq_wlfc'])
Z([[6],[[7],[3,'room']],[3,'lowPriceIncentive']])
Z(z[20])
Z([3,'toggleSubRoom'])
Z([a,z[21][1],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'minPriceRoom']],[3,'status']],[1,1]],[1,'gray-filter']],[3,' ml176 min-h160']])
Z(z[4])
Z([3,'xcx_hotel_detail_masterroom'])
Z([[6],[[7],[3,'room']],[3,'titleIcon']])
Z([3,'txt-item'])
Z([[6],[[7],[3,'room']],[3,'bed']])
Z([[6],[[7],[3,'room']],[3,'guestDesc']])
Z(z[33])
Z([[6],[[7],[3,'room']],[3,'windowDesc']])
Z([3,'layout-reset'])
Z([3,'left-shrink'])
Z([[2,'||'],[[7],[3,'showPlanetStyle']],[[7],[3,'showPresalePackage']]])
Z([3,'tags-wrap tags-line ft-0'])
Z(z[55])
Z(z[56])
Z([[2,'&&'],[[6],[[7],[3,'room']],[3,'inspireTag']],[[6],[[6],[[7],[3,'room']],[3,'inspireTag']],[3,'title']]])
Z(z[64])
Z([[8],'status',[[6],[[7],[3,'minPriceRoom']],[3,'status']]])
Z(z[66])
Z([3,'price-layout ln'])
Z([[2,'!=='],[[6],[[7],[3,'minPriceRoom']],[3,'status']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'minPriceRoom']],[3,'status']],[1,1]])
Z([3,'price2 price-cell'])
Z(z[70])
Z([[6],[[7],[3,'minPriceRoom']],[3,'priceLabelDesc']])
Z([[2,'>'],[[6],[[7],[3,'minPriceRoom']],[3,'originPrice']],[1,0]])
Z([3,'lnum constant-color'])
Z(z[74])
Z([[10],[[7],[3,'minPriceRoom']]])
Z(z[76])
Z([[2,'!'],[[6],[[7],[3,'minPriceRoom']],[3,'showFuzzyPrice']]])
Z([[9],[[8],'priceLabelExtraDesc',[[6],[[7],[3,'minPriceRoom']],[3,'priceLabelExtraDesc']]],[[8],'fromLS',[[7],[3,'fromLS']]]])
Z(z[78])
Z([[2,'&&'],[[6],[[7],[3,'dateInfo']],[3,'isLongRent']],[[6],[[7],[3,'minPriceRoom']],[3,'priceAvg']]])
Z([[2,'&&'],[[6],[[7],[3,'minPriceRoom']],[3,'priceTags']],[[6],[[6],[[7],[3,'minPriceRoom']],[3,'priceTags']],[3,'length']]])
Z([[7],[3,'fromLS']])
Z([1,true])
Z([[6],[[7],[3,'minPriceRoom']],[3,'priceTags']])
Z([[6],[[7],[3,'minPriceRoom']],[3,'roomMultiPointInfo']])
Z(z[91])
Z([3,'subroom'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'fromLS']],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,1]]],[1,'toBooking'],[1,'showRoomLayer']])
Z([a,[3,'room-item '],[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]],[1,'gray-filter'],[1,'']],[3,' relative']])
Z(z[3])
Z(z[4])
Z(z[5])
Z([3,'true'])
Z(z[6])
Z(z[7])
Z([3,'autotest_detailpage_sonroom'])
Z([[9],[[9],[[8],'room',[[7],[3,'item']]],[[8],'isInspireTagShow',[[2,'!'],[[6],[[7],[3,'room']],[3,'advantageTagInBase']]]]],[[8],'isSoldOut',[[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]]]])
Z([3,'roomAdvantageDesc'])
Z([3,'flex-center f-wrap'])
Z([[6],[[7],[3,'item']],[3,'isCalendarSuite']])
Z([[6],[[7],[3,'item']],[3,'guestDesc']])
Z(z[162])
Z([[8],'breakfast',[[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isShowReward']],[[6],[[6],[[7],[3,'item']],[3,'rewardMealInfo']],[3,'mealSummaryDesc']]],[[6],[[7],[3,'item']],[3,'breakfast']]]])
Z(z[37])
Z([[8],'cancelPolicyInfo',[[2,'||'],[[6],[[7],[3,'item']],[3,'limitCancelDesc']],[[6],[[7],[3,'item']],[3,'cancelPolicyInfo']]]])
Z(z[39])
Z([[6],[[7],[3,'item']],[3,'headTag']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'isFriendRecommendRoom']],[[7],[3,'isShareShow']]])
Z([[6],[[7],[3,'item']],[3,'roomNo']])
Z([[6],[[7],[3,'item']],[3,'hourInfoName']])
Z([[9],[[8],'roomPackageInfo',[[6],[[7],[3,'item']],[3,'roomPackageInfo']]],[[8],'isGray',[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]],[1,'gray-'],[1,'']]]])
Z(z[41])
Z([[8],'giftInfoList',[[6],[[6],[[7],[3,'item']],[3,'giftInfo']],[3,'packageInfoList']]])
Z(z[46])
Z([3,'sub-room-box'])
Z([3,'sub-room-left layout-reset max-width88'])
Z([3,'left-shrink ft-0 overflow'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'featureTags']],[3,'length']],[[7],[3,'showPresalePackage']]],[[7],[3,'showPlanetStyle']]],[[6],[[7],[3,'item']],[3,'memberBenefits']]],[[6],[[7],[3,'item']],[3,'roomMultiPointInfo']]])
Z(z[50])
Z([[8],'roomMultiPointInfo',[[6],[[7],[3,'item']],[3,'roomMultiPointInfo']]])
Z(z[52])
Z([[9],[[8],'tags',[[6],[[7],[3,'item']],[3,'memberBenefits']]],[[8],'status',[[6],[[7],[3,'item']],[3,'status']]]])
Z(z[54])
Z(z[55])
Z(z[56])
Z(z[57])
Z([[6],[[7],[3,'item']],[3,'featureTags']])
Z(z[59])
Z([[8],'room',[[7],[3,'item']]])
Z(z[61])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'room']],[3,'inspireTagInBase']]],[[6],[[7],[3,'item']],[3,'inspireTag']]],[[6],[[6],[[7],[3,'item']],[3,'inspireTag']],[3,'title']]])
Z([[6],[[7],[3,'item']],[3,'fromBooking']])
Z([[6],[[7],[3,'item']],[3,'canUseMacaoCoupon']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,1]])
Z([3,'star multi cell-self-end mr16 ml16'])
Z([3,'price2 price2-detail price-cell'])
Z(z[70])
Z([[6],[[7],[3,'item']],[3,'priceLabelDesc']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'originPrice']],[1,0]])
Z(z[134])
Z(z[74])
Z([[10],[[7],[3,'item']]])
Z(z[76])
Z([[9],[[9],[[8],'priceLabelExtraDesc',[[6],[[7],[3,'item']],[3,'priceLabelExtraDesc']]],[[8],'keyMap',[[7],[3,'keyMap']]]],[[8],'fromLS',[[7],[3,'fromLS']]]])
Z(z[78])
Z([[2,'&&'],[[6],[[7],[3,'dateInfo']],[3,'isLongRent']],[[6],[[7],[3,'item']],[3,'priceAvg']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'priceTags']],[[6],[[6],[[7],[3,'item']],[3,'priceTags']],[3,'length']]])
Z(z[81])
Z([3,'cell-v-end'])
Z(z[4])
Z(z[5])
Z(z[85])
Z(z[86])
Z(z[87])
Z(z[143])
Z([[6],[[7],[3,'item']],[3,'priceTags']])
Z([[6],[[7],[3,'item']],[3,'roomMultiPointInfo']])
Z(z[91])
Z([[9],[[9],[[9],[[9],[[8],'subRoom',[[7],[3,'item']]],[[8],'keyMap',[[7],[3,'keyMap']]]],[[8],'type',[[7],[3,'type']]]],[[8],'index',[[7],[3,'index']]]],[[8],'fromLS',[[7],[3,'fromLS']]]])
Z(z[94])
Z(z[37])
Z([[7],[3,'breakfast']])
Z(z[39])
Z([3,'limitedTime'])
Z([[2,'&&'],[[7],[3,'limitedTimePromotionTip']],[[6],[[7],[3,'limitedTimePromotionTip']],[3,'countdown']]])
Z(z[46])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'giftInfoList']],[[6],[[7],[3,'giftInfoList']],[1,0]]],[[6],[[6],[[7],[3,'giftInfoList']],[1,0]],[3,'name']]])
Z(z[78])
Z([[7],[3,'priceLabelExtraDesc']])
Z(z[94])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'subRoom']],[3,'status']],[1,1]],[[2,'!'],[[7],[3,'fromLS']]]],[1,'toBooking'],[1,'']])
Z([a,[3,'tc '],[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'subRoom']],[3,'status']],[1,1]],[1,'dt-disabled'],[1,'']]])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z([[2,'&&'],[[6],[[7],[3,'subRoom']],[3,'incentiveText']],[[2,'!'],[[7],[3,'comeFrom']]]])
Z(z[67])
Z([[6],[[7],[3,'subRoom']],[3,'isGuarantee']])
Z(z[61])
Z([[2,'||'],[[6],[[7],[3,'room']],[3,'longRentText']],[[6],[[7],[3,'room']],[3,'disAdvantageTag']]])
Z([3,'room-extra-desc'])
Z([[6],[[7],[3,'room']],[3,'longRentText']])
Z([[6],[[7],[3,'room']],[3,'disAdvantageTag']])
Z(z[66])
Z(z[76])
Z(z[54])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'tags']],[[6],[[7],[3,'tags']],[3,'length']]],[[2,'==='],[[7],[3,'status']],[1,1]]])
Z([[6],[[6],[[7],[3,'tags']],[1,0]],[3,'icon']])
Z(z[159])
Z([3,'room-advantage'])
Z([[2,'&&'],[[6],[[7],[3,'room']],[3,'isRecommend']],[[2,'!'],[[7],[3,'baseRoom']]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'room']],[3,'roomInspireInfo']],[[6],[[6],[[7],[3,'room']],[3,'roomInspireInfo']],[3,'limitedTimePromotionTip']]],[[6],[[6],[[6],[[7],[3,'room']],[3,'roomInspireInfo']],[3,'limitedTimePromotionTip']],[3,'countdown']]])
Z([[9],[[8],'limitedTimePromotionTip',[[2,'&&'],[[6],[[7],[3,'room']],[3,'roomInspireInfo']],[[6],[[6],[[7],[3,'room']],[3,'roomInspireInfo']],[3,'limitedTimePromotionTip']]]],[[8],'baseRoom',[[7],[3,'baseRoom']]]])
Z(z[225])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'room']],[3,'advantageTag']],[[6],[[6],[[7],[3,'room']],[3,'advantageTag']],[3,'title']]],[[7],[3,'isInspireTagShow']]])
Z([[2,'&&'],[[7],[3,'baseRoom']],[[2,'!'],[[6],[[7],[3,'room']],[3,'isPresaleRoom']]]])
Z(z[52])
Z([[2,'&&'],[[7],[3,'roomMultiPointInfo']],[[6],[[7],[3,'roomMultiPointInfo']],[3,'isMultiPoint']]])
Z([[6],[[7],[3,'roomMultiPointInfo']],[3,'icon']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_13);return __WXML_GLOBAL__.ops_cached.$gwx21_13
}
__WXML_GLOBAL__.ops_set.$gwx21=z;
__WXML_GLOBAL__.ops_init.$gwx21=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/hotelplanning/aggregate/benefit.wxml','./pages/hotelplanning/aggregate/revealPage/index.wxml','./pages/hotelplanning/components/calendar/calendar.wxml','./pages/hotelplanning/components/hotelTitle/hotelTitle.wxml','./pages/hotelplanning/components/mangoCard/index.wxml','./pages/hotelplanning/components/mealpack/card_templates.wxml','./pages/hotelplanning/components/mealpack/meal_templates.wxml','./pages/hotelplanning/components/mealpack/pack_templates.wxml','./pages/hotelplanning/components/roomlist/templates/deposit/deposit.wxml','./pages/hotelplanning/components/roomlist/templates/filter/filter.wxml','./pages/hotelplanning/components/roomlist/templates/pricedetail/pricedetail.wxml','./pages/hotelplanning/components/roomlist/templates/roompackage/package.wxml','./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml','../roompackage/package.wxml'];d_[x[0]]={}
d_[x[0]]["new-right-vip-card"]=function(e,s,r,gg){
var z=gz$gwx21_1()
var b=x[0]+':new-right-vip-card'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/aggregate/benefit.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtouchmove',2,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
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
var m0=function(e,s,r,gg){
var z=gz$gwx21_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["landing"]=function(e,s,r,gg){
var z=gz$gwx21_2()
var b=x[1]+':landing'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/aggregate/revealPage/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx21_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["calendar"]=function(e,s,r,gg){
var z=gz$gwx21_3()
var b=x[2]+':calendar'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/calendar/calendar.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oD=_mz(z,'view',['bindtap',1,'class',1,'data-ubt-key',2,'id',3],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(r,oD)
var oB=_v()
_(r,oB)
if(_oz(z,7,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,8,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx21_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["hotel-title"]=function(e,s,r,gg){
var z=gz$gwx21_4()
var b=x[3]+':hotel-title'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/hotelTitle/hotelTitle.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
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
var m3=function(e,s,r,gg){
var z=gz$gwx21_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["mango-card"]=function(e,s,r,gg){
var z=gz$gwx21_5()
var b=x[4]+':mango-card'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/mangoCard/index.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx21_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["multiple-card"]=function(e,s,r,gg){
var z=gz$gwx21_6()
var b=x[5]+':multiple-card'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/mealpack/card_templates.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var fE=_v()
_(xC,fE)
var cF=function(oH,hG,cI,gg){
var lK=_v()
_(cI,lK)
var aL=_oz(z,7,oH,hG,gg)
var tM=_gd(x[5],aL,e_,d_)
if(tM){
var eN=_1z(z,6,oH,hG,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[5],11,34)
return cI
}
fE.wxXCkey=2
_2z(z,4,cF,e,s,gg,fE,'pack','index','pack.basicInfo.productId')
}
else{xC.wxVkey=2
var bO=_v()
_(xC,bO)
var oP=_oz(z,9,e,s,gg)
var xQ=_gd(x[5],oP,e_,d_)
if(xQ){
var oR=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[5],16,26)
}
var oD=_v()
_(oB,oD)
if(_oz(z,10,e,s,gg)){oD.wxVkey=1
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
d_[x[5]]["card-item"]=function(e,s,r,gg){
var z=gz$gwx21_6()
var b=x[5]+':card-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/mealpack/card_templates.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',12,'class',1,'data-clicktype',2,'data-idx',3,'data-producttype',4,'data-url',5],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,18,e,s,gg)){xC.wxVkey=1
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
var m5=function(e,s,r,gg){
var z=gz$gwx21_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["meal-modal"]=function(e,s,r,gg){
var z=gz$gwx21_7()
var b=x[6]+':meal-modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/mealpack/meal_templates.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_mz(z,'view',['bindtap',4,'class',1,'data-clicktype',2,'data-idx',3,'data-producttype',4,'data-url',5],[],fE,oD,gg)
var cI=_n('view')
_rz(z,cI,'class',10,fE,oD,gg)
var lK=_n('view')
_rz(z,lK,'class',11,fE,oD,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,12,fE,oD,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,13,fE,oD,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
_(cI,lK)
var oJ=_v()
_(cI,oJ)
if(_oz(z,14,fE,oD,gg)){oJ.wxVkey=1
var eN=_n('view')
_rz(z,eN,'class',15,fE,oD,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,16,fE,oD,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,17,fE,oD,gg)){oP.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
_(oJ,eN)
}
oJ.wxXCkey=1
_(oH,cI)
_(cF,oH)
return cF
}
oB.wxXCkey=2
_2z(z,3,xC,e,s,gg,oB,'meal','index','')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx21_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
d_[x[7]]["pack-modal"]=function(e,s,r,gg){
var z=gz$gwx21_8()
var b=x[7]+':pack-modal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/mealpack/pack_templates.wxml"],"",1)
if(p_[b]){_wl(b,x[7]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_mz(z,'view',['bindtap',4,'class',1,'data-idx',2,'data-url',3],[],fE,oD,gg)
var cI=_mz(z,'view',['class',8,'style',1],[],fE,oD,gg)
var lK=_n('view')
_rz(z,lK,'class',10,fE,oD,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,11,fE,oD,gg)){aL.wxVkey=1
var eN=_v()
_(aL,eN)
if(_oz(z,12,fE,oD,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,13,fE,oD,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
_(cI,lK)
var bO=_n('view')
_rz(z,bO,'class',14,fE,oD,gg)
var xQ=_n('view')
_rz(z,xQ,'class',15,fE,oD,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,16,fE,oD,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,17,fE,oD,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(bO,xQ)
var oP=_v()
_(bO,oP)
if(_oz(z,18,fE,oD,gg)){oP.wxVkey=1
var cT=_n('view')
_rz(z,cT,'class',19,fE,oD,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,20,fE,oD,gg)){hU.wxVkey=1
}
var oV=_v()
_(cT,oV)
if(_oz(z,21,fE,oD,gg)){oV.wxVkey=1
}
hU.wxXCkey=1
oV.wxXCkey=1
_(oP,cT)
}
oP.wxXCkey=1
_(cI,bO)
var oJ=_v()
_(cI,oJ)
if(_oz(z,22,fE,oD,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(oH,cI)
_(cF,oH)
return cF
}
oB.wxXCkey=2
_2z(z,3,xC,e,s,gg,oB,'pack','index','')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m7=function(e,s,r,gg){
var z=gz$gwx21_8()
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
d_[x[8]]["deposit-policy-table"]=function(e,s,r,gg){
var z=gz$gwx21_9()
var b=x[8]+':deposit-policy-table'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/deposit/deposit.wxml"],"",1)
if(p_[b]){_wl(b,x[8]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m8=function(e,s,r,gg){
var z=gz$gwx21_9()
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
d_[x[9]]["quick-filter"]=function(e,s,r,gg){
var z=gz$gwx21_10()
var b=x[9]+':quick-filter'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/filter/filter.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',2,'id',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',4,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,9,cI,oH,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
return oJ
}
cF.wxXCkey=2
_2z(z,7,hG,e,s,gg,cF,'fkey','index','fkey')
fE.wxXCkey=1
_(xC,oD)
var tM=_mz(z,'view',['catchtap',10,'class',1],[],e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,12,e,s,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
_(xC,tM)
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
d_[x[9]]["filter-layer"]=function(e,s,r,gg){
var z=gz$gwx21_10()
var b=x[9]+':filter-layer'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/filter/filter.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',14,'catchtouchmove',1,'class',2,'hidden',3],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,21,cF,fE,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
return hG
}
xC.wxXCkey=2
_2z(z,19,oD,e,s,gg,xC,'bFilter','index','data.filterId')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx21_10()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
d_[x[10]]["price-detail"]=function(e,s,r,gg){
var z=gz$gwx21_11()
var b=x[10]+':price-detail'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/pricedetail/pricedetail.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtap',2,'catchtouchmove',1,'class',2],[],e,s,gg)
var oD=_mz(z,'view',['catchtouchmove',5,'class',1],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,7,e,s,gg)){fE.wxVkey=1
}
var cF=_mz(z,'scroll-view',['scrollY',-1,'class',8,'slot',1],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,10,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
var cI=_oz(z,12,e,s,gg)
var oJ=_gd(x[10],cI,e_,d_)
if(oJ){
var lK=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[10],16,30)
hG.wxXCkey=1
_(oD,cF)
fE.wxXCkey=1
_(xC,oD)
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
d_[x[10]]["cost-detail"]=function(e,s,r,gg){
var z=gz$gwx21_11()
var b=x[10]+':cost-detail'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/pricedetail/pricedetail.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
var xC=_n('view')
_rz(z,xC,'class',14,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',15,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,16,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,17,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,18,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,19,e,s,gg)){oB.wxVkey=1
var oH=_v()
_(oB,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_v()
_(aL,eN)
if(_oz(z,23,lK,oJ,gg)){eN.wxVkey=1
var bO=_v()
_(eN,bO)
if(_oz(z,24,lK,oJ,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
}
eN.wxXCkey=1
return aL
}
oH.wxXCkey=2
_2z(z,22,cI,e,s,gg,oH,'priceDiscount','index','')
}
var oP=_n('view')
_rz(z,oP,'class',25,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,26,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,27,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(oP,fS)
if(_oz(z,28,e,s,gg)){fS.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
_(r,oP)
var cT=_v()
_(r,cT)
var hU=_oz(z,30,e,s,gg)
var oV=_gd(x[10],hU,e_,d_)
if(oV){
var cW=_1z(z,29,e,s,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[10],69,18)
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[10]]["tax-module"]=function(e,s,r,gg){
var z=gz$gwx21_11()
var b=x[10]+':tax-module'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/pricedetail/pricedetail.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,32,e,s,gg)){oB.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',33,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,34,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,36,cI,oH,gg)){aL.wxVkey=1
var tM=_v()
_(aL,tM)
if(_oz(z,37,cI,oH,gg)){tM.wxVkey=1
var eN=_v()
_(tM,eN)
if(_oz(z,38,cI,oH,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
}
tM.wxXCkey=1
}
aL.wxXCkey=1
return oJ
}
cF.wxXCkey=2
_2z(z,35,hG,e,s,gg,cF,'item','index','')
fE.wxXCkey=1
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,39,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx21_11()
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
d_[x[11]]["packageDesc"]=function(e,s,r,gg){
var z=gz$gwx21_12()
var b=x[11]+':packageDesc'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/roompackage/package.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,3,cF,fE,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
return hG
}
xC.wxXCkey=2
_2z(z,2,oD,e,s,gg,xC,'item','index','')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[11]]["packageDetailLayer"]=function(e,s,r,gg){
var z=gz$gwx21_12()
var b=x[11]+':packageDetailLayer'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/roompackage/package.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,5,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,9,cF,fE,gg)){cI.wxVkey=1
var oJ=_v()
_(cI,oJ)
if(_oz(z,10,cF,fE,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
}
cI.wxXCkey=1
return hG
}
xC.wxXCkey=2
_2z(z,8,oD,e,s,gg,xC,'menu','midx','')
}
var lK=_v()
_(r,lK)
var aL=function(eN,tM,bO,gg){
var xQ=_v()
_(bO,xQ)
if(_oz(z,14,eN,tM,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
return bO
}
lK.wxXCkey=2
_2z(z,13,aL,e,s,gg,lK,'xElement','idx','')
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m11=function(e,s,r,gg){
var z=gz$gwx21_12()
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
d_[x[12]]["tilingroom"]=function(e,s,r,gg){
var z=gz$gwx21_13()
var b=x[12]+':tilingroom'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-index',2,'data-key',3,'data-skey',4,'data-type',5,'data-ubt-key',6,'id',7],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',9,e,s,gg)
var oD=_mz(z,'view',['catchtap',10,'class',1,'data-key',2],[],e,s,gg)
var oH=_mz(z,'cimage',['lazyLoad',-1,'bindimageerror',13,'data-id',1,'data-type',2,'model',3,'src',4],[],e,s,gg)
_(oD,oH)
var fE=_v()
_(oD,fE)
if(_oz(z,18,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,19,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(oD,hG)
if(_oz(z,20,e,s,gg)){hG.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,oD)
var cI=_n('view')
_rz(z,cI,'class',21,e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',22,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,23,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,24,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(lK,eN)
if(_oz(z,25,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(lK,bO)
if(_oz(z,26,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(lK,oP)
if(_oz(z,27,e,s,gg)){oP.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
_(cI,lK)
var oJ=_v()
_(cI,oJ)
if(_oz(z,28,e,s,gg)){oJ.wxVkey=1
}
var xQ=_n('view')
_rz(z,xQ,'class',29,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,30,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,31,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(xQ,cT)
if(_oz(z,32,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(xQ,hU)
if(_oz(z,33,e,s,gg)){hU.wxVkey=1
}
var oV=_v()
_(xQ,oV)
if(_oz(z,34,e,s,gg)){oV.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
_(cI,xQ)
var cW=_n('view')
_rz(z,cW,'class',35,e,s,gg)
var oX=_v()
_(cW,oX)
var lY=_oz(z,37,e,s,gg)
var aZ=_gd(x[12],lY,e_,d_)
if(aZ){
var t1=_1z(z,36,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[12],51,22)
var e2=_v()
_(cW,e2)
var b3=_oz(z,39,e,s,gg)
var o4=_gd(x[12],b3,e_,d_)
if(o4){
var x5=_1z(z,38,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[12],53,22)
_(cI,cW)
var o6=_v()
_(cI,o6)
var f7=_oz(z,41,e,s,gg)
var c8=_gd(x[12],f7,e_,d_)
if(c8){
var h9=_1z(z,40,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[12],57,21)
var o0=_n('view')
_rz(z,o0,'class',42,e,s,gg)
var oBB=_mz(z,'view',['class',43,'style',1],[],e,s,gg)
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,46,e,s,gg)
var eFB=_gd(x[12],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,45,e,s,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[12],64,38)
var oHB=_n('view')
_rz(z,oHB,'class',47,e,s,gg)
var oJB=_n('view')
_rz(z,oJB,'class',48,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,49,e,s,gg)){fKB.wxVkey=1
var oNB=_n('view')
_rz(z,oNB,'class',50,e,s,gg)
var lQB=_v()
_(oNB,lQB)
var aRB=_oz(z,52,e,s,gg)
var tSB=_gd(x[12],aRB,e_,d_)
if(tSB){
var eTB=_1z(z,51,e,s,gg) || {}
var cur_globalf=gg.f
lQB.wxXCkey=3
tSB(eTB,eTB,lQB,gg)
gg.f=cur_globalf
}
else _w(aRB,x[12],72,50)
var bUB=_v()
_(oNB,bUB)
var oVB=_oz(z,54,e,s,gg)
var xWB=_gd(x[12],oVB,e_,d_)
if(xWB){
var oXB=_1z(z,53,e,s,gg) || {}
var cur_globalf=gg.f
bUB.wxXCkey=3
xWB(oXB,oXB,bUB,gg)
gg.f=cur_globalf
}
else _w(oVB,x[12],74,50)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,55,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(oNB,oPB)
if(_oz(z,56,e,s,gg)){oPB.wxVkey=1
}
var fYB=_v()
_(oNB,fYB)
var cZB=function(o2B,h1B,c3B,gg){
var l5B=_v()
_(c3B,l5B)
if(_oz(z,59,o2B,h1B,gg)){l5B.wxVkey=1
}
l5B.wxXCkey=1
return c3B
}
fYB.wxXCkey=2
_2z(z,58,cZB,e,s,gg,fYB,'ftag','index','')
cOB.wxXCkey=1
oPB.wxXCkey=1
_(fKB,oNB)
}
var a6B=_v()
_(oJB,a6B)
var t7B=_oz(z,61,e,s,gg)
var e8B=_gd(x[12],t7B,e_,d_)
if(e8B){
var b9B=_1z(z,60,e,s,gg) || {}
var cur_globalf=gg.f
a6B.wxXCkey=3
e8B(b9B,b9B,a6B,gg)
gg.f=cur_globalf
}
else _w(t7B,x[12],91,46)
var cLB=_v()
_(oJB,cLB)
if(_oz(z,62,e,s,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(oJB,hMB)
if(_oz(z,63,e,s,gg)){hMB.wxVkey=1
}
fKB.wxXCkey=1
cLB.wxXCkey=1
hMB.wxXCkey=1
_(oHB,oJB)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,64,e,s,gg)){xIB.wxVkey=1
var o0B=_v()
_(xIB,o0B)
var xAC=_oz(z,66,e,s,gg)
var oBC=_gd(x[12],xAC,e_,d_)
if(oBC){
var fCC=_1z(z,65,e,s,gg) || {}
var cur_globalf=gg.f
o0B.wxXCkey=3
oBC(fCC,fCC,o0B,gg)
gg.f=cur_globalf
}
else _w(xAC,x[12],98,46)
}
else if(_oz(z,67,e,s,gg)){xIB.wxVkey=2
var cDC=_n('view')
_rz(z,cDC,'class',68,e,s,gg)
var oFC=_n('view')
_rz(z,oFC,'class',69,e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,70,e,s,gg)){cGC.wxVkey=1
}
var oHC=_v()
_(oFC,oHC)
if(_oz(z,71,e,s,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(oFC,lIC)
if(_oz(z,72,e,s,gg)){lIC.wxVkey=1
}
var aJC=_n('view')
_rz(z,aJC,'class',73,e,s,gg)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,74,e,s,gg)){tKC.wxVkey=1
}
var eLC=_v()
_(aJC,eLC)
var bMC=_oz(z,76,e,s,gg)
var oNC=_gd(x[12],bMC,e_,d_)
if(oNC){
var xOC=_1z(z,75,e,s,gg) || {}
var cur_globalf=gg.f
eLC.wxXCkey=3
oNC(xOC,xOC,eLC,gg)
gg.f=cur_globalf
}
else _w(bMC,x[12],110,54)
tKC.wxXCkey=1
_(oFC,aJC)
cGC.wxXCkey=1
oHC.wxXCkey=1
lIC.wxXCkey=1
_(cDC,oFC)
var oPC=_v()
_(cDC,oPC)
var fQC=_oz(z,78,e,s,gg)
var cRC=_gd(x[12],fQC,e_,d_)
if(cRC){
var hSC=_1z(z,77,e,s,gg) || {}
var cur_globalf=gg.f
oPC.wxXCkey=3
cRC(hSC,hSC,oPC,gg)
gg.f=cur_globalf
}
else _w(fQC,x[12],113,46)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,79,e,s,gg)){hEC.wxVkey=1
}
hEC.wxXCkey=1
_(xIB,cDC)
}
xIB.wxXCkey=1
_(oBB,oHB)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,80,e,s,gg)){lCB.wxVkey=1
var oTC=_mz(z,'view',['catchtap',81,'class',1,'data-key',2,'data-skey',3,'data-type',4,'data-ubt-key',5,'id',6],[],e,s,gg)
var cUC=_mz(z,'price-tag-new',['fromLS',88,'priceCalcItems',1,'roomMultiPointInfo',2,'scanPriceTag',3],[],e,s,gg)
_(oTC,cUC)
_(lCB,oTC)
}
lCB.wxXCkey=1
lCB.wxXCkey=3
_(o0,oBB)
var cAB=_v()
_(o0,cAB)
if(_oz(z,92,e,s,gg)){cAB.wxVkey=1
var oVC=_v()
_(cAB,oVC)
var lWC=_oz(z,94,e,s,gg)
var aXC=_gd(x[12],lWC,e_,d_)
if(aXC){
var tYC=_1z(z,93,e,s,gg) || {}
var cur_globalf=gg.f
oVC.wxXCkey=3
aXC(tYC,tYC,oVC,gg)
gg.f=cur_globalf
}
else _w(lWC,x[12],127,38)
}
cAB.wxXCkey=1
_(cI,o0)
oJ.wxXCkey=1
_(xC,cI)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["baseroom"]=function(e,s,r,gg){
var z=gz$gwx21_13()
var b=x[12]+':baseroom'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',96,'id',1,'style',2],[],e,s,gg)
var xC=_mz(z,'view',['catchtap',99,'class',1,'data-index',2,'data-key',3,'data-type',4,'data-ubt-key',5],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,105,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,106,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
var cF=_mz(z,'view',['catchtap',107,'class',1,'data-key',2,'data-ubt-key',3],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,111,e,s,gg)){hG.wxVkey=1
}
var cI=_n('view')
_rz(z,cI,'class',112,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,113,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,114,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,115,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(cI,tM)
if(_oz(z,116,e,s,gg)){tM.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(cF,cI)
var eN=_n('view')
_rz(z,eN,'class',117,e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',118,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,119,e,s,gg)){xQ.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',120,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,121,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(fS,hU)
if(_oz(z,122,e,s,gg)){hU.wxVkey=1
}
cT.wxXCkey=1
hU.wxXCkey=1
_(xQ,fS)
}
var oR=_v()
_(oP,oR)
if(_oz(z,123,e,s,gg)){oR.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
_(eN,oP)
var bO=_v()
_(eN,bO)
if(_oz(z,124,e,s,gg)){bO.wxVkey=1
var oV=_v()
_(bO,oV)
var cW=_oz(z,126,e,s,gg)
var oX=_gd(x[12],cW,e_,d_)
if(oX){
var lY=_1z(z,125,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[12],171,30)
}
else{bO.wxVkey=2
var aZ=_n('view')
_rz(z,aZ,'class',127,e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,128,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,129,e,s,gg)){e2.wxVkey=1
var o4=_n('view')
_rz(z,o4,'class',130,e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,131,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(o4,o6)
if(_oz(z,132,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(o4,f7)
if(_oz(z,133,e,s,gg)){f7.wxVkey=1
}
var c8=_n('view')
_rz(z,c8,'class',134,e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,135,e,s,gg)){h9.wxVkey=1
}
var cAB=_v()
_(c8,cAB)
var oBB=_oz(z,137,e,s,gg)
var lCB=_gd(x[12],oBB,e_,d_)
if(lCB){
var aDB=_1z(z,136,e,s,gg) || {}
var cur_globalf=gg.f
cAB.wxXCkey=3
lCB(aDB,aDB,cAB,gg)
gg.f=cur_globalf
}
else _w(oBB,x[12],184,20)
var o0=_v()
_(c8,o0)
if(_oz(z,138,e,s,gg)){o0.wxVkey=1
}
h9.wxXCkey=1
o0.wxXCkey=1
_(o4,c8)
x5.wxXCkey=1
o6.wxXCkey=1
f7.wxXCkey=1
_(e2,o4)
}
var tEB=_v()
_(aZ,tEB)
var eFB=_oz(z,140,e,s,gg)
var bGB=_gd(x[12],eFB,e_,d_)
if(bGB){
var oHB=_1z(z,139,e,s,gg) || {}
var cur_globalf=gg.f
tEB.wxXCkey=3
bGB(oHB,oHB,tEB,gg)
gg.f=cur_globalf
}
else _w(eFB,x[12],188,30)
var b3=_v()
_(aZ,b3)
if(_oz(z,141,e,s,gg)){b3.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
b3.wxXCkey=1
_(bO,aZ)
}
bO.wxXCkey=1
_(cF,eN)
var oH=_v()
_(cF,oH)
if(_oz(z,142,e,s,gg)){oH.wxVkey=1
var xIB=_mz(z,'price-tag-new',['fromLS',143,'hideIcon',1,'priceCalcItems',2,'roomMultiPointInfo',3,'scanPriceTag',4],[],e,s,gg)
_(oH,xIB)
}
hG.wxXCkey=1
oH.wxXCkey=1
oH.wxXCkey=3
_(oB,cF)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["subroom"]=function(e,s,r,gg){
var z=gz$gwx21_13()
var b=x[12]+':subroom'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',149,'class',1,'data-index',2,'data-key',3,'data-skey',4,'data-sub',5,'data-type',6,'data-ubt-key',7,'id',8],[],e,s,gg)
var fE=_v()
_(oB,fE)
var cF=_oz(z,159,e,s,gg)
var hG=_gd(x[12],cF,e_,d_)
if(hG){
var oH=_1z(z,158,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[12],206,16)
var cI=_n('view')
_rz(z,cI,'class',160,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,161,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,162,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,163,e,s,gg)){aL.wxVkey=1
}
var bO=_v()
_(cI,bO)
var oP=_oz(z,165,e,s,gg)
var xQ=_gd(x[12],oP,e_,d_)
if(xQ){
var oR=_1z(z,164,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[12],213,18)
var fS=_v()
_(cI,fS)
var cT=_oz(z,167,e,s,gg)
var hU=_gd(x[12],cT,e_,d_)
if(hU){
var oV=_1z(z,166,e,s,gg) || {}
var cur_globalf=gg.f
fS.wxXCkey=3
hU(oV,oV,fS,gg)
gg.f=cur_globalf
}
else _w(cT,x[12],215,18)
var tM=_v()
_(cI,tM)
if(_oz(z,168,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(cI,eN)
if(_oz(z,169,e,s,gg)){eN.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
_(oB,cI)
var xC=_v()
_(oB,xC)
if(_oz(z,170,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,171,e,s,gg)){oD.wxVkey=1
}
var cW=_v()
_(oB,cW)
var oX=_oz(z,173,e,s,gg)
var lY=_gd(x[12],oX,e_,d_)
if(lY){
var aZ=_1z(z,172,e,s,gg) || {}
var cur_globalf=gg.f
cW.wxXCkey=3
lY(aZ,aZ,cW,gg)
gg.f=cur_globalf
}
else _w(oX,x[12],230,16)
var t1=_v()
_(oB,t1)
var e2=_oz(z,175,e,s,gg)
var b3=_gd(x[12],e2,e_,d_)
if(b3){
var o4=_1z(z,174,e,s,gg) || {}
var cur_globalf=gg.f
t1.wxXCkey=3
b3(o4,o4,t1,gg)
gg.f=cur_globalf
}
else _w(e2,x[12],232,16)
var x5=_n('view')
_rz(z,x5,'class',176,e,s,gg)
var o6=_n('view')
_rz(z,o6,'class',177,e,s,gg)
var c8=_n('view')
_rz(z,c8,'class',178,e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,179,e,s,gg)){h9.wxVkey=1
var lCB=_n('view')
_rz(z,lCB,'class',180,e,s,gg)
var eFB=_v()
_(lCB,eFB)
var bGB=_oz(z,182,e,s,gg)
var oHB=_gd(x[12],bGB,e_,d_)
if(oHB){
var xIB=_1z(z,181,e,s,gg) || {}
var cur_globalf=gg.f
eFB.wxXCkey=3
oHB(xIB,xIB,eFB,gg)
gg.f=cur_globalf
}
else _w(bGB,x[12],241,38)
var oJB=_v()
_(lCB,oJB)
var fKB=_oz(z,184,e,s,gg)
var cLB=_gd(x[12],fKB,e_,d_)
if(cLB){
var hMB=_1z(z,183,e,s,gg) || {}
var cur_globalf=gg.f
oJB.wxXCkey=3
cLB(hMB,hMB,oJB,gg)
gg.f=cur_globalf
}
else _w(fKB,x[12],243,38)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,185,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,186,e,s,gg)){tEB.wxVkey=1
}
var oNB=_v()
_(lCB,oNB)
var cOB=function(lQB,oPB,aRB,gg){
var eTB=_v()
_(aRB,eTB)
if(_oz(z,189,lQB,oPB,gg)){eTB.wxVkey=1
}
eTB.wxXCkey=1
return aRB
}
oNB.wxXCkey=2
_2z(z,188,cOB,e,s,gg,oNB,'ftag','index','')
aDB.wxXCkey=1
tEB.wxXCkey=1
_(h9,lCB)
}
var bUB=_v()
_(c8,bUB)
var oVB=_oz(z,191,e,s,gg)
var xWB=_gd(x[12],oVB,e_,d_)
if(xWB){
var oXB=_1z(z,190,e,s,gg) || {}
var cur_globalf=gg.f
bUB.wxXCkey=3
xWB(oXB,oXB,bUB,gg)
gg.f=cur_globalf
}
else _w(oVB,x[12],254,34)
var o0=_v()
_(c8,o0)
if(_oz(z,192,e,s,gg)){o0.wxVkey=1
}
var cAB=_v()
_(c8,cAB)
if(_oz(z,193,e,s,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(c8,oBB)
if(_oz(z,194,e,s,gg)){oBB.wxVkey=1
}
h9.wxXCkey=1
o0.wxXCkey=1
cAB.wxXCkey=1
oBB.wxXCkey=1
_(o6,c8)
var f7=_v()
_(o6,f7)
if(_oz(z,195,e,s,gg)){f7.wxVkey=1
var fYB=_n('view')
_rz(z,fYB,'class',196,e,s,gg)
var o2B=_n('view')
_rz(z,o2B,'class',197,e,s,gg)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,198,e,s,gg)){c3B.wxVkey=1
}
var o4B=_v()
_(o2B,o4B)
if(_oz(z,199,e,s,gg)){o4B.wxVkey=1
}
var l5B=_v()
_(o2B,l5B)
if(_oz(z,200,e,s,gg)){l5B.wxVkey=1
}
var a6B=_n('view')
_rz(z,a6B,'class',201,e,s,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,202,e,s,gg)){t7B.wxVkey=1
}
var e8B=_v()
_(a6B,e8B)
var b9B=_oz(z,204,e,s,gg)
var o0B=_gd(x[12],b9B,e_,d_)
if(o0B){
var xAC=_1z(z,203,e,s,gg) || {}
var cur_globalf=gg.f
e8B.wxXCkey=3
o0B(xAC,xAC,e8B,gg)
gg.f=cur_globalf
}
else _w(b9B,x[12],278,46)
t7B.wxXCkey=1
_(o2B,a6B)
c3B.wxXCkey=1
o4B.wxXCkey=1
l5B.wxXCkey=1
_(fYB,o2B)
var oBC=_v()
_(fYB,oBC)
var fCC=_oz(z,206,e,s,gg)
var cDC=_gd(x[12],fCC,e_,d_)
if(cDC){
var hEC=_1z(z,205,e,s,gg) || {}
var cur_globalf=gg.f
oBC.wxXCkey=3
cDC(hEC,hEC,oBC,gg)
gg.f=cur_globalf
}
else _w(fCC,x[12],281,38)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,207,e,s,gg)){cZB.wxVkey=1
}
var h1B=_v()
_(fYB,h1B)
if(_oz(z,208,e,s,gg)){h1B.wxVkey=1
var oFC=_mz(z,'view',['catchtap',209,'class',1,'data-key',2,'data-skey',3,'data-type',4,'data-ubt-key',5,'id',6],[],e,s,gg)
var cGC=_mz(z,'price-tag-new',['fromLS',216,'priceCalcItems',1,'roomMultiPointInfo',2,'scanPriceTag',3],[],e,s,gg)
_(oFC,cGC)
_(h1B,oFC)
}
cZB.wxXCkey=1
h1B.wxXCkey=1
h1B.wxXCkey=3
_(f7,fYB)
}
f7.wxXCkey=1
f7.wxXCkey=3
_(x5,o6)
var oHC=_v()
_(x5,oHC)
var lIC=_oz(z,221,e,s,gg)
var aJC=_gd(x[12],lIC,e_,d_)
if(aJC){
var tKC=_1z(z,220,e,s,gg) || {}
var cur_globalf=gg.f
oHC.wxXCkey=3
aJC(tKC,tKC,oHC,gg)
gg.f=cur_globalf
}
else _w(lIC,x[12],292,30)
_(oB,x5)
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
d_[x[12]]["breakfast"]=function(e,s,r,gg){
var z=gz$gwx21_13()
var b=x[12]+':breakfast'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,223,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["cancelDesc"]=function(e,s,r,gg){
var z=gz$gwx21_13()
var b=x[12]+':cancelDesc'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml"],"",1)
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
d_[x[12]]["limitedTime"]=function(e,s,r,gg){
var z=gz$gwx21_13()
var b=x[12]+':limitedTime'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,226,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["giftTitle"]=function(e,s,r,gg){
var z=gz$gwx21_13()
var b=x[12]+':giftTitle'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,228,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["taxExtraDesc"]=function(e,s,r,gg){
var z=gz$gwx21_13()
var b=x[12]+':taxExtraDesc'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,230,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["bookingBtn"]=function(e,s,r,gg){
var z=gz$gwx21_13()
var b=x[12]+':bookingBtn'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',232,'class',1,'data-index',2,'data-key',3,'data-skey',4,'data-type',5],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,238,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,239,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
if(_oz(z,240,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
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
d_[x[12]]["roomExtraDesc"]=function(e,s,r,gg){
var z=gz$gwx21_13()
var b=x[12]+':roomExtraDesc'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,242,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',243,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,244,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,245,e,s,gg)){fE.wxVkey=1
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
d_[x[12]]["notLoginPriceTxt"]=function(e,s,r,gg){
var z=gz$gwx21_13()
var b=x[12]+':notLoginPriceTxt'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml"],"",1)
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
d_[x[12]]["roomPrice"]=function(e,s,r,gg){
var z=gz$gwx21_13()
var b=x[12]+':roomPrice'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml"],"",1)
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
d_[x[12]]["benefitsTag"]=function(e,s,r,gg){
var z=gz$gwx21_13()
var b=x[12]+':benefitsTag'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,249,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,250,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["roomAdvantageDesc"]=function(e,s,r,gg){
var z=gz$gwx21_13()
var b=x[12]+':roomAdvantageDesc'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',252,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,253,e,s,gg)){xC.wxVkey=1
}
else if(_oz(z,254,e,s,gg)){xC.wxVkey=2
var fE=_v()
_(xC,fE)
var cF=_oz(z,256,e,s,gg)
var hG=_gd(x[12],cF,e_,d_)
if(hG){
var oH=_1z(z,255,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[12],396,17)
}
else if(_oz(z,257,e,s,gg)){xC.wxVkey=3
}
var oD=_v()
_(oB,oD)
if(_oz(z,258,e,s,gg)){oD.wxVkey=1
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
d_[x[12]]["multiPointTag"]=function(e,s,r,gg){
var z=gz$gwx21_13()
var b=x[12]+':multiPointTag'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,260,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,261,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m12=function(e,s,r,gg){
var z=gz$gwx21_13()
var eN=e_[x[12]].i
_ai(eN,x[13],e_,x[12],2,2)
eN.pop()
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[x[13]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/aggregate/benefit.wxml'] = [$gwx21, './pages/hotelplanning/aggregate/benefit.wxml'];else __wxAppCode__['pages/hotelplanning/aggregate/benefit.wxml'] = $gwx21( './pages/hotelplanning/aggregate/benefit.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/aggregate/revealPage/index.wxml'] = [$gwx21, './pages/hotelplanning/aggregate/revealPage/index.wxml'];else __wxAppCode__['pages/hotelplanning/aggregate/revealPage/index.wxml'] = $gwx21( './pages/hotelplanning/aggregate/revealPage/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/calendar/calendar.wxml'] = [$gwx21, './pages/hotelplanning/components/calendar/calendar.wxml'];else __wxAppCode__['pages/hotelplanning/components/calendar/calendar.wxml'] = $gwx21( './pages/hotelplanning/components/calendar/calendar.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/hotelTitle/hotelTitle.wxml'] = [$gwx21, './pages/hotelplanning/components/hotelTitle/hotelTitle.wxml'];else __wxAppCode__['pages/hotelplanning/components/hotelTitle/hotelTitle.wxml'] = $gwx21( './pages/hotelplanning/components/hotelTitle/hotelTitle.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/mangoCard/index.wxml'] = [$gwx21, './pages/hotelplanning/components/mangoCard/index.wxml'];else __wxAppCode__['pages/hotelplanning/components/mangoCard/index.wxml'] = $gwx21( './pages/hotelplanning/components/mangoCard/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/mealpack/card_templates.wxml'] = [$gwx21, './pages/hotelplanning/components/mealpack/card_templates.wxml'];else __wxAppCode__['pages/hotelplanning/components/mealpack/card_templates.wxml'] = $gwx21( './pages/hotelplanning/components/mealpack/card_templates.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/mealpack/meal_templates.wxml'] = [$gwx21, './pages/hotelplanning/components/mealpack/meal_templates.wxml'];else __wxAppCode__['pages/hotelplanning/components/mealpack/meal_templates.wxml'] = $gwx21( './pages/hotelplanning/components/mealpack/meal_templates.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/mealpack/pack_templates.wxml'] = [$gwx21, './pages/hotelplanning/components/mealpack/pack_templates.wxml'];else __wxAppCode__['pages/hotelplanning/components/mealpack/pack_templates.wxml'] = $gwx21( './pages/hotelplanning/components/mealpack/pack_templates.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/roomlist/templates/deposit/deposit.wxml'] = [$gwx21, './pages/hotelplanning/components/roomlist/templates/deposit/deposit.wxml'];else __wxAppCode__['pages/hotelplanning/components/roomlist/templates/deposit/deposit.wxml'] = $gwx21( './pages/hotelplanning/components/roomlist/templates/deposit/deposit.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/roomlist/templates/filter/filter.wxml'] = [$gwx21, './pages/hotelplanning/components/roomlist/templates/filter/filter.wxml'];else __wxAppCode__['pages/hotelplanning/components/roomlist/templates/filter/filter.wxml'] = $gwx21( './pages/hotelplanning/components/roomlist/templates/filter/filter.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/roomlist/templates/pricedetail/pricedetail.wxml'] = [$gwx21, './pages/hotelplanning/components/roomlist/templates/pricedetail/pricedetail.wxml'];else __wxAppCode__['pages/hotelplanning/components/roomlist/templates/pricedetail/pricedetail.wxml'] = $gwx21( './pages/hotelplanning/components/roomlist/templates/pricedetail/pricedetail.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/roomlist/templates/roompackage/package.wxml'] = [$gwx21, './pages/hotelplanning/components/roomlist/templates/roompackage/package.wxml'];else __wxAppCode__['pages/hotelplanning/components/roomlist/templates/roompackage/package.wxml'] = $gwx21( './pages/hotelplanning/components/roomlist/templates/roompackage/package.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml'] = [$gwx21, './pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml'];else __wxAppCode__['pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml'] = $gwx21( './pages/hotelplanning/components/roomlist/templates/rooms/rooms.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/aggregate/aggregateCore.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0,require("../../../@babel/runtime/helpers/Arrayincludes");var t,o,i=require("../../../@babel/runtime/helpers/slicedToArray"),a=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../../@babel/runtime/helpers/objectWithoutProperties"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),l=require("../../../@babel/runtime/helpers/defineProperty"),d=require("../../../cwx/cwx.js"),u=e(require("../common/apis/restapi")),c=e(require("../common/hpage/hpromise")),h=e(require("../common/trace/smztrace")),p=e(require("../common/commonfunc")),f=e(require("../common/utils/date.js")),w=e(require("../common/commonrest")),v=e(require("../common/utils/storage")),m=e(require("../common/Const.js")),g=["mktshare"],T=require("../components/roomlist/detaildata.js"),S=require("../common/hpage/huser"),I=(require("../common/geo/basegeo"),require("../common/utils/util.js")),x=require("../common/utils/url"),y=m.default.ZERO_WIFI,C=m.default.FRONT_DESK,E=m.default.HIGHSTAR_QR,_=m.default.GROUP_QR;d.cwx.onAppHide((function(){wx.j("r5K");var e=d.cwx.getCurrentPage();e&&e.pageId===m.default.WIFI_AGGREGATE_PAGEID&&e.ubtTrace("189996",{click_type:"2",source:m.default.WIFI_AGGREGATE_SOURCE})}));var R,L,b={hoteldetailAjaxUrl:"gethoteldetail",data:{pageId:"",hotelId:"",codeID:"",allianceid:"",sid:"",unionVipFunc:{},uninonVipType:"",hotelDetail:{},isIPhoneX:!1,showCustomNav:p.default.showCustomNav(),hotelBaseInfo:{},navBarHeight:0,waterModuleSwitch:!1,waterFllowSwitch:!1,showGoTop:!1,inday:f.default.today(),outday:f.default.tomorrow(),continueLiveSwitch:!1,mediaPreviewer:{showMediaPreviewer:!1,title:"",content:""},isSubRoomLayerHidden:!0,refactorList:[],officialuid:"",communityQRCode:{},telephone:"",scrollTopValue:0,hasLogin:!1,noBenefit:!0,enableFullRoomApply:!1,appscan:0,isOrderCode:!1,personalRecommendSwitch:!0,showBenefitList:!1,showBack:!1,disablePlatformDiscount:!1,bannerList:[],isBannerShow:!1,isRwdBannerShow:!1,modals:(t={},l(t,y,!1),l(t,C,!1),l(t,E,!1),l(t,_,!1),t),isShowVipCardToast:!0,isShowSubscribeMessage:!0,showBenefitModal:!1,showWaterfall:!1,continueLive:!1,showLottery:!1,lotteryJumpUrl:"",lotteryImg:"",lotterTitle:"",lotterBtnText:"",devid:"",goodsstock:"",groupQrCodeInfo:{},isShowQuestionnaire:!1,packagePositionSwitch:!1,isShowNewCouponStyle:!1,newCouponABResult:"",isExpand:!1,navbarColor:"",navbarName:"",hotelSubtitle:"",disableRefresh:!0,isYoyoTest:!1,isFromYoyoWifi:!1,isCFirstShow:!0,isShowFreshMask:!1,multiPointInfo:{isMultiPointHotel:!1,multiFactor:"0",multiPointIcon:"https://pages.ctrip.com/hotels/wechat/market/smz/aggregate/multi-point.png"},rewardBanners:[],hasCoupon:!1,bannerInterval:"",extendedStayDiscountTestResut:{}},pageStatus:{afterCouponBooking:!1,needRefreshRoomList:!1,bannerItemStore:[],modalStrategies:(o={},l(o,C,{open:function(){var e,t,o;wx.j("zsM");var i={page:null==this?void 0:this.pageId,masterhotelid:null==this||null===(e=this.data)||void 0===e?void 0:e.hotelId,window_type:null==this||null===(t=this.data)||void 0===t||null===(o=t.communityQRCode)||void 0===o?void 0:o.qrCodeType};h.default.groupModalShow(this,i)},close:function(){wx.j("63q"),this.showHotelTelModal(1)}}),l(o,_,{open:function(){wx.j("VfE"),h.default.groupToastShow(this,{page:this.pageId,masterhotelid:this.data.hotelId,window_type:2})},close:function(){wx.j("JX6"),v.default.setStorage("SMZ_WEWORK_TOAST_SHOW","true"),this.setData(l({},"modals.".concat(_),!1)),this.jumpToWifiListPage()}}),o),hasShowedPop:!1,isDisableCouponModal:!1},onLoad:(L=r(n().mark((function e(){var t,o,i,a,r,l,c,h,p,f,S,y,C,E,_,R,L,b,j,P,A,O,M,N,k,G,D,B,U,H,W,F,V,Q,q,Y,z,K,X,J,Z,$,ee,te,oe,ie,ae,ne,se,re,le,de,ue,ce,he,pe,fe,we,ve,me,ge,Te,Se,Ie,xe,ye,Ce,Ee,_e,Re,Le,be,je,Pe=this,Ae=arguments;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=Ae.length>0&&void 0!==Ae[0]?Ae[0]:{},r=(a=i||{}).a,l=void 0===r?"":r,c=a.b,h=void 0===c?"":c,p=a.eid,f=void 0===p?"":p,S=a.key,y=void 0===S?"":S,C=a.channel,E=void 0===C?"":C,_=a.appscan,R=void 0===_?"":_,L=a.source,b=void 0===L?"":L,a.appid,j=a.allianceid,P=void 0===j?"":j,A=a.sid,O=void 0===A?"":A,M=a.scene,N=void 0===M?"":M,k=a.showcoupon,G=void 0===k?"":k,D=a.mini,B=void 0===D?"":D,U=a.isOpenCouponModal,H=void 0===U?"":U,W=a.devid,F=void 0===W?"":W,V=a.goodsstock,Q=void 0===V?"":V,q=a.fromWifi,Y=void 0===q?"":q,z=m.default.AGGREGATE_SOURCE,K=m.default.EMPLOYEE_SOURCE,X=m.default.AUTO_GET_VIP_CARD_SWITCH,J=m.default.WATERFALL_SWITCH,Z=m.default.SWITCH_SUBSCRIPT,$=m.default.SUBSCRIPT_TEMPLATEIDS_ROOM,ee=m.default.EMPLOYEE_APP_SCAN,te=m.default.SCAN_IN_PRICE_TAG,oe=m.default.ORDER_ROOM_CIKA_SWITCH,ie=m.default.LIVE_IN_CIKA_SWITCH,ae=m.default.QUESTIONNAIRE_HEAD,ne=m.default.QUESTIONNAIRE_TITLE,se=m.default.QUESTIONNAIRE_URL_WEBVIEW,re=m.default.LIMIT_CHOOSE_DAY,le=m.default.CALENDAR_LIMIT_CHOOSE_DAY,de=m.default.CHANGE_RECEIVE_COUPON_TIME_SWITCH,ue=m.default.LOTTERY_BANNER_TITLE,ce=m.default.LOTTERY_BANNER_BUTTON,he=m.default.PACKAGE_POSITION_SWITCH,pe=m.default.HOTEL_INFO_SUBTITLE,m.default.BANNER_ICON_DEFAULT,fe=m.default.DISABLE_REFRESH_SWITCH,we=m.default.MULTI_POINT_TEXT,e.next=5,d.cwx.getPRSetting();case 5:if(ve=e.sent,me=ve.personalRecommendSwitch,ge=void 0===me||me,Te=E&&(E===z||E===K),"smsliving"!==N){e.next=20;break}return e.next=12,u.default.userLastScanHotel();case 12:if(Se=e.sent,Ie=(null!=Se?Se:{}).hotelId,l=xe=void 0===Ie?0:Ie,i.a=xe,this.options.a=xe,xe){e.next=20;break}return this.backToHotelSearchPage(),e.abrupt("return");case 20:ye=this.getIndayOutday(Te),Ce=ye.inday,Ee=ye.outday,this.options=i||{},this.options.b=h,this.scrollTopValue=0,this.source=E||this.source,_e=null!==(t=d.cwx.getCurrentPage())&&void 0!==t?t:{},(Re=null!==(o=_e.options)&&void 0!==o?o:{}).mktshare,Le=s(Re,g),be=x.setParams(_e.route,Le),this.sendPV(E,be),this.traceScene(l,E,b,N,R,B),je=[X,J,Z,$,ee,te,oe,ie,ae,ne,se,re,de,ue,ce,he,pe,fe,we],w.default.getWechatSoaSwitch(je,(function(e){wx.j("2ex");var t=null==e?void 0:e.result,o=!(Te||!t||!t[ae]||!t[ne]||!t[se]);t?(Pe.setData({autoGetVipCard:"1"===t[X],waterFllowSwitch:"1"===t[J],switchUserSubscript:"1"===t[Z],subscriptTemplateIds:JSON.parse(t[$]||"[]")||[],enableFullRoomApply:Te&&1011===d.cwx.scene,appscan:"1"===t[ee]&&"1"===R?1:0,scanPriceTag:t[te]||"",cikaSwitch:Te?"1"===t[oe]:"1"===t[ie],calendarLimitChooseDay:t[re]||le,lotterTitle:t[ue]||"下续住单赢礼品卡，最高价值500元",lotterBtnText:t[ce]||"立即参与",isShowQuestionnaire:o,packagePositionSwitch:"1"===t[he],hotelSubtitle:t[pe]||"尊贵的客人 欢迎入住",disableRefresh:"1"===t[fe],multiPointText:t[we]||"可享#10#倍积分"}),o&&Pe.pageStatus.bannerItemStore.push({bannerModuleName:"questionnaire",moduleType:2,title:t[ae],buttonText:"立即参与",shortTitle:t[ne],url:t[se]}),Pe.createTasksPromise(l,h,!1,!1,F,Q)):I.logException(Pe,1,"getH5SwitchResult",Pe.pageId),Pe.initTrace(l,Pe.source)}),"json"),T.doRequest(i,this.detailLoad.bind(this),this.detailLoadErr.bind(this),this),v.default.setStorage("HAS_SHOWN_YOYO_TOAST",!1),this.setData({hotelId:l,codeID:h,allianceid:P,sid:O,isIPhoneX:I.isIPhoneX(),source:this.source,navBarHeight:this.getNavBarHeight(),materialKey:y,scene:N,wifiPageUrl:be,showBenefitList:G&&"1"===G||"1"===H,eid:f,pageId:this.pageId,personalRecommendSwitch:ge,isOrderCode:Te,inday:Ce,outday:Ee,devid:F,goodsstock:Q,isFromYoyoWifi:"success"===Y});case 35:case"end":return e.stop()}}),e,this)}))),function(){return L.apply(this,arguments)}),sendPV:function(e,t){if(wx.j("ZHH"),e){switch(e){case m.default.HIGH_WIFI_AGGREGATE_SOURCE:this.pageId=m.default.HIGH_WIFI_AGGREGATE_PAGEID;break;case m.default.WIFI_AGGREGATE_SOURCE:this.pageId=m.default.WIFI_AGGREGATE_PAGEID;break;case m.default.AGGREGATE_SOURCE:this.pageId=m.default.AGGREGATE_PAGEID;break;case m.default.EMPLOYEE_SOURCE:this.pageId=m.default.EMPLOYEE_PAGEID}this.ubtSendPV({pageId:this.pageId,url:t})}},traceScene:function(e,t,o,i,a,n){wx.j("hau");var s=t||o||this.source;["moments","ygm","OfficialAccounts","fenxiangbendian"].includes(i)&&(s=i),"1"===a&&(s="appscan"),"ctripwechat"===n&&(s="ctripwechat"),h.default.pageScene(this,{page:this.pageId,scene_value:d.cwx.scene,source:s,masterhotelid:e,sourceFrom:this.source})},getNavBarHeight:function(){wx.j("byP");var e=wx.getSystemInfoSync(),t=0,o=null;try{o=wx.getMenuButtonBoundingClientRect()}catch(e){return console.error(e),t}return o&&e&&(t=2*(o.top-e.statusBarHeight)+o.height+e.statusBarHeight),t},getIndayOutday:function(e){wx.j("GVl");var t=this.options||{},o=t.inday,i=t.outday;t.a;if(!e){var a=new Date;return{inday:o=o||(a.getHours()<14?f.default.today():f.default.tomorrow()),outday:i=i||(a.getHours()<14?f.default.tomorrow():f.default.aftertomorrow())}}return{inday:o||f.default.today(),outday:i||f.default.tomorrow()}},onSaveExitState:function(){return{data:{},expireTimeStamp:Date.now()+1728e5}},onShow:function(){this.pageStatus.afterCouponBooking?(this.reloadCouponList(),this.pageStatus.afterCouponBooking=!1):this.pageStatus.needRefreshRoomList&&(this.reloadRoomList(),this.pageStatus.needRefreshRoomList=!1),this.getLoginStatus(),this.setData({showBack:1089===(null===d.cwx||void 0===d.cwx?void 0:d.cwx.scene)||1001===(null===d.cwx||void 0===d.cwx?void 0:d.cwx.scene)});var e=this.data,t=e.disableRefresh,o=e.isYoyoTest,i=e.modals;t&&o&&i[_]?this.closeCModal({detail:{modalName:_}}):("T"===v.default.getStorage("IS_FIRST_QR")&&this.setData({isShowFreshMask:!0,isCFirstShow:!1}),v.default.getStorage("HAS_SHOWN_YOYO_TOAST")&&this.setData({isFromYoyoWifi:!1}))},detailLoad:function(e){wx.j("v4W");var t=e.isOversea;this.setData({hotelBaseInfo:e,biz:parseInt(this.options.biz)?parseInt(this.options.biz):t?2:1})},detailLoadErr:function(e){wx.j("okX");var t=e?0:1;I.logException(this,t,"gethoteldetail",this.pageId)},transModuleList:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("NZn");var t=e||{},o=t.sourceFunctions,i=void 0===o?[]:o,a=t.unionVip,n=void 0===a?{}:a,s=t.success,r=t.errorMessage,l=void 0===r?"":r,d=t.roomListSwitch,u=void 0!==d&&d,c=t.telephone,h=void 0===c?"":c,p=t.continueLive,f=void 0!==p&&p,w=t.abTest,v=void 0===w?{}:w,g=t.rewardBanners,T={},S=m.default.UNIONVIP_FETCHED;n.hasOpenUnionVip?n.isBlackListHotel||!n.isSwitchEnable?S="":n.hasBindUnionVip?(S=m.default.UNIONVIP_FETCHED,T=n,this.thirdAuthorize(),this.notToXshuai||this.xshuaiToWifi()):(S=m.default.UNIONVIP_PENDING,T=n):S="";var I="";return"250408_HTL_qwcy"===v.abName&&(I=v.abResult),{unionVipFunc:T,uninonVipType:S,continueLiveSwitch:u&&S,refactorList:i,isSuccessModule:s,errorMessage:l,telephone:h,continueLive:f,newCouponABResult:I,rewardBanners:g}},createTasksPromise:(R=r(n().mark((function e(t,o){var i,a,s,r,l,h,p,f,w,g,T,x,y,C,E=this,_=arguments;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=_.length>2&&void 0!==_[2]&&_[2],a=_.length>3&&void 0!==_[3]&&_[3],s=_.length>4&&void 0!==_[4]?_[4]:"",r=_.length>5&&void 0!==_[5]?_[5]:"0",wx.j("zpV"),m.default.SEND_MESSAGE_DOWNLOAD_TEST,m.default.CID_AB_TEST,l=v.default.getStorage("SMZ_WEWORK_TOAST_SHOW"),(h=[]).push(u.default.getSmzModuleListV3({hotelId:t,codeID:o,source:this.getModuleSource(),unionId:d.cwx.cwx_mkt.unionid,devId:s,goodsStockStatus:r})),p=this.data,f=p.sid,w=p.allianceid,g=p.inday,T=p.outday,h.push(u.default.getCouponRight({hotelId:t,sid:f?f.toString():"",aid:w?w.toString():"",checkIn:g,checkOut:T})),this.data.isOrderCode||this.displayLottery(),l){e.next=18;break}return e.next=15,S.checkLoginStatus(!0);case 15:y=e.sent,C=this.data.wifiPageUrl,y&&!this.data.isOrderCode&&h.push(u.default.getGroupEntryQrCode({scene:null===(x=this.options)||void 0===x?void 0:x.scene,masterHotelId:t,unionId:d.cwx.cwx_mkt.unionid,wifiPageUrl:C,wifiListPageUrl:this.getWifiListPageUrl()}));case 18:c.default.all(h).then((function(e){wx.j("7Gc"),E.handleCreateTasks(e,i,a),E.checkException(e)&&I.logException(E,1,"SmzGetModuleListV3",E.pageId)}));case 19:case"end":return e.stop()}}),e,this)}))),function(e,t){return R.apply(this,arguments)}),getModuleSource:function(){wx.j("bz2");var e=this.source;return this.source===m.default.HIGH_WIFI_AGGREGATE_SOURCE?e="high_star":this.source===m.default.WIFI_AGGREGATE_SOURCE?e="not_high_star":this.source===m.default.AGGREGATE_SOURCE&&(e="front_desk"),e},initTrace:function(e,t){var o=this;wx.j("5RK"),d.cwx.mkt.getUnion((function(i){wx.j("8QT");var a=(null==i?void 0:i.allianceid)||"",n=(null==i?void 0:i.sid)||"";o.setData({allianceid:a,sid:n}),h.default.pageLoad(o,{hotelId:e,source:t,allianceid:a,sid:n})}))},onShareAppMessage:function(e){var t=this.data,o=t.hotelBaseInfo,i=void 0===o?{}:o,a=t.inday,n=t.outday,s=t.biz,r=t.source,l=i||{},u=l.commentScore,c=l.commentTags,h=l.name,p=void 0===h?"":h,f=l.shareLogo,w=this.options,v=w.a,m=w.b,g=w.allianceid,T=w.sid,S=w.eid,I=w.channel;this.ubtTrace("189996",{click_type:"3",source:this.source,sourceFrom:r,id:v,inday:a,outday:n,biz:s,subtab:1===s?"inland":"oversea",isctripshare:"button"===(null==e?void 0:e.from)?"T":"F"});var x="";if(u>3.5){var y=c&&c.length>0?c[0]+",":"";x="评分"+u.toFixed(1)+"分,"+y+p}else x="在吗？我发现了一家超棒的酒店，"+p;var C="/".concat(this.route,"?a=").concat(v,"&b=").concat(m,"&allianceid=").concat(g,"&sid=").concat(T,"&eid=").concat(S,"&channel=").concat(I);return d.cwx.clientID&&(C+="&sf=".concat(d.cwx.clientID)),{bu:"hotel",title:x,desc:"住得好一点，很有必要，携程让你的每一天都成为一种享受",path:C,imageUrl:f||""}},handleScrollToLower:function(e){wx.j("nha"),this.waterfallInfo&&this.waterfallInfo.getListMore()},onMainVersionScroll:function(e){var t;wx.j("VB8");var o=(null==e||null===(t=e.detail)||void 0===t?void 0:t.scrollTop)||0;o>60&&this.setData({showGoTop:!!(o>600)}),this.scrollTopValue=o,this.data.isShowNewCouponStyle&&this.setData({navbarColor:o>160?"#fff":"",navbarName:o>160?"订酒店  用携程":""})},handleCreateTasks:function(){var e,t,o,i,n,s=this,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],l=arguments.length>1&&void 0!==arguments[1]&&arguments[1];wx.j("YzL");var d=r[0],u=this.transModuleList(d),c=u.unionVipFunc,p=u.uninonVipType,f=u.continueLiveSwitch,w=u.refactorList,g=u.isSuccessModule,T=u.telephone,S=u.errorMessage,I=u.continueLive,x=u.newCouponABResult,y=u.rewardBanners,C=w.find((function(e){return"35"===e.id})),E=d||{},_=E.abTestClient,R=void 0===_?[]:_,L=R.find((function(e){return"250606_HTL_wifihotel"===e.abName}))||{},b=1===(null===(e=d.communityQRCode)||void 0===e?void 0:e.qrCodeType);b&&this.pageStatus.bannerItemStore.push(a(a({bannerModuleName:"communityQRCode"},d.communityQRCode),{},{moduleType:1}));var j=m.default.EMPLOYEE_SOURCE;m.default.WIFI_AGGREGATE_SOURCE,m.default.HIGH_WIFI_AGGREGATE_SOURCE;this.source===j&&this.setData({isShowVipCardToast:!1,isShowSubscribeMessage:!1});var P=null!==(t=r[2])&&void 0!==t?t:{};P&&this.handleGroupQrCodeRes(x);var A=r[1]||{},O=A.rightItemList,M=void 0===O?[]:O,N=A.coupons,k=void 0===N?{}:N,G=A.showPopup,D=void 0!==G&&G,B=A.activityList,U=void 0===B?[]:B,H=this.pageStatus,W=H.hasShowedPop,F=void 0!==W&&W,V=H.isDisableCouponModal,Q=void 0!==V&&V,q=[m.default.WIFI_AGGREGATE_SOURCE,m.default.HIGH_WIFI_AGGREGATE_SOURCE].includes(this.source);if(!l){var Y,z=!F&&q&&D&&!Q;if(this.setData({rightItemList:M,coupons:k,showBenefitModal:z}),z)this.pageStatus.hasShowedPop=!0,h.default.showRightModal(this,{is_coupon_card_show:(null==k?void 0:k.length)||0,rights:(null==M?void 0:M.length)||0,is_lottery_draw_show:this.data.showLottery?"1":"0",coupon_id:JSON.stringify((null==k||null===(Y=k.couponInfoList)||void 0===Y?void 0:Y.map((function(e){return e.couponFrom})))||[])})}var K=["B"].includes(x),X=null!==(o=(null==y?void 0:y.length)>0&&y[0].icon)&&void 0!==o&&o,J=null==y?void 0:y.find((function(e){return 10===e.type})),Z=null!==(i=null==y||null===(n=y[0])||void 0===n?void 0:n.carouselTime)&&void 0!==i?i:"4000";J&&v.default.setStorage("MANGO_BANNER_ITEM",J),this.setData({refactorList:w,unionVipFunc:c,uninonVipType:p,waterModuleSwitch:d.waterModuleSwitch,communityQRCode:d.communityQRCode||{},continueLiveSwitch:f,disablePlatformDiscount:!!C&&!C.open,extendedStayDiscountTestResut:L,bannerList:this.pageStatus.bannerItemStore.sort((function(e,t){return e.moduleType-t.moduleType})),isBannerShow:this.pageStatus.bannerItemStore.length>0&&!S,telephone:T,continueLive:I,groupQrCodeInfo:P,newCouponABResult:x,isShowNewCouponStyle:!q||["B"].includes(x),isYoyoTest:K,rewardBanners:y,isRwdBannerShow:X,bannerInterval:Z},(function(){wx.j("ISb"),s.traceBannerExpose()})),this.getLotteryUrl(I,U[0],K,y),!g&&S&&this.showEmptyModule(S),this.waterfallInfo=this.selectComponent("#waterfallInfo")},backToHotelSearchPage:function(){wx.j("du3"),this.ubtTrace("189996",{click_type:"4",source:this.source,sourceFrom:this.data.source}),d.cwx.redirectTo({url:"/pages/hotelsearch/search/index?sourcefromtag=hotelplanning"})},showEmptyModule:function(e){wx.j("PUj"),d.cwx.showModal({content:e,showCancel:!1,confirmText:"知道了",success:function(e){}})},goTop:function(){wx.j("PYZ");this.setData({scrollTopValue:0,showGoTop:!1})},handleTopIcon:function(e){wx.j("lkt");var t=(null==e?void 0:e.detail)||!1;this.setData({showGoTop:t&&!!(this.scrollTopValue>600)})},noop:function(){wx.j("uQk")},closeMediaPreviewer:function(){wx.j("ICK"),this.setData({"mediaPreviewer.showMediaPreviewer":!1})},handleClickExplore:function(e){wx.j("NPz");var t=(null==e?void 0:e.detail)||{},o=t.dataType,i=t.title,a=t.mediaTitle,n=(t.content,t.detailPictureUrlList),s=t.avatarUrl,r=t.authorTypeName,l=t.authorTypeClass,u=t.nickName,c=t.authorLevel,h=t.h5Url,p=t.wxUrl,f="";"1"===c?f="https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/yellow_vip.png":"2"===c&&(f="https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/blue_vip.png");var w={jumpurl:p||h,biztype:1===o?"guidence":2===o?"comment":"",masterhotelid:this.data.hotelId,sourceFrom:this.data.source};if(this.ubtTrace("188485",w),2===o&&this.setData({"mediaPreviewer.showMediaPreviewer":!0,"mediaPreviewer.title":a,"mediaPreviewer.content":i,"mediaPreviewer.mediaList":n,"mediaPreviewer.authorInfo":{avatarUrl:s,authorTypeName:r,authorTypeClass:l,nickName:u,authorLevel:c,authorVipIcon:f}}),1===o){if(p)return void d.cwx.navigateTo({url:p});if(h)return void d.cwx.navigateTo({url:"/pages/hotel/components/webview/webview?data="+JSON.stringify({url:encodeURIComponent(h)})});this.setData({"mediaPreviewer.showMediaPreviewer":!0,"mediaPreviewer.title":a,"mediaPreviewer.content":i,"mediaPreviewer.mediaList":n,"mediaPreviewer.authorInfo":{avatarUrl:s,authorTypeName:r,authorTypeClass:l,nickName:u,authorLevel:c,authorVipIcon:f}})}},triggerRoomLayer:function(){wx.j("5ka"),this.setData({isSubRoomLayerHidden:!this.data.isSubRoomLayerHidden})},reloadRoomList:function(){wx.j("YoO");var e=this.selectComponent("#room-list-new");e&&e.reqRoomList()},reloadCouponList:function(){wx.j("FhY");var e=this.selectComponent("#coupon-list");e&&e.checkCouponStatus()},reloadExpanCouponList:function(){wx.j("IS0");var e=this.selectComponent("#coupon-list");null==e||e.refreshExpanCouponList()},checkException:function(e){return wx.j("bOa"),!e||!1===e.result},logRoomException:function(e){wx.j("1ai");var t=null==e?void 0:e.detail;t&&I.logException(this,t.type,t.errVal,this.pageId)},resetInAndOutDay:function(e){wx.j("QjS");var t=this;e&&e.detail&&t.setData({inday:e.detail.inDay,outday:e.detail.outDay},(function(){wx.j("8ou");var e=t.selectComponent("#coupon-list");e&&(e.pageOnload(),null==e||e.refreshExpanCouponList())}))},openQrCodeModal:function(){wx.j("9mb"),this.openCModal({detail:{modalName:E}})},callPhone:function(){wx.j("8oV");var e={detail:{modalName:m.default.FRONT_DESK}};this.closeCModal(e)},showHotelTelModal:function(e){wx.j("GRH");var t={page:this.pageId,source:e,masterhotelid:this.data.hotelId};h.default.callPhoneClick(this,t);var o=this.data.telephone;o?d.cwx.makePhoneCall({phoneNumber:o}):d.cwx.showToast({title:"电话补录中",icon:"none",duration:2e3})},showNoWifiHotelTelModal:function(){wx.j("nUm"),this.showHotelTelModal(2)},receiveCouponBooking:function(){wx.j("ril"),this.pageStatus.afterCouponBooking=!0,this.pageStatus.needRefreshRoomList=!0},onToggleSubRoom:function(e){wx.j("yQl");var t=((null==e?void 0:e.detail)||{}).rect,o=((void 0===t?{}:t)||{}).top,i=this.data.navBarHeight,a=this.scrollTopValue+o-i;a>0&&i>0&&o>0&&this.scrollTopValue>=0&&this.setData({scrollTopValue:a})},onVipCardModalClose:function(){var e=this;return r(n().mark((function t(){return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("X98"),e.data.isShowSubscribeMessage){t.next=3;break}return t.abrupt("return");case 3:e.openSubscribeMessage(e.postUserSubsInfo.bind(e),null,(function(){}));case 4:case"end":return t.stop()}}),t)})))()},onGetVipCardSuccess:function(){wx.j("MJi");var e=this.selectComponent("#coupon-list");e&&e.pageOnload(),this.reloadRoomList()},onGetVipCardFinish:function(){wx.j("gvl"),this.notToXshuai=!0,this.thirdAuthorize(),this.xshuaiToWifi();var e=this.data,t=e.hotelId,o=e.devId,i=e.goodsstock;this.createTasksPromise(t,this.options.b,!0,!1,o,i)},setVipLayerShow:function(){wx.j("c6A");var e=this.selectComponent("#yoyocard");e&&e.setVipLayerShow&&e.setVipLayerShow()},goLogin:function(){wx.j("Fvn");var e=this;S.login({param:{IsAuthentication:"F"},callback:function(t){if(wx.j("7F8"),t&&"0"===t.ReturnCode){var o=e.data,i=o.hotelId,a=o.codeID,n=o.devId,s=o.goodsstock;e.createTasksPromise(i,a,!1,!0,n,s),e.reloadCouponList(),e.reloadExpanCouponList()}}})},getLoginStatus:function(){var e=this;wx.j("Ebd"),S.checkLoginStatus(!0).then((function(t){wx.j("dHG"),e.setData({hasLogin:t})}))},updateNoBenefit:function(e){wx.j("d4A"),e&&e.detail&&this.setData({noBenefit:e.detail.noBenefit})},callXShuaiAuthorize:function(){wx.j("fTF");var e=this.options,t=e.scene,o=e.codefrom;if("xshuai"===t){var a=null==o?void 0:o.split("_"),n=i(a,2),s=(n[0],n[1]);"Tp"!==s?u.default.videoRoom({codefrom:o}).then((function(e){wx.j("vYZ"),"0"===e.code&&"Vod"===s&&d.cwx.showToast({title:"已解锁播放权益",icon:"none",duration:3e3})})):this.xshuaiWifi=o}},noImageTrace:function(e){var t,o;wx.j("pBq");var i=(null==e||null===(t=e.detail)||void 0===t?void 0:t.errMsg)||"",a={page:this.pageId,type:(null==e||null===(o=e.detail)||void 0===o?void 0:o.type)||""};h.default.logNoImageTrace(this,a),i&&!/(R|C|D|W|Z|X|Y)_/.test(i)&&h.default.logNoCropImageTrace(this,a)},xshuaiToWifi:function(){wx.j("5Rs");var e=this.options,t=e.tpid,o=void 0===t?"":t,i=e.scene;this.xshuaiWifi&&d.cwx.navigateTo({url:"../market/wifi/index?hotelId=".concat(this.data.hotelId,"&codeID=").concat(this.data.codeID,"&aid=").concat(this.data.allianceid,"&sid=").concat(this.data.sid,"&sourceFrom=").concat(this.data.sourceFrom,"&materialKey=").concat(this.data.materialKey,"&xshuaiWifi=").concat(this.xshuaiWifi,"&tpid=").concat(o,"&scene=").concat(i)})},callEsportsAuthorize:function(){wx.j("tOk");var e=this.options,t=e.scene,o=e.devid,i=void 0===o?"":o;"esports"===t&&u.default.esportsRoom({devid:i}).then((function(e){wx.j("Z91"),0==((null==e?void 0:e.data)||{}).code&&d.cwx.showToast({title:"海量游戏权益已解锁",icon:"none",duration:3e3})}))},callThirdAuthorize:function(){wx.j("Flj");var e=this.options,t=e.scene,o=e.devid,a=void 0===o?"":o,n=e.codefrom,s=void 0===n?"":n,r=e.tpid;if("third"===t){var l=null==s?void 0:s.split("_"),c=i(l,2),h=(c[0],c[1]),p=null==a?void 0:a.split("_"),f=i(p,2),w=(f[0],f[1]);"Tp"!==h?"Tp"!==w?u.default.getThirdPartyUrl({appid:r,devid:s||a}).then((function(e){wx.j("kPt");var t=(null==e?void 0:e.data)||{},o=t.code,i=t.toast,a=void 0===i?"已解锁":i;0===o&&d.cwx.showToast({title:a,icon:"none",duration:3e3})})):this.xshuaiWifi=a:this.xshuaiWifi=s}},thirdAuthorize:function(){wx.j("VWh"),this.callXShuaiAuthorize(),this.callEsportsAuthorize(),this.callThirdAuthorize()},handleGotoQuestionnaire:function(){wx.j("XDM");var e=this.data,t=e.isYoyoTest,o=e.rewardBanners,i=e.bannerList,a={};a=t?(null==o?void 0:o.find((function(e){return 30===(null==e?void 0:e.type)})))||{}:(null==i?void 0:i.find((function(e){return"questionnaire"===(null==e?void 0:e.bannerModuleName)})))||{};var n=JSON.stringify({url:encodeURIComponent(a.url||""),title:"酒店入住调研问卷"});try{d.cwx.navigateTo({url:"/pages/hotel/components/webview/webview?data=".concat(n)})}catch(e){console.log(e)}},handleSwiperTap:function(e){var t,o;wx.j("rPW");var i=(null==e||null===(t=e.currentTarget)||void 0===t||null===(o=t.dataset)||void 0===o?void 0:o.id)||0,a=this.data.bannerList[i]||{},n=a.moduleType,s=void 0===n?"":n,r=a.bannerModuleName,l=void 0===r?"":r,d={questionnaire:this.handleGotoQuestionnaire,communityQRCode:this.openQrCodeModal,lottery:this.navigateToLottery};d[l]&&(d[l](),h.default.traceBannerClick(this,{page:this.pageId,moduletype:s}))},handleSwiperTapNew:function(e){var t;wx.j("8JQ");var o=(null==e||null===(t=e.currentTarget)||void 0===t?void 0:t.dataset.id)||0,i=(this.data.rewardBanners[o]||{}).type,a=void 0===i?10:i;switch(a){case 10:this.navigateToMango();break;case 20:this.navigateToLottery();break;case 30:this.handleGotoQuestionnaire();break;default:return}h.default.traceBannerClick(this,{page:this.pageId,moduletype:a})},navigateToMango:function(){wx.j("Vrn");var e=this.data,t=e.hotelId,o=e.wifiPageUrl;try{d.cwx.navigateTo({url:"/pages/hotelplanning/videovip/index?hotelId=".concat(t,"&targetUrl=").concat(encodeURIComponent(o))})}catch(e){console.log(e)}},traceBannerExpose:function(){var e=this;wx.j("pQ1");var t,o;this.data.isYoyoTest?null===(t=this.data.rewardBanners)||void 0===t||t.forEach((function(t){wx.j("UTs");var o=(t||{}).type,i=void 0===o?"":o;h.default.traceBannerExpose(e,{moduletype:i})})):null===(o=this.data.bannerList)||void 0===o||o.forEach((function(t){wx.j("NNJ");var o=(t||{}).moduleType,i=void 0===o?"":o;h.default.traceBannerExpose(e,{moduletype:i})}))},pageImageSuccess:function(e){wx.j("Nk8"),v.default.setStorage("P_HOTEL_S_WBEP","true")},openCModal:function(e){var t;wx.j("r8G");var o=(e||{}).detail,i=(o||{}).modalName,a=null===(t=this.pageStatus)||void 0===t?void 0:t.modalStrategies[i];null!=a&&a.open&&a.open.call(this,o),this.setData(l({},"modals.".concat(i),!0))},closeCModal:function(e){var t;wx.j("RAc");var o=(e||{}).detail,i=(o||{}).modalName,a=null===(t=this.pageStatus)||void 0===t?void 0:t.modalStrategies[i];null!=a&&a.close&&a.close.call(this,o),this.setData(l({},"modals.".concat(i),!1))},refreshModal:function(){wx.j("MWQ"),this.getNewQRCode()},getNewQRCode:function(){var e=this;return r(n().mark((function t(){var o,i,a,s,r;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("Y3k"),i=e.data,a=i.wifiPageUrl,s=i.hotelId,t.next=4,u.default.getGroupEntryQrCode({scene:null===(o=e.options)||void 0===o?void 0:o.scene,masterHotelId:s,unionId:d.cwx.cwx_mkt.unionid,wifiPageUrl:a,wifiListPageUrl:e.getWifiListPageUrl()});case 4:null!=(r=t.sent)&&r.groupEntryActiveQrCode?e.setData({groupQrCodeInfo:r,isShowFreshMask:!1}):e.closeCModal({detail:{modalName:_}});case 6:case"end":return t.stop()}}),t)})))()},closeVipCardModal:function(e){wx.j("XFf");var t=e.currentTarget.dataset;this.setData({showBenefitModal:!1}),h.default.clickCloseBenefitModal(this,{clickname:t.id,sourceFrom:this.data.source}),this.onVipCardModalClose()},getShowFlowListStatus:function(e){wx.j("y6C");var t=null==e?void 0:e.detail,o=this.data,i=o.waterModuleSwitch,a=o.waterFllowSwitch,n=o.hotelBaseInfo,s=o.personalRecommendSwitch;this.setData({showWaterfall:i&&a&&n&&n.cityId&&s&&!!t})},scrollToWaterFall:function(){wx.j("DvU"),this.scrollToElmById("#waterfallInfo")},scrollToCoupon:function(){wx.j("Sn8"),this.scrollToElmById("#coupon-list")},scrollToElmById:function(e){wx.j("vLi");var t=this;try{if(!e)return;var o=wx.createSelectorQuery();o.selectViewport().scrollOffset(),o.select(e).boundingClientRect(),o.select("#mp-navigation").boundingClientRect(),o.exec((function(e){var o,i;wx.j("9fZ");var a=(null===(o=e[0])||void 0===o?void 0:o.scrollTop)+(null===(i=e[1])||void 0===i?void 0:i.top)-88;t.setData({scrollTopValue:a})}))}catch(e){console.log(e)}},handleNav:function(e){wx.j("pZd");var t=(null==e?void 0:e.detail)||!1;this.setData({showCustomNav:t})},displayLottery:function(){wx.j("VIH");var e=!this.isOrderCode&&!this.data.isShowQuestionnaire;e&&h.default.traceBannerExpose(this,{page:this.pageId,moduletype:3}),this.setData({showLottery:e})},getLotteryUrl:function(e,t,o,i){wx.j("O2o");var a,n,s=this.data.wifiPageUrl,r=void 0===s?"":s,l="",d="",u=null==i?void 0:i.find((function(e){return 20===e.type}));o&&u?l=u.url:(l=null!==(a=null==t?void 0:t.linkUrl)&&void 0!==a?a:m.default.LOTTERY_H5_URL,d=null!==(n=null==t?void 0:t.img)&&void 0!==n?n:"");var c="/".concat(r.split("?")[0],"?").concat(encodeURIComponent(r.split("?")[1])),h=e?"".concat(c):"/pages/hotelsearch/search/index?sourcefromtag=hotelplanning",p="".concat(l,"?targetUrl=").concat(encodeURIComponent(h));this.setData({lotteryImg:d,lotteryJumpUrl:p})},jumpToLottery:function(){wx.j("ybs"),h.default.traceBannerClick(this,{page:this.pageId,moduletype:3}),this.navigateToLottery()},cJumpToLottery:function(){wx.j("I8H"),this.setData({showBenefitModal:!1}),h.default.clickCloseBenefitModal(this,{clickname:"下单抽奖"}),this.navigateToLottery()},navigateToLottery:function(){wx.j("07f"),d.cwx.navigateTo({url:"/pages/hotel/components/webview/webview?data="+JSON.stringify({url:encodeURIComponent(this.data.lotteryJumpUrl)})})},handleGroupQrCodeRes:function(e){wx.j("2dj"),e&&e.length&&["B"].includes(e)&&(this.pageStatus.isDisableCouponModal=!0)},jumpToWifiListPage:function(){wx.j("6um");var e=this.data.wifiPageUrl;d.cwx.navigateTo({url:"/".concat(this.getWifiListPageUrl(),"&wifiPageUrl=").concat(encodeURIComponent("/"+e))})},handleClickWiFi:function(){var e,t;wx.j("tTo");var o=null!==(e=null===(t=this.data.groupQrCodeInfo)||void 0===t?void 0:t.groupEntryActiveQrCode)&&void 0!==e?e:"";!v.default.getStorage("SMZ_WEWORK_TOAST_SHOW")&&o.length>0?this.openCModal({detail:{modalName:_}}):this.jumpToWifiListPage()},getWifiListPageUrl:function(){wx.j("jpO");var e=this.data,t=e.hotelId,o=e.codeID,i=e.allianceid,a=e.sid,n=e.materialKey,s=e.continueLive,r=e.isShowNewCouponStyle,l=e.isYoyoTest;return"pages/hotelplanning/market/wifi/index?hotelId=".concat(t,"&codeID=").concat(o,"&aid=").concat(i,"&sid=").concat(a,"&sourceFrom=").concat(this.source,"&materialKey=").concat(n,"&continueLive=").concat(s,"&isShowNewCouponStyle=").concat(r,"&isYoyoTest=").concat(l)},handleExpandChange:function(e){var t;wx.j("NC5"),this.setData({isExpand:null!==(t=e.detail.isExpand)&&void 0!==t&&t})},getMultiPoint:function(e){var t;wx.j("8tx");var o=null!==(t=null==e?void 0:e.detail)&&void 0!==t?t:{},i=o.isMultiPointHotel,n=o.multiFactor,s=void 0===n?0:n,r=this.data,l=r.multiPointInfo,d=r.multiPointText,u=(void 0===d?"":d).replace(/#[^#]+#/g,s.toString());this.setData({multiPointInfo:a(a({},l),{},{isMultiPointHotel:i,multiFactor:s,finalText:u})})},getRoomListSuccess:function(){wx.j("03c"),"scrollToOrder"===this.options.scene&&this.scrollToCoupon()},hasExpCoupon:function(e){var t;wx.j("5bG"),this.setData({hasCoupon:null!==(t=e.detail)&&void 0!==t&&t})}};exports.default=b;
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/aggregate/aggregateCore.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/aggregate/revealPage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../cwx/cwx.js"),a={onLoad:function(a){var o=a.b,i=void 0===o?"":o,c=a.allianceid,t=void 0===c?"":c,r=a.sid,d=void 0===r?"":r,n=a.a,s=void 0===n?0:n,l=a.eid,u=void 0===l?"":l,g=this.source;"high-star-aggregate"===this.source&&u&&(g="employee"),e.cwx.redirectTo({url:"/pages/hotelplanning/aggregate/main?a=".concat(s,"&channel=").concat(g,"&allianceid=").concat(t,"&sid=").concat(d,"&b=").concat(i)})}};exports.default=a;
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/aggregate/revealPage/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/cas/casReqNew.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../cwx/cwx.js"),t=e(require("../common/hpage/request")),s=require("../common/utils/model.js");module.exports={request:function(e){wx.j("L2a"),r.cwx.createAntiSpiderRequest({url:s.serveUrl("getSessionKey"),requestFn:t.default.hrequest,fixedParams:{appid:"100014036"},callback:function(r,s){var u;wx.j("SuQ");var a=(null==s||null===(u=s.data)||void 0===u?void 0:u.sessionKey)||"";e.data.session={key:r,sessionKey:a},t.default.hrequest(e)},getScriptFromRsp:function(e){return wx.j("82P"),e&&e.data&&e.data.data}})}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/cas/casReqNew.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/cinvoice/cinvoicetitlerest.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=(require("../../../cwx/cwx.js"),e(require("../common/hpage/request"))),u=require("../common/utils/model.js"),r=require("../common/utils/util.js");module.exports={onSubmit:function(e,r,n){wx.j("gN9");var i=u.serveUrl("putinvoiceinfo");t.default.hrequest({url:i,data:e,checkAuth:!0,success:function(e){wx.j("iCO"),r&&r(e.data)},fail:function(e){wx.j("iEp"),"function"==typeof e&&e(e)}})},getUnionVipEntity:function(e){var n;return wx.j("fPj"),(n={data:{hotelID:e},url:"getUnionVipEntity"},wx.j("gbZ"),new Promise((function(e,i){wx.j("0d9"),t.default.hrequest({url:u.serveUrl(n.url),data:n.data,success:function(t){wx.j("SDz"),r.successSoaResponse(t)?e(t.data):i(t)},error:function(){i()}})}))).catch((function(){return{result:{}}}))}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/cinvoice/cinvoicetitlerest.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/Const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var _,I=require("../../../@babel/runtime/helpers/defineProperty"),e=(I(_={AGGREGATE_PAGEID:"10650027781",WIFI_AGGREGATE_PAGEID:"10650054742",HIGH_WIFI_AGGREGATE_PAGEID:"10650061828",EMPLOYEE_PAGEID:"10650067037",AGGREGATE_SOURCE:"front-desk",WIFI_AGGREGATE_SOURCE:"wifi-landing",HIGH_WIFI_AGGREGATE_SOURCE:"high-star-aggregate",EMPLOYEE_SOURCE:"employee",UNIONVIP_PENDING:"pendingVip",UNIONVIP_FETCHED:"unionvip",AUTO_GET_VIP_CARD_SWITCH:"auto_get_vip_card_switch",WATERFALL_SWITCH:"waterFllowSwitch",SWITCH_SUBSCRIPT:"switch_subscript",SUBSCRIPT_TEMPLATEIDS_ROOM:"subscript_templateIds_room",EMPLOYEE_APP_SCAN:"employee_app_scan",SCAN_IN_PRICE_TAG:"scan_in_price_tag",ORDER_ROOM_CIKA_SWITCH:"order_room_cika_switch",LIVE_IN_CIKA_SWITCH:"live_in_cika_switch",QUESTIONNAIRE_HEAD:"questionnaire_head",QUESTIONNAIRE_TITLE:"questionnaire_title",QUESTIONNAIRE_URL_WEBVIEW:"questionnaire_url_webview",WECHAT_CARD_BOUND_COUPON:"wechat_card_bound_coupon",LIMIT_CHOOSE_DAY:"calendar_limit_choose_day",CHANGE_RECEIVE_COUPON_TIME_SWITCH:"change_receive_coupon_time_switch",PACKAGE_POSITION_SWITCH:"package_position_switch",HOTEL_INFO_SUBTITLE:"hotel_info_subtitle",DISABLE_REFRESH_SWITCH:"disable_refresh_switch",NEW_WIFIAGGREGATE_WIFI_SWITCH:"new_wifiaggregate_wifi_switch",NEW_WIFIAGGREGATE_CONTACT_SWITCH:"new_wifiaggregate_contact_switch",AUTOSALL_SERVICE_PHONE_NUMBER:"autosall_service_phone_number",ZHONGMAN:"zhongman",SMZ_FAKE_HOTEL_PROMTIONID:"smz_fake_hotel_promtionid",SMZ_CINVOICE_HIDE_PROMOTION:"smz_cinvoice_hide_promotion",CINVOICE_ROOM_NO:"cinvoice_room_no",SMZ_WIFI_CHECK_STAY:"smz_wifi_check_stay",SMZ_WIFI_STAY_TIME:"smz_wifi_stay_time",WIFI_HOTEL_IDS:"wifi_hotel_ids",WIFI_HOTEL_ENABLE_WHITELIST:"wifi_hotel_enable_whitelist",WIFI_PAGE_ADD_COMPONENT:"wifi_page_add_component",SWITCH_IOS_WHITE_LIST:"switch_ios_white_list",SWITCH_SEARCHWIFI:"switch_searchWifi",IGNORE_HOTEL_NEW_USER:"ignore_hotel_new_user",YOYOCARD_INSTRUCTION:"yoyocard_instruction",NUCLEIC_ACID_IMAGE_URL:"nucleic_acid_image_url",WIFI_CONNECT_NEW_CUSTOMER_DISCOUNT:"wifi_connect_new_customer_discount",WIFI_CONNECT_CONTINUE_LIVE_PROFIT:"wifi_connect_continue_live_profit",WIFI_CONNECT_TIP_TEXT:"wifi_connect_tip_text",SHOW_NEARBYWIFI_SWITCH:"show_nearbyWifi_switch",COPY_PASSWORD_WIFI_SIGNAL:"copy_password_wifi_signal",CONNECT_FRONTDESKK_SWITCH:"connect_frontdesk_switch",LOTTERY_BANNER_TITLE:"lottery_banner_title",LOTTERY_BANNER_SUB_TITLE:"lottery_banner_sub_title",LOTTERY_BANNER_BUTTON:"lottery_banner_button",LANDLORDS_JUMP_URL:"landlords_jump_url",LANDLORDS_BG_IMAGE:"landlords_bg_image",JJMAJIANG_JUMP_URL:"JJmajiang_jump_url",JJMAJIANG_BG_IMAGE:"JJmajiang_bg_image",SIGNIN_JUMP_URL:"sigin_jump_url",SIGNIN_ICON_IMAGE:"sigin_icon_image",RED_ENVELOP_JUMP_URL:"red_envelop_jump_url",RED_ENVELOP_ICON_IMAGE:"red_envelop_icon_image",DISCOUNT_GOODS_JUMP_URL:"discount_goods_jump_url",DISCOUNT_GOODS_ICON_IMAGE:"discount_goods_icon_image",CONTINUE_LIVE_ICON_IAMGE:"continue_live_icon_image",LONE_RENT_LIMIT_DAY:29,CALENDAR_LIMIT_CHOOSE_DAY:180,ZERO_WIFI:"zeroWifiModal",FRONT_DESK:"frontDeskModal",HIGHSTAR_QR:"highStarQrModal",GROUP_QR:"groupQrModal",SEND_MESSAGE_DOWNLOAD_TEST:"230914_HTL_fdxyd",UID_AB_TEST:"userId",CID_AB_TEST:"clientId",STORAGE_WEBP:"P_HOTEL_S_WBEP",PICTURE_CUT_TYPE:{R:"R",C:"C",W:"W",Z:"Z",X:"X",Y:"Y"}},"LOTTERY_BANNER_TITLE","lottery_banner_title"),I(_,"LOTTERY_H5_URL","https://m.ctrip.com/webapp/hotel/eventsale/ninefloorchoumianfangyemian"),I(_,"PRICE_CALENDAR_TIP_INLAND","*以下价格为单晚入住参考价"),I(_,"FUNC_WIFI","6"),I(_,"MULTI_POINT_TAG_ID","3-1"),I(_,"IS_MULTI_POINT_KEY","isMulpoints"),I(_,"MULTI_FACTOR","factor"),I(_,"MULTI_AMOUNT","avgAmount"),I(_,"MULTI_POINT_TEXT","multi_point_text"),I(_,"POP_IMAGE","https://pages.ctrip.com/hotels/wechat/market/smz/aggregate/small-pop-title.png"),I(_,"FLOAT_IMAGR","https://pages.ctrip.com/hotels/wechat/market/smz/aggregate/expansion-float-title.png"),_);exports.default=e;
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/Const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/apis/restapi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/objectSpread2"),n=t(require("../hpage/request")),r=require("../utils/model.js"),u=require("../utils/util.js"),o={SmzGetModuleListV3:function(t){return wx.j("NT3"),{hotelID:parseInt(t.hotelId,10),codeID:t.codeID,source:t.source,unionId:t.unionId,devId:t.devId,goodsStockStatus:parseInt(t.goodsStockStatus)}},gethoteldetail:function(t){return wx.j("7iK"),{hotelID:t}},roomVendingRecord:function(t){return wx.j("2gj"),t},getRoomVendingReward:function(t){return wx.j("K12"),t},roomVendingSupplierConfig:function(t){return wx.j("Hut"),t},getHotelMallProductList:function(t){return wx.j("ZBw"),t},groupArticleInfoListGet:function(t){return wx.j("KV7"),t},hotelMiniProgramUrlGet:function(t){return wx.j("TrM"),t},getShuttleCar:function(t){return wx.j("UiR"),{hotelId:t}},getNearbySight:function(t){return wx.j("tBH"),{hotelId:t}},getWifiConnectModules:function(t){return wx.j("rQJ"),t},restaurantProductInfoList:function(t){return wx.j("PM5"),t},getWeComQrCode:function(t){return wx.j("Iid"),t},videoRoom:function(t){return wx.j("JXa"),t},esportsRoom:function(t){return wx.j("5j5"),t},getThirdPartyUrl:function(t){return wx.j("ouu"),t},getGroupEntryQrCode:function(t){return wx.j("X0r"),t},recordWifiConnectSuc:function(t){return wx.j("hu2"),t},recordQrCodeNearbyWifi:function(t){return wx.j("kSA"),t},updateEbkWifi:function(t){return wx.j("pNC"),t},getWechatUrl:function(t){return wx.j("Vk1"),t},getAbTestVersion:function(t){return wx.j("pdQ"),t},createHotelSuggestion:function(t){return wx.j("1Oh"),t},getCouponRight:function(t){return wx.j("gbz"),t},receiveUnionVip:function(t){return wx.j("OrV"),t},guestServiceList:function(t){return wx.j("eQm"),t},getCalendarPrice:function(t){return wx.j("Bqv"),e(e({},t),{},{head:{platform:"Applet",locale:"zh-CN",group:"ctrip",currency:"CNY"}})},getCouponExpansion:function(t){return wx.j("6iL"),t},userLastScanHotel:function(t){return wx.j("Sv0"),t},getMangoInfo:function(t){return wx.j("UZr"),t},fetchVideoVip:function(t){return wx.j("d4O"),t}};function i(t,e){wx.j("5yS");var i=o[t](e);return new Promise((function(e,o){wx.j("vpI"),n.default.hrequest({url:r.serveUrl(t),data:i,success:function(t){wx.j("Rvt"),u.successSoaResponse(t)?e(t.data):o(t)},fail:function(t){wx.j("kD0"),o(t)}})}))}exports.default={getSmzModuleListV3:function(t){return wx.j("fyy"),i("SmzGetModuleListV3",t).catch((function(){return{result:!1}}))},receiveUnionVip:function(t){return wx.j("xdk"),i("receiveUnionVip",t).catch((function(){return{result:!1}}))},roomVendingRecord:function(t){return wx.j("lCF"),i("roomVendingRecord",t).catch((function(){return{result:!1}}))},getRoomVendingReward:function(t){return wx.j("w47"),i("getRoomVendingReward",t).catch((function(){return{result:!1}}))},roomVendingSupplierConfig:function(t){return wx.j("UGa"),i("roomVendingSupplierConfig",t).catch((function(){return{result:!1}}))},getHotelMallProductList:function(t){return wx.j("IKa"),i("getHotelMallProductList",t).catch((function(){return{result:!1}}))},groupArticleInfoListGet:function(t){return wx.j("r1l"),i("groupArticleInfoListGet",t).catch((function(){return{result:!1}}))},hotelMiniProgramUrlGet:function(t){return wx.j("9Wu"),i("hotelMiniProgramUrlGet",t).catch((function(){return{result:!1}}))},getShuttleCar:function(t){return wx.j("GuE"),i("getShuttleCar",t).catch((function(){return{result:!1}}))},getNearbySightTest:function(t){return wx.j("ovJ"),i("getNearbySight",t).catch((function(t){return{result:t}}))},getWifiConnectModules:function(t){return wx.j("A6j"),i("getWifiConnectModules",t).catch((function(){return{result:!1}}))},restaurantProductInfoList:function(t){return wx.j("tDY"),i("restaurantProductInfoList",t).catch((function(){return{result:!1}}))},getWeComQrCode:function(t){return wx.j("Njq"),i("getWeComQrCode",t).catch((function(){return{result:!1}}))},videoRoom:function(t){return wx.j("bXA"),i("videoRoom",t).catch((function(){return{result:!1}}))},esportsRoom:function(t){return wx.j("ykT"),i("esportsRoom",t).catch((function(){return{result:!1}}))},getThirdPartyUrl:function(t){return wx.j("ePo"),i("getThirdPartyUrl",t).catch((function(){return{result:!1}}))},getGroupEntryQrCode:function(t){return wx.j("Kpy"),i("getGroupEntryQrCode",t).catch((function(){return{result:!1}}))},recordWifiConnectSuc:function(t){return wx.j("Lzt"),i("recordWifiConnectSuc",t).catch((function(){return{result:!1}}))},recordQrCodeNearbyWifi:function(t){return wx.j("0KM"),i("recordQrCodeNearbyWifi",t).catch((function(){return{result:!1}}))},updateEbkWifi:function(t){return wx.j("Lkz"),i("updateEbkWifi",t).catch((function(){return{result:!1}}))},getWechatUrl:function(t){return wx.j("wAi"),i("getWechatUrl",t).catch((function(){return{result:!1}}))},getAbTestVersion:function(t){return wx.j("A1g"),i("getAbTestVersion",t).catch((function(){return{result:!1}}))},createHotelSuggestion:function(t){return wx.j("0f1"),i("createHotelSuggestion",t).catch((function(){return{result:!1}}))},getCouponRight:function(t){return wx.j("OIb"),i("getCouponRight",t).catch((function(){return{result:!1}}))},guestServiceList:function(t){return wx.j("6NG"),i("guestServiceList",t).catch((function(){return{result:!1}}))},getCalendarPrice:function(t){return wx.j("UPK"),i("getCalendarPrice",t).catch((function(){return{result:!1}}))},getCouponExpansion:function(t){return wx.j("3mS"),i("getCouponExpansion",t).catch((function(){return{result:!1}}))},userLastScanHotel:function(t){return wx.j("VAe"),i("userLastScanHotel",t).catch((function(){return{result:{}}}))},getMangoInfo:function(t){return wx.j("bK4"),i("getMangoInfo",t).catch((function(){return{result:{}}}))},fetchVideoVip:function(t){return wx.j("o44"),i("fetchVideoVip",t).catch((function(){return{result:{}}}))}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/apis/restapi.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/city/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../@babel/runtime/helpers/slicedToArray"),e=t(require("../hpage/hpromise")),n=t(require("../hpage/request")),r=require("../utils/model.js");function s(t){return wx.j("J3r"),t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function a(t,i){wx.j("Q38");var e=[];if(t){var n=i||"",r=new RegExp(s(n),"gi");(t.replace(r,"|~|"+n+"|~|").split("|~|")||[]).forEach((function(t){wx.j("idW"),t&&e.push(t)}))}return e}function o(t,i){wx.j("WHv");var e=[];if(t){var n=i||"",r=new RegExp(s(n),"gi");(t.replace(r,"|~|"+n+"|~|").split("|~|")||[]).forEach((function(t){wx.j("1Fw"),t&&e.push(t)}))}return e}function u(t,e){var n=e.destinationList,r=void 0===n?[]:n;return wx.j("FfZ"),function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=arguments.length>1?arguments[1]:void 0;return wx.j("VRA"),e.map((function(e){var n,r,s,u,c=e.id,d=e.name,l=e.nameEn,f=e.type,p=e.typeName,y=e.isOversea,h=e.regionInfo,v=void 0===h?{}:h;wx.j("SVA");var w=v.cityId,x=v.cityName,j=v.newDisplayText,C=(v.cityNameEn,v.timeZone),L=v.districtId;if(c){var g=c.split("|"),m=i(g,3);if(s=m[0],n=m[1],r=m[2],64===f){var q=s.split("-");u=i(q,2)[1]}}return{name:d,nameEn:l,dtype:f,typeName:p,lat:n,lon:r,hotelId:u,newDisplayText:j,tzone:C,did:L,cityId:w,cityName:x,isOversea:y,type:1===y?2:1,currentTab:y?"1":"0",key:c,parts:a(d,t),partsEn:o(l,t)}}))}(t,r.slice(0,10))}function c(t,i){return wx.j("5ux"),{cityId:t.id,cname:t.name,cPY:t.py,cJP:t.jp,cfrl:t.firstLetter,ctryId:t.countryId,did:t.districtId,seo:t.seo,type:i,cityName:t.name}}function d(t,i){wx.j("Wb8");for(var e={},n=function(){var n=t[r].firstLetter,s=t[r]&&t[r].cityList,a=[];s.forEach((function(t){wx.j("yNV"),a.push(c(t,i))})),e[n]=a},r=0;r<t.length;r++)n();return e}function l(t){wx.j("Knm");var i={inlandCities:{historyCities:[],hotCities:[],cityMainList:{}},interCities:{historyCities:[],hotCities:[],cityMainList:{}}},e=t.inlandCitiesOrigin&&t.inlandCitiesOrigin.hotCityList||[],n=t.interCitiesOrigin&&t.interCitiesOrigin.hotCityList||[];return e&&e.forEach((function(t){wx.j("rWW"),i.inlandCities.hotCities.push(c(t,1))})),n&&n.forEach((function(t){wx.j("KNi"),i.interCities.hotCities.push(c(t,2))})),i.inlandCities.cityMainList=d(t.inlandCitiesOrigin.cityGroupList,1),i.interCities.cityMainList=d(t.interCitiesOrigin.cityGroupList,2),i}module.exports={doRequest:function(t,i){wx.j("F6N");var s=[],a={};s.push(new e.default((function(t){wx.j("InQ"),n.default.hrequest({url:r.serveUrl("cityList"),data:{oversea:!1},success:function(i){wx.j("DTx"),t(i.data)}})}))),s.push(new e.default((function(t){wx.j("Pni"),n.default.hrequest({url:r.serveUrl("cityList"),data:{oversea:!0},success:function(i){wx.j("pa1"),t(i.data)}})}))),e.default.all(s).then((function(i){wx.j("nWh"),a.inlandCitiesOrigin={hotCityList:i[0]&&i[0].hotCityList,cityGroupList:i[0]&&i[0].cityGroupList},a.interCitiesOrigin={hotCityList:i[1]&&i[1].hotCityList,cityGroupList:i[1]&&i[1].cityGroupList};var e=l(a);t&&t(e)}))},doSearch:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i=arguments.length>2?arguments[2]:void 0,e=arguments.length>3?arguments[3]:void 0;wx.j("X9F"),t=t.trim(),n.default.hrequest({url:r.serveUrl("getdestination"),data:{contentType:"json",word:t},success:function(n){wx.j("N5n"),n&&n.data&&n.data.ResponseStatus&&n.data.destinationList&&(0===n.data.ResponseStatus.Ack||"Success"===n.data.ResponseStatus.Ack)?i&&i(u(t,n.data)):e&&e(n)},fail:function(t){wx.j("Q3L"),e&&e(t)}})},forMatData:l};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/city/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/commonfunc.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../cwx/cwx.js"),o=e(require("../common/utils/date.js")),i=(e(require("../components/components")),e(require("../common/hpage/request")),e(require("../common/utils/model")),e(require("../common/Const"))),r=(require("../common/hpage/huser"),require("../common/utils/util.js"));require("./utils/storage.js"),exports.default={getDateDisp:function(e,t,i){wx.j("5UC");var r=(e=o.default.formatTime("yyyy-MM-dd",o.default.parse(e))).split("-"),n=["",""],a=[r[1],"月",r[2],"日"],l=o.default.parse(e);if(t.today()===e?n[1]="今天 ":t.tomorrow()===e?n[1]="明天 ":t.aftertomorrow()===e?n[1]="后天 ":n[1]="周"+["日","一","二","三","四","五","六","日"][l.getDay()]+" ",i&&t.yesterday()===e){n[1]="凌晨 ";var u=t.today().split("-");n[2]="".concat(u[1],"月").concat(u[2],"日")}return i&&t.today()===e&&(n[1]="中午 "),n[0]=a.join(""),n},getInDayText:function(e){wx.j("mnA");var t=o.default.formatTime("yyyy-MM-dd",o.default.parse(e)).split("-");return[t[1],"月",t[2],"日"].join("")},showCustomNav:function(){wx.j("mof");var e="";try{e=wx.getSystemInfoSync().version}catch(e){return!0}return r.compareVersion(e,"7.0.0")>=0},priceDetailNew:function(e,t){if(wx.j("on0"),!e)return{};var o=t&&e.totalPriceInfo||e,i=o.price,r=void 0===i?0:i,n=o.priceFloatInfo,a=void 0===n?{}:n,l=o.priceCalcItems,u=e.minRoomInfo||{},d=u.roomName,c=void 0===d?"":d,v=u.encryptedRoomId;return{name:c,roomNo:void 0===v?"":v,isHourRoom:(e.duringTime||0)>0,price:r,priceFloatInfo:a,priceCalcItems:l}},getResponseLogId:function(e,t){var o,i;return wx.j("1s0"),((null==e||null===(o=e.ResponseStatus)||void 0===o||null===(i=o.Extension)||void 0===i?void 0:i.find((function(e){return(null==e?void 0:e.Id)===t})))||{}).Value||""},getDynamicImageUrl:function(e){var o,r=e.urlBody,n=e.urlExtend,a=void 0===n?".jpg":n,l=e.type,u=e.width,d=e.height,c=e.quality,v=void 0===c?70:c,s=e.waterMarkName,m=e.waterMarkPosition;wx.j("Hr8");var p="true"===(null===(o=t.cwx.getStorageSync(i.default.STORAGE_WEBP))||void 0===o?void 0:o.val)?".webp":a,f="_".concat(i.default.PICTURE_CUT_TYPE[l],"_").concat(u,"_").concat(d,"_Q").concat(v),y=s?m?"_M".concat(s,"_").concat(m):"_M".concat(s):"";return"".concat("https://dimg04.c-ctrip.com/images").concat(r).concat(f).concat(y).concat(p)},getFilterParamsForRoom:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return wx.j("S3v"),null==t?void 0:t.map((function(t){return e.convertCommonFilterItemToFilterBasic(o[t],t)}))},convertCommonFilterItemToFilterBasic:function(e,t){var o,i,r,n,a,l,u,d,c,v,s,m,p,f,y;return wx.j("Dbk"),e&&null!=e&&e.data?{filterId:null!==(o=null===(i=e.data)||void 0===i?void 0:i.filterId)&&void 0!==o?o:"",type:null!==(r=null===(n=e.data)||void 0===n?void 0:n.type)&&void 0!==r?r:"",value:null!==(a=null===(l=e.data)||void 0===l?void 0:l.value)&&void 0!==a?a:"",subType:null!==(u=null===(d=e.data)||void 0===d?void 0:d.subType)&&void 0!==u?u:"",childValue:null!==(c=null===(v=e.data)||void 0===v?void 0:v.childValue)&&void 0!==c?c:"",propertyValue:null!==(s=null===(m=e.data)||void 0===m?void 0:m.propertyValue)&&void 0!==s?s:"",title:null!==(p=null==e?void 0:e.title)&&void 0!==p?p:"",sceneBitMap:null!==(f=null===(y=e.data)||void 0===y?void 0:y.sceneBitMap)&&void 0!==f?f:0}:{filterId:t,type:null==t?void 0:t.split("|")[0]}}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/commonfunc.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/commonrest.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;require("../../../cwx/cwx.js"),e(require("./utils/date.js"));var s=e(require("./hpage/request")),t=require("./utils/util.js"),r=(require("./utils/url.js"),require("./utils/model.js"));exports.default={getSwitch:function(e,u,i){wx.j("rKR"),t.isFunction(u)&&e&&e.length>0&&s.default.hrequest({url:r.serveUrl("hotelswitch"),data:{switchList:e},success:function(e){var s,r;(wx.j("M1p"),t.successSoaResponse(e))?u(e.data.switchMap):i&&i(null===(s=e.data)||void 0===s||null===(r=s.ResponseStatus)||void 0===r?void 0:r.errors)},fail:function(e){wx.j("Z1D"),i&&i(e)}})},getWechatSoaSwitch:function(e,u,i){wx.j("ciM"),t.isFunction(u)&&!t.isEmpty(e)&&s.default.hrequest({url:r.serveUrl("h5switchresult"),data:{keys:e},success:function(e){if(wx.j("CQN"),!t.successSoaResponse(e))return u();var s=e.data.result;if(t.isEmpty(s)||!t.isArray(s))return u();var r={result:s};switch(String(i).toLowerCase()){case"json":r.result={},s.forEach((function(e){wx.j("ZH5"),r.result[e.key]=e.value}))}u(r)},fail:function(){wx.j("3LL"),u()}})},getWechatSoaSwitchCutPrice:function(e,u,i){wx.j("EBQ"),t.isFunction(u)&&!t.isEmpty(e)&&s.default.hrequest({url:r.serveUrl("cutpriceswitchresult"),data:{keys:e},success:function(e){if(wx.j("PQM"),!t.successSoaResponse(e))return u();var s=e.data,r=s.result,a=s.icons,c=s.assistIcons;if(t.isEmpty(r)||!t.isArray(r))return u();var n={result:r,icons:a,assistIcons:c};switch(String(i).toLowerCase()){case"json":n.result={},r.forEach((function(e){wx.j("zyL"),n.result[e.key]=e.value||""}))}u(n)},fail:function(){wx.j("UXY"),u()}})},receiveMutilCoupon:function(e,u,i){wx.j("SZn"),s.default.hrequest({url:r.serveUrl("batchreceivecoupon"),data:e,success:function(e){wx.j("dy5"),t.successSoaResponse(e)?u(e.data):i&&i()},fail:function(e){wx.j("4vH"),i&&i(e)}})},call:function(e){return wx.j("aPW"),new Promise((function(u,i){wx.j("TnK"),s.default.hrequest({url:r.serveUrl(e.url),data:e.data,success:function(e){wx.j("RUq"),t.successSoaResponse(e)?u(e.data):i(e)},error:function(){i()}})}))}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/commonrest.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/geo/basegeo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/classCallCheck"),l=require("../../../../@babel/runtime/helpers/createClass"),i=require("../../../../cwx/cwx.js"),r=(e(require("../commonrest")),require("../utils/util.js")),n=function(){},a=function(e,t){(wx.j("30H"),e)&&(0,i.cwx.sendUbtByPage.ubtTrace)(e,t)},u=function(){function e(){t(this,e)}return l(e,[{key:"wrapCallback",value:function(e){return wx.j("NN6"),r.isFunction(e)?e:n}},{key:"getPoint",value:function(e,t,l){var r=arguments.length>3&&void 0!==arguments[3]&&arguments[3],n=arguments.length>4?arguments[4]:void 0,u=arguments.length>5?arguments[5]:void 0,o=arguments.length>6?arguments[6]:void 0;wx.j("g3i"),t=this.wrapCallback(t),l=this.wrapCallback(l);var c=e?null:i.cwx.locate.getCachedGeoPoint();if(c)return t({lat:c.latitude,lng:c.longitude});!0===n&&a("199242",{masterhotelid:o}),i.cwx.locate.startGetGeoPoint({success:function(e){wx.j("1PD"),!0===u&&a("199243",{masterhotelid:o,IsAllow:"T"}),t({lat:e.latitude,lng:e.longitude})},fail:function(e){wx.j("ucb"),!0===u&&a("199243",{masterhotelid:o,IsAllow:"F"}),l(e)},manual:r})}}]),e}();module.exports=u;
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/geo/basegeo.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/hotellist/hotellist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../common/hpage/hpromise")),o=e(require("../../common/commonrest")),n=(e(require("../../common/hpage/request")),require("../../common/utils/model.js")),c=require("../../common/utils/util"),i=require("../../cas/casReqNew");module.exports={doRequest:function(e,r,a,l){var u;wx.j("4Lm"),r.head=null;var f=(null==e||null===(u=e.data)||void 0===u?void 0:u.fetchNewHotelList)||!1,m=[];m.push(new t.default((function(e,t){wx.j("Xi3"),i.request({url:n.serveUrl(f?"integratedHotelList":"newhotellist"),data:r,success:function(o){wx.j("bby"),c.successSoaResponse(o)?(!function(e){wx.j("FFm"),e.data.hotelInfoList&&e.data.hotelInfoList.forEach((function(e){wx.j("YmI"),e.commentScoreText=(e.commentScore+"").indexOf(".")>-1?e.commentScore+"":e.commentScore+".0",e.logoPic&&(e.rpxInLogoPic=/[0-9]+rpx/i.test(e.logoPic))})),e.data.recommendHotelInfoList&&e.data.recommendHotelInfoList.forEach((function(e){wx.j("2nT"),e.commentScoreText=(e.commentScore+"").indexOf(".")>-1?e.commentScore+"":e.commentScore+".0",e.logoPic&&(e.rpxInLogoPic=/[0-9]+rpx/i.test(e.logoPic))})),e.data.nearbySameTypeHotelInfoList&&e.data.nearbySameTypeHotelInfoList.forEach((function(e){wx.j("JcK"),e.commentScoreText=(e.commentScore+"").indexOf(".")>-1?e.commentScore+"":e.commentScore+".0",e.logoPic&&(e.rpxInLogoPic=/[0-9]+rpx/i.test(e.logoPic))}))}(o),e(o.data)):t(o)},fail:function(e){wx.j("Snn"),t(e)}})}))),m.push(new t.default((function(e){wx.j("uFZ");var t="WechatShowCashbackPrice";o.default.getSwitch([t,"WechatEnableServerCalcRefund","WechatDetailSwitch"],(function(o){wx.j("12Q"),e({cashbackPriceSwitch:!(!o||!o[t])&&1===o[t],listServerCalcRefund:!(!o||!o.WechatEnableServerCalcRefund)&&1===o.WechatEnableServerCalcRefund,detailSwitch:!(!o||!o.WechatDetailSwitch)&&1===o.WechatDetailSwitch})}),(function(){wx.j("Oci"),e({cashbackPriceSwitch:!1,listServerCalcRefund:!1,detailSwitch:!1})}))}))),t.default.all(m).then((function(e){wx.j("d9L");var t=e[0],o=e[1],n=o.cashbackPriceSwitch,i=o.listServerCalcRefund,l=o.detailSwitch;if(t.relatedCityInfo&&t.relatedCityInfo.text&&t.relatedCityInfo.placeHolder){var u=t.relatedCityInfo.text.split("{0}");u.length>1&&(t.relatedCityInfo.prefix=u[0],t.relatedCityInfo.suffix=u[1]),t.relatedCityInfo.index=t.relatedCityInfo.index+r.pageSize*(r.pageIndex-1)}c.isEmpty(t.hotelInfoList)||t.hotelInfoList.map((function(e){return wx.j("noG"),e.cashbackPriceSwitch=n,e.listServerCalcRefund=i,e.listServerCalcRefund||(e.refundAmount=e.refundAmount||0,e.price-=e.refundAmount),e})),c.isEmpty(t.recommendHotelInfoList)||t.recommendHotelInfoList.map((function(e){return wx.j("moB"),e.cashbackPriceSwitch=n,e.listServerCalcRefund=i,e.listServerCalcRefund||(e.refundAmount=e.refundAmount||0,e.price-=e.refundAmount),e})),c.isFunction(a)&&a(t,l)})).catch((function(e){wx.j("wPi"),c.isFunction(l)&&l(e)}))}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/hotellist/hotellist.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/hpage/hpage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../cwx/cwx");function a(){wx.j("gev");var t=this.computed,a={};if(t)for(var i in t)a[i]=t[i].call(this);return a}module.exports=function(i){wx.j("Fxn"),i.data&&Object.assign(i.data,a.call(i)),Object.assign(i,{_calcComputedAttrs:function(){return wx.j("Pd5"),a.call(this)},update:function(a){var i=this;wx.j("qrA");var s=this;this.__delayData||(this.__dataTimer=1),t._.assignIn(this.data,a),t._.assignIn(this.data,this._calcComputedAttrs()),clearTimeout(this.__dataTimer),this.__dataTimer=setTimeout((function(){wx.j("wmC"),i.setData(i.data),s.__delayData=null}),30)},immediateUpdate:function(a){wx.j("ExN"),t._.assignIn(this.data,a),t._.assignIn(this.data,this._calcComputedAttrs()),this.setData(this.data)}}),(0,t.CPage)(i)};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/hpage/hpage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/hpage/hpromise.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t,e=require("../../../../@babel/runtime/helpers/typeof"),n=function(){},o="undefined"!=typeof global&&void 0!==global.process&&"function"==typeof global.process.emit,r="undefined"==typeof setImmediate?setTimeout:setImmediate,i=[];function c(){wx.j("b3M");for(var e=0;e<i.length;e++)i[e][0](i[e][1]);i=[],t=!1}function a(e,n){wx.j("YIb"),i.push([e,n]),t||(t=!0,r(c,0))}function u(t){wx.j("xWC");var e=t.owner,n=e._state,o=e._data,r=t[n],i=t.then;if("function"==typeof r){n="fulfilled";try{o=r(o)}catch(t){h(i,t)}}f(i,o)||("fulfilled"===n&&s(i,o),"rejected"===n&&h(i,o))}function f(t,n){var o;wx.j("Hvw");try{if(t===n)throw new TypeError("A promises callback cannot return that same promise.");if(n&&("function"==typeof n||"object"===e(n))){var r=n.then;if("function"==typeof r)return r.call(n,(function(e){wx.j("OdC"),o||(o=!0,n===e?l(t,e):s(t,e))}),(function(e){wx.j("1IW"),o||(o=!0,h(t,e))})),!0}}catch(e){return o||h(t,e),!0}return!1}function s(t,e){wx.j("zfJ"),t!==e&&f(t,e)||l(t,e)}function l(t,e){wx.j("ZQu"),"pending"===t._state&&(t._state="settled",t._data=e,a(w,t))}function h(t,e){wx.j("2HZ"),"pending"===t._state&&(t._state="settled",t._data=e,a(j,t))}function d(t){wx.j("cbf"),t._then=t._then.forEach(u)}function w(t){wx.j("Wlf"),t._state="fulfilled",d(t)}function j(t){wx.j("4nk"),t._state="rejected",d(t),!t._handled&&o&&global.process.emit("unhandledRejection",t._data,t)}function p(t){wx.j("MZx"),global.process.emit("rejectionHandled",t)}function x(t){if(wx.j("flj"),"function"!=typeof t)throw new TypeError("Promise resolver "+t+" is not a function");if(this instanceof x==!1)throw new TypeError("Failed to construct 'Promise': Please use the 'new' operator, this object constructor cannot be called as a function.");this._then=[],function(t,e){function n(t){wx.j("Jbh"),h(e,t)}wx.j("f6G");try{t((function(t){wx.j("7Em"),s(e,t)}),n)}catch(t){n(t)}}(t,this)}x.prototype={constructor:x,_state:"pending",_then:null,_data:void 0,_handled:!1,then:function(t,e){wx.j("5Z1");var r={owner:this,then:new this.constructor(n),fulfilled:t,rejected:e};return!e&&!t||this._handled||(this._handled=!0,"rejected"===this._state&&o&&a(p,this)),"fulfilled"===this._state||"rejected"===this._state?a(u,r):this._then.push(r),r.then},catch:function(t){return wx.j("7LH"),this.then(null,t)}},x.all=function(t){if(wx.j("FhU"),!Array.isArray(t))throw new TypeError("You must pass an array to Promise.all().");return new x((function(e,n){wx.j("YCQ");var o=[],r=0;function i(t){return wx.j("IDA"),r++,function(n){wx.j("ims"),o[t]=n,--r||e(o)}}for(var c,a=0;a<t.length;a++)(c=t[a])&&"function"==typeof c.then?c.then(i(a),n):o[a]=c;r||e(o)}))},x.race=function(t){if(wx.j("ZAY"),!Array.isArray(t))throw new TypeError("You must pass an array to Promise.race().");return new x((function(e,n){wx.j("ZoY");for(var o,r=0;r<t.length;r++)(o=t[r])&&"function"==typeof o.then?o.then(e,n):e(o)}))},x.resolve=function(t){return wx.j("R8b"),t&&"object"===e(t)&&t.constructor===x?t:new x((function(e){wx.j("Jul"),e(t)}))},x.reject=function(t){return wx.j("Qau"),new x((function(e,n){wx.j("RJO"),n(t)}))};exports.default=x;
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/hpage/hpromise.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/hpage/huser.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../../cwx/cwx"),n=e(require("../../common/hpage/hpromise")),t=(e(require("../commonrest")),require("../utils/util")),i=(require("../utils/deferred"),require("../../common/utils/storage.js")),u=wx.canIUse("getUserProfile"),o=function(e){wx.j("4GI");var n=e.param,i=e.callback,u=t.extend({IsAuthentication:"T"},n||{},!0);r.cwx.user.login({param:u,callback:i})},s=function(e){return wx.j("H3q"),new n.default((function(n,t){if(wx.j("ZeY"),!e)return n(r.cwx.user.isLogin());r.cwx.user.checkLoginStatusFromServer((function(e){wx.j("e6F"),n(e)}))}))};module.exports={login:o,smartLogin:function(e){wx.j("epl");var r=e.params,n=e.callback;s(!0).then((function(e){wx.j("eN3"),e?n(!0):(wx.j("BS8"),o({param:r,callback:function(e){wx.j("tei"),e&&0==e.ReturnCode?n(!0):n(!1)}}))}))},isLogin:function(){return wx.j("SWw"),r.cwx.user.isLogin()},checkLoginStatus:s,getUesrInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return new Promise((function(r,n){if(wx.j("MEt"),!u||e)wx.getSetting({success:function(e){wx.j("dQq"),e.authSetting["scope.userInfo"]&&wx.getUserInfo({success:function(e){wx.j("tUg"),r(e.userInfo)}})}});else if(u&&!i.getStorage("CUT_PRICE_SAVE_USER_INFO"))wx.getUserProfile({desc:"获取您的头像昵称",success:function(e){wx.j("lKJ"),e.userInfo?(i.setStorage("CUT_PRICE_SAVE_USER_INFO",e.userInfo),r(e.userInfo)):n(e)},fail:function(e){wx.j("K4R"),n(e)}});else{var t=i.getStorage("CUT_PRICE_SAVE_USER_INFO");t?r(t):n()}}))}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/hpage/huser.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/hpage/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../cwx/cwx"),t=require("../../common/utils/util"),n=require("./huser"),r=(require("../utils/model.js"),wx.getSystemInfoSync().SDKVersion||"NA"),a=[],i=5,s=null,c=function(e){if(wx.j("kYE"),!e||!e.data)return!1;if(t.successSoaResponse(e))return!1;if(t.isEmpty(e.data.ResponseStatus))return!1;var n=e.data.ResponseStatus;return t.isArray(n.Errors)&&n.Errors.filter((function(e){return"MobileRequestFilterException"===e.ErrorCode})).length>0},u=function(t){wx.j("jZa"),a.push(t),s||(s=setInterval((function(){wx.j("BZn"),i--,(e.cwx.clientID||i<=0)&&(a.forEach((function(t){wx.j("Bh7"),e.cwx.request(t)})),clearInterval(s))}),100))},o=function(n){wx.j("V02");var a=e.cwx.getStorageSync("P_HOTEL_S_WBEP"),i=[{name:"sdkversion",value:r},{name:"openid",value:e.cwx.cwx_mkt.openid},{name:"pageid",value:e.cwx.getCurrentPage().pageId||"NA"},{name:"supportWebP",value:a&&a.val||"false"}];n.data.head&&t.isArray(n.data.head.extension)&&n.data.head.extension.length>0&&(n.data.head.extension.forEach((function(e){wx.j("ClY"),-1===["sdkversion","openid","pageid"].indexOf(e.name)&&i.push(e)})),delete n.data.head.extension);t.extend(n.data,{head:{extension:i}},!0)},l=function(r){if(wx.j("XxP"),r&&r.checkAuth&&t.isFunction(r.success)){var a=r.success,i=r.fail,s=e.cwx.util.copy(r);r.success=function(r){var u=this;wx.j("J4P");var o=Array.prototype.slice.call(arguments,0);if(!c(r))return a.apply(this,o);n.login({callback:function(n){if(wx.j("qeo"),"0"===n.ReturnCode)return e.cwx.request(s);t.isFunction(i)&&i.apply(u,o)}})}}};exports.default={cancel:e.cwx.cancel.bind(e.cwx),hrequest:function(t,n){if(wx.j("KyO"),!n){if(t.data||(t.data={}),o(t),!e.cwx.clientID&&i>0)return void u(t);l(t)}return t.isSocket=!0,e.cwx.request(t)}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/hpage/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/loginCommon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../cwx/cwx"),o=e(require("../common/apis/restapi")),i=e(require("../common/Const.js")),a=require("../common/hpage/huser.js"),c={inputContent:{},data:{successAction:"go",source:"",loginImg:"",freeBackGround:""},pageData:{verificationCodeSendTimes:0},onLoad:function(e){var n=this;return r(t().mark((function r(){var o,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=e&&e.source,t.next=3,a.checkLoginStatus(!0);case 3:i=t.sent,n.query=e||{},n.setData({source:o,isLogin:i}),e&&"jiuxu"===e.from&&n.setData({successAction:"back"}),wx.hideHomeButton(),"10650054682"===n.pageId&&n.getSupplierConfig(e),e.d?e.d.includes("wifiaggregate")||e.d.includes("wifi-landing")||e.d.includes("highstar")||e.d.includes("high-star-aggregate")?n.codeType="continue-live-code":n.codeType="order-code":"10650054682"===n.pageId?n.codeType="autosall":n.codeType="continue-live-code",e&&e.d&&(e.d.indexOf("third")>-1||e.d.indexOf("xshuai")>-1||e.d.includes("ctripwechat"))?n.loginFirst(e,i):"continue-live-code"===n.codeType?(n.setData({showForceLogin:!1}),n.navigateToHome(n.query)):n.loginFirst(e,i);case 12:case"end":return t.stop()}}),r)})))()},loginFirst:function(e,t){if(wx.j("v5f"),t)return this.setData({showForceLogin:!1}),void this.navigateToHome(this.query);n.cwx.user.login({param:{IsAuthentication:"F"},callback:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("F39"),"0"===e.ReturnCode?(this.setData({showForceLogin:!1}),this.navigateToHome(this.query)):this.setData({showForceLogin:!0})}})},getSupplierConfig:function(e){var n=this;return r(t().mark((function r(){var i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("OtL"),t.next=3,o.default.roomVendingSupplierConfig({sourceFrom:n.data.source||"",devId:e.devid||""});case 3:i=t.sent,n.setData({loginImg:i.loginImg});case 5:case"end":return t.stop()}}),r)})))()},onUnload:function(){},onReady:function(){},navigateToHome:function(e){var o=this;return r(t().mark((function e(){var r,i,a;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.j("i1p"),r=o.data.successAction,o.setData({isLogin:!0}),"back"===r?(o.getOpenerEventChannel().emit("loginSuccess"),n.cwx.navigateBack()):"10650054682"===o.pageId?o.gotoBuy():"10650047003"===o.pageId&&(i=o.query||{},a=i.d,i.allianceid,i.sid,i.source,i.appid,i.path,i.query,i.a,i.hotelStar,n.cwx.redirectTo({url:decodeURIComponent(a)}));case 4:case"end":return e.stop()}}),e)})))()},gotoBuy:function(){wx.j("Zzh");var e=this.getParam(this.query);this.query.source===i.default.ZHONGMAN?this.getWechatUrl():n.cwx.redirectTo({url:"../buy/index".concat(e)})},getParam:function(e){if(wx.j("FuA"),null===e)return"";var t="?";return Object.keys(e).forEach((function(r){wx.j("MLh"),t+="".concat(r,"=").concat(e[r],"&")})),t.slice(0,t.length-1)},forceToLogin:function(e){wx.j("N2r"),this.setData({showForceLogin:!1}),n.cwx.user.login({param:{IsAuthentication:"F"},callback:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("GCH"),"0"===e.ReturnCode?this.navigateToHome(this.query):this.setData({showForceLogin:!0})}})},getWechatUrl:function(){var e=this;return r(t().mark((function r(){var i,a,c,u,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("EbP"),a={originUrl:decodeURIComponent(e.query.originurl),scene:n.cwx.scene+"",appscan:"0"},t.next=4,o.default.getWechatUrl(a);case 4:if(t.t0=t.sent,t.t0){t.next=7;break}t.t0={};case 7:if("Success"!==(null==(c=t.t0)||null===(i=c.ResponseStatus)||void 0===i?void 0:i.Ack)||null==c||!c.wechatUrl){t.next=14;break}return u=(null==c?void 0:c.wechatUrl)||"",n.cwx.redirectTo({url:u}),t.abrupt("return");case 14:s=e.getParam(e.query),n.cwx.redirectTo({url:"../buy/index".concat(s)});case 16:case"end":return t.stop()}}),r)})))()}};exports.default=c;
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/loginCommon.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/market/card.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var c=require("../../../../cwx/cwx.js"),t=function(c,t,i){wx.j("vBp"),c&&c.ubtTrace&&c.ubtTrace(t,i)};module.exports={addWxCard:function(i,e,n,r){if(wx.j("OMC"),e&&e.length){var a=e.join(",");try{c.cwx.mkt.addCard(e,"STRATEGY",(function(c){wx.j("1Fe"),n&&n(),t(i,103791,{Ack:"success",ids:a})}),(function(c){wx.j("nvO"),r&&r(),t(i,103792,{Ack:"fail",ids:a})}))}catch(c){t(i,103792,{Ack:"exception",ids:a})}}}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/market/card.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/market/subMessage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../common/utils/util"),r=e(require("../../market/assistcutprice/indexrest.js")),i=require("../utils/storage.js"),c={PROCESS:{tmplId:"BRzPWkkhV7XeWUULogfYvTo_ai9SsV3oZrJOQ5H0Oi4"}},n=function(e,t){wx.j("aKd");var r=t.orderId,c=t.point;if("PROCESS"===e){var n,o=i.getStorage("".concat(e,"_").concat(r));return!(null==o||null===(n=o.split(","))||void 0===n||!n.includes(null==c?void 0:c.toString()))}return!1},o=function(e,r){wx.j("JXZ");var i=r.orderId;"PROCESS"===e&&(0,t.logWithUbtTrace)("197554",{orderid:i,type:"小程序订阅"})};module.exports={subscribeMessage:function(e,a){return wx.j("8yD"),new Promise((function(u,s){if(wx.j("KUj"),e&&c[e]){if(n(e,a))return u({isShowed:1});o(e,a),wx.requestSubscribeMessage({tmplIds:[c[e].tmplId],success:function(n){wx.j("BCB");var o=n&&"accept"==n[Object.keys(n)[0]];!function(e,n,o){wx.j("ceI");var a=o.orderId,u=o.point;if("PROCESS"===e){if(n){var s=i.getStorage("".concat(e,"_").concat(a))||"";i.setStorage("".concat(e,"_").concat(a),"".concat(s,",").concat(u),525600),function(e,t,i){var n;wx.j("674");var o=null===(n=c[e])||void 0===n?void 0:n.tmplId;if(!o||0===o.length)return;var a={orderId:t,point:i,acceptStatus:{}};a.acceptStatus[o]="accept",r.default.assistNotice(a)}(e,a,u)}(0,t.logWithUbtTrace)("197555",{orderid:a,type:"小程序订阅",operate:n?"确定":"取消"})}}(e,o,a),u(o?{isAccept:1}:{isAccept:-1})},fail:function(e){wx.j("jRn"),s(e)}})}else u(!1)}))},getTimplId:function(e){var t;return wx.j("Ogp"),(null===(t=c[e])||void 0===t?void 0:t.tmplId)||""}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/market/subMessage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/subscribe/subscriptMessage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../commonrest"));function t(e){wx.j("1os");var t="";switch(e.pageId){case"10650027781":t="dmhy-landing";break;case"10650054742":t="wifi-landing";break;case"10650061828":t="high-star-aggregate";break;case"10650067037":t="employee"}return t}module.exports={openSubscribeMessage:function(e,s,i){var a=this;wx.j("3n1");var r=this.data,n=r.isSubsHotelWhiteList,o=void 0!==n&&n,c=r.hotelId,u=r.switchUserSubscript,f=r.subscriptTemplateIds,l=void 0===f?[]:f;if(o||u){var d=this;wx.requestSubscribeMessage&&wx.requestSubscribeMessage({tmplIds:l,success:function(s){var i;wx.j("yT9"),i=d,wx.j("4JJ"),i.ubtTrace&&i.ubtTrace(189997,{IsSubscribeMessageShow:"T",source:t(i)}),function(e,s,i){wx.j("VvP");var a,r,n,o=function(e){return wx.j("S4t"),"accept"===i[e]?"T":"F"};a=o(s[0]),r=o(s[1]),n=o(s[2]),e.ubtTrace&&e.ubtTrace(189998,{IsCheckVipNotif:a,IsCheckBenefitNotif:n,IsCheckCampaignNotif:r,firstTemplate:a,secondTemplate:r,thirdTemplate:n,source:t(e)})}(d,l,s),c&&e&&"function"==typeof e&&e(s)},fail:function(e){wx.j("HsB"),s&&"function"==typeof s&&s(a,e)},complete:function(){wx.j("ofA"),i&&"function"==typeof i&&i()}})}else i&&"function"==typeof i&&i()},postUserSubsInfo:function(t){wx.j("Md1");var s=this.data,i=s.hotelId,a=s.allianceid,r=s.sid,n=s.wifiPageUrl;i&&function(t){wx.j("0AN");var s={data:t,url:"unionVipPushReceivedMessage"};return e.default.call(s).catch((function(e){wx.j("2Ue"),console.error("unionVipPushReceivedMessage res err: ",e)}))}({masterHotelId:+i,aid:a+"",sid:r+"",messageCode:131420,templateidMap:t,pageUrl:n}).then((function(e){wx.j("Npq"),0==e.responseHead.code&&wx.showToast({title:"订阅成功",icon:"none",duration:2e3})})).catch((function(e){wx.j("6M8"),console.error("push message err: ",e)}))}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/subscribe/subscriptMessage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/trace/cinvoicetrace.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={cinvoiceLoad:function(e,c){wx.j("9uE");try{e.ubtTrace&&e.ubtTrace("htl_invoice_qrcode_basic",{masterhotelid:c.hotelId,scanchannel:"微信小程序"})}catch(e){console.error(e)}},cinvoiceSubmit:function(e,c){wx.j("ydU");try{e.ubtTrace&&e.ubtTrace("htl_invoice_invoicenow_click",{masterhotelid:c.hotelId})}catch(e){console.error(e)}},yoyoCardShow:function(e,c){wx.j("wIj");try{e.ubtTrace&&e.ubtTrace("191395",{IsYoyoCardShow:c.isYoyoCardShow,discount_type:c.discountType,source:"invoice"})}catch(e){console.error(e)}},yoyoCardClick:function(e,c){wx.j("UIu");try{e.ubtTrace&&e.ubtTrace("191396",{click_type:c.clickType,source:"invoice"})}catch(e){console.error(e)}},wechatReserveShow:function(e,c){wx.j("GrZ");try{e.ubtTrace&&e.ubtTrace(210385,{page:c.page,window_type:c.window_type,masterhotelid:c.masterhotelid})}catch(e){console.error(e)}},reserveClick:function(e,c){wx.j("t4L");try{e.ubtTrace&&e.ubtTrace(213715,{page:c.page,click_type:c.click_type,masterhotelid:c.masterhotelid})}catch(e){console.error(e)}}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/trace/cinvoicetrace.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/trace/cutpricetrace.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../cwx/cwx.js");module.exports={showhotel:function(e,t){wx.j("6k1");try{e.ubtTrace&&e.ubtTrace("htlwechat_cutprice_hotel_show",{masterhotelid:t.hotelId,orderid:e.data.orderId})}catch(e){console.error(e)}},citySelectClick:function(e){wx.j("yn4");try{e.ubtTrace&&e.ubtTrace("htl_c_h5_cutprice_greatvaluehtl_click",{modelName:"瀑布流",modelPos:1})}catch(e){console.error(e)}},shotLog:function(t,r){wx.j("eAh");try{t.ubtTrace&&t.ubtTrace("192463",{uid:e.cwx.user.duid,cid:e.cwx.clientID,status:r.progress})}catch(e){console.error(e)}},showSharePic:function(t,r){wx.j("vKJ");try{var c;t.ubtTrace&&t.ubtTrace("195751",{hotelid:(null===(c=t.data.hotelInfo)||void 0===c?void 0:c.hotelId)||r.hotelId,uid:e.cwx.user.duid})}catch(e){console.error(e)}},initPage:function(e,t){wx.j("3fW");try{e.ubtTrace&&e.ubtTrace("212248",{object_type:t.objectType,orderid:t.orderId,pageid:t.pageId})}catch(e){console.error(e)}},popup:function(e,t){wx.j("7ct");try{e.ubtTrace&&e.ubtTrace(t.keyid,{orderid:t.orderid,type:t.type,operate:t.operate||"",content:t.content||""})}catch(e){console.error(e)}},shareWechatClick:function(e,t){wx.j("W0v");try{e.ubtTrace&&e.ubtTrace("203100",{orderid:t.orderid,id_check_show_hotel:t.id_check_show_hotel,host_guest:t.host_guest,is_h5_wechat:"wechat",page:"10650010043",type:t.type||""})}catch(e){console.error(e)}},shareFriendCircleShow:function(e,t){wx.j("zuF");try{e.ubtTrace&&e.ubtTrace("203104",{orderid:t.orderid,page:"10650010043"})}catch(e){console.error(e)}},shareFriendCircleClick:function(e,t){wx.j("g4o");try{e.ubtTrace&&e.ubtTrace("203102",{orderid:t.orderid,id_check_show_hotel:t.id_check_show_hotel,host_guest:t.host_guest,is_h5_wechat:"wechat",page:"10650010043"})}catch(e){console.error(e)}},logCutTrace:function(e,t){wx.j("xJz");try{e.ubtTrace&&e.ubtTrace("219299",{dimension:0===t.type?"发起点击":"帮砍点击",page:"10650010043"})}catch(e){console.error(e)}},logCreateSuccess:function(e){wx.j("9Ji");try{e.ubtTrace&&e.ubtTrace("219299",{dimension:"发起成功",page:"10650010043"})}catch(e){console.error(e)}},showFreeTask:function(e,t){wx.j("ZkT");try{e.ubtTrace&&e.ubtTrace("227057",{orderid:t.orderId,page:"10650010043",modelTabName:"免单",buttonText:t.buttonText})}catch(e){console.error(e)}},clickFreeTask:function(e,t){wx.j("zLF");try{e.ubtTrace&&e.ubtTrace("227038",{orderid:t.orderId,page:"10650010043",modelTabName:"免单",buttonText:t.buttonText})}catch(e){console.error(e)}}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/trace/cutpricetrace.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/trace/smztrace.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={pageLoad:function(e,t){wx.j("iv5");try{e.ubtTrace&&e.ubtTrace("htlwechat_dtl_page_load",{masterhotelid:t.hotelId,source:t.source,aid:t.allianceid,sid:t.sid})}catch(e){console.error(e)}},pageScene:function(e,t){wx.j("cQ9");try{e.ubtTrace&&e.ubtTrace("189999",{page:t.page,scene_value:t.scene_value,source:t.source,sourceFrom:t.sourceFrom||"",masterhotelid:t.masterhotelid||""})}catch(e){console.error("htl_c_wechat_page_scene",e)}},yoyoCardShow:function(e,t){wx.j("TiD");try{e.ubtTrace&&e.ubtTrace("191395",{IsYoyoCardShow:t.IsYoyoCardShow,source:t.source})}catch(e){console.error("htl_c_wechat_yoyocard_show",e)}},wifiConnClick:function(e,t){wx.j("3Ji");try{e.ubtTrace&&e.ubtTrace("209423",{page:t.page,type:t.type||"",typevalue:t.typevalue||{}})}catch(e){console.error("htl_c_applet_wifi_connection_click",e)}},wifiConnShow:function(e,t){wx.j("Yvq");try{e.ubtTrace&&e.ubtTrace("209424",{page:t.page,type:t.type||"",typevalue:t.typevalue||{}})}catch(e){console.error("htl_c_applet_wifi_connection_show",e)}},groupModalShow:function(e,t){wx.j("R9B");try{e.ubtTrace&&e.ubtTrace("210386",{page:t.page,window_type:t.window_type,masterhotelid:t.masterhotelid})}catch(e){console.error("htl_c_applet_contact_front_desk_show",e)}},callPhoneClick:function(e,t){wx.j("WOl");try{e.ubtTrace&&e.ubtTrace("210387",{page:t.page,source:t.source,masterhotelid:t.masterhotelid})}catch(e){console.error("htl_c_applet_contact_front_desk_click\t",e)}},groupToastShow:function(e,t){wx.j("A3G");try{e.ubtTrace&&e.ubtTrace("210385",{page:t.page,window_type:t.window_type,masterhotelid:t.masterhotelid})}catch(e){console.error("htl_c_applet_guide_join_show  ",e)}},showIntersection:function(e,t){wx.j("t0n");try{e.ubtTrace&&e.ubtTrace("219853",{page:t.page,masterhotelid:t.masterhotelid})}catch(e){console.error(e)}},logNoImageTrace:function(e,t){wx.j("ULN");try{e.ubtTrace&&e.ubtTrace("219300",{page:t.page,dimension:t.type+"_图片加载失败"})}catch(e){console.error("htl_ctrip_applet_monitor_page_load ",e)}},logNoCropImageTrace:function(e,t){wx.j("2FI");try{e.ubtTrace&&e.ubtTrace("219300",{page:t.page,dimension:t.type+"_未切图图片加载失败"})}catch(e){console.error("htl_ctrip_applet_monitor_page_load ",e)}},traceBannerExpose:function(e,t){wx.j("7wX");try{e.ubtTrace&&e.ubtTrace("243206",{page:t.page,moduletype:t.moduletype})}catch(e){console.error("htl_c_applet_mbrwifi_subtop_exposure",e)}},traceBannerClick:function(e,t){wx.j("1UI");try{e.ubtTrace&&e.ubtTrace("243205",{page:t.page,moduletype:t.moduletype})}catch(e){console.error("htl_c_applet_mbrwifi_subtop_click",e)}},traceGuideLoginPage:function(e,t){wx.j("AWg");try{e.ubtTrace&&e.ubtTrace("158663",{cid:t.cid,sourceid:t.sourceid})}catch(e){console.error("htl_c_mini_login_force",e)}},feedbackSubmitClick:function(e,t){wx.j("oDi");try{e.ubtTrace&&e.ubtTrace("249574",{page:t.page,masterhotelid:t.masterhotelid,context:t.context})}catch(e){console.error("htl_c_applet_lsmbrwifi_feedback_fill_click",e)}},feedbackSubmitShow:function(e,t){wx.j("Jqq");try{e.ubtTrace&&e.ubtTrace("249573",{page:t.page,masterhotelid:t.masterhotelid})}catch(e){console.error("htl_c_applet_lsmbrwifi_feedback_fill_exposure",e)}},clickCloseBenefitModal:function(e,t){wx.j("5zz");try{e.ubtTrace&&e.ubtTrace("184588",{clickname:t.clickname,sourceFrom:t.sourceFrom})}catch(e){console.error("htl_c_wechat_dmhy_pupop_click",e)}},showRightModal:function(e,t){wx.j("edF");try{e.ubtTrace&&e.ubtTrace("184587",{is_coupon_card_show:t.is_coupon_card_show,is_hotel_interest_card_show:1,discount:t.discount,rights:t.rights,is_lottery_draw_show:t.is_lottery_draw_show,coupon_id:t.coupon_id})}catch(e){console.error("htl_c_wechat_promotion_show",e)}},promoBackClick:function(e,t){wx.j("2zF");var o=null!=t?t:{},c=o.pageId,r=o.hotelId;try{e.ubtTrace&&e.ubtTrace("299261",{page:c,masterhotelid:r})}catch(e){console.error("htl_c_applet_landing_tv_promo_back_click",e)}},promoButtonClick:function(e,t){wx.j("4Gd");var o=null!=t?t:{},c=o.pageId,r=o.hotelId,a=o.status;try{e.ubtTrace&&e.ubtTrace("299259",{page:c,masterhotelid:r,status:a})}catch(e){console.error("htl_c_applet_landing_tv_promo_button_click",e)}}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/trace/smztrace.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/trace/wifitrace.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={wifiLoad:function(e,r){wx.j("tou");try{e.ubtTrace&&e.ubtTrace("htl_c_wechatapp_wifi_load",{masterhotelid:r.hotelId,wifilist:r.wifiList,source:r.source})}catch(e){console.error(e)}},connectWifi:function(e,r){wx.j("QUm");try{e.ubtTrace&&e.ubtTrace("htl_wifi_connection_click",{masterhotelid:r.hotelId,wifiname:r.wifiName,wifitype:r.wifitype,ispassword:r.isSecure,connType:r.connType,type:r.type})}catch(e){console.error(e)}},sucConnected:function(e,r){wx.j("q4e");try{e.ubtTrace&&e.ubtTrace("htl_wifi_succonnected_click",{masterhotelid:r.hotelId,wifiname:r.wifiName,wifitype:r.wifitype,ispassword:r.isSecure,material_data:r.materialKey,model:r.model,brand:r.brand||"",password:r.password||"",type:r.type||""})}catch(e){console.error(e)}},failConnected:function(e,r){wx.j("ZYa");try{e.ubtTrace&&e.ubtTrace("htl_wifi_failure_click",{masterhotelid:r.hotelId,wifiname:r.wifiName,wifitype:r.wifitype,ispassword:r.isSecure,failurereasons:r.reason,model:r.model||"",brand:r.brand||"",errCode:r.errCode||"",errno:r.errno||"",password:r.password,type:r.type||""})}catch(e){console.error(e)}},failConnectedMsg:function(e,r){wx.j("v0i");try{e.ubtTrace&&e.ubtTrace(104534,{masterhotelid:r.hotelId,wifiname:r.wifiName,ispassword:r.isSecure,password:r.password,signalStrength:r.signalStrength,errmsg:r.errmsg,errCode:r.errCode,errno:r.errno||"",failurereasons:r.reason,api:r.api,version:r.version||"",system:r.system||"",model:r.model||"",material_data:r.materialKey,brand:r.brand||"",type:r.type||""})}catch(e){console.error(e)}},failGetWifiList:function(e,r){wx.j("jLL");try{e.ubtTrace&&e.ubtTrace(181904,{masterhotelid:r.hotelId,errmsg:r.errmsg,errCode:r.errCode,api:"getWifiList",errno:r.errno})}catch(e){console.error(e)}},errorClick:function(e,r){wx.j("NYz");try{e.ubtTrace&&e.ubtTrace(211984,{page:r.page,button_type:r.button_type})}catch(e){console.error(e)}},errorShow:function(e,r){wx.j("Q29");try{e.ubtTrace&&e.ubtTrace(211985,{page:r.page})}catch(e){console.error(e)}},passwordToastShow:function(e,r){wx.j("7dx");try{e.ubtTrace&&e.ubtTrace(215802,{page:r.page})}catch(e){console.error(e)}},passwordToastClick:function(e,r){wx.j("Xxi");try{e.ubtTrace&&e.ubtTrace(215801,{page:r.page})}catch(e){console.error(e)}},wifiConnectFailure:function(e,r){wx.j("9Cd");try{e.ubtTrace&&e.ubtTrace("217237",{page:r.page})}catch(e){console.error("P0255_SP0001_exposure  ",e)}},wifiChangeClick:function(e,r){wx.j("ctV");try{e.ubtTrace&&e.ubtTrace("217239",{page:r.page})}catch(e){console.error("P0255_SP0001_M0000_ID0002_click  ",e)}},wifiCopyPassword:function(e,r){wx.j("qT5");try{e.ubtTrace&&e.ubtTrace("217238",{page:r.page})}catch(e){console.error("P0255_SP0001_M0000_ID0001_click  ",e)}},androidWifiStrength:function(e,r){wx.j("LSQ");try{e.ubtTrace&&e.ubtTrace("219853",{page:r.page,masterhotelid:r.masterhotelid,hotelname:r.hotelname,star:r.star,wifi_info:r.wifi_info})}catch(e){console.error("htl_c_applet_mbrwifi_exposure  ",e)}},showNearbyWifiList:function(e,r){wx.j("Bzg");try{e.ubtTrace&&e.ubtTrace("241825",{page:r.page,masterhotelid:r.masterhotelid,hotelname:r.hotelname,wifilist:r.wifilist,key:r.key})}catch(e){console.error("htl_c_applet_htl_c_applet_mbrwifi_nfind_exposure ",e)}},clickShare:function(e,r){wx.j("6Y4");try{e.ubtTrace&&e.ubtTrace("242922",{page:r.page})}catch(e){console.error("htl_c_applet_mbrwifi_sharewifi_click ",e)}},weakSignalCopyPsw:function(e,r){wx.j("xX0");try{e.ubtTrace&&e.ubtTrace("254081",{page:r.page,masterhotelid:r.masterhotelid,wifi_name:r.wifiname})}catch(e){console.error("htl_c_applet_mbrwifi_success_copypwd_click ",e)}},connectSuccess:function(e,r){wx.j("SS6");try{e.ubtTrace&&e.ubtTrace("300690",{hotelId:r.hotelId,sourcefrom:r.sourceFrom})}catch(e){console.error("htl_applet_wifi_connection_successful ",e)}},enterAfterSuccess:function(e,r){wx.j("Tgc");try{e.ubtTrace&&e.ubtTrace("300691",{hotelId:r.hotelId,sourcefrom:r.sourceFrom})}catch(e){console.error("htl_applet_re_enter_wifi_after_success ",e)}}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/trace/wifitrace.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/utils/date.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0,require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../cwx/cwx.js");function e(e,n){if(wx.j("aFe"),!e)return null;if(t._.isString(e)&&e.length>=8)if(e.includes("-"))e=e.replace(/-/g,"/");else{var r={year:e.slice(0,4),month:e.slice(4,6),day:e.slice(6,8),hour:e.slice(8,10),minute:e.slice(10,12),second:e.slice(12,14)},i=n&&r.hour&&r.minute&&r.second?" ".concat(r.hour,":").concat(r.minute,":").concat(r.second):"";e=r.year+"/"+r.month+"/"+r.day+i}return new Date(e)}function n(t,n){wx.j("z8K");var r=new Date;n&&(r=e(n));var i={"M+":r.getMonth()+1,"d+":r.getDate(),"h+":r.getHours(),"m+":r.getMinutes(),"s+":r.getSeconds(),"q+":Math.floor((r.getMonth()+3)/3),S:r.getMilliseconds()};for(var o in t||(t="yyyy-MM-dd hh:mm:ss"),/(y+)/.test(t)&&(t=t.replace(RegExp.$1,(r.getFullYear()+"").substr(4-RegExp.$1.length))),i)new RegExp("("+o+")").test(t)&&(t=t.replace(RegExp.$1,1==RegExp.$1.length?i[o]:("00"+i[o]).substr((""+i[o]).length)));return t}function r(t,e,n){wx.j("G6H");var r=new Date;this.serverTime=t||r,this.clientTime=e||r,this.tzone=n||0}r.create=function(t,e,n){return wx.j("1A0"),new r(t,e,n)},r.prototype={constructor:r,setZone:function(t){return wx.j("Vq5"),"number"==typeof t&&(this.tzone=t),this},getNow:function(){wx.j("FL8");var t=new Date;return new Date(this.serverTime.getTime()+(t-this.clientTime)+1e3*this.tzone)},today:function(){return wx.j("Jaf"),n("yyyy-MM-dd",this.getNow())},tomorrow:function(){wx.j("KT3");var t=this.getNow(),e=t.getDate();return t.setDate(e+1),n("yyyy-MM-dd",t)},aftertomorrow:function(){wx.j("4iY");var t=this.getNow(),e=t.getDate();return t.setDate(e+2),n("yyyy-MM-dd",t)},yesterday:function(){wx.j("gcL");var t=this.getNow(),e=t.getDate();return t.setDate(e-1),n("yyyy-MM-dd",t)}};exports.default={parse:e,today:function(){return wx.j("S9L"),this.formatTime("yyyy-MM-dd",new Date)},tomorrow:function(){wx.j("9kP");var t=new Date,e=t.getDate();return t.setDate(e+1),this.formatTime("yyyy-MM-dd",t)},aftertomorrow:function(){wx.j("GDv");var t=new Date,e=t.getDate();return t.setDate(e+2),this.formatTime("yyyy-MM-dd",t)},addDay:function(t,n){var r;wx.j("3zq");var i=null===(r=e(t))||void 0===r?void 0:r.getTime(),o=new Date(i+=864e5*n);return this.formatTime("yyyy-MM-dd",o)},compareTime:function(t,e){wx.j("k6A");var n=(null==t?void 0:t.getTime())||0;return((null==e?void 0:e.getTime())||0)-n},getTimeOfToday:function(t){wx.j("TOz");var n=e(this.today());return new Date(n.getTime()+36e5*t)},calDays:function(t,n){var r,i;return wx.j("STf"),Math.round(((null===(r=e(n))||void 0===r?void 0:r.getTime())-(null===(i=e(t))||void 0===i?void 0:i.getTime()))/864e5)},getMonth:function(t){return wx.j("ebT"),e(t).getMonth()+1},getDay:function(t){return wx.j("Qye"),e(t).getDate()},formatTime:n,dateStrToDate:function(t){wx.j("DDC");try{return t=t.split("-").join("/")+" 00:00:00",new Date(t)}catch(t){return null}},Math:{_getExt:function(t,e){wx.j("8kg");var n=(String(t||0).split(".")[1]||"").length,r=(String(e||0).split(".")[1]||"").length,i=Math.max(n,r);return Math.pow(10,i)},plus:function(t,e){wx.j("dlg");var n=this._getExt(t,e);return((t=this.multi(t,n))+(e=this.multi(e,n)))/n},minus:function(t,e){wx.j("VYm");var n=this._getExt(t,e);return((t=this.multi(t,n))-(e=this.multi(e,n)))/n},multi:function(t,e){wx.j("eAQ");var n=(String(t||0).split(".")[1]||"").length+(String(e||0).split(".")[1]||"").length;return(t=Number(String(t||0).replace(".","")))*(e=Number(String(e||0).replace(".","")))/Math.pow(10,n)},div:function(t,e){wx.j("oKX");var n=this._getExt(t,e);return(t=this.multi(t,n))/(e=this.multi(e,n))}},checkIsMorning:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(wx.j("FmM"),!t._.isFunction(e.getNow))return!1;var n=e.getNow().getHours();return n>=0&&n<6},TimeZoneDate:r};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/utils/date.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/utils/deferred.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/hpage/hpromise"));module.exports={create:function(){var r,t;return wx.j("P00"),{promise:new e.default((function(e,u){wx.j("COB"),r=e,t=u})),resolve:r,reject:t}}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/utils/deferred.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/utils/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../cwx/cwx.js"),t=["10398","11126","11754"],s=!1,i="fat40";try{var o=wx.getStorageSync("P_HOTEL_TEST_SUB_ENV");o&&"default"!==o&&("fws"===o?s=!1:(s=!0,i=o))}catch(e){}var a=!1;try{a="1"===wx.getStorageSync("P_HOTEL_BASTION_TEST")}catch(e){}var r={h5switchresult:"/restapi/soa2/24812/getH5SwitchResult",getCouponList:"/restapi/soa2/24812/getCouponList",getCouponById:"/restapi/soa2/24812/getCouponById",wifiHome:"/restapi/soa2/24812/wifiHome",SmzGetModuleListV3:"/restapi/soa2/24812/getModuleList",getUnionVipEntity:"/restapi/soa2/24812/GetUnionVipEntity",guestServiceList:"/restapi/soa2/24812/guestServiceList",getShuttleCar:"/restapi/soa2/24812/getShuttleCar",getNearbySight:"/restapi/soa2/24812/getNearbySight",getWifiConnectModules:"/restapi/soa2/24812/getWifiConnectModules",wifiError:"/restapi/soa2/24812/wifiError",getWeComQrCode:"/restapi/soa2/24812/getWeComQrCode",esportsRoom:"/restapi/soa2/24812/EsportsRoom",restaurantProductInfoList:"/restapi/soa2/24812/restaurantProductInfoList",getRoomVendingReward:"/restapi/soa2/24812/getRoomVendingReward",getThirdPartyUrl:"/restapi/soa2/24812/GetThirdPartyUrl",getGroupEntryQrCode:"/restapi/soa2/24812/GetGroupEntryQrCode",unionVipPushReceivedMessage:"/restapi/soa2/24812/UnionVipPushReceivedMessage",recordWifiConnectSuc:"/restapi/soa2/24812/RecordWifiConnectSuc",recordQrCodeNearbyWifi:"/restapi/soa2/24812/RecordQrCodeNearbyWifi",updateEbkWifi:"/restapi/soa2/24812/UpdateEbkWifi",getWechatUrl:"/restapi/soa2/24812/getWechatUrl",putinvoiceinfo:"/restapi/soa2/24812/PutInvoiceInfo",getAbTestVersion:"/restapi/soa2/24812/GetAbTestVersion",createHotelSuggestion:"/restapi/soa2/24812/CreateHotelSuggestion",getCouponRight:"/restapi/soa2/24812/getCouponRight",receiveUnionVip:"/restapi/soa2/24812/receiveUnionVip",getCouponExpansion:"/restapi/soa2/24812/GetCouponExpansion",userLastScanHotel:"/restapi/soa2/24812/userLastScanHotel",getMangoInfo:"/restapi/soa2/24812/GetMangoInfo",fetchVideoVip:"/restapi/soa2/24812/FetchVideoVip",videoRoom:"/restapi/soa2/14160/videoRoom",getHomeInfo:"/restapi/soa2/18119/cuthomeinfo",cutpriceswitchresult:"/restapi/soa2/18119/getH5SwitchResult",assistCutPrice:"/restapi/soa2/18119/assistCutPrice",createCut:"/restapi/soa2/18119/createcutpriceaction",cutPriceVerifyToken:"/restapi/soa2/18119/cutPriceVerifyToken",userBrowseRecord:"/restapi/soa2/18119/userBrowseRecord",getSwitch:"/restapi/soa2/18119/getH5SwitchResult",assistingCutPriceList:"/restapi/soa2/18119/assistingCutPriceList",assistingAvatarCarousel:"/restapi/soa2/18119/assistingAvatarCarousel",assistcheckpoint:"/restapi/soa2/18119/assistcheckpoint",getHotelABTest:"/restapi/soa2/18119/getHotelABTest",assistingWeWorkWelfare:"/restapi/soa2/18119/assistingWeWorkWelfare",receiveAssistingWeWorkWelfare:"/restapi/soa2/18119/receiveAssistingWeWorkWelfare",assistNotice:"/restapi/soa2/18119/assistNotice",timezone:"/restapi/soa2/14605/timezone",newhotellist:"/restapi/soa2/14605/getHotelList",hotelswitch:"/restapi/soa2/14605/getswitch",gethoteldetail:"/restapi/soa2/14605/gethoteldetail",getSessionKey:"/restapi/soa2/14605/getSessionKey",getdestination:"/restapi/soa2/14605/getdestination",cityList:"/restapi/soa2/14605/cityList",getHolidays:"/restapi/soa2/14605/getHolidays",batchreceivecoupon:"/restapi/soa2/14605/batchreceivecoupon",roomVendingRecord:"/restapi/soa2/18518/roomVendingRecord",roomVendingSupplierConfig:"/restapi/soa2/18518/roomVendingSupplierConfig",getHotelMallProductList:"/restapi/soa2/18518/getHotelMallProductList",groupArticleInfoListGet:"/restapi/soa2/18518/groupArticleInfoListGet",getroomlist:"/restapi/soa2/22370/getroomlist",integratedHotelList:"/restapi/soa2/22370/gethotellist",hotelMiniProgramUrlGet:"/restapi/soa2/22141/hotelMiniProgramUrlGet",getCalendarPrice:"/restapi/soa2/33278/getCalendarPrice"};module.exports={serveUrl:function(o){wx.j("Pax");var n=r[o];if(!o||!n)return null;if(!s&&!a)return n;var p=e._.find(t,(function(e){return n.indexOf(e)>-1})),c=s?"?subEnv="+i:p?"?isBastionRequest=true":"?isCtripCanaryReq=1";return n.indexOf("11754")>-1?"https://m.ctrip.com"+n:r[o]+c}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/utils/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/utils/storage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../cwx/cwx"));module.exports={setStorage:function(t,r,a){wx.j("YVV"),a=a||24,e.default.setStorageSync(t,{val:r,exp:36e5*a,time:(new Date).getTime()})},getStorage:function(t){wx.j("bQc");var r=e.default.getStorageSync(t);return r&&r.time?(new Date).getTime()-r.time>r.exp?null:r.val:null},removeStorage:function(t){wx.j("50N"),e.default.removeStorage({key:t})}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/utils/storage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/utils/url.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("./util.js");module.exports={param:function(e){if(wx.j("Gha"),"object"!==r.type(e))return"";var t=[];for(var n in e)e.hasOwnProperty(n)&&t.push("".concat(n,"=").concat(e[n]));return t.join("&")},paramString:function(e){if(wx.j("zd9"),"object"!==r.type(e))return"";var t=[];for(var n in e){var a=e[n],o=!!a||0===a;e.hasOwnProperty(n)&&o&&t.push("".concat(n,"=").concat(a))}return t.join("&")},getUrlParam:function(e,t){wx.j("t5U"),void 0===t&&"string"===r.type(e)&&(t=e,e=location.href);var n=new RegExp("(\\?|&)"+t+"=([^&]+)(&|$)","i"),a=e.match(n);return decodeURIComponent(a?a[2]:"")},getUrlParams:function(r){wx.j("8yp");for(var e,t,n,a=r.split("://"),o=/([^&=?]+)=([^&]+)/g,c={};e=o.exec(a[a.length-1]);)n=e[1],t=decodeURIComponent(e[2]),c[n]=t;return c},setParams:function(e,t){if(wx.j("4YV"),r.isEmpty(t))return e;var n,a=this.getUrlParams(e),o=this.parseUrl(e);return a=r.extend(a,t,!0),n=this.param(a),o.hrefNoSearch+(n?"?"+n:"")+o.hash},parseUrl:function(r){wx.j("spe");var e=/^\s*(((([^:\/#\?]+:)?(?:(\/\/)((?:(([^:@\/#\?]+)(?:\:([^:@\/#\?]+))?)@)?(([^:\/#\?\]\[]+|\[[^\/\]@#?]+\])(?:\:([0-9]+))?))?)?)?((\/?(?:[^\/\?#]+\/+)*)([^\?#]*)))?(\?[^#]+)?)(#.*)?/.exec(r||"")||[];return{href:e[0]||"",hrefNoHash:e[1]||"",hrefNoSearch:e[2]||"",domain:e[3]||"",protocol:e[4]||"",doubleSlash:e[5]||"",authority:e[6]||"",username:e[8]||"",password:e[9]||"",host:e[10]||"",hostname:e[11]||"",port:e[12]||"",pathname:e[13]||"",directory:e[14]||"",filename:e[15]||"",search:e[16]||"",hash:e[17]||""}},checkIsFullUrl:function(r){if(wx.j("DVK"),!r)return!1;return["http","ctrip.com","ctripcorp.com"].some((function(e){return r.indexOf(e)>-1}))}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/utils/url.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/common/utils/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../../@babel/runtime/helpers/typeof"),e=t(require("../../../../cwx/cwx")),n=function(){wx.j("M2O");var t={};return["Boolean","Number","String","Function","Array","Date","RegExp","Object","Error"].forEach((function(r){wx.j("N1G"),t["[object "+r+"]"]=r.toLowerCase()})),function(r){return wx.j("Bd0"),null==r?String(r):t[{}.toString.call(r)]||"unknown"}}(),o=function(t){return wx.j("SCs"),"object"===n(t)&&Object.getPrototypeOf(t)==Object.prototype},i=function(t){return wx.j("IQ4"),"array"===n(t)},c=function(t){for(var r in wx.j("gqo"),t)if(t.hasOwnProperty(r))return!1;return!0},u=function(t){switch(wx.j("dzP"),n(t)){case"string":return 0===t.trim().length;case"object":return c(t);case"null":case"undefined":return!0;case"array":return 0===t.length}return!1},a=function(t){return wx.j("UJn"),null==t};module.exports={clone:function(t){return wx.j("iOU"),JSON.parse(JSON.stringify(t))},type:n,extend:function t(r,e,n){for(var c in wx.j("E2e"),e)e.hasOwnProperty(c)&&(n&&(o(e[c])||i(e[c]))?(o(e[c])&&!o(r[c])&&(r[c]={}),i(e[c])&&!i(r[c])&&(r[c]=[]),t(r[c],e[c],n)):void 0!==e[c]&&(r[c]=e[c]));return r},successSoaResponse:function(t){if(wx.j("G0g"),!t||!t.data)return!1;var r=function(t){return wx.j("Wv5"),o(t.ResponseStatus)&&("Success"===t.ResponseStatus.Ack||0===t.ResponseStatus.Ack)};return!t.data.ResponseStatus&&o(t.data.head)?r(t.data.head):r(t.data)},isNumber:function(t){return wx.j("dNV"),"number"===n(t)},isFunction:function(t){return wx.j("TJf"),"function"===n(t)},isNumeric:function(t){wx.j("81c");var r=n(t);return("number"===r||"string"===r)&&!isNaN(t-parseFloat(t))},isArray:i,isPlainObject:o,jsonToArray:function(t){if(wx.j("wms"),!o(t))return[];var r=[];for(var e in t)t.hasOwnProperty(e)&&1===t[e]&&r.push(e);return r},isEmptyObject:c,isEmpty:u,keys:function(t){if(wx.j("V3X"),u(t)||!o(t))return[];var r=[];for(var e in t)t.hasOwnProperty(e)&&r.push(e);return r},isIPhoneX:function(){wx.j("ZbQ");var t=!1,r=wx.getSystemInfoSync();if(r){var e=r.screenWidth,n=r.screenHeight;"ios"===r.platform&&(e%375==0&&n%812==0||e%414==0&&n%896==0)&&(t=!0)}return t},throttle:function(t,r){wx.j("PjC");var e=Date.now();return function(){wx.j("CUP");var n=Date.now();n-e>=r&&(t.apply(this,arguments),e=n)}},compareVersion:function(t,r){wx.j("0hL"),t=t.split("."),r=r.split(".");for(var e=Math.max(t.length,r.length);t.length<e;)t.push("0");for(;r.length<e;)r.push("0");for(var n=0;n<e;n++){var o=parseInt(t[n]),i=parseInt(r[n]);if(o>i)return 1;if(o<i)return-1}return 0},getAttr:function(t,e,n){wx.j("zRQ");var o=e&&e.split(".")||[];if("object"===r(t)){for(var i=t,c=0;o[c];){if(!i)return n;i=i[o[c]],c++}return a(i)?n:i}return a(t)?n:t},isNullOrUndefined:a,logException:function(t,r,e,n){wx.j("eBx");try{t.ubtTrace&&t.ubtTrace("202808",{type:r,errVal:e,page:n})}catch(t){console.error(t)}},logWithUbtTrace:function(t,r){(wx.j("OCN"),t)&&(e.default.sendUbtByPage.ubtTrace||this.ubtTrace)(t,r)},ABTestResult:{A:"A",B:"B",C:"C",D:"D",E:"E"},convertCrop:function(t){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"C",e=arguments.length>2?arguments[2]:void 0,n=arguments.length>3?arguments[3]:void 0,o=arguments.length>4?arguments[4]:void 0,i=arguments.length>5&&void 0!==arguments[5]?arguments[5]:50,c=arguments.length>6?arguments[6]:void 0;return wx.j("TkZ"),t&&e&&n?/(R|C|D|W|Z|X|Y)_/.test(t)?t:/(dimg(0[1-9]|1[0-9]|20).c-ctrip.com|images[4-8].c-ctrip.com|ak-d.tripcdn.com|image.kztpms.com|youimg1.(c-ctrip|tripcdn).com|pkgpic.(c-ctrip|ctrip|tripcdn).com)/.test(t)?t.replace(/(?=.(gif|jpg|jpeg|png|webp|GIF|JPG|PNG)(_.webp)?$)/,"_".concat(r,"_").concat(e,"_").concat(n,"_").concat(o?"R"+o+"_":"","Q").concat(i))+"".concat(c?"?proc="+c:""):t:t}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/common/utils/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/components/components.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../cwx/cwx.js"),a={calendar:"/pages/hotel/components/calendar/calendar",webview:"/pages/hotel/components/webview/webview",city:"/pages/hotel/components/city/city"},t={};for(var i in a)!function(i){wx.j("GXo"),t[i]=function(t,r){wx.j("DjC");var o=t;(arguments.length>1||"webview"===i)&&(o={data:t,callback:r});var c=e.cwx.getCurrentPage();o.url=a[i],o&&o.data&&void 0===o.data.isNavigate&&(o.data.isNavigate=!0),"webview"!==i||o.data&&!1!==o.data.isNavigate?c.navigateTo(o):e.cwx.redirectTo({url:o.url+"?data="+JSON.stringify(o.data)})}}(i);exports.default=t;
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/components/components.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/components/coupon/couponlistrest.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,o=require("../../../../@babel/runtime/helpers/objectSpread2"),r=e(require("../../common/hpage/request")),t=require("../../common/utils/model"),i=require("../../common/utils/util");module.exports={doRequest:function(e,n,s){if(wx.j("ryn"),e){var u=e.userCouponGetInfo||{},a=u.pageFrom||0,p=e.isFirstPage||0,c=(e.presentYoyoAndFlightSwitch,{isOversea:e.isOversea||0,userCouponGetInfo:u,isFirstPage:p,isNewCoupon:e.isNewCoupon||0});r.default.hrequest({url:t.serveUrl("getCouponList"),checkAuth:!0,data:c,success:function(e){wx.j("kPJ"),i.successSoaResponse(e)||s&&s();var r=e.data;3!==a&&(r=function(e){if(wx.j("0Kx"),e.data){var r=e.data,t=r.coupons,n=r.loginType,s=r.type,u=r.remarkForLayer,a=r.couponPrompt,p=r.remarks,c=r.isLogin,m={discount:r.discount,needReceive:r.needReceive,newCouponInfoList:r.newCouponInfoList,couponItemList:r.couponItemList,rightItemList:r.rightItemList};if(i.isEmpty(t))return m;if(!t.length)return""!=a?o(o({},m),{},{couponPrompt:a}):m;var d=!0;return t.forEach((function(e){wx.j("Uid"),e.owned||(d=!1)})),o(o({},m),{},{loginType:n,coupons:t,owned:d,isLogin:c,remarkForLayer:u,couponPrompt:a,remarks:p,type:s})}}(e)),r?n(r):s&&s(e)}})}}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/components/coupon/couponlistrest.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/components/coupon/getcouponrest.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/hpage/request")),o=require("../../common/utils/model"),r=require("../../common/utils/util");module.exports={getCouponById:function(t,u,i){wx.j("N8b");var n=t.promotionId,s={loginType:t.loginType||0,promotionId:""+n,type:t.type,hotelId:t.hotelId},l=t.sourceFrom||0;l>0&&(s.sourceFrom=l),e.default.hrequest({url:o.serveUrl("getCouponById"),checkAuth:!0,data:s,success:function(e){if(wx.j("olr"),!r.successSoaResponse(e))return u();u&&u(e.data)},fail:function(){wx.j("NLW"),i&&i()}})}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/components/coupon/getcouponrest.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/components/roomlist/detaildata.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=(require("../../../../cwx/cwx.js"),e(require("../../common/utils/date.js"))),o=e(require("../../common/hpage/request")),r=(e(require("../../common/hpage/hpromise")),require("../../common/utils/model.js")),a=require("../../common/utils/util");module.exports={doRequest:function(e,u,i){var l=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{};wx.j("wGb");var c={hotelId:~~(null==e?void 0:e.a),checkinDate:(null==e?void 0:e.inday)||t.default.today(),checkoutDate:(null==e?void 0:e.outday)||t.default.tomorrow()};o.default.hrequest({url:r.serveUrl(l.hoteldetailAjaxUrl||"gethoteldetail"),data:c,success:function(e){wx.j("ojA"),a.successSoaResponse(e)?(e.data.commentScoreText=(e.data.commentScore+"").indexOf(".")>-1?e.data.commentScore+"":e.data.commentScore+".0",u&&u(e.data)):i&&i()},fail:function(e){wx.j("veM"),i&&i(e)}})}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/components/roomlist/detaildata.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/components/roomlist/requtil.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0,require("../../../../@babel/runtime/helpers/Arrayincludes");var r=e(require("../../common/hpage/request")),t=require("../../common/utils/model.js"),u=require("../../common/utils/util"),s=require("../../cas/casReqNew"),o=["getroomlist"],i=function(e,i,l,a){wx.j("7gJ"),(o.includes(e)?s.request:r.default.hrequest)({url:t.serveUrl(e),data:i,success:function(e){wx.j("yix"),u.successSoaResponse(e)?l&&l(e.data):a&&a()},fail:function(e){wx.j("e66"),a&&a(e)}})};exports.default={getRoomList:function(){wx.j("hSy"),i.apply(void 0,["getroomlist"].concat(Array.prototype.slice.call(arguments)))}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/components/roomlist/requtil.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/market/assistcutprice/indexrest.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("../../common/hpage/request")),r=require("../../../../cwx/cwx.js"),n=e(require("../../common/hpage/hpromise")),u=require("../../common/utils/model.js"),i=require("../../common/utils/util.js");function o(e,r){wx.j("Yax");var o=c[e](r);return new n.default((function(r,n){wx.j("NVF"),t.default.hrequest({url:u.serveUrl(e),data:o,success:function(e){wx.j("bE4"),i.successSoaResponse(e)?r(e.data):n(e)},error:function(){n()}})}))}var c={getHomeInfo:function(e){return wx.j("bVt"),{orderId:(null==e?void 0:e.orderId)||"",user:{avatar:e.avatar,nick:e.nickName,mktOpenId:r.cwx.cwx_mkt.openid}}},assistCutPrice:function(e){return wx.j("OqA"),{orderId:e.orderId,user:{avatar:e.user.avatar||"https://dimg04.c-ctrip.com/images/t1/headphoto/646/318/109/a865fe5f5465407d8befd5dc487a8554_C_100_100.jpg",nick:e.user.nick||"微信用户",MktOpenId:e.user.mktOpenId||r.cwx.cwx_mkt.openid||""},from:e.from||"",appFrom:e.appFrom||"",currentCheckpoint:e.currentCheckpoint||0}},createCut:function(e){return wx.j("vox"),{orderId:e.orderId,user:{avatar:e.avatar,nick:e.nickName}}},getSwitch:function(e){return wx.j("5V8"),{keys:e}},gethoteldetail:function(e){return wx.j("0Nb"),{hotelId:e}},cutPriceVerifyToken:function(e){return wx.j("99j"),{token:e.token||"",rid:e.rid||"",version:e.version||"",extensions:e.extensions||[]}},userBrowseRecord:function(e){return wx.j("5qO"),{hotelId:e}},assistingCutPriceList:function(e){return wx.j("zHq"),{orderId:e.orderId,from:1}},assistingAvatarCarousel:function(e){return wx.j("gf2"),{orderId:e.orderId}},assistcheckpoint:function(e){return wx.j("dyq"),{orderId:e.orderId}},getHotelABTest:function(e){return wx.j("cTz"),{abKeys:e.abKeys}},assistNotice:function(e){return wx.j("5g4"),{checkpointNum:e.point,orderId:e.orderId,mktOpenId:r.cwx.cwx_mkt.openid||"",acceptStatus:e.acceptStatus}},assistingWeWorkWelfare:function(e){return wx.j("ARs"),{orderId:e.orderId}},receiveAssistingWeWorkWelfare:function(e){return wx.j("dVl"),{orderId:e.orderId}}};exports.default={getHomeInfo:function(e){return wx.j("mHo"),o("getHomeInfo",e).catch((function(){return{result:!1}}))},getAssistList:function(e){return wx.j("4Aq"),o("assistingCutPriceList",e).catch((function(){return{result:!1}}))},assistCutPrice:function(e){return wx.j("zH2"),o("assistCutPrice",e).catch((function(){return{}}))},createCut:function(e){return wx.j("stX"),o("createCut",e).catch((function(){return{}}))},getSwitch:function(e){return wx.j("r9k"),i.isArray(e)||(e=[e]),o("getSwitch",e).catch((function(){return{result:[]}}))},getHotelDetail:function(e){return wx.j("OCr"),o("gethoteldetail",e).catch((function(){return{result:[]}}))},cutPriceVerifyToken:function(e){return wx.j("vqf"),o("cutPriceVerifyToken",e).catch((function(){return{}}))},userBrowseRecord:function(e){return wx.j("ZiF"),o("userBrowseRecord",e).catch((function(){return{}}))},assistingAvatarCarousel:function(e){return wx.j("VCg"),o("assistingAvatarCarousel",e).catch((function(){return{result:!1}}))},assistcheckpoint:function(e){return wx.j("OCU"),o("assistcheckpoint",e).catch((function(){return{result:!1}}))},getHotelABTest:function(e){return wx.j("H1f"),o("getHotelABTest",e).catch((function(){return{}}))},assistNotice:function(e){return wx.j("8H0"),o("assistNotice",e).catch((function(){return{result:!1}}))},assistingWeWorkWelfare:function(e){return wx.j("mBS"),o("assistingWeWorkWelfare",e).catch((function(){return{result:!1}}))},receiveAssistingWeWorkWelfare:function(e){return wx.j("vnL"),o("receiveAssistingWeWorkWelfare",e).catch((function(){return{result:!1}}))}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/market/assistcutprice/indexrest.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/market/assistcutprice/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.isResSuccess=function(t){var s;return wx.j("LQv"),(null==t||null===(s=t.ResponseStatus)||void 0===s?void 0:s.Ack)&&"Failure"!==t.ResponseStatus.Ack},exports.processAssistPopup=function(t,s){wx.j("wW3");t.current;var n,e=t.checkpointList,i=(t.currentStatus,s.assistStatus),c=s.assistCashbackAmount,r=s.totalAmount;if(1===i&&c===r)return{isAssistPopupShow:!0,title:"闯关成功",desc:"恭喜通关，累计可返",btnTxt:"知道了",status:1,assistCashbackAmount:c};if(2===i)return{isAssistPopupShow:!0,title:"很抱歉，您不符合本次活动条件",desc:"",btnTxt:"知道了",status:2};if(3===i)return{isAssistPopupShow:!0,title:"闯关失败",desc:"很遗憾，您未在24小时内邀请足够好友助力",btnTxt:"知道了",status:3,assistingUserList:null===(n=t.checkpointList[0])||void 0===n?void 0:n.assistingUserList};if(4===i||5===i){var u=e.filter((function(t){return 1===t.status})).length;return{isAssistPopupShow:c>0,title:"闯关结束",desc:"太棒了，您在24小时内连闯了".concat(u,"关，累计可返"),btnTxt:"知道了",status:i,assistCashbackAmount:c}}return{isAssistPopupShow:!1}},exports.processCheckpointData=function(t,s,n){var e;if(wx.j("GJt"),!(null!==(e=t.checkpointList)&&void 0!==e&&e.length))return{};var i=t,c=!1;if(i.checkpointList=t.checkpointList.map((function(n,e){wx.j("hRv");var r=n.assistingUserList.length||0;!c&&r>0&&(c=!0),n.assistingUserList=n.assistingUserList.map((function(t){var s,n;return wx.j("VXQ"),t.user={avatar:(null===(s=t.user)||void 0===s?void 0:s.avatar)||"https://pages.c-ctrip.com/hotels/wechat/market/assistcutprice/default-avatar.png",nick:(null===(n=t.user)||void 0===n?void 0:n.nick)||"携程用户"},t}));for(var u=n.canInvite-r;u>0;)n.assistingUserList.push({toBeInvited:!0}),u--;return 0===n.status&&(1===n.current&&0===r?n.checkpointTitle="邀请".concat(n.canInvite,"人可返"):1===n.current&&r>0?n.checkpointTitle="再邀请".concat(n.canInvite-r,"人可返"):(!t.currentIsLast||n.canInvite<r)&&(n.checkpointTitle="当前可返".concat(n.totalCashBackAmount-n.cashBackAmount,"元，再邀").concat(n.canInvite-r,"人累计可返"))),1===n.status&&n.current===t.current&&[3,4,5].includes(s.assistStatus)&&(n.checkpointTitle="累计可返"),e===t.checkpointList.length-1&&1===n.status&&s.assistCashbackAmount===s.totalAmount&&(n.checkpointTitle="恭喜通关，累计可返"),2===n.status&&(n.checkpointTitle="闯关成功后累计可返"),4===n.status&&(n.cancelTitle="您的订单已取消，累计的返现已失效",n.totalCashBackAmount=""),n.current===t.current&&(i.currentStatus=n.status),n})),i.swiperCurrent=t.checkpointList.findIndex((function(s){return s.current===t.current})),t.moreCheckpoint&&1===s.assistStatus){var r,u,a=(null===(r=t.checkpointList[(null===(u=t.checkpointList)||void 0===u?void 0:u.length)-1])||void 0===r?void 0:r.current)+1;a&&i.checkpointList.push({lockedCheckpoint:!0,checkpointTitle:"第".concat(a-1,"关后解锁"),current:a,totalCashBackAmount:"?",status:9})}if(i.checkpointList.length>3&&n){var o=[];c||o.push({toBeInvited:!0}),i.checkpointList.push({checkpointTitle:"邀请好友最高可领",current:i.checkpointList.length+1,totalCashBackAmount:s.totalAmount,status:10,assistingUserList:o}),c||(i.swiperCurrent=i.checkpointList.length-1)}return i},exports.processJumpLink=function(t,s){wx.j("lzg");var n=t.filter((function(t){return"1"===t.type&&"0"===t.sponsorType})).map((function(t){return{image:t.img,text:t.text,wxJumpUrl:t.wxJumpUrl,h5JumpUrl:t.h5JumpUrl,bannerUrl:t.bannerUrl}}));return{sponsorJumpLink:n,guestJumpLink:n}},require("../../../../@babel/runtime/helpers/Arrayincludes");
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/market/assistcutprice/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/hotelplanning/market/wifi/wifirest.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=(e(require("../../common/hpage/hpromise")),e(require("../../common/hpage/request"))),u=require("../../common/utils/model.js"),t=require("../../common/utils/util.js");module.exports={getWifiInit:function(e,i,o){var s;return wx.j("ia6"),(s={data:{hotelId:e,topPublicFlag:i,urlKey:o},url:"wifiHome"},wx.j("wMh"),new Promise((function(e,i){wx.j("CGE"),r.default.hrequest({url:u.serveUrl(s.url),data:s.data,success:function(r){wx.j("Vi9"),t.successSoaResponse(r)?e(r.data):i(r)},error:function(){i()}})}))).catch((function(){return{result:[]}}))}};
},{isPage:false,isComponent:false,currentFile:'pages/hotelplanning/market/wifi/wifirest.js'});$gwx21_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_0 || [];
function gz$gwx21_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'landing'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_0=true;
var x=['./pages/hotelplanning/aggregate/index.wxml','./revealPage/index'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_0_1()
var oP=e_[x[0]].i
_ai(oP,x[1],e_,x[0],1,1)
var xQ=_v()
_(r,xQ)
var oR=_oz(z,0,e,s,gg)
var fS=_gd(x[0],oR,e_,d_)
if(fS){
var cT={}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[0],2,14)
oP.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/aggregate/index.wxml'] = [$gwx21_XC_0, './pages/hotelplanning/aggregate/index.wxml'];else __wxAppCode__['pages/hotelplanning/aggregate/index.wxml'] = $gwx21_XC_0( './pages/hotelplanning/aggregate/index.wxml' );
	;__wxRoute = "pages/hotelplanning/aggregate/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/aggregate/index.js";define("pages/hotelplanning/aggregate/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/objectSpread2"),u=require("../../../cwx/cwx.js"),a=e(require("./revealPage/index.js"));(0,u.CPage)(Object.assign({source:"front-desk"},r({},a.default)));
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/aggregate/index.js'});require("pages/hotelplanning/aggregate/index.js");$gwx21_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_1 || [];
function gz$gwx21_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCustomNav']])
Z([[7],[3,'showBack']])
Z([[2,'?:'],[[7],[3,'isShowNewCouponStyle']],[[7],[3,'navbarColor']],[1,'#fff']])
Z([3,'backToHotelSearchPage'])
Z([3,'#000'])
Z([3,'mp-navigation'])
Z([[2,'?:'],[[7],[3,'isShowNewCouponStyle']],[[7],[3,'navbarName']],[[6],[[7],[3,'hotelBaseInfo']],[3,'name']]])
Z([3,'pageImageSuccess'])
Z([[9],[[8],'isShow',[[6],[[7],[3,'modals']],[3,'highStarQrModal']]],[[8],'communityQRCode',[[7],[3,'communityQRCode']]]])
Z([3,'qr-code-toast'])
Z([[9],[[9],[[8],'frontDeskModal',[[6],[[7],[3,'modals']],[3,'frontDeskModal']]],[[8],'communityQRCode',[[7],[3,'communityQRCode']]]],[[8],'callPhone',[[7],[3,'callPhone']]]])
Z([3,'front-desk-toast'])
Z([3,'onMainVersionScroll'])
Z(z[12])
Z([3,'handleScrollToLower'])
Z([3,'scroll-view'])
Z([1,true])
Z([[7],[3,'toView']])
Z([[7],[3,'scrollTopValue']])
Z(z[16])
Z([[2,'&&'],[[7],[3,'hasLogin']],[[2,'!'],[[7],[3,'isExpand']]]])
Z([3,'background: #eff1f6;'])
Z([[2,'&&'],[[7],[3,'refactorList']],[[6],[[7],[3,'refactorList']],[3,'length']]])
Z([[7],[3,'allianceid']])
Z([3,'handleExpandChange'])
Z([3,'goLogin'])
Z([3,'handleClickWiFi'])
Z([3,'openCModal'])
Z([3,'scrollToWaterFall'])
Z([[6],[[7],[3,'hotelBaseInfo']],[3,'cityId']])
Z([[7],[3,'codeID']])
Z([[7],[3,'communityQRCode']])
Z([[7],[3,'continueLive']])
Z([[7],[3,'refactorList']])
Z([[7],[3,'hotelId']])
Z([[7],[3,'hotelSubtitle']])
Z([[6],[[7],[3,'hotelBaseInfo']],[3,'starImg']])
Z([[6],[[7],[3,'hotelBaseInfo']],[3,'name']])
Z([[7],[3,'isOrderCode']])
Z([[7],[3,'isShowNewCouponStyle']])
Z([[6],[[6],[[7],[3,'hotelBaseInfo']],[3,'coordinate']],[3,'latitude']])
Z([[6],[[6],[[7],[3,'hotelBaseInfo']],[3,'coordinate']],[3,'longitude']])
Z([[7],[3,'lotteryJumpUrl']])
Z([[7],[3,'materialKey']])
Z([[7],[3,'multiPointInfo']])
Z([[7],[3,'pageId']])
Z([[7],[3,'scene']])
Z([[7],[3,'showWaterfall']])
Z([[7],[3,'sid']])
Z([[7],[3,'source']])
Z([[7],[3,'telephone']])
Z([[7],[3,'wifiPageUrl']])
Z([3,'content-wrapper'])
Z([[2,'!'],[[7],[3,'hasLogin']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isShowNewCouponStyle']]],[[2,'!'],[[7],[3,'showLottery']]]],[[7],[3,'isBannerShow']]])
Z([3,'item'])
Z([[7],[3,'bannerList']])
Z([3,'index'])
Z([3,'handleSwiperTap'])
Z([3,'swiper-item-wrapper'])
Z([[7],[3,'index']])
Z([[10],[[7],[3,'item']]])
Z([3,'banner-swiper-item-content'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShowNewCouponStyle']]],[[7],[3,'showLottery']]])
Z([[2,'!'],[[7],[3,'packagePositionSwitch']]])
Z([[7],[3,'hasLogin']])
Z([3,'noImageTrace'])
Z([[7],[3,'cikaSwitch']])
Z([[7],[3,'eid']])
Z([[7],[3,'hotelBaseInfo']])
Z(z[34])
Z([[7],[3,'inday']])
Z([[7],[3,'outday']])
Z(z[45])
Z(z[49])
Z([[2,'&&'],[[7],[3,'hasLogin']],[[7],[3,'uninonVipType']]])
Z(z[23])
Z([[7],[3,'autoGetVipCard']])
Z([3,'onGetVipCardFinish'])
Z([3,'onGetVipCardSuccess'])
Z([3,'onVipCardModalClose'])
Z(z[34])
Z([3,'yoyocard'])
Z([[7],[3,'isShowVipCardToast']])
Z(z[48])
Z(z[49])
Z([[7],[3,'unionVipFunc']])
Z([[7],[3,'uninonVipType']])
Z([[7],[3,'continueLiveSwitch']])
Z([3,'rm-blue-theme new-room'])
Z(z[53])
Z(z[23])
Z([3,'hasExpCoupon'])
Z(z[25])
Z([3,'jumpToLottery'])
Z([3,'navigateToMango'])
Z([3,'scrollToCoupon'])
Z([3,'updateNoBenefit'])
Z([3,'reloadRoomList'])
Z(z[71])
Z(z[72])
Z(z[65])
Z(z[69])
Z(z[34])
Z([3,'coupon-list'])
Z([[7],[3,'isFromYoyoWifi']])
Z(z[39])
Z([[7],[3,'isYoyoTest']])
Z(z[45])
Z([[7],[3,'rightItemList']])
Z([[7],[3,'showBenefitList']])
Z(z[48])
Z(z[49])
Z([[2,'&&'],[[7],[3,'isYoyoTest']],[[7],[3,'isRwdBannerShow']]])
Z(z[55])
Z([[7],[3,'rewardBanners']])
Z(z[57])
Z([3,'handleSwiperTapNew'])
Z([3,'swiper-item-wrapper-orange'])
Z(z[60])
Z(z[61])
Z([3,'banner-swiper-item-content-orange'])
Z(z[23])
Z([[7],[3,'appscan']])
Z([3,'getMultiPoint'])
Z([3,'getRoomListSuccess'])
Z([3,'handleNav'])
Z([3,'handleTopIcon'])
Z(z[66])
Z([3,'receiveCouponBooking'])
Z([3,'reloadCouponList'])
Z([3,'resetInAndOutDay'])
Z([3,'setVipLayerShow'])
Z([3,'onToggleSubRoom'])
Z([[7],[3,'calendarLimitChooseDay']])
Z([[7],[3,'disablePlatformDiscount']])
Z(z[68])
Z([[7],[3,'enableFullRoomApply']])
Z([[7],[3,'extendedStayDiscountTestResut']])
Z([[2,'||'],[[2,'==='],[[7],[3,'source']],[1,'wifi-landing']],[[2,'==='],[[7],[3,'source']],[1,'high-star-aggregate']]])
Z(z[34])
Z([3,'room-list-new'])
Z(z[71])
Z(z[39])
Z(z[107])
Z([[7],[3,'navBarHeight']])
Z([[7],[3,'noBenefit']])
Z(z[72])
Z(z[45])
Z([[7],[3,'scanPriceTag']])
Z(z[16])
Z(z[16])
Z(z[48])
Z(z[49])
Z(z[87])
Z([[7],[3,'packagePositionSwitch']])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[68])
Z(z[69])
Z(z[34])
Z(z[71])
Z(z[72])
Z(z[45])
Z(z[49])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'waterModuleSwitch']],[[7],[3,'waterFllowSwitch']]],[[7],[3,'hotelBaseInfo']]],[[6],[[7],[3,'hotelBaseInfo']],[3,'cityId']]],[[7],[3,'personalRecommendSwitch']]])
Z([3,'getShowFlowListStatus'])
Z(z[66])
Z([3,'handleClickExplore'])
Z(z[29])
Z([[6],[[7],[3,'hotelBaseInfo']],[3,'cityName']])
Z([3,'waterfall-content'])
Z([[6],[[7],[3,'hotelBaseInfo']],[3,'coordinate']])
Z(z[34])
Z([3,'waterfallInfo'])
Z(z[16])
Z(z[42])
Z(z[49])
Z([[7],[3,'showGoTop']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'biz']],[[7],[3,'switchUserSubscript']]],[[7],[3,'subscriptTemplateIds']]],[[7],[3,'isIPhoneX']]],[[7],[3,'isSubsHotelWhiteList']]],[1,false]])
Z([[6],[[7],[3,'mediaPreviewer']],[3,'authorInfo']])
Z([3,'closeMediaPreviewer'])
Z([[6],[[7],[3,'mediaPreviewer']],[3,'content']])
Z([[6],[[7],[3,'mediaPreviewer']],[3,'mediaList']])
Z([[6],[[7],[3,'mediaPreviewer']],[3,'showMediaPreviewer']])
Z([[6],[[7],[3,'mediaPreviewer']],[3,'title']])
Z([3,'showNoWifiHotelTelModal'])
Z([3,'请联系酒店工作人员开通扫码连WI-FI功能'])
Z(z[16])
Z([3,'wechat-font-close3'])
Z(z[16])
Z([3,'联系酒店'])
Z([[6],[[7],[3,'modals']],[3,'zeroWifiModal']])
Z(z[9])
Z(z[31])
Z([[7],[3,'isShow']])
Z(z[11])
Z([3,'callPhone'])
Z(z[31])
Z([[7],[3,'frontDeskModal']])
Z([[9],[[9],[[9],[[9],[[8],'showGetVipCardModal',[[7],[3,'showBenefitModal']]],[[8],'couponModal',[[7],[3,'coupons']]]],[[8],'isOrderCode',[[7],[3,'isOrderCode']]]],[[8],'lotteryImg',[[7],[3,'lotteryImg']]]],[[8],'showLottery',[[7],[3,'showLottery']]]])
Z([3,'new-right-vip-card'])
Z([3,'closeCModal'])
Z([3,'recordFirstShow'])
Z([3,'refreshModal'])
Z([[7],[3,'groupQrCodeInfo']])
Z([[7],[3,'isCFirstShow']])
Z([[7],[3,'isShowFreshMask']])
Z([[6],[[7],[3,'modals']],[3,'groupQrModal']])
Z([[7],[3,'newCouponABResult']])
Z(z[45])
Z([[2,'!'],[[7],[3,'continueLive']]])
Z(z[105])
Z(z[107])
Z(z[45])
Z(z[62])
Z(z[121])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_1
}
function gz$gwx21_XC_1_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_2)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_2
__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_2);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_2
}
function gz$gwx21_XC_1_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_3)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_3
__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'cikaSwitch']],[[2,'>'],[[7],[3,'multipleCardLen']],[1,0]]])
Z([[9],[[9],[[8],'multipleCardList',[[7],[3,'multipleCardList']]],[[8],'cardDesc',[[7],[3,'cardDesc']]]],[[8],'multipleCardLen',[[7],[3,'multipleCardLen']]]])
Z([3,'multiple-card'])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'highStarData']],[3,'mealProductList']],[3,'length']],[1,0]],[[2,'>'],[[6],[[6],[[7],[3,'highStarData']],[3,'packProductList']],[3,'length']],[1,0]]])
Z([3,'mealpack-wrapper'])
Z([[7],[3,'isMealActive']])
Z([[8],'highStarData',[[7],[3,'highStarData']]])
Z([3,'meal-modal'])
Z([[2,'>'],[[6],[[7],[3,'highStarData']],[3,'mealProductTotal']],[1,2]])
Z(z[6])
Z([3,'pack-modal'])
Z([[2,'>'],[[6],[[7],[3,'highStarData']],[3,'packProductTotal']],[1,2]])
Z([[2,'>'],[[6],[[6],[[7],[3,'highStarData']],[3,'mealProductList']],[3,'length']],[1,0]])
Z(z[4])
Z(z[8])
Z(z[6])
Z(z[7])
Z([[2,'>'],[[6],[[6],[[7],[3,'highStarData']],[3,'packProductList']],[3,'length']],[1,0]])
Z(z[4])
Z(z[11])
Z(z[6])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_3);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_3
}
function gz$gwx21_XC_1_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_4)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_4
__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'user-info'])
Z([[6],[[7],[3,'authorInfo']],[3,'authorVipIcon']])
Z([3,'user-info-group'])
Z([[6],[[7],[3,'authorInfo']],[3,'nickName']])
Z([[6],[[7],[3,'authorInfo']],[3,'authorTypeName']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_4);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_4
}
function gz$gwx21_XC_1_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_5)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_5
__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowModal']])
Z([a,[3,'wework-toast-wrapper '],[[2,'&&'],[[7],[3,'isShowNewStyle']],[1,'group-wework-wrapper']]])
Z([[7],[3,'isShowNewStyle']])
Z([a,[3,'group-code-wrapper '],[[2,'&&'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'communityQRCode']],[3,'entryCouponList']]],[[2,'!'],[[6],[[6],[[7],[3,'communityQRCode']],[3,'entryCouponList']],[3,'length']]]],[1,'no-coupon-code']]])
Z([[9],[[9],[[8],'isCFirstShow',[[7],[3,'isCFirstShow']]],[[8],'isShowFreshMask',[[7],[3,'isShowFreshMask']]]],[[8],'exposeObj1',[[7],[3,'exposeObj1']]]])
Z([3,'wework-refresh'])
Z([[2,'&&'],[[6],[[7],[3,'communityQRCode']],[3,'entryCouponList']],[[6],[[6],[[7],[3,'communityQRCode']],[3,'entryCouponList']],[3,'length']]])
Z(z[4])
Z(z[5])
Z(z[5])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isCFirstShow']]],[[7],[3,'isShowFreshMask']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_1_5);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_1_5
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_1=true;
var x=['./pages/hotelplanning/aggregate/main.wxml','./benefit.wxml','./pages/hotelplanning/components/frontDeskQrCodeToast/frontDeskQrCodeToast.wxml','./pages/hotelplanning/components/mealpack/mealpack.wxml','./meal_templates.wxml','./pack_templates.wxml','./card_templates.wxml','./pages/hotelplanning/components/mediapreviewer/mediapreviewer.wxml','./pages/hotelplanning/components/weWorkToast/index.wxml'];d_[x[0]]={}
d_[x[0]]["qr-code-toast"]=function(e,s,r,gg){
var z=gz$gwx21_XC_1_1()
var b=x[0]+':qr-code-toast'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/aggregate/main.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'qrCodeToast',['communityQRCode',195,'isShowModal',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["front-desk-toast"]=function(e,s,r,gg){
var z=gz$gwx21_XC_1_1()
var b=x[0]+':front-desk-toast'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/aggregate/main.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'frontDeskQrCodeToast',['bind:callPhone',198,'communityQRCode',1,'isShowModal',2],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["banner-swiper-item-content"]=function(e,s,r,gg){
var z=gz$gwx21_XC_1_1()
var b=x[0]+':banner-swiper-item-content'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/aggregate/main.wxml"],"",1)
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
d_[x[0]]["banner-swiper-item-content-orange"]=function(e,s,r,gg){
var z=gz$gwx21_XC_1_1()
var b=x[0]+':banner-swiper-item-content-orange'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/aggregate/main.wxml"],"",1)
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
var z=gz$gwx21_XC_1_1()
var oV=e_[x[0]].i
_ai(oV,x[1],e_,x[0],1,1)
var cW=_v()
_(r,cW)
if(_oz(z,0,e,s,gg)){cW.wxVkey=1
var aZ=_mz(z,'mp-navigation-bar',['back',1,'background',1,'bindback',2,'color',3,'id',4,'title',5],[],e,s,gg)
_(cW,aZ)
}
var t1=_n('webp')
_rz(z,t1,'bind:pageImageSuccess',7,e,s,gg)
_(r,t1)
var e2=_v()
_(r,e2)
var b3=_oz(z,9,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],15,14)
var o6=_v()
_(r,o6)
var f7=_oz(z,11,e,s,gg)
var c8=_gd(x[0],f7,e_,d_)
if(c8){
var h9=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[0],16,14)
var o0=_mz(z,'scroll-view',['binddragging',12,'bindscroll',1,'bindscrolltolower',2,'class',3,'enableBackToTop',4,'scrollIntoView',5,'scrollTop',6,'scrollWithAnimation',7,'scrollY',8,'style',9],[],e,s,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,22,e,s,gg)){cAB.wxVkey=1
var oBB=_mz(z,'storeservice',['allianceid',23,'bind:expandChange',1,'bind:goLogin',2,'bind:handleClickWiFi',3,'bind:openCModal',4,'bind:scrollToWaterFall',5,'cityId',6,'codeID',7,'communityQRCode',8,'continueLive',9,'functionList',10,'hotelId',11,'hotelSubtitle',12,'hotellstar',13,'hotelname',14,'isOrderCode',15,'isShowNewCouponStyle',16,'lat',17,'lng',18,'lotteryJumpUrl',19,'materialKey',20,'multiPointInfo',21,'pageId',22,'scene',23,'showWaterfall',24,'sid',25,'sourceFrom',26,'telephone',27,'wifiPageUrl',28],[],e,s,gg)
_(cAB,oBB)
}
var lCB=_n('view')
_rz(z,lCB,'class',52,e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,53,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,54,e,s,gg)){tEB.wxVkey=1
var fKB=_v()
_(tEB,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_mz(z,'swiper-item',['bindtap',58,'class',1,'data-id',2],[],oNB,hMB,gg)
var aRB=_v()
_(lQB,aRB)
var tSB=_oz(z,62,oNB,hMB,gg)
var eTB=_gd(x[0],tSB,e_,d_)
if(eTB){
var bUB=_1z(z,61,oNB,hMB,gg) || {}
var cur_globalf=gg.f
aRB.wxXCkey=3
eTB(bUB,bUB,aRB,gg)
gg.f=cur_globalf
}
else _w(tSB,x[0],66,38)
_(cOB,lQB)
return cOB
}
fKB.wxXCkey=2
_2z(z,56,cLB,e,s,gg,fKB,'item','index','index')
}
var eFB=_v()
_(lCB,eFB)
if(_oz(z,63,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(lCB,bGB)
if(_oz(z,64,e,s,gg)){bGB.wxVkey=1
var oVB=_v()
_(bGB,oVB)
if(_oz(z,65,e,s,gg)){oVB.wxVkey=1
var xWB=_mz(z,'mealpack',['bind:noImageTrace',66,'cikaSwitch',1,'eid',2,'hotelBaseInfo',3,'hotelId',4,'inday',5,'outday',6,'pageId',7,'source',8],[],e,s,gg)
_(oVB,xWB)
}
oVB.wxXCkey=1
oVB.wxXCkey=3
}
var oHB=_v()
_(lCB,oHB)
if(_oz(z,75,e,s,gg)){oHB.wxVkey=1
var oXB=_mz(z,'yoyocard',['allianceid',76,'autoGetVipCard',1,'bind:onGetVipCardFinish',2,'bind:onGetVipCardSuccess',3,'bind:onVipCardModalClose',4,'hotelId',5,'id',6,'isShowVipCardToast',7,'sid',8,'source',9,'unionVipFunc',10,'unionVipType',11],[],e,s,gg)
_(oHB,oXB)
}
var xIB=_v()
_(lCB,xIB)
if(_oz(z,88,e,s,gg)){xIB.wxVkey=1
var fYB=_n('view')
_rz(z,fYB,'class',89,e,s,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,90,e,s,gg)){cZB.wxVkey=1
}
var c3B=_mz(z,'coupon',['allianceid',91,'bind:hasExpCoupon',1,'bind:jumpLogin',2,'bind:jumpToLottery',3,'bind:navigateToMango',4,'bind:scrollToCoupon',5,'bind:updateNoBenefit',6,'bindreloadRoomList',7,'checkInDay',8,'checkOutDay',9,'hasLogin',10,'hotelBaseInfo',11,'hotelId',12,'id',13,'isFromYoyoWifi',14,'isShowNewCouponStyle',15,'isYoyoTest',16,'pageId',17,'rightItemListNew',18,'showBenefitList',19,'sid',20,'source',21],[],e,s,gg)
_(fYB,c3B)
var h1B=_v()
_(fYB,h1B)
if(_oz(z,113,e,s,gg)){h1B.wxVkey=1
var o4B=_v()
_(h1B,o4B)
var l5B=function(t7B,a6B,e8B,gg){
var o0B=_mz(z,'swiper-item',['bindtap',117,'class',1,'data-id',2],[],t7B,a6B,gg)
var xAC=_v()
_(o0B,xAC)
var oBC=_oz(z,121,t7B,a6B,gg)
var fCC=_gd(x[0],oBC,e_,d_)
if(fCC){
var cDC=_1z(z,120,t7B,a6B,gg) || {}
var cur_globalf=gg.f
xAC.wxXCkey=3
fCC(cDC,cDC,xAC,gg)
gg.f=cur_globalf
}
else _w(oBC,x[0],145,46)
_(e8B,o0B)
return e8B
}
o4B.wxXCkey=2
_2z(z,115,l5B,e,s,gg,o4B,'item','index','index')
}
var hEC=_mz(z,'roomlist',['allianceid',122,'appscan',1,'bind:getMultiPoint',2,'bind:getRoomListSuccess',3,'bind:handleNav',4,'bind:handleTopIcon',5,'bind:noImageTrace',6,'bind:receiveCouponBooking',7,'bind:reloadCouponList',8,'bind:resetInAndOutDay',9,'bind:showVipLayer',10,'bindonToggleSubRoom',11,'calendarLimitChooseDay',12,'disablePlatformDiscount',13,'eid',14,'enableFullRoomApply',15,'extendedStayDiscountTestResut',16,'fromLS',17,'hotelId',18,'id',19,'inday',20,'isShowNewCouponStyle',21,'isYoyoTest',22,'mpNavHeight',23,'noBenefit',24,'outday',25,'pageId',26,'scanPriceTag',27,'showCalender',28,'showFilter',29,'sid',30,'source',31,'unionVipType',32],[],e,s,gg)
_(fYB,hEC)
var o2B=_v()
_(fYB,o2B)
if(_oz(z,155,e,s,gg)){o2B.wxVkey=1
var oFC=_v()
_(o2B,oFC)
if(_oz(z,156,e,s,gg)){oFC.wxVkey=1
var cGC=_mz(z,'mealpack',['bind:noImageTrace',157,'cikaSwitch',1,'eid',2,'hotelBaseInfo',3,'hotelId',4,'inday',5,'outday',6,'pageId',7,'source',8],[],e,s,gg)
_(oFC,cGC)
}
oFC.wxXCkey=1
oFC.wxXCkey=3
}
cZB.wxXCkey=1
h1B.wxXCkey=1
o2B.wxXCkey=1
o2B.wxXCkey=3
_(xIB,fYB)
}
var oJB=_v()
_(lCB,oJB)
if(_oz(z,166,e,s,gg)){oJB.wxVkey=1
var lIC=_mz(z,'waterfall',['bind:getCount',167,'bind:noImageTrace',1,'bind:onClickExplore',2,'cityId',3,'cityName',4,'class',5,'coordinate',6,'hotelId',7,'id',8,'isNew',9,'lotteryJumpUrl',10,'sourceFrom',11],[],e,s,gg)
_(oJB,lIC)
var oHC=_v()
_(oJB,oHC)
if(_oz(z,179,e,s,gg)){oHC.wxVkey=1
}
oHC.wxXCkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
eFB.wxXCkey=1
bGB.wxXCkey=1
bGB.wxXCkey=3
oHB.wxXCkey=1
oHB.wxXCkey=3
xIB.wxXCkey=1
xIB.wxXCkey=3
oJB.wxXCkey=1
oJB.wxXCkey=3
_(o0,lCB)
cAB.wxXCkey=1
cAB.wxXCkey=3
_(r,o0)
var oX=_v()
_(r,oX)
if(_oz(z,180,e,s,gg)){oX.wxVkey=1
}
var aJC=_mz(z,'mediapreviewer',['authorInfo',181,'bind:onCloseMediaPreviewer',1,'content',2,'mediaList',3,'show',4,'title',5],[],e,s,gg)
_(r,aJC)
var tKC=_mz(z,'cModal',['bind:confirm',187,'bodyTitle',1,'cancelBtnHide',2,'closeIconType',3,'confirmCloseBtn',4,'confirmText',5,'isShow',6],[],e,s,gg)
_(r,tKC)
var eLC=_v()
_(r,eLC)
var bMC=_oz(z,202,e,s,gg)
var oNC=_gd(x[0],bMC,e_,d_)
if(oNC){
var xOC=_1z(z,201,e,s,gg) || {}
var cur_globalf=gg.f
eLC.wxXCkey=3
oNC(xOC,xOC,eLC,gg)
gg.f=cur_globalf
}
else _w(bMC,x[0],255,14)
var oPC=_mz(z,'weWorkToast',['bind:closeCModal',203,'bind:recordFirstShow',1,'bind:refreshModal',2,'communityQRCode',3,'isCFirstShow',4,'isShowFreshMask',5,'isShowModal',6,'newCouponABResult',7,'pageId',8],[],e,s,gg)
_(r,oPC)
var lY=_v()
_(r,lY)
if(_oz(z,212,e,s,gg)){lY.wxVkey=1
var fQC=_mz(z,'yoyo-toast',['isWifiSuccess',213,'isYoyoTest',1,'pageId',2],[],e,s,gg)
_(lY,fQC)
}
cW.wxXCkey=1
cW.wxXCkey=3
oX.wxXCkey=1
lY.wxXCkey=1
lY.wxXCkey=3
oV.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[2]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx21_XC_1_2()
var hSC=_v()
_(r,hSC)
if(_oz(z,0,e,s,gg)){hSC.wxVkey=1
}
hSC.wxXCkey=1
return r
}
e_[x[2]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx21_XC_1_3()
var cUC=e_[x[3]].i
_ai(cUC,x[4],e_,x[3],1,1)
_ai(cUC,x[5],e_,x[3],2,2)
_ai(cUC,x[6],e_,x[3],3,2)
var oVC=_v()
_(r,oVC)
if(_oz(z,0,e,s,gg)){oVC.wxVkey=1
var lWC=_v()
_(oVC,lWC)
var aXC=_oz(z,2,e,s,gg)
var tYC=_gd(x[3],aXC,e_,d_)
if(tYC){
var eZC=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
lWC.wxXCkey=3
tYC(eZC,eZC,lWC,gg)
gg.f=cur_globalf
}
else _w(aXC,x[3],6,14)
}
else if(_oz(z,3,e,s,gg)){oVC.wxVkey=2
var b1C=_n('view')
_rz(z,b1C,'class',4,e,s,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,5,e,s,gg)){o2C.wxVkey=1
var x3C=_n('view')
var f5C=_v()
_(x3C,f5C)
var c6C=_oz(z,7,e,s,gg)
var h7C=_gd(x[3],c6C,e_,d_)
if(h7C){
var o8C=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
f5C.wxXCkey=3
h7C(o8C,o8C,f5C,gg)
gg.f=cur_globalf
}
else _w(c6C,x[3],22,22)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,8,e,s,gg)){o4C.wxVkey=1
}
o4C.wxXCkey=1
_(o2C,x3C)
}
else{o2C.wxVkey=2
var c9C=_n('view')
var lAD=_v()
_(c9C,lAD)
var aBD=_oz(z,10,e,s,gg)
var tCD=_gd(x[3],aBD,e_,d_)
if(tCD){
var eDD=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
lAD.wxXCkey=3
tCD(eDD,eDD,lAD,gg)
gg.f=cur_globalf
}
else _w(aBD,x[3],32,22)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,11,e,s,gg)){o0C.wxVkey=1
}
o0C.wxXCkey=1
_(o2C,c9C)
}
o2C.wxXCkey=1
_(oVC,b1C)
}
else if(_oz(z,12,e,s,gg)){oVC.wxVkey=3
var bED=_n('view')
_rz(z,bED,'class',13,e,s,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,14,e,s,gg)){oFD.wxVkey=1
}
var xGD=_v()
_(bED,xGD)
var oHD=_oz(z,16,e,s,gg)
var fID=_gd(x[3],oHD,e_,d_)
if(fID){
var cJD=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
xGD.wxXCkey=3
fID(cJD,cJD,xGD,gg)
gg.f=cur_globalf
}
else _w(oHD,x[3],50,18)
oFD.wxXCkey=1
_(oVC,bED)
}
else if(_oz(z,17,e,s,gg)){oVC.wxVkey=4
var hKD=_n('view')
_rz(z,hKD,'class',18,e,s,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,19,e,s,gg)){oLD.wxVkey=1
}
var cMD=_v()
_(hKD,cMD)
var oND=_oz(z,21,e,s,gg)
var lOD=_gd(x[3],oND,e_,d_)
if(lOD){
var aPD=_1z(z,20,e,s,gg) || {}
var cur_globalf=gg.f
cMD.wxXCkey=3
lOD(aPD,aPD,cMD,gg)
gg.f=cur_globalf
}
else _w(oND,x[3],61,18)
oLD.wxXCkey=1
_(oVC,hKD)
}
oVC.wxXCkey=1
cUC.pop()
cUC.pop()
cUC.pop()
return r
}
e_[x[3]]={f:m2,j:[],i:[],ti:[x[4],x[5],x[6]],ic:[]}
d_[x[7]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx21_XC_1_4()
var eRD=_v()
_(r,eRD)
if(_oz(z,0,e,s,gg)){eRD.wxVkey=1
var bSD=_n('view')
_rz(z,bSD,'class',1,e,s,gg)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,2,e,s,gg)){oTD.wxVkey=1
}
var xUD=_n('view')
_rz(z,xUD,'class',3,e,s,gg)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,4,e,s,gg)){oVD.wxVkey=1
}
var fWD=_v()
_(xUD,fWD)
if(_oz(z,5,e,s,gg)){fWD.wxVkey=1
}
oVD.wxXCkey=1
fWD.wxXCkey=1
_(bSD,xUD)
oTD.wxXCkey=1
_(eRD,bSD)
}
eRD.wxXCkey=1
return r
}
e_[x[7]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
d_[x[8]]["wework-refresh"]=function(e,s,r,gg){
var z=gz$gwx21_XC_1_5()
var b=x[8]+':wework-refresh'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/weWorkToast/index.wxml"],"",1)
if(p_[b]){_wl(b,x[8]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,10,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx21_XC_1_5()
var hYD=_v()
_(r,hYD)
if(_oz(z,0,e,s,gg)){hYD.wxVkey=1
var oZD=_n('view')
_rz(z,oZD,'class',1,e,s,gg)
var c1D=_v()
_(oZD,c1D)
if(_oz(z,2,e,s,gg)){c1D.wxVkey=1
var o2D=_n('view')
_rz(z,o2D,'class',3,e,s,gg)
var a4D=_v()
_(o2D,a4D)
var t5D=_oz(z,5,e,s,gg)
var e6D=_gd(x[8],t5D,e_,d_)
if(e6D){
var b7D=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
a4D.wxXCkey=3
e6D(b7D,b7D,a4D,gg)
gg.f=cur_globalf
}
else _w(t5D,x[8],8,26)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,6,e,s,gg)){l3D.wxVkey=1
}
l3D.wxXCkey=1
_(c1D,o2D)
}
else{c1D.wxVkey=2
var o8D=_v()
_(c1D,o8D)
var x9D=_oz(z,8,e,s,gg)
var o0D=_gd(x[8],x9D,e_,d_)
if(o0D){
var fAE=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
o8D.wxXCkey=3
o0D(fAE,fAE,o8D,gg)
gg.f=cur_globalf
}
else _w(x9D,x[8],21,22)
}
c1D.wxXCkey=1
_(hYD,oZD)
}
hYD.wxXCkey=1
return r
}
e_[x[8]]={f:m4,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/aggregate/main.wxml'] = [$gwx21_XC_1, './pages/hotelplanning/aggregate/main.wxml'];else __wxAppCode__['pages/hotelplanning/aggregate/main.wxml'] = $gwx21_XC_1( './pages/hotelplanning/aggregate/main.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/frontDeskQrCodeToast/frontDeskQrCodeToast.wxml'] = [$gwx21_XC_1, './pages/hotelplanning/components/frontDeskQrCodeToast/frontDeskQrCodeToast.wxml'];else __wxAppCode__['pages/hotelplanning/components/frontDeskQrCodeToast/frontDeskQrCodeToast.wxml'] = $gwx21_XC_1( './pages/hotelplanning/components/frontDeskQrCodeToast/frontDeskQrCodeToast.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/mealpack/mealpack.wxml'] = [$gwx21_XC_1, './pages/hotelplanning/components/mealpack/mealpack.wxml'];else __wxAppCode__['pages/hotelplanning/components/mealpack/mealpack.wxml'] = $gwx21_XC_1( './pages/hotelplanning/components/mealpack/mealpack.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/mediapreviewer/mediapreviewer.wxml'] = [$gwx21_XC_1, './pages/hotelplanning/components/mediapreviewer/mediapreviewer.wxml'];else __wxAppCode__['pages/hotelplanning/components/mediapreviewer/mediapreviewer.wxml'] = $gwx21_XC_1( './pages/hotelplanning/components/mediapreviewer/mediapreviewer.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/weWorkToast/index.wxml'] = [$gwx21_XC_1, './pages/hotelplanning/components/weWorkToast/index.wxml'];else __wxAppCode__['pages/hotelplanning/components/weWorkToast/index.wxml'] = $gwx21_XC_1( './pages/hotelplanning/components/weWorkToast/index.wxml' );
	;__wxRoute = "pages/hotelplanning/components/frontDeskQrCodeToast/frontDeskQrCodeToast";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/frontDeskQrCodeToast/frontDeskQrCodeToast.js";define("pages/hotelplanning/components/frontDeskQrCodeToast/frontDeskQrCodeToast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{communityQRCode:{type:Object,value:{}},isShowModal:{type:Boolean,value:!1}},data:{},methods:{closeModal:function(){wx.j("ef3"),this.setData({isShowModal:!1})},callPhone:function(){wx.j("DR1"),this.triggerEvent("callPhone")}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/frontDeskQrCodeToast/frontDeskQrCodeToast.js'});require("pages/hotelplanning/components/frontDeskQrCodeToast/frontDeskQrCodeToast.js");;__wxRoute = "pages/hotelplanning/components/mealpack/mealpack";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/mealpack/mealpack.js";define("pages/hotelplanning/components/mealpack/mealpack.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../cwx/cwx.js"),a=t(require("../../common/apis/restapi")),o=t(require("../../common/utils/date.js")),r=require("../../common/utils/url");Component({properties:{hotelId:{type:String,value:""},hotelBaseInfo:{type:Object,value:{}},inday:{type:String,value:""},outday:{type:String,value:""},eid:{type:String,value:""},source:{type:String,value:""},pageId:{type:String,value:""},cikaSwitch:{type:Boolean,value:!1}},data:{isMealActive:!0,isPackActive:!1,highStarData:{mealProductTotal:0,mealProductList:[],packProductTotal:0,packProductList:[]},defaultMealUrl:"https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/meal_default_pic.png",defaultPackUrl:"https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/pack_default_pic.png",multipleCardList:[],multipleCardLen:0,cardDesc:["过期退","随时退","可拆分使用"]},ready:function(){},observers:{"inday, outday":function(){wx.j("Elm");var t=o.default.formatTime("yyyy-MM-dd",this.properties.inday),e=o.default.formatTime("yyyy-MM-dd",this.properties.outday);this.getHotelMallProductList(t,e)}},methods:{selectTab:function(t){wx.j("nmu");var a=t.currentTarget.dataset.tabtype;this.setData({isMealActive:"1"===a,isPackActive:"2"===a}),e.cwx.sendUbtByPage.ubtTrace("204227",{masterhotelid:this.properties.hotelId,tab_type:a})},modalShowTrace:function(t){wx.j("AI2"),e.cwx.sendUbtByPage.ubtTrace("204226",{masterhotelid:this.properties.hotelId,show_type:t})},getHotelMallProductList:function(t,o){var r=this;wx.j("kks"),this.properties.hotelId&&a.default.getHotelMallProductList({hotelId:this.properties.hotelId,checkIn:t,checkOut:o}).then((function(t){if(wx.j("ZxG"),t&&0===t.retCode){var a=t.packProductInfo,o=t.mealProductInfo;if(o){var i=o.productInfoList,c=void 0===i?[]:i,n=o.total,l=void 0===n?0:n,s="",u=c.splice(0,2).map((function(t){var e;if(wx.j("Ux5"),t.restaurantInfo){var a=t.restaurantInfo,o=a.commentScore,r=a.cuisineNames,i=a.avgPrice,c=a.poiId;c===s?t.restaurantInfo.showRestaurantInfo=!1:(s=c,t.restaurantInfo.showRestaurantInfo=!0),t.restaurantInfo.commentText="",o>0&&(t.restaurantInfo.commentText+="".concat(o.toFixed(1),"分 ")),r&&(t.restaurantInfo.commentText+="".concat(r.join(" ")," ")),i>0&&(t.restaurantInfo.commentText+="人均￥".concat(i))}return null!==(e=t.basicInfo)&&void 0!==e&&e.picUrl&&(t.basicInfo.picUrl=t.basicInfo.picUrl.replace(".jpg",""),t.basicInfo.picUrl="".concat(t.basicInfo.picUrl,"_W_240_10000_Q70.jpg")),t}));r.setData({"highStarData.mealProductList":u,"highStarData.mealProductTotal":l})}if(a){var p=a.productInfoList,d=void 0===p?[]:p,m=a.total,h=void 0===m?0:m,f=r.getMultipleCard(d),g=f.multipleCardList,I=f.multipleCardLen,v=d.splice(0,2).map((function(t){var e,a,o;return wx.j("zcb"),t.mealInfos&&t.mealInfos.length&&(t.mealInfosText=t.mealInfos.map((function(t){return"".concat(t.mealTypeDesc," ").concat(t.mealNumDesc)})).join(" + ")),t.productLabelInfos&&t.productLabelInfos.length&&(t.showBOSSRecommend=t.productLabelInfos.some((function(t){return 227===t.labelId}))),null!==(e=t.basicInfo)&&void 0!==e&&e.picUrl&&(t.basicInfo.picUrl=t.basicInfo.picUrl.replace(".jpg",""),t.basicInfo.picUrl="".concat(t.basicInfo.picUrl,"_W_320_10000_Q70.jpg")),null!==(a=t.basicInfo)&&void 0!==a&&a.roomName?t.title="".concat(t.basicInfo.roomName," ").concat(t.basicInfo.nights,"晚"):t.title=t.basicInfo.productName,(null===(o=t.basicInfo)||void 0===o?void 0:o.ticketMaxUseNum)>1&&(t.title=t.title+"（可拆分）"),t}));r.setData({"highStarData.packProductList":v,"highStarData.packProductTotal":h,multipleCardList:g,multipleCardLen:I})}var y=r.data.highStarData,w=y.mealProductList,b=y.packProductList;w.length>0&&b.length>0?r.modalShowTrace("3"):w.length>0?r.modalShowTrace("1"):b.length>0&&r.modalShowTrace("2")}else e.cwx.sendUbtByPage.ubtTrace("202808",{type:1,errVal:"getHotelMallProductList",page:r.data.pageId})}))},getMultipleCard:function(t){if(wx.j("dOP"),!t||!t.length)return{multipleCardList:[],multipleCardLen:0};var e=JSON.parse(JSON.stringify(t));return{multipleCardList:(e=e.filter((function(t){return t.productLabelInfos.some((function(t){return 887===t.labelId}))})).map((function(t){var e;return wx.j("C4L"),t.soldQuantity="已售".concat((null===(e=t.basicInfo)||void 0===e?void 0:e.soldQuantity)||0),t.hasSave=t.perNightPrice,t}))).slice(0,3),multipleCardLen:e.length}},gotoProductDetail:function(t){wx.j("QLI");var a=t.currentTarget.dataset,o=a.url,i=a.idx,c=a.producttype,n=a.clicktype,l=o.h5Url,s=(o.miniProgramUrl,this.data.eid);this.hotelProductClick({masterhotelid:this.properties.hotelId,productrank:i+1,producttype:c,clicktype:n,source:this.data.source});var u=l;u&&!r.checkIsFullUrl(u)&&(u="".concat("fat"===e.__global.env?"http://m.ares.fws.qa.nt.ctripcorp.com":"https://m.ctrip.com").concat(u)),s&&(u=r.setParams(u,{eid:s})),(u=r.setParams(u,{fromscan:1}))?e.cwx.navigateTo({url:"/pages/hotel/components/webview/webview?data="+JSON.stringify({url:encodeURIComponent(u)})}):e.cwx.showToast({title:"当前无法跳转",icon:"none"})},hotelProductClick:function(t){wx.j("CR1"),e.cwx.sendUbtByPage.ubtTrace("196054",{masterhotelid:t.masterhotelid,productrank:t.productrank,producttype:t.producttype,clicktype:t.clicktype,source:t.source})},gotoProductList:function(t){wx.j("ipm");var a=this.properties.hotelBaseInfo,o=t.currentTarget.dataset,i=this.data.eid;this.hotelProductClick(this,{masterhotelid:this.properties.hotelId,producttype:o.producttype,clicktype:"3",source:this.data.source});var c="".concat("fat"===e.__global.env?"http://m.ares.fws.qa.nt.ctripcorp.com":"https://m.ctrip.com","/webapp/cw/hotel/instoreflagship/instoreHome.html?cityName=").concat(a.cityName,"&cityId=").concat(a.cityId,"&masterHotelId=").concat(this.properties.hotelId,"&hotelName=").concat(a.name,"&hotelId=").concat(this.properties.hotelId,"&hometype=1&fromscan=1");i&&(c=r.setParams(c,{eid:i})),e.cwx.navigateTo({url:"/pages/hotel/components/webview/webview?data="+JSON.stringify({url:encodeURIComponent(c)})})},noImageTrace:function(t){var e;wx.j("YPG");var a=(null==t||null===(e=t.detail)||void 0===e?void 0:e.errMsg)||"";this.triggerEvent("noImageTrace",{errMsg:a,type:"酒店套餐"})}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/mealpack/mealpack.js'});require("pages/hotelplanning/components/mealpack/mealpack.js");;__wxRoute = "pages/hotelplanning/components/mediapreviewer/mediapreviewer";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/mediapreviewer/mediapreviewer.js";define("pages/hotelplanning/components/mediapreviewer/mediapreviewer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../cwx/cwx.js"),e(require("../../common/commonrest"));Component({properties:{mediaList:{type:Array,value:[]},title:{type:String,value:""},content:{type:String,value:""},authorInfo:{type:Object,value:{}},show:{type:Boolean,value:!1}},data:{currentPage:1},lifetimes:{},methods:{handleSwipe:function(e){wx.j("G0f"),this.setData({currentPage:e.detail.current+1})},handleCloseSwiper:function(){wx.j("shw"),this.setData({currentPage:1}),this.triggerEvent("onCloseMediaPreviewer")}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/mediapreviewer/mediapreviewer.js'});require("pages/hotelplanning/components/mediapreviewer/mediapreviewer.js");;__wxRoute = "pages/hotelplanning/components/weWorkToast/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/weWorkToast/index.js";define("pages/hotelplanning/components/weWorkToast/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../@babel/runtime/helpers/Arrayincludes");var t=e(require("../../../../cwx/cwx")),s=e(require("../../common/Const.js")),r=e(require("../../common/utils/storage.js"));Component({properties:{communityQRCode:{type:Object,value:{}},isShowModal:{type:Boolean,value:!1,observer:function(){wx.j("QLL"),t.default.sendUbtExpose.refreshObserve(this)}},pageId:{type:String,value:"",observer:function(e){var s=this;wx.j("bJ1"),this.setData({"exposeObj1.data.pageId":e},(function(){wx.j("HgS"),t.default.sendUbtExpose.refreshObserve(s)}))}},newCouponABResult:{type:String,value:""},isCFirstShow:{type:Boolean,value:!0,observer:function(){wx.j("OYn"),t.default.sendUbtExpose.refreshObserve(this)}},isShowFreshMask:{type:Boolean,value:!1,observer:function(){wx.j("t4X"),t.default.sendUbtExpose.refreshObserve(this)}}},data:{isShowNewStyle:!1,exposeObj1:{ubtKeyName:"296004",data:{pageId:""}}},lifetimes:{attached:function(){t.default.sendUbtExpose.observe(this)}},observers:{newCouponABResult:function(e){var s=this;wx.j("HrO"),this.setData({isShowNewStyle:["B"].includes(e)},(function(){wx.j("yXP"),t.default.sendUbtExpose.refreshObserve(s)}))},isShowModal:function(e){wx.j("wLv"),e&&this.recordFirstShow()}},methods:{closeModal:function(){wx.j("FuW"),this.logWithUbtTrace("296266",{page:this.data.pageId}),this.triggerEvent("closeCModal",{modalName:s.default.GROUP_QR})},onLongPress:function(){wx.j("Mgt"),this.logWithUbtTrace("221378",{page:this.data.pageId})},recordFirstShow:function(){wx.j("Eb7"),!r.default.getStorage("IS_FIRST_QR")&&r.default.setStorage("IS_FIRST_QR","T")},refreshModal:function(){wx.j("zBP"),this.logWithUbtTrace("296005",{page:this.data.pageId}),this.triggerEvent("refreshModal")},logWithUbtTrace:function(e,s){(wx.j("WZV"),e)&&(t.default.sendUbtByPage.ubtTrace||this.ubtTrace)(e,s)}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/weWorkToast/index.js'});require("pages/hotelplanning/components/weWorkToast/index.js");;__wxRoute = "pages/hotelplanning/aggregate/main";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/aggregate/main.js";define("pages/hotelplanning/aggregate/main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../cwx/cwx.js"),s=e(require("./aggregateCore")),u=e(require("../common/subscribe/subscriptMessage"));(0,a.CPage)(Object.assign({pageId:"ignore_page_pv",pageName:"CoMemberLanding",autoExpose:2,exposeThreshold:.3,exposeDuration:500,source:"",checkPerformance:!0},r({},s.default),r({},u.default)));
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/aggregate/main.js'});require("pages/hotelplanning/aggregate/main.js");$gwx21_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_2 || [];
function gz$gwx21_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCustomNav']])
Z([1,true])
Z([3,'#fff'])
Z([3,'backTo'])
Z([3,'#000'])
Z([3,'mp-navigation'])
Z([3,'吐槽建议'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_2=true;
var x=['./pages/hotelplanning/feedback/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_2_1()
var hCE=_v()
_(r,hCE)
if(_oz(z,0,e,s,gg)){hCE.wxVkey=1
var oDE=_mz(z,'mp-navigation-bar',['back',1,'background',1,'bindback',2,'color',3,'id',4,'title',5],[],e,s,gg)
_(hCE,oDE)
}
hCE.wxXCkey=1
hCE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/feedback/index.wxml'] = [$gwx21_XC_2, './pages/hotelplanning/feedback/index.wxml'];else __wxAppCode__['pages/hotelplanning/feedback/index.wxml'] = $gwx21_XC_2( './pages/hotelplanning/feedback/index.wxml' );
	;__wxRoute = "pages/hotelplanning/feedback/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/feedback/index.js";define("pages/hotelplanning/feedback/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../cwx/cwx.js"),r=e(require("../common/apis/restapi")),n=e(require("../common/commonfunc")),u=e(require("../common/trace/smztrace"));(0,o.CPage)({pageId:"10650106078",data:{showCustomNav:n.default.showCustomNav(),hotelId:"",feedBackValue:"",roomId:"",lockSubmitBtn:!1},onLoad:function(e){this.setData({hotelId:~~e.hotelId})},handleFeedbackInput:function(e){var t;wx.j("8VZ");var a=(null==e||null===(t=e.detail)||void 0===t?void 0:t.value)||"";a=a.trim();var o=this.data,r=o.feedBackValue,n=o.hotelId;!r&&a&&u.default.feedbackSubmitShow(this,{page:"10650106078",masterhotelid:n}),this.setData({feedBackValue:a})},handleRoomIdInput:function(e){var t;wx.j("zMN"),this.setData({roomId:(null==e||null===(t=e.detail)||void 0===t?void 0:t.value)||""})},handleSubmit:function(){var e=this;return a(t().mark((function a(){var n,i,c,l,d,s,m,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("h0y"),i=(n=e).data,c=i.feedBackValue,l=i.roomId,d=i.hotelId,c){t.next=6;break}return o.cwx.showToast({title:"请输入吐槽和建议",icon:"none",duration:2e3}),t.abrupt("return");case 6:return u.default.feedbackSubmitClick(e,{page:"10650106078",masterhotelid:d,context:c}),n.lockSubmit(!0),t.next=10,r.default.createHotelSuggestion({masterHotelId:d,roomId:l,remark:c});case 10:s=t.sent,m=s&&0===s.retCode,h=s&&s.hitValue||(m?"提交成功":"提交失败"),o.cwx.showToast({title:h,icon:"none",duration:2e3}),m?setTimeout((function(){wx.j("TmO"),n.lockSubmit(!1),n.backTo()}),2e3):n.lockSubmit(!1);case 15:case"end":return t.stop()}}),a)})))()},backTo:function(){wx.j("33A"),o.cwx.navigateBack()},lockSubmit:function(e){wx.j("1J7"),this.setData({lockSubmitBtn:e})}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/feedback/index.js'});require("pages/hotelplanning/feedback/index.js");$gwx21_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_3 || [];
function gz$gwx21_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_3=true;
var x=['./pages/hotelplanning/guestservice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/guestservice/index.wxml'] = [$gwx21_XC_3, './pages/hotelplanning/guestservice/index.wxml'];else __wxAppCode__['pages/hotelplanning/guestservice/index.wxml'] = $gwx21_XC_3( './pages/hotelplanning/guestservice/index.wxml' );
	;__wxRoute = "pages/hotelplanning/guestservice/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/guestservice/index.js";define("pages/hotelplanning/guestservice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js");(0,e.CPage)({pageId:"10650070420",onLoad:function(c){var n=null!=c?c:{},o=n.hotelId,r=void 0===o?0:o;n.funcId;e.cwx.redirectTo({url:"/pages/hotelplanning/roomservice/index?hotelId=".concat(r,"&funcId=25")})}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/guestservice/index.js'});require("pages/hotelplanning/guestservice/index.js");$gwx21_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_4 || [];
function gz$gwx21_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showForceLogin']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_4=true;
var x=['./pages/hotelplanning/guidelogin/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_4_1()
var lGE=_v()
_(r,lGE)
if(_oz(z,0,e,s,gg)){lGE.wxVkey=1
}
lGE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/guidelogin/index.wxml'] = [$gwx21_XC_4, './pages/hotelplanning/guidelogin/index.wxml'];else __wxAppCode__['pages/hotelplanning/guidelogin/index.wxml'] = $gwx21_XC_4( './pages/hotelplanning/guidelogin/index.wxml' );
	;__wxRoute = "pages/hotelplanning/guidelogin/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/guidelogin/index.js";define("pages/hotelplanning/guidelogin/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../cwx/cwx"),c=e(require("../common/loginCommon"));a.cwx.onAppHide((function(){wx.j("0aU");var e=a.cwx.getCurrentPage();e&&"10650047003"===e.pageId&&e.ubtTrace("189996",{click_type:"2",source:"login-landing"})})),(0,a.CPage)(Object.assign({pageId:"10650047003",checkPerformance:!0},r({},c.default)));
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/guidelogin/index.js'});require("pages/hotelplanning/guidelogin/index.js");$gwx21_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_5 || [];
function gz$gwx21_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_5=true;
var x=['./pages/hotelplanning/location/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_5_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/location/index.wxml'] = [$gwx21_XC_5, './pages/hotelplanning/location/index.wxml'];else __wxAppCode__['pages/hotelplanning/location/index.wxml'] = $gwx21_XC_5( './pages/hotelplanning/location/index.wxml' );
	;__wxRoute = "pages/hotelplanning/location/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/location/index.js";define("pages/hotelplanning/location/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../cwx/cwx.js"),e=new(require("../common/geo/basegeo"));(0,t.CPage)({pageId:"10650080114",checkPerformance:!0,data:{showGeoFailure:!1,geoFailureInfo:{},failureStatus:0},onLoad:function(){},onShow:function(){var t=this;wx.getSetting({success:function(a){wx.j("dia"),a.authSetting["scope.userLocation"]?e.getPoint(!0,t.onLocateSucc,t.onLocateFail,!0):t.setData({failureStatus:1})},fail:function(e){wx.j("J93"),t.setData({failureStatus:3})}})},smzReGetPosition:function(){wx.j("UkK"),wx.openSetting()},onLocateSucc:function(){wx.j("kw0"),t.cwx.navigateBack()},onLocateFail:function(){wx.j("bYD"),this.setData({failureStatus:2})}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/location/index.js'});require("pages/hotelplanning/location/index.js");$gwx21_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_6 || [];
function gz$gwx21_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'subTitle']])
Z([3,'onTap'])
Z([3,'cut-btn d-flex just-center'])
Z([3,'none'])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'isSponsor']],[[2,'==='],[[7],[3,'assistStatus']],[1,1]]],[[2,'!'],[[7],[3,'isTop']]]],[[2,'&&'],[[2,'!'],[[7],[3,'isSponsor']]],[[2,'==='],[[7],[3,'assistStatus']],[1,12]]]],[1,'share'],[1,'']])
Z([3,'true'])
Z([[7],[3,'assistBubbleText']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_1
}
function gz$gwx21_XC_6_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_2)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_2
__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleSwiper'])
Z([3,'level-scroll-view'])
Z([[7],[3,'swiperCurrent']])
Z([3,'165rpx'])
Z(z[3])
Z([[7],[3,'checkpointList']])
Z([3,'index'])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'isActive',[[2,'==='],[[7],[3,'index']],[[7],[3,'swiperCurrent']]]]],[[8],'assistStatus',[[7],[3,'assistStatus']]]])
Z([3,'checkpoint-item'])
Z(z[8])
Z([a,[3,'cutprice-level cutprice-level-wrapper '],[[2,'?:'],[[2,'==='],[[7],[3,'status']],[1,10]],[1,'no-title-background'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isActive']],[1,'cutprice-level-active'],[1,'cutprice-level-inactive']]])
Z([[2,'==='],[[7],[3,'status']],[1,1]])
Z([[2,'||'],[[2,'==='],[[7],[3,'status']],[1,3]],[[2,'==='],[[7],[3,'status']],[1,4]]])
Z([[2,'!=='],[[7],[3,'status']],[1,10]])
Z([3,'cp-info-wrapper'])
Z([[7],[3,'checkpointTitle']])
Z([[7],[3,'cancelTitle']])
Z([[7],[3,'totalCashBackAmount']])
Z([[2,'!=='],[[7],[3,'totalCashBackAmount']],[1,'?']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'status']],[1,0]],[[2,'==='],[[7],[3,'status']],[1,1]]],[[2,'==='],[[7],[3,'status']],[1,3]]],[[2,'==='],[[7],[3,'status']],[1,4]]],[[2,'==='],[[7],[3,'status']],[1,10]]])
Z([[2,'||'],[[2,'==='],[[7],[3,'status']],[1,2]],[[2,'==='],[[7],[3,'status']],[1,9]]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_2);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_2
}
function gz$gwx21_XC_6_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_3)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_3
__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_3);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_3
}
function gz$gwx21_XC_6_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_4)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_4
__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPoster']])
Z([3,'noop'])
Z([3,'friends-poster'])
Z([[7],[3,'showBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_4);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_4
}
function gz$gwx21_XC_6_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_5)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_5
__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'guest d-flex column'])
Z([3,'user-hotel'])
Z([[7],[3,'creater']])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'hotelInfo']],[3,'hotelId']],[1,0]],[[2,'==='],[[7],[3,'showHotel']],[1,1]]])
Z([3,'hoteltap'])
Z([3,'hotel'])
Z([[6],[[7],[3,'hotelInfo']],[3,'hotelId']])
Z([3,'d-flex column just-center flex-auto ml-16 name-wrapper'])
Z([3,'d-flex algn-center mb-12'])
Z([3,'icon-wrap ml-16'])
Z([[2,'>'],[[6],[[7],[3,'hotelInfo']],[3,'starLevel']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'hotelInfo']],[3,'starLevel']],[1,1]])
Z([[2,'>'],[[6],[[7],[3,'hotelInfo']],[3,'starLevel']],[1,2]])
Z([[2,'>'],[[6],[[7],[3,'hotelInfo']],[3,'starLevel']],[1,3]])
Z([[2,'>'],[[6],[[7],[3,'hotelInfo']],[3,'starLevel']],[1,4]])
Z([[2,'==='],[[6],[[7],[3,'hotelInfo']],[3,'dStar']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'hotelInfo']],[3,'dStar']],[1,2]])
Z([[2,'>='],[[6],[[7],[3,'hotelInfo']],[3,'commentScore']],[1,4.5]])
Z([3,'wrapper flex-auto'])
Z([3,'buttons-wrapper d-flex column algn-stretch'])
Z([[8],'title',[[7],[3,'bigButtonSubtitle']]])
Z([3,'header-tip'])
Z([[7],[3,'hasAssist']])
Z([[2,'>'],[[6],[[7],[3,'assistPopupDisplay']],[3,'itemCount']],[1,0]])
Z([3,'my-coupons d-flex column self-stretch ml-24 mr-24 pb-24 assist-reward-v1'])
Z([[6],[[7],[3,'homeInfo']],[3,'newGuest']])
Z([3,'goHotelList'])
Z([3,'d-flex reward-rights-wrapper'])
Z([[6],[[7],[3,'assistPopupDisplay']],[3,'show85Right']])
Z([[8],'sizeClass',[1,'reward-size-small']])
Z([3,'reward-85-right'])
Z([[7],[3,'cutCoupons']])
Z([[2,'&&'],[[6],[[7],[3,'assistPopupDisplay']],[3,'showCoupon']],[[2,'!'],[[7],[3,'showPointSwitch']]]])
Z([[9],[[8],'sizeClass',[1,'reward-size-small']],[[8],'coupon',[[7],[3,'item']]]])
Z([3,'reward-redpacket-item'])
Z([[7],[3,'cutUserRightsInterests']])
Z([[6],[[7],[3,'assistPopupDisplay']],[3,'showRights']])
Z([[9],[[8],'sizeClass',[1,'reward-size-small']],[[8],'right',[[7],[3,'item']]]])
Z([3,'reward-right-item'])
Z([3,'item'])
Z(z[31])
Z([3,'id'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'preClass',[1,'']],[[8],'amount',[[6],[[7],[3,'item']],[3,'amount']]]],[[8],'desc',[[6],[[7],[3,'item']],[3,'desc']]]],[[8],'showButton',[1,true]]],[[8],'effectDays',[[2,'+'],[[2,'+'],[[2,'+'],[1,'领取后'],[[6],[[7],[3,'item']],[3,'effectDays']]],[[2,'?:'],[[7],[3,'showPointSwitch']],[1,'年'],[1,'天']]],[1,'可用']]]],[[8],'url',[[6],[[7],[3,'item']],[3,'jumpUrl']]]],[[8],'showPointSwitch',[[7],[3,'showPointSwitch']]]])
Z([3,'coupon-item'])
Z(z[39])
Z(z[35])
Z(z[41])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'preClass',[1,'']],[[8],'amount',[[6],[[7],[3,'item']],[3,'amount']]]],[[8],'desc',[[6],[[7],[3,'item']],[3,'desc']]]],[[8],'showButton',[1,true]]],[[8],'effectDays',[[2,'+'],[[6],[[7],[3,'item']],[3,'fm_effectDate']],[1,'前下单有效']]]],[[8],'url',[1,'https://m.ctrip.com/webapp/hotel/eventsale/youxianghuijiudianzuigaokexiang9zhefangfeiyouhuiapp']]],[[8],'showPointSwitch',[[7],[3,'showPointSwitch']]]])
Z(z[43])
Z([[7],[3,'isSponsor']])
Z([[7],[3,'jumpLink']])
Z([[7],[3,'bigButtonStatus']])
Z([3,'onTapAssist'])
Z([3,'flex-center'])
Z([[6],[[7],[3,'hotelInfo']],[3,'hotel']])
Z([1,false])
Z([[7],[3,'orderId']])
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'cutCoupons']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'cutUserRightsInterests']],[3,'length']],[1,0]]])
Z([3,'my-coupons d-flex column self-stretch mt-40 ml-24 mr-24 pb-24'])
Z(z[39])
Z(z[31])
Z(z[41])
Z([[9],[[9],[[9],[[9],[[9],[[8],'preClass',[1,'']],[[8],'amount',[[6],[[7],[3,'item']],[3,'amount']]]],[[8],'desc',[[6],[[7],[3,'item']],[3,'desc']]]],[[8],'showButton',[1,true]]],[[8],'effectDays',[[2,'+'],[[2,'+'],[[2,'+'],[1,'领取后'],[[6],[[7],[3,'item']],[3,'effectDays']]],[[2,'?:'],[[7],[3,'showPointSwitch']],[1,'年'],[1,'天']]],[1,'可用']]]],[[8],'url',[[6],[[7],[3,'item']],[3,'jumpUrl']]]])
Z(z[43])
Z(z[39])
Z(z[35])
Z(z[41])
Z([[9],[[9],[[9],[[9],[[9],[[8],'preClass',[1,'']],[[8],'amount',[[6],[[7],[3,'item']],[3,'amount']]]],[[8],'desc',[[6],[[7],[3,'item']],[3,'desc']]]],[[8],'showButton',[1,true]]],[[8],'effectDays',[[2,'+'],[[6],[[7],[3,'item']],[3,'fm_effectDate']],[1,'前下单有效']]]],[[8],'url',[1,'https://m.ctrip.com/webapp/hotel/eventsale/youxianghuijiudianzuigaokexiang9zhefangfeiyouhuiapp']]])
Z(z[43])
Z(z[49])
Z(z[50])
Z([[7],[3,'showHotellistSwitch']])
Z([3,'hotel-recomend-wrapper'])
Z([[8],'title',[1,'热门酒店推荐']])
Z(z[21])
Z([3,'waterHotelTap'])
Z([[7],[3,'clearWaterfallHotelList']])
Z([[7],[3,'friendRecommendHotelId']])
Z([[7],[3,'recommendHotelList']])
Z([3,'onRefreshRecommendHotel'])
Z([[7],[3,'loadingState']])
Z([[7],[3,'showAssistPopupV1']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'cutCoupons',[[7],[3,'cutCoupons']]],[[8],'cutUserRightsInterests',[[7],[3,'cutUserRightsInterests']]]],[[8],'showResultMask',[[7],[3,'showResultMask']]]],[[8],'homeInfo',[[7],[3,'homeInfo']]]],[[10],[[7],[3,'assistPopupDisplay']]]],[[8],'showPointSwitch',[[7],[3,'showPointSwitch']]]])
Z([3,'assist-result-pop-up-v1'])
Z([[9],[[9],[[9],[[9],[[9],[[8],'assistResult',[[7],[3,'assistResult']]],[[8],'cutCoupons',[[7],[3,'cutCoupons']]]],[[8],'cutUserRightsInterests',[[7],[3,'cutUserRightsInterests']]]],[[8],'showResultMask',[[7],[3,'showResultMask']]]],[[8],'homeInfo',[[7],[3,'homeInfo']]]],[[8],'showPointSwitch',[[7],[3,'showPointSwitch']]]])
Z([3,'assist-result-pop-up'])
Z(z[43])
Z(z[85])
Z([3,'noop'])
Z([a,[3,'cmask '],[[2,'?:'],[[6],[[7],[3,'assistResult']],[3,'result']],[1,''],[1,'fail']],[3,' d-flex flex-center']])
Z([[2,'!'],[[7],[3,'showResultMask']]])
Z([3,'assist-result-wrapper flex-auto d-flex flex-column algn-stretch'])
Z([3,'header '])
Z([[6],[[7],[3,'assistResult']],[3,'result']])
Z([[8],'title',[[2,'?:'],[[2,'||'],[[2,'&&'],[[7],[3,'cutCoupons']],[[6],[[7],[3,'cutCoupons']],[3,'length']]],[[2,'&&'],[[7],[3,'cutUserRightsInterests']],[[6],[[7],[3,'cutUserRightsInterests']],[3,'length']]]],[1,'送您一份好礼'],[1,'谢谢你帮我助力']]])
Z(z[21])
Z([[8],'title',[1,'助力失败']])
Z(z[21])
Z([3,'trunk'])
Z(z[93])
Z(z[31])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'preClass',[1,'pop-assist-result']],[[8],'amount',[[6],[[7],[3,'item']],[3,'amount']]]],[[8],'desc',[[6],[[7],[3,'item']],[3,'desc']]]],[[8],'showButton',[1,false]]],[[8],'effectDays',[[2,'+'],[[2,'+'],[[2,'+'],[1,'领取后'],[[6],[[7],[3,'item']],[3,'effectDays']]],[[2,'?:'],[[7],[3,'showPointSwitch']],[1,'年'],[1,'天']]],[1,'可用']]]],[[8],'url',[1,'']]],[[8],'showPointSwitch',[[7],[3,'showPointSwitch']]]])
Z(z[43])
Z(z[35])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'preClass',[1,'pop-assist-result']],[[8],'amount',[[6],[[7],[3,'item']],[3,'amount']]]],[[8],'desc',[[6],[[7],[3,'item']],[3,'desc']]]],[[8],'showButton',[1,false]]],[[8],'effectDays',[[2,'+'],[[6],[[7],[3,'item']],[3,'fm_effectDate']],[1,'前下单有效']]]],[[8],'url',[1,'']]],[[8],'showPointSwitch',[[7],[3,'showPointSwitch']]]])
Z(z[43])
Z(z[83])
Z(z[88])
Z([3,'cmask d-flex'])
Z(z[90])
Z([a,[3,'reward-group '],[[2,'?:'],[[2,'==='],[[7],[3,'sizeClass']],[1,'reward-size-xlarge']],[1,'mt-312'],[[2,'?:'],[[2,'==='],[[7],[3,'sizeClass']],[1,'reward-size-large']],[1,'mt-300'],[1,'mt-350']]]])
Z([[2,'&&'],[[7],[3,'showCoupon']],[[2,'!'],[[7],[3,'showPointSwitch']]]])
Z([[9],[[8],'sizeClass',[[7],[3,'sizeClass']]],[[8],'coupon',[[6],[[7],[3,'cutCoupons']],[1,0]]]])
Z(z[34])
Z([[7],[3,'show85Right']])
Z([[9],[[8],'sizeClass',[[7],[3,'sizeClass']]],[[8],'showPointSwitch',[[7],[3,'showPointSwitch']]]])
Z(z[30])
Z([[7],[3,'showRights']])
Z([[9],[[8],'sizeClass',[[7],[3,'sizeClass']]],[[8],'rights',[[7],[3,'cutUserRightsInterests']]]])
Z([3,'reward-rights'])
Z(z[21])
Z(z[34])
Z(z[30])
Z(z[119])
Z(z[38])
Z([[2,'!=='],[[6],[[7],[3,'right']],[3,'deductionType']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_5);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_5
}
function gz$gwx21_XC_6_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_6)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_6
__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hotSupport-wrap'])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'leftList']])
Z(z[1])
Z([3,'hoteltap'])
Z(z[2])
Z([[6],[[7],[3,'item']],[3,'isPriceWithDecimal']])
Z([[6],[[7],[3,'item']],[3,'hotelId']])
Z([[7],[3,'idx']])
Z([3,'left'])
Z([a,[3,'xcx_cutprice_leftlist_hotelposition_'],z[9]])
Z([a,[3,'autotest_xcx_cutprice_leftlist_hotelposition_'],z[9]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'idx']],[1,0]],[[2,'=='],[[6],[[7],[3,'item']],[3,'hotelId']],[[7],[3,'friendRecommendHotelId']]]])
Z([3,'content-wrap'])
Z([[6],[[7],[3,'item']],[3,'starIcon']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'dStar']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'dStar']],[1,2]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'commentScore']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'commenterNumber']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'positionDesc']])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'price']],[1,0]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'item']],[3,'originPrice']],[1,0]],[[2,'>'],[[6],[[7],[3,'item']],[3,'originPrice']],[[6],[[7],[3,'item']],[3,'price']]]])
Z(z[1])
Z(z[2])
Z([[7],[3,'rightList']])
Z(z[1])
Z(z[5])
Z(z[2])
Z(z[7])
Z(z[8])
Z(z[9])
Z([3,'right'])
Z([a,[3,'xcx_cutprice_rightlist_hotelposition_'],z[9]])
Z([a,[3,'autotest_xcx_cutprice_rightlist_hotelposition_'],z[9]])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_6);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_6
}
function gz$gwx21_XC_6_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_7)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_7
__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'jumpLink']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_7);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_7
}
function gz$gwx21_XC_6_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_8)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_8
__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'loadingState']],[1,'LOADING']])
Z([[2,'=='],[[7],[3,'loadingState']],[1,'END']])
Z([[2,'=='],[[7],[3,'loadingState']],[1,'FAILURE']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_8);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_8
}
function gz$gwx21_XC_6_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_9)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_9
__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'user']],[3,'length']])
Z([[7],[3,'user']])
Z([3,'index'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'price']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_9);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_9
}
function gz$gwx21_XC_6_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_10)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_10
__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'pageImageSuccess'])
Z([[6],[[7],[3,'homeInfo']],[3,'isMine']])
Z([a,[3,'assist-wrapper '],[[2,'&&'],[[7],[3,'canShowWebp']],[1,'assist-wrapper-webp']]])
Z([[6],[[7],[3,'homeInfo']],[3,'totalAmount']])
Z([[7],[3,'user']])
Z([[6],[[7],[3,'homeInfo']],[3,'assistStatus']])
Z([3,'handleSwiper'])
Z([3,'onInvite'])
Z([[6],[[7],[3,'checkpointData']],[3,'checkpointList']])
Z([[7],[3,'swiperCurrent']])
Z([[2,'&&'],[[6],[[7],[3,'checkpointData']],[3,'checkpointList']],[[6],[[6],[[7],[3,'checkpointData']],[3,'checkpointList']],[3,'length']]])
Z([3,'wrapper'])
Z([3,'invite-assist-wrapper'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'homeInfo']],[3,'assistStatus']],[1,1]],[[2,'!'],[[7],[3,'isAssistTop']]]])
Z(z[6])
Z([3,'loadPage'])
Z([3,'#fff'])
Z([[7],[3,'countdown']])
Z([[7],[3,'bubbleText']])
Z([[6],[[7],[3,'homeInfo']],[3,'assistCashbackAmount']])
Z(z[6])
Z([3,'shareCutMessage'])
Z([[6],[[7],[3,'checkpointData']],[3,'current']])
Z([[6],[[7],[3,'homeInfo']],[3,'helperCount']])
Z([[6],[[7],[3,'homeInfo']],[3,'hotel']])
Z(z[2])
Z([[7],[3,'isAssistTop']])
Z([[7],[3,'orderId']])
Z([[7],[3,'showSubMessage']])
Z(z[14])
Z([[9],[[9],[[9],[[8],'weworkInfo',[[7],[3,'weworkInfo']]],[[8],'isShowFreeTask',[[7],[3,'isShowFreeTask']]]],[[8],'prizeStatus',[[6],[[7],[3,'homeInfo']],[3,'prizeStatus']]]],[[8],'freeTaskUser',[[7],[3,'freeTaskUser']]]])
Z([3,'task-wrapper'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'weworkInfo']],[3,'status']]],[[2,'<='],[[6],[[7],[3,'weworkInfo']],[3,'status']],[1,0]]])
Z(z[2])
Z([[7],[3,'sponsorJumpLink']])
Z([[9],[[10],[[7],[3,'assistPopup']]],[[8],'type',[1,'common']]])
Z([3,'assist-result-pop-up'])
Z([[10],[[7],[3,'weworkInfo']]])
Z([3,'wework-pop-up'])
Z([[9],[[10],[[7],[3,'freeInfo']]],[[8],'helperCount',[[6],[[7],[3,'homeInfo']],[3,'helperCount']]]])
Z([3,'free-pop-up'])
Z([[9],[[8],'modifyOrderInfo',[[7],[3,'modifyOrderInfo']]],[[8],'showModifyAlert',[[7],[3,'showModifyAlert']]]])
Z([3,'modify-alert'])
Z([3,'onGuestLoadMore'])
Z([3,'assist-guest-wrapper'])
Z([3,'true'])
Z([3,'100'])
Z(z[46])
Z(z[16])
Z([3,'onGetAssistStatus'])
Z([3,'onTapGuestAssist'])
Z([3,'onGuestShowMessage'])
Z(z[23])
Z([[7],[3,'homeInfo']])
Z([3,'com-guest'])
Z([[7],[3,'guestJumpLink']])
Z(z[28])
Z([[7],[3,'showHotel']])
Z([[7],[3,'showHotellistSwitch']])
Z([[7],[3,'showPointSwitch']])
Z([[7],[3,'showLayer']])
Z([[7],[3,'showVerify']])
Z([3,'captcha'])
Z([[7],[3,'settings']])
Z([[6],[[7],[3,'errorModal']],[3,'show']])
Z([3,'hidePoster'])
Z([[6],[[7],[3,'poster']],[3,'image']])
Z([[6],[[7],[3,'poster']],[3,'showPoster']])
Z(z[37])
Z([[7],[3,'isAssistPopupShow']])
Z([[2,'!=='],[[7],[3,'status']],[1,2]])
Z([3,'noop'])
Z([3,'cp-modal assist-result-wrapper assist-result-size cutprice-level-wrapper'])
Z([[2,'?:'],[[7],[3,'showHeaderImg']],[1,'top: 50%'],[1,'top: 45%']])
Z([[7],[3,'showHeaderImg']])
Z([[7],[3,'current']])
Z([[9],[[8],'title',[[7],[3,'title']]],[[8],'mt',[1,'mt-30']]])
Z([3,'header-tip'])
Z([3,'assist-result-content'])
Z([[7],[3,'assistCashbackAmount']])
Z([[6],[[7],[3,'assistingUserList']],[3,'length']])
Z(z[41])
Z([[7],[3,'isFreePopupShow']])
Z(z[83])
Z(z[72])
Z(z[73])
Z(z[74])
Z([[6],[[7],[3,'assistedUserAvatar']],[3,'length']])
Z([[7],[3,'orderFreeAmount']])
Z(z[39])
Z([[7],[3,'isWeworkPopupShow']])
Z(z[91])
Z(z[72])
Z([3,'cp-modal wework-result-wrapper assist-result-wrapper wework-result-size cutprice-level-wrapper'])
Z(z[74])
Z(z[88])
Z(z[80])
Z(z[78])
Z([[7],[3,'showPageLoading']])
Z([[7],[3,'showErrorPage']])
Z(z[43])
Z([[7],[3,'showModifyAlert']])
Z(z[102])
Z([3,'wework-task-banner'])
Z([[2,'>'],[[7],[3,'status']],[1,0]])
Z([3,'free-task-banner'])
Z([[7],[3,'isShowFreeTask']])
Z(z[32])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'weworkInfo']],[3,'status']],[1,0]],[[7],[3,'isShowFreeTask']]])
Z([3,'ranklist'])
Z([[8],'status',[[6],[[7],[3,'weworkInfo']],[3,'status']]])
Z(z[104])
Z([[9],[[9],[[9],[[8],'isShowFreeTask',[[7],[3,'isShowFreeTask']]],[[8],'prizeStatus',[[7],[3,'prizeStatus']]]],[[8],'freeTaskUser',[[7],[3,'freeTaskUser']]]],[[8],'hasBg',[1,false]]])
Z(z[106])
Z([3,'mb24'])
Z(z[111])
Z(z[104])
Z([[9],[[9],[[9],[[8],'isShowFreeTask',[[7],[3,'isShowFreeTask']]],[[8],'prizeStatus',[[7],[3,'prizeStatus']]]],[[8],'freeTaskUser',[[7],[3,'freeTaskUser']]]],[[8],'hasBg',[1,true]]])
Z(z[106])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_6_10);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_6_10
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_6=true;
var x=['./pages/hotelplanning/market/assistcutprice/components/assist-button/index.wxml','./pages/hotelplanning/market/assistcutprice/components/checkpoint-swiper/index.wxml','./pages/hotelplanning/market/assistcutprice/components/countdown/index.wxml','./pages/hotelplanning/market/assistcutprice/components/friends-poster/index.wxml','./pages/hotelplanning/market/assistcutprice/components/guest/index.wxml','./pages/hotelplanning/market/assistcutprice/components/hotel-waterfall/index.wxml','./pages/hotelplanning/market/assistcutprice/components/jump/index.wxml','./pages/hotelplanning/market/assistcutprice/components/loading/index.wxml','./pages/hotelplanning/market/assistcutprice/components/ranking/index.wxml','./pages/hotelplanning/market/assistcutprice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_6_1()
var eJE=_n('view')
var bKE=_v()
_(eJE,bKE)
if(_oz(z,0,e,s,gg)){bKE.wxVkey=1
}
var oLE=_mz(z,'button',['bind:tap',1,'class',1,'hoverClass',2,'openType',3,'plain',4],[],e,s,gg)
var xME=_v()
_(oLE,xME)
if(_oz(z,6,e,s,gg)){xME.wxVkey=1
}
xME.wxXCkey=1
_(eJE,oLE)
bKE.wxXCkey=1
_(r,eJE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["checkpoint-item"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_2()
var b=x[1]+':checkpoint-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/components/checkpoint-swiper/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',10,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,11,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,12,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,13,e,s,gg)){fE.wxVkey=1
}
var oH=_n('view')
_rz(z,oH,'class',14,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,15,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,16,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(oH,lK)
if(_oz(z,17,e,s,gg)){lK.wxVkey=1
var aL=_v()
_(lK,aL)
if(_oz(z,18,e,s,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
_(oB,oH)
var cF=_v()
_(oB,cF)
if(_oz(z,19,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(oB,hG)
if(_oz(z,20,e,s,gg)){hG.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx21_XC_6_2()
var fOE=_mz(z,'swiper',['bindchange',0,'class',1,'current',1,'nextMargin',2,'previousMargin',3],[],e,s,gg)
var cPE=_v()
_(fOE,cPE)
var hQE=function(cSE,oRE,oTE,gg){
var aVE=_v()
_(oTE,aVE)
var tWE=_oz(z,8,cSE,oRE,gg)
var eXE=_gd(x[1],tWE,e_,d_)
if(eXE){
var bYE=_1z(z,7,cSE,oRE,gg) || {}
var cur_globalf=gg.f
aVE.wxXCkey=3
eXE(bYE,bYE,aVE,gg)
gg.f=cur_globalf
}
else _w(tWE,x[1],3,22)
return oTE
}
cPE.wxXCkey=2
_2z(z,5,hQE,e,s,gg,cPE,'item','index','index')
_(r,fOE)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx21_XC_6_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx21_XC_6_4()
var o2E=_v()
_(r,o2E)
if(_oz(z,0,e,s,gg)){o2E.wxVkey=1
var f3E=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,3,e,s,gg)){c4E.wxVkey=1
}
c4E.wxXCkey=1
_(o2E,f3E)
}
o2E.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["coupon-item"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_5()
var b=x[4]+':coupon-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/components/guest/index.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["assist-result-pop-up"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_5()
var b=x[4]+':assist-result-pop-up'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/components/guest/index.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtouchmove',88,'class',1,'hidden',2],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',91,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',92,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,93,e,s,gg)){fE.wxVkey=1
var cF=_v()
_(fE,cF)
var hG=_oz(z,95,e,s,gg)
var oH=_gd(x[4],hG,e_,d_)
if(oH){
var cI=_1z(z,94,e,s,gg) || {}
var cur_globalf=gg.f
cF.wxXCkey=3
oH(cI,cI,cF,gg)
gg.f=cur_globalf
}
else _w(hG,x[4],158,34)
}
else{fE.wxVkey=2
var oJ=_v()
_(fE,oJ)
var lK=_oz(z,97,e,s,gg)
var aL=_gd(x[4],lK,e_,d_)
if(aL){
var tM=_1z(z,96,e,s,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[4],159,34)
}
fE.wxXCkey=1
_(xC,oD)
var eN=_n('view')
_rz(z,eN,'class',98,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,99,e,s,gg)){bO.wxVkey=1
var oP=_v()
_(bO,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_v()
_(cT,oV)
var cW=_oz(z,102,fS,oR,gg)
var oX=_gd(x[4],cW,e_,d_)
if(oX){
var lY=_1z(z,101,fS,oR,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[4],163,38)
return cT
}
oP.wxXCkey=2
_2z(z,100,xQ,e,s,gg,oP,'item','index','')
var aZ=_v()
_(bO,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_v()
_(o4,o6)
var f7=_oz(z,105,b3,e2,gg)
var c8=_gd(x[4],f7,e_,d_)
if(c8){
var h9=_1z(z,104,b3,e2,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[4],164,38)
return o4
}
aZ.wxXCkey=2
_2z(z,103,t1,e,s,gg,aZ,'item','index','')
}
else{bO.wxVkey=2
}
bO.wxXCkey=1
_(xC,eN)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["assist-result-pop-up-v1"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_5()
var b=x[4]+':assist-result-pop-up-v1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/components/guest/index.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtouchmove',107,'class',1,'hidden',2],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',110,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,111,e,s,gg)){oD.wxVkey=1
var hG=_v()
_(oD,hG)
var oH=_oz(z,113,e,s,gg)
var cI=_gd(x[4],oH,e_,d_)
if(cI){
var oJ=_1z(z,112,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[4],202,30)
}
var fE=_v()
_(xC,fE)
if(_oz(z,114,e,s,gg)){fE.wxVkey=1
var lK=_v()
_(fE,lK)
var aL=_oz(z,116,e,s,gg)
var tM=_gd(x[4],aL,e_,d_)
if(tM){
var eN=_1z(z,115,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[4],203,30)
}
var cF=_v()
_(xC,cF)
if(_oz(z,117,e,s,gg)){cF.wxVkey=1
var bO=_v()
_(cF,bO)
var oP=_oz(z,119,e,s,gg)
var xQ=_gd(x[4],oP,e_,d_)
if(xQ){
var oR=_1z(z,118,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[4],204,30)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["header-tip"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_5()
var b=x[4]+':header-tip'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/components/guest/index.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["reward-redpacket-item"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_5()
var b=x[4]+':reward-redpacket-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/components/guest/index.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["reward-85-right"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_5()
var b=x[4]+':reward-85-right'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/components/guest/index.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["reward-rights"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_5()
var b=x[4]+':reward-rights'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/components/guest/index.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["reward-right-item"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_5()
var b=x[4]+':reward-right-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/components/guest/index.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,125,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx21_XC_6_5()
var o6E=_n('view')
_rz(z,o6E,'class',0,e,s,gg)
var o8E=_n('view')
_rz(z,o8E,'class',1,e,s,gg)
var l9E=_v()
_(o8E,l9E)
if(_oz(z,2,e,s,gg)){l9E.wxVkey=1
}
var a0E=_v()
_(o8E,a0E)
if(_oz(z,3,e,s,gg)){a0E.wxVkey=1
var tAF=_mz(z,'view',['bindtap',4,'class',1,'data-id',2],[],e,s,gg)
var eBF=_n('view')
_rz(z,eBF,'class',7,e,s,gg)
var oDF=_n('view')
_rz(z,oDF,'class',8,e,s,gg)
var fGF=_n('view')
_rz(z,fGF,'class',9,e,s,gg)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,10,e,s,gg)){cHF.wxVkey=1
}
var hIF=_v()
_(fGF,hIF)
if(_oz(z,11,e,s,gg)){hIF.wxVkey=1
}
var oJF=_v()
_(fGF,oJF)
if(_oz(z,12,e,s,gg)){oJF.wxVkey=1
}
var cKF=_v()
_(fGF,cKF)
if(_oz(z,13,e,s,gg)){cKF.wxVkey=1
}
var oLF=_v()
_(fGF,oLF)
if(_oz(z,14,e,s,gg)){oLF.wxVkey=1
}
cHF.wxXCkey=1
hIF.wxXCkey=1
oJF.wxXCkey=1
cKF.wxXCkey=1
oLF.wxXCkey=1
_(oDF,fGF)
var xEF=_v()
_(oDF,xEF)
if(_oz(z,15,e,s,gg)){xEF.wxVkey=1
}
var oFF=_v()
_(oDF,oFF)
if(_oz(z,16,e,s,gg)){oFF.wxVkey=1
}
xEF.wxXCkey=1
oFF.wxXCkey=1
_(eBF,oDF)
var bCF=_v()
_(eBF,bCF)
if(_oz(z,17,e,s,gg)){bCF.wxVkey=1
}
bCF.wxXCkey=1
_(tAF,eBF)
_(a0E,tAF)
}
l9E.wxXCkey=1
a0E.wxXCkey=1
_(o6E,o8E)
var lMF=_n('view')
_rz(z,lMF,'class',18,e,s,gg)
var tOF=_n('view')
_rz(z,tOF,'class',19,e,s,gg)
var bQF=_v()
_(tOF,bQF)
var oRF=_oz(z,21,e,s,gg)
var xSF=_gd(x[4],oRF,e_,d_)
if(xSF){
var oTF=_1z(z,20,e,s,gg) || {}
var cur_globalf=gg.f
bQF.wxXCkey=3
xSF(oTF,oTF,bQF,gg)
gg.f=cur_globalf
}
else _w(oRF,x[4],61,26)
var ePF=_v()
_(tOF,ePF)
if(_oz(z,22,e,s,gg)){ePF.wxVkey=1
var fUF=_v()
_(ePF,fUF)
if(_oz(z,23,e,s,gg)){fUF.wxVkey=1
var cVF=_n('view')
_rz(z,cVF,'class',24,e,s,gg)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,25,e,s,gg)){hWF.wxVkey=1
var oXF=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,28,e,s,gg)){cYF.wxVkey=1
var oZF=_v()
_(cYF,oZF)
var l1F=_oz(z,30,e,s,gg)
var a2F=_gd(x[4],l1F,e_,d_)
if(a2F){
var t3F=_1z(z,29,e,s,gg) || {}
var cur_globalf=gg.f
oZF.wxXCkey=3
a2F(t3F,t3F,oZF,gg)
gg.f=cur_globalf
}
else _w(l1F,x[4],70,38)
}
var e4F=_v()
_(oXF,e4F)
var b5F=function(x7F,o6F,o8F,gg){
var c0F=_v()
_(o8F,c0F)
if(_oz(z,32,x7F,o6F,gg)){c0F.wxVkey=1
var hAG=_v()
_(c0F,hAG)
var oBG=_oz(z,34,x7F,o6F,gg)
var cCG=_gd(x[4],oBG,e_,d_)
if(cCG){
var oDG=_1z(z,33,x7F,o6F,gg) || {}
var cur_globalf=gg.f
hAG.wxXCkey=3
cCG(oDG,oDG,hAG,gg)
gg.f=cur_globalf
}
else _w(oBG,x[4],71,38)
}
c0F.wxXCkey=1
return o8F
}
e4F.wxXCkey=2
_2z(z,31,b5F,e,s,gg,e4F,'item','index','')
var lEG=_v()
_(oXF,lEG)
var aFG=function(eHG,tGG,bIG,gg){
var xKG=_v()
_(bIG,xKG)
if(_oz(z,36,eHG,tGG,gg)){xKG.wxVkey=1
var oLG=_v()
_(xKG,oLG)
var fMG=_oz(z,38,eHG,tGG,gg)
var cNG=_gd(x[4],fMG,e_,d_)
if(cNG){
var hOG=_1z(z,37,eHG,tGG,gg) || {}
var cur_globalf=gg.f
oLG.wxXCkey=3
cNG(hOG,hOG,oLG,gg)
gg.f=cur_globalf
}
else _w(fMG,x[4],72,38)
}
xKG.wxXCkey=1
return bIG
}
lEG.wxXCkey=2
_2z(z,35,aFG,e,s,gg,lEG,'item','index','')
cYF.wxXCkey=1
_(hWF,oXF)
}
else{hWF.wxVkey=2
var oPG=_n('view')
var cQG=_v()
_(oPG,cQG)
var oRG=function(aTG,lSG,tUG,gg){
var bWG=_v()
_(tUG,bWG)
var oXG=_oz(z,43,aTG,lSG,gg)
var xYG=_gd(x[4],oXG,e_,d_)
if(xYG){
var oZG=_1z(z,42,aTG,lSG,gg) || {}
var cur_globalf=gg.f
bWG.wxXCkey=3
xYG(oZG,oZG,bWG,gg)
gg.f=cur_globalf
}
else _w(oXG,x[4],77,38)
return tUG
}
cQG.wxXCkey=2
_2z(z,40,oRG,e,s,gg,cQG,'item','index','id')
var f1G=_v()
_(oPG,f1G)
var c2G=function(o4G,h3G,c5G,gg){
var l7G=_v()
_(c5G,l7G)
var a8G=_oz(z,48,o4G,h3G,gg)
var t9G=_gd(x[4],a8G,e_,d_)
if(t9G){
var e0G=_1z(z,47,o4G,h3G,gg) || {}
var cur_globalf=gg.f
l7G.wxXCkey=3
t9G(e0G,e0G,l7G,gg)
gg.f=cur_globalf
}
else _w(a8G,x[4],78,38)
return c5G
}
f1G.wxXCkey=2
_2z(z,45,c2G,e,s,gg,f1G,'item','index','id')
_(hWF,oPG)
}
hWF.wxXCkey=1
_(fUF,cVF)
}
var bAH=_mz(z,'component-jump',['isSponsor',49,'jumpLink',1],[],e,s,gg)
_(ePF,bAH)
fUF.wxXCkey=1
}
else{ePF.wxVkey=2
var xCH=_mz(z,'component-assist-button',['assistStatus',51,'bind:buttonTap',1,'class',2,'hotel',3,'isSponsor',4,'orderId',5],[],e,s,gg)
_(ePF,xCH)
var oBH=_v()
_(ePF,oBH)
if(_oz(z,57,e,s,gg)){oBH.wxVkey=1
var oDH=_n('view')
_rz(z,oDH,'class',58,e,s,gg)
var fEH=_v()
_(oDH,fEH)
var cFH=function(oHH,hGH,cIH,gg){
var lKH=_v()
_(cIH,lKH)
var aLH=_oz(z,63,oHH,hGH,gg)
var tMH=_gd(x[4],aLH,e_,d_)
if(tMH){
var eNH=_1z(z,62,oHH,hGH,gg) || {}
var cur_globalf=gg.f
lKH.wxXCkey=3
tMH(eNH,eNH,lKH,gg)
gg.f=cur_globalf
}
else _w(aLH,x[4],101,34)
return cIH
}
fEH.wxXCkey=2
_2z(z,60,cFH,e,s,gg,fEH,'item','index','id')
var bOH=_v()
_(oDH,bOH)
var oPH=function(oRH,xQH,fSH,gg){
var hUH=_v()
_(fSH,hUH)
var oVH=_oz(z,68,oRH,xQH,gg)
var cWH=_gd(x[4],oVH,e_,d_)
if(cWH){
var oXH=_1z(z,67,oRH,xQH,gg) || {}
var cur_globalf=gg.f
hUH.wxXCkey=3
cWH(oXH,oXH,hUH,gg)
gg.f=cur_globalf
}
else _w(oVH,x[4],102,34)
return fSH
}
bOH.wxXCkey=2
_2z(z,65,oPH,e,s,gg,bOH,'item','index','id')
_(oBH,oDH)
}
var lYH=_mz(z,'component-jump',['isSponsor',69,'jumpLink',1],[],e,s,gg)
_(ePF,lYH)
oBH.wxXCkey=1
}
ePF.wxXCkey=1
ePF.wxXCkey=3
ePF.wxXCkey=3
_(lMF,tOF)
var aNF=_v()
_(lMF,aNF)
if(_oz(z,71,e,s,gg)){aNF.wxVkey=1
var aZH=_n('view')
_rz(z,aZH,'class',72,e,s,gg)
var t1H=_v()
_(aZH,t1H)
var e2H=_oz(z,74,e,s,gg)
var b3H=_gd(x[4],e2H,e_,d_)
if(b3H){
var o4H=_1z(z,73,e,s,gg) || {}
var cur_globalf=gg.f
t1H.wxXCkey=3
b3H(o4H,o4H,t1H,gg)
gg.f=cur_globalf
}
else _w(e2H,x[4],117,30)
var x5H=_mz(z,'component-hotel-waterfall',['bind:onTap',75,'clearHotelList',1,'friendRecommendHotelId',2,'hotelList',3],[],e,s,gg)
_(aZH,x5H)
var o6H=_mz(z,'component-loading',['bind:refreshList',79,'type',1],[],e,s,gg)
_(aZH,o6H)
_(aNF,aZH)
}
else{aNF.wxVkey=2
}
aNF.wxXCkey=1
aNF.wxXCkey=3
_(o6E,lMF)
var c7E=_v()
_(o6E,c7E)
if(_oz(z,81,e,s,gg)){c7E.wxVkey=1
var f7H=_v()
_(c7E,f7H)
var c8H=_oz(z,83,e,s,gg)
var h9H=_gd(x[4],c8H,e_,d_)
if(h9H){
var o0H=_1z(z,82,e,s,gg) || {}
var cur_globalf=gg.f
f7H.wxXCkey=3
h9H(o0H,o0H,f7H,gg)
gg.f=cur_globalf
}
else _w(c8H,x[4],131,48)
}
else{c7E.wxVkey=2
var cAI=_v()
_(c7E,cAI)
var oBI=_oz(z,85,e,s,gg)
var lCI=_gd(x[4],oBI,e_,d_)
if(lCI){
var aDI=_1z(z,84,e,s,gg) || {}
var cur_globalf=gg.f
cAI.wxXCkey=3
lCI(aDI,aDI,cAI,gg)
gg.f=cur_globalf
}
else _w(oBI,x[4],132,26)
}
c7E.wxXCkey=1
_(r,o6E)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx21_XC_6_6()
var eFI=_n('view')
_rz(z,eFI,'class',0,e,s,gg)
var bGI=_v()
_(eFI,bGI)
var oHI=function(oJI,xII,fKI,gg){
var hMI=_mz(z,'view',['bindtap',5,'class',1,'data-decimal',2,'data-id',3,'data-idx',4,'data-position',5,'data-ubt-key',6,'id',7],[],oJI,xII,gg)
var oNI=_v()
_(hMI,oNI)
if(_oz(z,13,oJI,xII,gg)){oNI.wxVkey=1
}
var cOI=_n('view')
_rz(z,cOI,'class',14,oJI,xII,gg)
var aRI=_n('view')
var tSI=_v()
_(aRI,tSI)
if(_oz(z,15,oJI,xII,gg)){tSI.wxVkey=1
}
var eTI=_v()
_(aRI,eTI)
if(_oz(z,16,oJI,xII,gg)){eTI.wxVkey=1
}
var bUI=_v()
_(aRI,bUI)
if(_oz(z,17,oJI,xII,gg)){bUI.wxVkey=1
}
tSI.wxXCkey=1
eTI.wxXCkey=1
bUI.wxXCkey=1
_(cOI,aRI)
var oVI=_n('view')
var xWI=_v()
_(oVI,xWI)
if(_oz(z,18,oJI,xII,gg)){xWI.wxVkey=1
}
var oXI=_v()
_(oVI,oXI)
if(_oz(z,19,oJI,xII,gg)){oXI.wxVkey=1
}
xWI.wxXCkey=1
oXI.wxXCkey=1
_(cOI,oVI)
var oPI=_v()
_(cOI,oPI)
if(_oz(z,20,oJI,xII,gg)){oPI.wxVkey=1
}
var lQI=_v()
_(cOI,lQI)
if(_oz(z,21,oJI,xII,gg)){lQI.wxVkey=1
var fYI=_v()
_(lQI,fYI)
if(_oz(z,22,oJI,xII,gg)){fYI.wxVkey=1
}
fYI.wxXCkey=1
}
oPI.wxXCkey=1
lQI.wxXCkey=1
_(hMI,cOI)
oNI.wxXCkey=1
_(fKI,hMI)
return fKI
}
bGI.wxXCkey=2
_2z(z,3,oHI,e,s,gg,bGI,'item','idx','idx')
var cZI=_v()
_(eFI,cZI)
var h1I=function(c3I,o2I,o4I,gg){
var a6I=_mz(z,'view',['bindtap',27,'class',1,'data-decimal',2,'data-id',3,'data-idx',4,'data-position',5,'data-ubt-key',6,'id',7],[],c3I,o2I,gg)
var t7I=_n('view')
_rz(z,t7I,'class',35,c3I,o2I,gg)
var o0I=_n('view')
var xAJ=_v()
_(o0I,xAJ)
if(_oz(z,36,c3I,o2I,gg)){xAJ.wxVkey=1
}
var oBJ=_v()
_(o0I,oBJ)
if(_oz(z,37,c3I,o2I,gg)){oBJ.wxVkey=1
}
var fCJ=_v()
_(o0I,fCJ)
if(_oz(z,38,c3I,o2I,gg)){fCJ.wxVkey=1
}
xAJ.wxXCkey=1
oBJ.wxXCkey=1
fCJ.wxXCkey=1
_(t7I,o0I)
var cDJ=_n('view')
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,39,c3I,o2I,gg)){hEJ.wxVkey=1
}
var oFJ=_v()
_(cDJ,oFJ)
if(_oz(z,40,c3I,o2I,gg)){oFJ.wxVkey=1
}
hEJ.wxXCkey=1
oFJ.wxXCkey=1
_(t7I,cDJ)
var e8I=_v()
_(t7I,e8I)
if(_oz(z,41,c3I,o2I,gg)){e8I.wxVkey=1
}
var b9I=_v()
_(t7I,b9I)
if(_oz(z,42,c3I,o2I,gg)){b9I.wxVkey=1
var cGJ=_v()
_(b9I,cGJ)
if(_oz(z,43,c3I,o2I,gg)){cGJ.wxVkey=1
}
cGJ.wxXCkey=1
}
e8I.wxXCkey=1
b9I.wxXCkey=1
_(a6I,t7I)
_(o4I,a6I)
return o4I
}
cZI.wxXCkey=2
_2z(z,25,h1I,e,s,gg,cZI,'item','idx','idx')
_(r,eFI)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx21_XC_6_7()
var lIJ=_v()
_(r,lIJ)
if(_oz(z,0,e,s,gg)){lIJ.wxVkey=1
}
lIJ.wxXCkey=1
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx21_XC_6_8()
var tKJ=_v()
_(r,tKJ)
if(_oz(z,0,e,s,gg)){tKJ.wxVkey=1
}
var eLJ=_v()
_(r,eLJ)
if(_oz(z,1,e,s,gg)){eLJ.wxVkey=1
}
var bMJ=_v()
_(r,bMJ)
if(_oz(z,2,e,s,gg)){bMJ.wxVkey=1
}
tKJ.wxXCkey=1
eLJ.wxXCkey=1
bMJ.wxXCkey=1
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx21_XC_6_9()
var xOJ=_v()
_(r,xOJ)
if(_oz(z,0,e,s,gg)){xOJ.wxVkey=1
var oPJ=_v()
_(xOJ,oPJ)
var fQJ=function(hSJ,cRJ,oTJ,gg){
var oVJ=_v()
_(oTJ,oVJ)
if(_oz(z,3,hSJ,cRJ,gg)){oVJ.wxVkey=1
}
oVJ.wxXCkey=1
return oTJ
}
oPJ.wxXCkey=2
_2z(z,1,fQJ,e,s,gg,oPJ,'item','index','index')
}
xOJ.wxXCkey=1
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
d_[x[9]]["assist-result-pop-up"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_10()
var b=x[9]+':assist-result-pop-up'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/index.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,70,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,71,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'view',['catchtouchmove',72,'class',1,'style',2],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,75,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,76,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(oD,hG)
var oH=_oz(z,78,e,s,gg)
var cI=_gd(x[9],oH,e_,d_)
if(cI){
var oJ=_1z(z,77,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[9],119,26)
var lK=_n('view')
_rz(z,lK,'class',79,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,80,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,81,e,s,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
_(oD,lK)
fE.wxXCkey=1
cF.wxXCkey=1
_(xC,oD)
}
else{xC.wxVkey=2
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[9]]["free-pop-up"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_10()
var b=x[9]+':free-pop-up'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/index.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,83,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,84,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'view',['catchtouchmove',85,'class',1,'style',2],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,88,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,89,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(xC,oD)
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[9]]["wework-pop-up"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_10()
var b=x[9]+':wework-pop-up'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/index.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,91,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,92,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'view',['catchtouchmove',93,'class',1,'style',2],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,96,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,97,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(xC,oD)
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[9]]["header-tip"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_10()
var b=x[9]+':header-tip'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/index.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[9]]["modify-alert"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_10()
var b=x[9]+':modify-alert'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/index.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,102,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,103,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[9]]["wework-task-banner"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_10()
var b=x[9]+':wework-task-banner'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/index.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,105,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[9]]["free-task-banner"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_10()
var b=x[9]+':free-task-banner'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/index.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,107,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[9]]["task-wrapper"]=function(e,s,r,gg){
var z=gz$gwx21_XC_6_10()
var b=x[9]+':task-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/assistcutprice/index.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_n('view')
var xC=_v()
_(oB,xC)
if(_oz(z,109,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',110,e,s,gg)
var fE=_v()
_(oD,fE)
var cF=_oz(z,112,e,s,gg)
var hG=_gd(x[9],cF,e_,d_)
if(hG){
var oH=_1z(z,111,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[9],307,30)
var cI=_v()
_(oD,cI)
var oJ=_oz(z,114,e,s,gg)
var lK=_gd(x[9],oJ,e_,d_)
if(lK){
var aL=_1z(z,113,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[9],308,30)
_(xC,oD)
}
else{xC.wxVkey=2
var tM=_n('view')
_rz(z,tM,'class',115,e,s,gg)
var eN=_v()
_(tM,eN)
var bO=_oz(z,117,e,s,gg)
var oP=_gd(x[9],bO,e_,d_)
if(oP){
var xQ=_1z(z,116,e,s,gg) || {}
var cur_globalf=gg.f
eN.wxXCkey=3
oP(xQ,xQ,eN,gg)
gg.f=cur_globalf
}
else _w(bO,x[9],312,26)
var oR=_v()
_(tM,oR)
var fS=_oz(z,119,e,s,gg)
var cT=_gd(x[9],fS,e_,d_)
if(cT){
var hU=_1z(z,118,e,s,gg) || {}
var cur_globalf=gg.f
oR.wxXCkey=3
cT(hU,hU,oR,gg)
gg.f=cur_globalf
}
else _w(fS,x[9],313,26)
_(xC,tM)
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
var m9=function(e,s,r,gg){
var z=gz$gwx21_XC_6_10()
var o4J=_n('perinfo-protect-float')
_rz(z,o4J,'forceExitMiniapp',0,e,s,gg)
_(r,o4J)
var f5J=_n('webp')
_rz(z,f5J,'bind:pageImageSuccess',1,e,s,gg)
_(r,f5J)
var aXJ=_v()
_(r,aXJ)
if(_oz(z,2,e,s,gg)){aXJ.wxVkey=1
var c6J=_n('view')
_rz(z,c6J,'class',3,e,s,gg)
var h7J=_v()
_(c6J,h7J)
if(_oz(z,4,e,s,gg)){h7J.wxVkey=1
}
var c9J=_n('ranking')
_rz(z,c9J,'user',5,e,s,gg)
_(c6J,c9J)
var o0J=_mz(z,'checkpoint-swiper',['assistStatus',6,'bindhandleswiper',1,'bindoninvite',2,'checkpointList',3,'swiperCurrent',4],[],e,s,gg)
_(c6J,o0J)
var o8J=_v()
_(c6J,o8J)
if(_oz(z,11,e,s,gg)){o8J.wxVkey=1
}
h7J.wxXCkey=1
o8J.wxXCkey=1
_(aXJ,c6J)
var lAK=_n('view')
_rz(z,lAK,'class',12,e,s,gg)
var tCK=_n('view')
_rz(z,tCK,'class',13,e,s,gg)
var eDK=_v()
_(tCK,eDK)
if(_oz(z,14,e,s,gg)){eDK.wxVkey=1
var oFK=_mz(z,'countdown',['assistStatus',15,'bindinitpage',1,'color',2,'countdown',3],[],e,s,gg)
_(eDK,oFK)
}
var xGK=_mz(z,'component-assist-button',['assistBubbleText',19,'assistCashbackAmount',1,'assistStatus',2,'bindshareCutMessage',3,'current',4,'helperCount',5,'hotel',6,'isSponsor',7,'isTop',8,'orderId',9,'showSubMessage',10],[],e,s,gg)
_(tCK,xGK)
var bEK=_v()
_(tCK,bEK)
if(_oz(z,30,e,s,gg)){bEK.wxVkey=1
}
eDK.wxXCkey=1
eDK.wxXCkey=3
bEK.wxXCkey=1
_(lAK,tCK)
var oHK=_v()
_(lAK,oHK)
var fIK=_oz(z,32,e,s,gg)
var cJK=_gd(x[9],fIK,e_,d_)
if(cJK){
var hKK=_1z(z,31,e,s,gg) || {}
var cur_globalf=gg.f
oHK.wxXCkey=3
cJK(hKK,hKK,oHK,gg)
gg.f=cur_globalf
}
else _w(fIK,x[9],46,16)
var aBK=_v()
_(lAK,aBK)
if(_oz(z,33,e,s,gg)){aBK.wxVkey=1
var oLK=_mz(z,'jump',['isSponsor',34,'jumpLink',1],[],e,s,gg)
_(aBK,oLK)
}
aBK.wxXCkey=1
aBK.wxXCkey=3
_(aXJ,lAK)
var cMK=_v()
_(aXJ,cMK)
var oNK=_oz(z,37,e,s,gg)
var lOK=_gd(x[9],oNK,e_,d_)
if(lOK){
var aPK=_1z(z,36,e,s,gg) || {}
var cur_globalf=gg.f
cMK.wxXCkey=3
lOK(aPK,aPK,cMK,gg)
gg.f=cur_globalf
}
else _w(oNK,x[9],58,18)
var tQK=_v()
_(aXJ,tQK)
var eRK=_oz(z,39,e,s,gg)
var bSK=_gd(x[9],eRK,e_,d_)
if(bSK){
var oTK=_1z(z,38,e,s,gg) || {}
var cur_globalf=gg.f
tQK.wxXCkey=3
bSK(oTK,oTK,tQK,gg)
gg.f=cur_globalf
}
else _w(eRK,x[9],61,18)
var xUK=_v()
_(aXJ,xUK)
var oVK=_oz(z,41,e,s,gg)
var fWK=_gd(x[9],oVK,e_,d_)
if(fWK){
var cXK=_1z(z,40,e,s,gg) || {}
var cur_globalf=gg.f
xUK.wxXCkey=3
fWK(cXK,cXK,xUK,gg)
gg.f=cur_globalf
}
else _w(oVK,x[9],64,18)
var hYK=_v()
_(aXJ,hYK)
var oZK=_oz(z,43,e,s,gg)
var c1K=_gd(x[9],oZK,e_,d_)
if(c1K){
var o2K=_1z(z,42,e,s,gg) || {}
var cur_globalf=gg.f
hYK.wxXCkey=3
c1K(o2K,o2K,hYK,gg)
gg.f=cur_globalf
}
else _w(oZK,x[9],66,18)
}
else{aXJ.wxVkey=2
var l3K=_mz(z,'scroll-view',['enhanced',-1,'scrollY',-1,'bindscrolltolower',44,'class',1,'enableBackToTop',2,'lowerThreshold',3,'scrollWithAnimation',4],[],e,s,gg)
var a4K=_mz(z,'guest',['bind:InitFatherPage',49,'bind:getAssistStatus',1,'bind:onTapGuestAssist',2,'bind:showMessage',3,'current',4,'homeInfo',5,'id',6,'jumpLink',7,'orderId',8,'showHotel',9,'showHotellistSwitch',10,'showPointSwitch',11],[],e,s,gg)
_(l3K,a4K)
_(aXJ,l3K)
}
var tYJ=_v()
_(r,tYJ)
if(_oz(z,61,e,s,gg)){tYJ.wxVkey=1
}
var eZJ=_v()
_(r,eZJ)
if(_oz(z,62,e,s,gg)){eZJ.wxVkey=1
var t5K=_mz(z,'captcha',['id',63,'settings',1],[],e,s,gg)
_(eZJ,t5K)
}
var b1J=_v()
_(r,b1J)
if(_oz(z,65,e,s,gg)){b1J.wxVkey=1
}
var e6K=_mz(z,'friends-poster',['bind:hidePoster',66,'imageUrl',1,'showPoster',2],[],e,s,gg)
_(r,e6K)
var o2J=_v()
_(r,o2J)
if(_oz(z,99,e,s,gg)){o2J.wxVkey=1
}
var x3J=_v()
_(r,x3J)
if(_oz(z,100,e,s,gg)){x3J.wxVkey=1
}
aXJ.wxXCkey=1
aXJ.wxXCkey=3
aXJ.wxXCkey=3
tYJ.wxXCkey=1
eZJ.wxXCkey=1
eZJ.wxXCkey=3
b1J.wxXCkey=1
o2J.wxXCkey=1
x3J.wxXCkey=1
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/assist-button/index.wxml'] = [$gwx21_XC_6, './pages/hotelplanning/market/assistcutprice/components/assist-button/index.wxml'];else __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/assist-button/index.wxml'] = $gwx21_XC_6( './pages/hotelplanning/market/assistcutprice/components/assist-button/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/checkpoint-swiper/index.wxml'] = [$gwx21_XC_6, './pages/hotelplanning/market/assistcutprice/components/checkpoint-swiper/index.wxml'];else __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/checkpoint-swiper/index.wxml'] = $gwx21_XC_6( './pages/hotelplanning/market/assistcutprice/components/checkpoint-swiper/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/countdown/index.wxml'] = [$gwx21_XC_6, './pages/hotelplanning/market/assistcutprice/components/countdown/index.wxml'];else __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/countdown/index.wxml'] = $gwx21_XC_6( './pages/hotelplanning/market/assistcutprice/components/countdown/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/friends-poster/index.wxml'] = [$gwx21_XC_6, './pages/hotelplanning/market/assistcutprice/components/friends-poster/index.wxml'];else __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/friends-poster/index.wxml'] = $gwx21_XC_6( './pages/hotelplanning/market/assistcutprice/components/friends-poster/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/guest/index.wxml'] = [$gwx21_XC_6, './pages/hotelplanning/market/assistcutprice/components/guest/index.wxml'];else __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/guest/index.wxml'] = $gwx21_XC_6( './pages/hotelplanning/market/assistcutprice/components/guest/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/hotel-waterfall/index.wxml'] = [$gwx21_XC_6, './pages/hotelplanning/market/assistcutprice/components/hotel-waterfall/index.wxml'];else __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/hotel-waterfall/index.wxml'] = $gwx21_XC_6( './pages/hotelplanning/market/assistcutprice/components/hotel-waterfall/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/jump/index.wxml'] = [$gwx21_XC_6, './pages/hotelplanning/market/assistcutprice/components/jump/index.wxml'];else __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/jump/index.wxml'] = $gwx21_XC_6( './pages/hotelplanning/market/assistcutprice/components/jump/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/loading/index.wxml'] = [$gwx21_XC_6, './pages/hotelplanning/market/assistcutprice/components/loading/index.wxml'];else __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/loading/index.wxml'] = $gwx21_XC_6( './pages/hotelplanning/market/assistcutprice/components/loading/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/ranking/index.wxml'] = [$gwx21_XC_6, './pages/hotelplanning/market/assistcutprice/components/ranking/index.wxml'];else __wxAppCode__['pages/hotelplanning/market/assistcutprice/components/ranking/index.wxml'] = $gwx21_XC_6( './pages/hotelplanning/market/assistcutprice/components/ranking/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/market/assistcutprice/index.wxml'] = [$gwx21_XC_6, './pages/hotelplanning/market/assistcutprice/index.wxml'];else __wxAppCode__['pages/hotelplanning/market/assistcutprice/index.wxml'] = $gwx21_XC_6( './pages/hotelplanning/market/assistcutprice/index.wxml' );
	;__wxRoute = "pages/hotelplanning/market/assistcutprice/components/assist-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/market/assistcutprice/components/assist-button/index.js";define("pages/hotelplanning/market/assistcutprice/components/assist-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../cwx/cwx");require("../../../../common/market/subMessage.js");Component({properties:{isSponsor:{type:Boolean,value:""},assistStatus:{type:Number,value:0},helperCount:{type:Number,value:0},assistCashbackAmount:{type:Number,value:0},orderId:{type:Number,value:""},hotel:{type:Object,value:""},isTop:{type:Boolean,value:!1},assistBubbleText:{type:String,value:""},current:{type:Number,value:""},showSubMessage:{type:String,value:""}},data:{title:"",subTitle:""},observers:{"isSponsor, assistStatus, helperCount, assistCashbackAmount, isTop":function(){wx.j("CpP"),this.updateTitle()}},lifetimes:{ready:function(){this.updateTitle()}},methods:{updateTitle:function(){wx.j("LUC");var t=this.data,e=t.isSponsor,s=t.assistStatus,a=t.helperCount,i=t.assistCashbackAmount,o=t.isTop,r="",u="";if(e)if(1===s&&o)r="看看其他酒店",u="返现将在订单成交后3-5个工作日内存入【我的-我的钱包】";else if(1===s)r=a>0?"邀请好友助力":"立即领现金",this.shareWechatShow();else switch(r="看看其他酒店",s){case 2:u="抱歉，无法继续参与活动哦";break;case 3:u="很遗憾，未邀满足够好友，返现失败";break;case 4:u="返现将在订单成交后3-5个工作日内存入【我的-我的钱包】";break;case 5:u="".concat(i,"元返现已到账，可在【我的-我的钱包】中查看")}else 11===s?r="帮TA助力":12===s?(this.shareWechatShow(),r="召集好友 为TA助力"):r="看看周边热卖酒店";this.setData({title:r,subTitle:u})},onTap:function(e){var s;(wx.j("wkm"),this.data.isSponsor)?1!==this.data.assistStatus||1===this.data.assistStatus&&this.data.isTop?t.cwx.navigateTo({url:"/pages/hotelsearch/list/index?sourcefromtag=cutprice"}):this.triggerEvent("shareCutMessage"):(this.ClickPowerButtonClick(),12===this.data.assistStatus?this.logWithUbtTrace("203100",{orderid:this.data.orderId,id_check_show_hotel:(null===(s=this.data.hotelInfo)||void 0===s?void 0:s.hotelId)>0?"true":"false",host_guest:"false",is_h5_wechat:"wechat",page:"10650010043",type:"主按钮"}):this.triggerEvent("buttonTap",e))},logWithUbtTrace:function(e,s){(wx.j("wyo"),e)&&(t.cwx.sendUbtByPage.ubtTrace||this.ubtTrace)(e,s)},ClickPowerButtonClick:function(){wx.j("yp6"),this.logWithUbtTrace("203105",{operate_type:11===this.data.assistStatus?"1":12===this.data.assistStatus?"2":"3",page:"10650010043"})},shareWechatShow:function(){wx.j("504"),this.logWithUbtTrace("203101",{orderid:this.data.orderId,page:"10650010043"})}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/market/assistcutprice/components/assist-button/index.js'});require("pages/hotelplanning/market/assistcutprice/components/assist-button/index.js");;__wxRoute = "pages/hotelplanning/market/assistcutprice/components/checkpoint-swiper/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/market/assistcutprice/components/checkpoint-swiper/index.js";define("pages/hotelplanning/market/assistcutprice/components/checkpoint-swiper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{swiperCurrent:{type:Number,value:0},checkpointList:{type:Array,value:""},assistStatus:{type:Number,value:0}},data:{},lifetimes:{},methods:{handleSwiper:function(e){var t;wx.j("xjN"),"touch"==(null===(t=e.detail)||void 0===t?void 0:t.source)&&this.triggerEvent("handleswiper",e.detail)},onInvite:function(e){wx.j("6b8"),this.triggerEvent("oninvite",e)}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/market/assistcutprice/components/checkpoint-swiper/index.js'});require("pages/hotelplanning/market/assistcutprice/components/checkpoint-swiper/index.js");;__wxRoute = "pages/hotelplanning/market/assistcutprice/components/countdown/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/market/assistcutprice/components/countdown/index.js";define("pages/hotelplanning/market/assistcutprice/components/countdown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{countdown:{type:Number},assistStatus:{type:Number},color:{type:String,value:"#fff"}},data:{clock:""},ready:function(){var t=this;this.stopCountDown();var o=this.data,n=o.assistStatus,a=o.countdown;if(1===n&&a>0)this.date_format(a);else{if(2===n)return void this.setData({clock:"活动已终止"});if(a<=0||3===n||4===n||5===n)return void this.setData({clock:"活动已结束"})}a>0&&(this.timer=setInterval((function(){wx.j("mVS"),t.countingDown(),0===t.data.countdown&&(t.triggerEvent("updateCountDown",t.data.countdown),t.stopCountDown())}),1e3))},detached:function(){this.stopCountDown()},methods:{countingDown:function(){wx.j("xvB");var t=this.data.countdown-1;this.setData({countdown:t,clock:t>0?this.date_format(t):"活动已结束"}),0===t&&(this.triggerEvent("initpage"),this.stopCountDown())},date_format:function(t){wx.j("0S9");var o=this.simpleFormat(Math.floor(t/3600)),n=this.simpleFormat(Math.floor(t%3600/60)),a=this.simpleFormat(Math.floor(t%60));return"".concat(o,":").concat(n,":").concat(a," 后结束")},simpleFormat:function(t){return wx.j("Rxh"),t>=10?t:"0"+t},stopCountDown:function(){wx.j("Mqu"),clearInterval(this.timer)}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/market/assistcutprice/components/countdown/index.js'});require("pages/hotelplanning/market/assistcutprice/components/countdown/index.js");;__wxRoute = "pages/hotelplanning/market/assistcutprice/components/friends-poster/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/market/assistcutprice/components/friends-poster/index.js";define("pages/hotelplanning/market/assistcutprice/components/friends-poster/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../cwx/cwx");Component({properties:{showPoster:{type:Boolean,value:!1},imageUrl:{type:String,value:""},showBtn:{type:Boolean,value:!1}},data:{},lifetimes:{ready:function(){}},methods:{posterError:function(t){wx.j("SZW"),e.cwx.showToast({title:"图片加载失败，请重试",icon:"none",duration:3e3}),e.cwx.hideLoading(),this.toggleFriendsPoster()},posterLoad:function(t){wx.j("gXo"),this.setData({showBtn:!0}),e.cwx.hideLoading()},downLoadPoster:function(){wx.j("1BI");var e=this;this.downloadPic((function(t){wx.j("H5I"),e._tempFilePath=t,e.saveSharePic()}))},downloadPic:function(t){wx.j("XAC");var o=this,i=this.data.imageUrl;wx.downloadFile({url:i,success:function(i){if(wx.j("2M6"),200!==i.statusCode)return o.logWithUbtTrace("202453",{page:"10650010043",type:"1",saveresult:"0",failedsavereason:null==i?void 0:i.errMsg}),e.cwx.showToast({title:"图片下载失败， 请重试",icon:"none",duration:3e3}),void this.toggleFriendsPoster();t&&t(i.tempFilePath)},fail:function(t){wx.j("ytJ"),o.logWithUbtTrace("202453",{page:"10650010043",type:"1",saveresult:"0",failedsavereason:null==t?void 0:t.errMsg}),e.cwx.showToast({title:"图片下载失败， 请重试",icon:"none",duration:3e3}),this.toggleFriendsPoster()}})},saveSharePic:function(){var t=this;wx.j("Wvk");var o=this,i=this._tempFilePath;wx.saveImageToPhotosAlbum({filePath:i,success:function(){wx.j("v9a"),o.logWithUbtTrace("202453",{page:"10650010043",type:"1",saveresult:"1"}),e.cwx.showToast({title:"图片保存成功，请将图片分享到朋友圈",icon:"none",duration:3e3}),t.toggleFriendsPoster()},fail:function(i){if(wx.j("jZJ"),o.logWithUbtTrace("202453",{page:"10650010043",type:"1",saveresult:"0",failedsavereason:null==i?void 0:i.errMsg}),-1!==(null==i?void 0:i.errMsg.indexOf("auth")))return o.reopenAuth();-1===(null==i?void 0:i.errMsg.indexOf("system"))?(e.cwx.showToast({title:"图片保存失败，请重试",icon:"none",duration:3e3}),t.toggleFriendsPoster()):e.cwx.showToast({title:"您的相册权限未开启，请打开后重新尝试",icon:"none",duration:3e3})}})},reopenAuth:function(){wx.j("e6h");var t=this;wx.getSetting({success:function(o){wx.j("ykA");var i=o.authSetting["scope.writePhotosAlbum"];null==i?e.cwx.cwx_mkt.refreshSessionKey():i?(e.cwx.cwx_mkt.refreshSessionKey(),t.saveSharePic()):(t.logWithUbtTrace("202453",{page:"10650010043",type:"1",saveresult:"0",failedsavereason:null==o?void 0:o.errMsg}),e.cwx.showModal({title:"提示",content:"相册系统未授权，请重新授权并保存图片",success:function(e){wx.j("0Sm"),e.confirm&&t.openWXSetting()}}))}})},logWithUbtTrace:function(t,o){(wx.j("aLV"),t)&&(e.cwx.sendUbtByPage.ubtTrace||this.ubtTrace)(t,o)},picError:function(e){var t;wx.j("nMQ"),this.logWithUbtTrace("202453",{page:"10650010043",type:"0",saveresult:"0",failedsavereason:null==e||null===(t=e.detail)||void 0===t?void 0:t.errMsg})},openWXSetting:function(){wx.j("PDQ");var t=this;wx.openSetting({success:function(o){wx.j("nYk"),o.authSetting&&o.authSetting["scope.writePhotosAlbum"]&&(e.cwx.cwx_mkt.refreshSessionKey(),t.saveSharePic())}})},toggleFriendsPoster:function(){wx.j("rCN"),this.triggerEvent("hidePoster")},noop:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/market/assistcutprice/components/friends-poster/index.js'});require("pages/hotelplanning/market/assistcutprice/components/friends-poster/index.js");;__wxRoute = "pages/hotelplanning/market/assistcutprice/components/guest/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/market/assistcutprice/components/guest/index.js";define("pages/hotelplanning/market/assistcutprice/components/guest/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../../../@babel/runtime/helpers/Arrayincludes");var e,i=require("../../../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),o=t(require("../../../../common/utils/date.js")),n=t(require("../../indexrest.js")),r=require("../../../../../../cwx/cwx.js"),c=require("../../../../common/trace/cutpricetrace"),u=require("../../../../common/utils/storage.js"),l=require("../../../../common/utils/util.js"),d=require("../../../../common/hotellist/hotellist.js"),h=require("../../../../common/city/index.js"),p=require("../../../../common/hpage/huser");Component({properties:{homeInfo:{type:Object,value:{},observer:"observerHomeInfo"},orderId:{type:Number,value:0},jumpLink:{type:Array},showHotel:{type:Number},showHotellistSwitch:{type:Boolean},current:{type:Number},showPointSwitch:{type:Boolean}},data:{userInfo:{},creater:null,loadingState:"",clearWaterfallHotelList:!1,bigButtonStatus:0,bigButtonSubtitle:"",nickSubtitle:"",sponsorInfo:null,cutCoupons:[],cutUserRightsInterests:[],hotelInfo:{},recommendHotelList:[],location:{cityId:2,cityName:"上海",type:"domestic"},pageStatus:{hotelListLoadProcessing:!1,onCutPriceProcessing:!1,idGroups:[],hasReloadPage:!1},userRewards:[],model:{hotelListRequest:{cityId:2,districtId:0,checkinDate:o.default.today(),checkoutDate:o.default.tomorrow(),pageIndex:1,pageSize:10,filterInfo:{lowestPrice:0,highestPrice:0,starItemList:[],filterItemList:[],orderItem:"sort-0|1"},channel:1,preHotelIds:""},pageHotelCount:0},showResultMask:!1,assistResult:{coupons:[],message:"",result:!1,userRightsInterests:[]},friendRecommendHotelId:0,__isNoSence:!1,fetchNewHotelList:!0,hasAssist:!1,showAssistPopupV1:!1},lifetimes:{},pageLifetimes:{show:function(){}},methods:{observerHomeInfo:function(t,e,i){wx.j("AY1"),r._.isEmpty(t)||this.showPage(t)},onRefreshRecommendHotel:function(t){wx.j("5LH"),this.loadHotels(!0)},onTapAssist:function(){var t=this;wx.j("T7g"),11===this.data.bigButtonStatus?p.checkLoginStatus(!0).then((function(e){wx.j("yW4"),e?p.getUesrInfo().then((function(e){wx.j("4WS"),t.setData({userInfo:e}),t.triggerEvent("onTapGuestAssist")})).catch((function(e){wx.j("0AP"),t.setData({userInfo:{}})})):p.smartLogin({callback:function(e){wx.j("FlT"),e&&t.triggerEvent("InitFatherPage")}})})).catch((function(t){})):this.openMiniHotelList()},showMessage:function(t){wx.j("Qpn"),this.triggerEvent("showMessage",{message:t})},onSubmitResultMask:function(t){wx.j("v9d");var e=t.currentTarget.dataset||{},i=e.url,a=void 0===i?"":i,s=e.result,o=void 0!==s&&s,n=e.coupons,c=void 0===n?[]:n,u=e.userRightsInterests,l=void 0===u?[]:u,d=this.data.homeInfo,h=d.assistCashbackAmount===d.totalAmount||this.data.currentCheckpoint!=this.data.current,p="";p=r._.isEmpty(c)&&r._.isEmpty(l)?"看看热卖酒店":"立即使用",this.logWithUbtTrace("197555",{orderid:this.data.orderId,type:this.data.assistResult.result?"助力奖励":"助力失败",operate:this.data.assistResult.result?p:h?"我知道了":"召集好友 为TA助力"}),o&&r._.isEmpty(c)&&r._.isEmpty(l)?this.openMiniHotelList():o&&a?this.openWebview(a):o?r.cwx.navigateTo({url:"/pages/hotelsearch/search/index?sourcefromtag=cutprice"}):h&&this.setData({showResultMask:!1})},onGotoCouponsRights:function(t){wx.j("RGH");var e=(t.currentTarget.dataset||{}).url;e?this.openWebview(e):r.cwx.navigateTo({url:"/pages/hotelsearch/search/index?sourcefromtag=cutprice"})},onCloseResultMask:function(){wx.j("PHj"),this.logWithUbtTrace("197555",{orderid:this.data.orderId,type:this.data.assistResult.result?"助力奖励":"助力失败",operate:"关闭"}),this.setData({showResultMask:!1})},handleSelectCity:function(t){var e,i;wx.j("o4b");var a=this,s=t.target.dataset&&t.target.dataset.type||"domestic",o=u.getStorage("P_CUTPRICE_CITY_HISTORY_INLAND")||[],n=u.getStorage("P_CUTPRICE_CITY_HISTORY_OVERSEA")||[],l=function(t){wx.j("Yqc"),t&&t.inlandCities&&(t.inlandCities.historyCities=o),t&&t.interCities&&(t.interCities.historyCities=n),t&&(t.type=s)};c.citySelectClick(a),r.cwx.component.city({selectedCityName:(null===(e=a.data)||void 0===e||null===(i=e.location)||void 0===i?void 0:i.cityName)||"",loadData:function(t){wx.j("zjn");var e=u.getStorage("hotelCutPriceCities");e?(l(e),t(e)):h.doRequest((function(e){wx.j("FyV"),u.setStorage("hotelCutPriceCities",e,720),l(e),t(e)}))},handleSearch:function(t,e,i){wx.j("t78"),h.doSearch(t,e,(function(t){wx.j("vLK"),i&&i(t)}))},handleCurrentPosition:function(t,e){wx.j("HWd"),a.getGeoLocation((function(t){wx.j("ZDi"),e({cityName:t.cityName+" ",address:t.address||"",title:t.address||"",poiName:t.poiName,cityId:t.cityId,did:0,type:t.type,biz:t.biz,lat:t.lat,lng:t.lng,isGeo:!0})}),(function(){wx.j("ra9"),e(null)}))},handleClearHistory:function(){wx.j("d4p"),u.removeStorage("hotelCutPriceCities"),u.removeStorage("P_CUTPRICE_CITY_HISTORY_INLAND"),u.removeStorage("P_CUTPRICE_CITY_HISTORY_OVERSEA")}},(function(t){if(wx.j("zNI"),a.data.model.hotelListRequest.preHotelIds="",t.cityId!=a.data.location.cityId){var e={location:{cityId:t.cityId,cityName:t.cityName,type:2==t.type?"oversea":"domestic"}};a.data.model.hotelListRequest.cityId=t.cityId;var i=a.data,s=i.hotelInfo;if(i.showBusinessHotel&&s&&s.cityId===t.cityId){var r=[].concat(""+s.hotelId);a.data.model.hotelListRequest.topHotelIds=r,a.update({queryByHotel:!0})}a.update(e),a.loadHotels(!0),setTimeout((function(){wx.j("xVo"),t&&2===t.type?((n=n.filter((function(e){return e.cityId!==t.cityId}))).unshift(t),u.setStorage("P_CUTPRICE_CITY_HISTORY_OVERSEA",n)):((o=o.filter((function(e){return e.cityId!==t.cityId}))).unshift(t),u.setStorage("P_CUTPRICE_CITY_HISTORY_INLAND",o))}),100)}}))},getGeoLocation:function(t,e){wx.j("SVX");var i=function(t){wx.j("Was");var e={1:"北京",2:"上海",3:"天津",4:"重庆"},i=t[0];return r._.each(t,(function(t){if(wx.j("yTE"),e[t.CityID])return i=t,!1})),i},a=function(a){if(wx.j("tsU"),l=a,wx.j("TdB"),!l.error&&l.data.CityEntities&&l.data.CityEntities.length>0&&i(l.data.CityEntities)){var s=a.data,o=s.CityLongitude,n=s.CityLatitude,r=s.CityEntities&&s.CityEntities.length>0?i(s.CityEntities):null,c="中国"!==s.CountryName?"oversea":"domestic";if(!r)return void e(s);var u=(null==r?void 0:r.CityName)||"";-1!==u.indexOf("市")&&(u=u.replace("市","").trim()),t({cityId:r.CityID,cityName:u,did:0,type:c,lng:o,lat:n})}else e();var l},s=r.cwx.locate.getCachedCtripCity();null!=s?a(s):r.cwx.locate.startGetCtripCity((function(t){wx.j("RdZ"),a(t)}),"hotel-unionvip")},showPage:(e=s(a().mark((function t(e){var i,s,o,n,c,u,d,h,g=this;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("ABu"),!r._.isEmpty(e)){t.next=3;break}return t.abrupt("return");case 3:s=l.getAttr(e,"assistStatus"),o=l.getAttr(e,"assistCashbackAmount")||0,n=l.getAttr(e,"hotel.id"),c=0===e.isAssisted?11:12,u={0:"帮好友助力，你也可以领好礼",1:"你已经帮TA助力过",2:"抱歉，暂不满足助力条件"}[e.isAssisted]||"",d="我在携程订了酒店，快来助力帮我领现金吧！",h=e.assistCashbackAmount===e.totalAmount,1!=s?(c=13,0===e.isAssisted?u="活动结束，无法助力啦":e.assistCashbackAmount===e.totalAmount&&(u="好友已通关，无法助力啦"),d=4===s||5===s?"我在携程订了酒店，领到"+o+"元现金！":"订酒店用携程，你也来看看吧！"):h&&(c=13,u="好友已通关，无法助力啦"),p.checkLoginStatus(!0).then((function(t){wx.j("C4p"),t&&1===s&&0===e.isAssisted&&!h?(g.setData({__isNoSence:!0}),setTimeout((function(){wx.j("kjE"),g.onTapAssist()}),100)):g.setData({__isNoSence:!1})})).catch((function(t){})),1===e.isAssisted&&(this.setData({hasAssist:!0}),this.setPopupDisplay(e.cutCoupons,e.userRightsInterests,e.newGuest)),null!=e&&null!==(i=e.creator)&&void 0!==i&&i.avatar&&(e.creator.avatar=l.convertCrop(e.creator.avatar,"C",100,100,0,70)),this.setData({friendRecommendHotelId:e.signed&&1===this.data.showHotel?null==e?void 0:e.hotel.id:0,showBusinessHotel:e.signed,cutCoupons:e.cutCoupons,cutUserRightsInterests:this.getFormate_rights(e.userRightsInterests,e.newGuest),creater:e.creator,bigButtonStatus:c,bigButtonSubtitle:u,nickSubtitle:d}),this.initHotel(n),this.initRecommendHotels(e);case 17:case"end":return t.stop()}}),t,this)}))),function(t){return e.apply(this,arguments)}),initRecommendHotels:function(t){var e=this;wx.j("AzZ");var i=t,a=function(){wx.j("Jm8");e.update({location:{cityId:2,cityName:"上海",type:"domestic"}}),e.loadHotels(!0)};this.getGeoLocation((function(t){if(wx.j("ZD0"),t&&t.cityId){e.data.model.hotelListRequest.cityId=t.cityId;var s,o={location:{cityId:t.cityId,cityName:t.cityName,type:t.type}};if(e.update(o),e.data.showBusinessHotel&&i)if((null===(s=i.hotel)||void 0===s?void 0:s.cityId)===t.cityId){var n=[].concat(""+i.hotel.id);e.data.model.hotelListRequest.topHotelIds=n,e.update({queryByHotel:!0})}e.loadHotels(!0)}else a()}),(function(t){wx.j("sLR"),a()}))},initHotel:function(t){var e=this;wx.j("X7I"),l.getAttr(this.data,"hotelInfo.hotelId")!==t&&n.default.getHotelDetail(t).then((function(i){wx.j("hnC"),i&&i.name&&i.cityId?(i.hotelId=t,e.setData({hotelInfo:i})):e.setData({hotelInfo:{}})})).catch((function(t){wx.j("MSW"),e.setData({hotelInfo:{}})}))},loadHotels:function(t){wx.j("MYt"),("LOADING"!==this.data.loadingState&&"END"!==this.data.loadingState||t)&&this.doHotelListLoad(t)},loadMorelHotels:function(){wx.j("AVz"),this.loadHotels(!1)},loadCutPrice:function(t){var e=this,i=t.from,o=void 0===i?"":i,r=t.appFrom,c=void 0===r?"":r,u=t.openId,d=void 0===u?0:u,h=t.currentCheckpoint,g=void 0===h?0:h;wx.j("NIn"),this.setData({currrentCheckpoint:g});if(1!=l.getAttr(this.data,"homeInfo.assistStatus"))return this.showMessage("助力失败，请稍后再试试。"),void this.triggerEvent("getAssistStatus",!1);p.smartLogin({callback:function(t){if(wx.j("mGW"),t){var i=e.data.userInfo||{},r=i.avatarUrl,u=i.nickName;l=r,h=u,wx.j("KPp"),wx.showLoading({title:"加载中..."}),n.default.assistCutPrice({orderId:e.data.orderId,user:{avatar:l,nick:h,mktOpenId:d},from:o,appFrom:c,currentCheckpoint:g}).then(function(){var t=s(a().mark((function t(i){var s,o,n,r,c,u,l;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("Ur0"),o=e.data.homeInfo,n=o.assistCashbackAmount,r=o.totalAmount,c=o.newGuest,"Failure"!==(null==i||null===(s=i.ResponseStatus)||void 0===s?void 0:s.Ack)){t.next=4;break}throw"assistCutPrice请求失败";case 4:wx.hideLoading(),u={},i.result&&(e.setData({hasAssist:!0}),u=e.setPopupDisplay(i.coupons,i.userRightsInterests,c)),(l=i.result&&u.itemCount>0&&c)?e.logWithUbtTrace("197554",{orderid:e.data.orderId,type:"新帮砍奖励",operate:"用助力优惠订酒店"}):e.logWithUbtTrace("197554",{orderid:e.data.orderId,type:i.result?"助力奖励":"助力失败",operate:i.result?"立即使用；关闭":n===r||g!=e.data.current?"我知道了；关闭":"召集好友 为TA助力；关闭"}),e.setData({showAssistPopupV1:l,assistResult:i,cutCoupons:i.coupons||[],cutUserRightsInterests:e.getFormate_rights(i.userRightsInterests,c)||[],showResultMask:!0,bigButtonStatus:n===r||g!=e.data.current?13:12,bigButtonSubtitle:i.result?"你已经帮TA助力过":n===r?"好友已通关，无法助力啦":"抱歉，暂不满足助力条件"}),e.triggerEvent("getAssistStatus",i.result);case 11:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}()).catch((function(t){wx.j("MCr"),wx.hideLoading(),e.showMessage("哎呀，服务出错啦，请重新点击进入~"),e.triggerEvent("getAssistStatus",!1)}))}var l,h}})},doHotelListLoad:function(t){wx.j("8eR");var e=this,i={loadingState:"LOADING",clearWaterfallHotelList:!1};this.data.userRewards&&0 in this.data.userRewards&&(this.data.model.hotelListRequest.filterInfo.filterItemList=["kanjia-666|||砍价促销|@hoteldiscount"]),t&&(i.clearWaterfallHotelList=!0,i.recommendHotelList=[],this.data.model.pageHotelCount=0,this.data.model.hotelListRequest.pageIndex=1),this.setDataAsync(i);var a=l.clone(this.data.model.hotelListRequest);d.doRequest(e,a,(function(t){if(wx.j("BYm"),t.hotelInfoList&&t.hotelInfoList.length){var i=e.data.model.pageHotelCount;i<t.hotelCount?(e.data.model.hotelListRequest.pageIndex++,e.data.model.pageHotelCount=i+t.hotelInfoList.length,e.data.model.hotelListRequest.preHotelIds=e.data.model.hotelListRequest.preHotelIds.split(",").filter((function(t){return t})).concat(t.hotelInfoList.map((function(t){return t.hotelId}))).join(","),e.setData({clearWaterfallHotelList:!1,recommendHotelList:t.hotelInfoList,loadingState:"SUCCESS"})):e.setData({loadingState:"END",clearWaterfallHotelList:!1})}else e.setData({loadingState:"END",clearWaterfallHotelList:!1});e.data.model.hotelListRequest.topHotelIds=[]}),(function(t){wx.j("Cic"),e.setDataAsync({loadingState:"FAILURE",clearWaterfallHotelList:!1})}))},setDataAsync:function(t,e){wx.j("Reg");var i=this;this.__delayData||(this.__dataTimer=1,this.__delayData=[{}]),this.data=r._.assignIn(this.data,t),this.__delayData.push(t),clearTimeout(this.__dataTimer),this.__dataTimer=setTimeout((function(){wx.j("vRQ"),i.setData(r._.assignIn.apply(r._,i.__delayData),e),i.__delayData=null}),0)},update:function(t){wx.j("NgS"),this.setData(i({},t))},waterHotelTap:function(t){wx.j("Nqv"),t&&t.detail&&this.hoteltap(t.detail)},hoteltap:function(t){wx.j("eYz");var e=this.data.model.hotelListRequest,i=t.currentTarget.dataset;this.logWithUbtTrace("108911",{masterhotelid:i.id,orderid:this.data.orderid});var a="/pages/hotel/detail/index?id=".concat(i.id,"&inday=").concat(e.checkinDate,"&outday=").concat(e.checkoutDate);void 0!==i.decimal&&(a+="&price_decimal=".concat(i.decimal?"1":"0")),r.cwx.navigateTo({url:a})},openMiniHotelList:function(){wx.j("F7y");var t=this.data.model.hotelListRequest,e=this.data.location.cityId,i="/pages/hotelsearch/list/index?cityid=".concat(e,"&inday=").concat(t.checkinDate,"&outday=").concat(t.checkoutDate,"&sourcefromtag=cutprice");r.cwx.navigateTo({url:i})},openWebview:function(t){wx.j("iXn"),r.cwx.navigateTo({url:"/pages/hotel/components/webview/webview?data="+JSON.stringify({url:encodeURIComponent(t)})})},logWithUbtTrace:function(t,e){(wx.j("CpE"),t)&&(r.cwx.sendUbtByPage.ubtTrace||this.ubtTrace)(t,e)},getFormate_rights:function(t,e){wx.j("u4K");var i=[];return l.isArray(t)&&(i=t.map((function(t){switch(wx.j("ifQ"),t.effectDate&&(t.fm_effectDate=o.default.formatTime("yyyy.MM.dd",+t.effectDate)),t.deductionType){case 2:t.img="https://pages.c-ctrip.com/hotels/wechat/market/assistcutprice/mianfeizaocan.png";break;case 3:t.img="https://pages.c-ctrip.com/hotels/wechat/market/assistcutprice/fangxingshengji.png";break;case 4:t.img="https://pages.c-ctrip.com/hotels/wechat/market/assistcutprice/yanchituifang.png";break;case 5:t.img="https://pages.c-ctrip.com/hotels/wechat/market/assistcutprice/mianfeiquxiao.png"}return t})),e||(i=i.filter((function(t){return 1===t.deductionType})))),i},setPopupDisplay:function(t,e,i){wx.j("0AV");var a={showCoupon:!1,show85Right:!1,showRights:!1,sizeClass:"",itemCount:0};return null!=t&&t.length&&(a.showCoupon=!0,a.itemCount++),null!=e&&e.length&&e.some((function(t){return 1===t.deductionType}))&&(a.show85Right=!0,a.itemCount++),i&&null!=e&&e.length&&e.some((function(t){return[2,3,4,5].includes(t.deductionType)}))&&(a.showRights=!0,a.itemCount++),a.sizeClass={1:"reward-size-xlarge",2:"reward-size-large",3:"reward-size-normal"}[a.itemCount],this.setData({assistPopupDisplay:a}),a},goHotelSearch:function(t){var e;wx.j("oKC");var i=((null===(e=t.currentTarget)||void 0===e?void 0:e.dataset)||{}).type;"1"===i&&this.logWithUbtTrace("203105",{page:"10650010043",operate_type:4}),"2"===i&&this.logWithUbtTrace("197555",{orderid:this.data.orderId,type:"新帮砍奖励",operate:"用助力优惠订酒店"}),r.cwx.navigateTo({url:"/pages/hotelsearch/search/index?sourcefromtag=cutprice"})},goHotelList:function(){wx.j("b1I"),r.cwx.navigateTo({url:"/pages/hotelsearch/list/index?sourcefromtag=cutprice"})}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/market/assistcutprice/components/guest/index.js'});require("pages/hotelplanning/market/assistcutprice/components/guest/index.js");;__wxRoute = "pages/hotelplanning/market/assistcutprice/components/hotel-waterfall/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/market/assistcutprice/components/hotel-waterfall/index.js";define("pages/hotelplanning/market/assistcutprice/components/hotel-waterfall/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../../../cwx/cwx.js"),i=(t(require("../../../../../../cwx/ext/util.js")),require("../../../../common/utils/util.js"));Component({properties:{hotelList:{type:Array,value:[],observer:"oberverHotelList"},clearHotelList:{type:Boolean,value:!1,observer:"oberverClearHotel"},friendRecommendHotelId:{type:Number,value:0}},data:{leftList:[],rightList:[]},methods:{oberverHotelList:function(t,i,a){wx.j("yqL"),e._.isArray(t)&&this.onHotelLoadedSuccess(t)},oberverClearHotel:function(t){wx.j("Xqz"),e._.isBoolean(t)&&!0===t&&this.setData({leftList:[],rightList:[]})},onHotelLoadedSuccess:function(t){var e=this;wx.j("83f");var a=this,r={};a.queryHotelListLRHeights((function(n){wx.j("h4b");for(var o=(null==n?void 0:n.length)>0&&n[0]&&n[0].length>0?n[0].map((function(t){return t.height})).reduce((function(t,e){return t+e})):0,s=(null==n?void 0:n.length)>1&&n[1]&&n[1].length>0?n[1].map((function(t){return t.height})).reduce((function(t,e){return t+e})):0,l=o-s>0,u=Math.floor(Math.abs(o-s)/300),c=[],f=[],h=0;h<t.length;h++){var d,g=u>0&&h+2*u>=t.length-1;g&&l&&h%2==0?f.push(t[h])&&u--:g&&!l&&h%2!=0?c.push(t[h])&&u--:h%2==0?c.push(t[h]):f.push(t[h]),null!==(d=t[h])&&void 0!==d&&d.logoPic&&(t[h].logoPic=i.convertCrop(t[h].logoPic,"C",400,600,5,70))}r.leftList=e.data.leftList.concat(c),r.rightList=e.data.rightList.concat(f),r.leftList.forEach((function(t){return a.mapPromotionTags(t)})),r.rightList.forEach((function(t){return a.mapPromotionTags(t)})),e.setDataAsync({leftList:r.leftList,rightList:r.rightList},(function(){}))}))},queryHotelListLRHeights:function(t){wx.j("MB3");var e=wx.createSelectorQuery().in(this);e.selectAll(".wrap-left > .item").boundingClientRect(),e.selectAll(".wrap-right > .item").boundingClientRect(),e.exec((function(e){wx.j("0WF"),t(e)}))},setDataAsync:function(t,i){wx.j("ruh");var a=this;this.__delayData||(this.__dataTimer=1,this.__delayData=[{}]),this.data=e._.assignIn(this.data,t),this.__delayData.push(t),clearTimeout(this.__dataTimer),this.__dataTimer=setTimeout((function(){wx.j("2Mn"),a.setData(e._.assignIn.apply(e._,a.__delayData),i),a.__delayData=null}),0)},mapPromotionTags:function(t){wx.j("CfV"),t.prepayTags=[],t.featureTags=[],t.cutPriceTag="",t.promotionTags&&t.promotionTags.length>0&&t.promotionTags.forEach((function(e){wx.j("CXT");var i=e.id,a=e.name;(i.indexOf("prepay")>-1||i.indexOf("veildifprice")>-1||i.indexOf("normal")>-1||i.indexOf("PrimeVip")>-1||i.indexOf("Gift")>-1||i.indexOf("fgcoupon")>-1||i.indexOf("memberpoints")>-1||i.indexOf("feature")>-1||i.indexOf("quick")>-1||i.indexOf("invoice")>-1)&&a&&(i.indexOf("PrimeVip")>-1&&(e.style=2),i.indexOf("feature")>-1&&(e.style=3),t.prepayTags.push(e)),/^(kanjia)/.test(i)&&a&&(t.cutPriceTag=a)})),t.lastBookingTimeRemark&&""!=t.lastBookingTimeRemark&&(t.timeRemark=t.lastBookingTimeRemark)},hoteltap:function(t){wx.j("WyL");t.currentTarget.dataset;this.triggerEvent("onTap",t)}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/market/assistcutprice/components/hotel-waterfall/index.js'});require("pages/hotelplanning/market/assistcutprice/components/hotel-waterfall/index.js");;__wxRoute = "pages/hotelplanning/market/assistcutprice/components/jump/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/market/assistcutprice/components/jump/index.js";define("pages/hotelplanning/market/assistcutprice/components/jump/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../cwx/cwx").default;Component({properties:{jumpLink:{type:Array},isSponsor:Boolean},data:{},methods:{handleJump:function(e){wx.j("b2n");var a=e.currentTarget.dataset,n=a.wxjumpurl,o=a.h5jumpurl;a.text;this.logWithUbtTrace("212545",{page:"10650010043",content:"社群",host_guest:this.data.isSponsor?"1":"2"}),n?t.navigateTo({url:n}):o&&t.navigateTo({url:"/pages/hotel/components/webview/webview?data="+JSON.stringify({url:encodeURIComponent(o)})})},logWithUbtTrace:function(e,a){(wx.j("p6E"),e)&&(t.sendUbtByPage.ubtTrace||this.ubtTrace)(e,a)}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/market/assistcutprice/components/jump/index.js'});require("pages/hotelplanning/market/assistcutprice/components/jump/index.js");;__wxRoute = "pages/hotelplanning/market/assistcutprice/components/loading/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/market/assistcutprice/components/loading/index.js";define("pages/hotelplanning/market/assistcutprice/components/loading/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../common/utils/util.js");Component({properties:{type:String},data:{loadingState:"SUCCESS"},methods:{handleRefreshList:function(t){wx.j("ROZ"),this.triggerEvent("refreshList",t)}},observers:{type:function(e){wx.j("Mow"),t.isEmpty(e)?this.setData({loadingState:"SUCCESS"}):this.setData({loadingState:e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/market/assistcutprice/components/loading/index.js'});require("pages/hotelplanning/market/assistcutprice/components/loading/index.js");;__wxRoute = "pages/hotelplanning/market/assistcutprice/components/ranking/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/market/assistcutprice/components/ranking/index.js";define("pages/hotelplanning/market/assistcutprice/components/ranking/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{user:Array},data:{autoplay:!0,circular:!0,vertical:!0,duration:500,interval:2500,nextMargin:"-10rpx"},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/market/assistcutprice/components/ranking/index.js'});require("pages/hotelplanning/market/assistcutprice/components/ranking/index.js");;__wxRoute = "pages/hotelplanning/market/assistcutprice/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/market/assistcutprice/index.js";define("pages/hotelplanning/market/assistcutprice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/objectSpread2"),s=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),r=require("../../../../@babel/runtime/helpers/slicedToArray"),o=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../../@babel/runtime/helpers/asyncToGenerator");require("../../../../@babel/runtime/helpers/Arrayincludes");var a,n,u,c,h,d,p,l,w,f=require("../../../../cwx/cwx.js"),g=e(require("../../common/hpage/hpage")),m=e(require("./indexrest.js")),v=e(require("../../common/hpage/hpromise")),x=require("./util"),k=e(require("../../common/commonrest")),b=(e(require("../../common/utils/date.js")),require("../../common/utils/util")),I=require("../../common/utils/deferred"),_=require("../../common/utils/storage.js"),S=require("../../common/hpage/huser"),j=require("../../common/trace/cutpricetrace"),y=require("../../common/market/subMessage.js");(0,g.default)({data:{orderId:0,homeInfo:{},jumpLink:[],user:[],swiperCurrent:0,checkpointData:{},showHotel:!1,showLayer:!1,rule:"",assistPopup:Object.assign({},{isAssistPopupShow:!1,title:"",desc:"",btnTxt:"",totalCashBackAmount:0,assistingUserList:[],status:0,needReload:!1,showHeaderImg:!1}),poster:{showPoster:!1,image:""},showPageLoading:!0,showErrorPage:!1,errorModal:{show:!1,msg:"",btn:"我知道了"},modifyOrderInfo:{},showModifyAlert:!1,weworkInfo:{isWeworkPopupShow:!1,assistUser:[],totalCashBackAmount:0,needUserCount:0},freeInfo:{isFreePopupShow:!1,assistedUserAvatar:[],orderFreeAmount:0,needUserCount:0},isShowFreeTask:!1,freeTaskUser:0,showPointSwitch:!1,canShowWebp:!1},pageId:"10650010043",checkPerformance:!0,pageStatus:{idGroups:[],cutRes:null,host:"fat"===f.__global.env?"https://m.ctrip.fat369.qa.nt.ctripcorp.com":"https://m.ctrip.com"},onLoad:function(e){e.orderId=this.getLastestOrderId(e.orderId||e.orderid),this.option=e,this.initPage()},onShow:function(){f.cwx.Observer.addObserverForKey("onUserCaptureScreen",this.logTrace);var e=this.data,t=e.weworkInfo,s=e.isShowFreeTask;(1===t.status||s)&&this.loadPage()},onUnload:function(){f.cwx.Observer.removeObserverForKey("onUserCaptureScreen",this.logTrace),this._observer&&this._observer.disconnect()},onHide:function(){f.cwx.Observer.removeObserverForKey("onUserCaptureScreen",this.logTrace)},logTrace:function(){var e=this;wx.j("kqj");var t=getCurrentPages(),s=t[t.length-1].route,r=this;s&&s.includes("hotelplanning/market/assistcutprice")&&S.checkLoginStatus(!0).then((function(t){wx.j("TDB");var s=0,o=r.data.homeInfo;if(o){var i=o.assistStatus,a=o.isMine,n=o.assistCashbackAmount,u=o.totalAmount;if(t){if(a)switch(i){case 2:s=4;break;case 3:s=3;break;case 4:case 5:s=2;break;case 1:s=n>=u?2:1}else s=null===e.pageStatus.cutRes?7:e.pageStatus.cutRes?5:6;j.shotLog(r,{progress:s})}else j.shotLog(r,{progress:7})}}))},onGetAssistStatus:function(e){wx.j("zCH"),e&&(this.pageStatus.cutRes=e.detail,!e.detail&&b.logException(this,1,"assistCutPrice",this.pageId))},initPage:(w=i(o().mark((function e(){return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.j("A8P"),this.loadPage();case 2:case"end":return e.stop()}}),e,this)}))),function(){return w.apply(this,arguments)}),loadPage:(l=i(o().mark((function e(t){var s,r,i=this;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("mdX"),e.next=3,m.default.getHomeInfo(this.option);case 3:if(s=e.sent,(0,x.isResSuccess)(s)){e.next=8;break}return this.setData({showErrorPage:!0}),b.logException(this,1,"cuthomeinfo",this.pageId),e.abrupt("return");case 8:setTimeout((function(){wx.j("R7F"),i.setData({showPageLoading:!1})}),300),f.cwx.showLoading(),wx.stopPullDownRefresh(),s&&s.result?(s.modifiedOrderInfo?(r=s.modifiedOrderInfo.newOrderId,this.setLastestOrderId(this.option.orderId,r),this.option.orderId=r,s.isMine&&1===s.assistStatus&&this.setData({modifyOrderInfo:s.modifiedOrderInfo,showModifyAlert:!0})):s.shareCutInfo&&this.setData({shareCutInfo:s.shareCutInfo}),this.showPage(s,t)):(s.isMine=!0,this.setData({homeInfo:s}),this.showVerification(0));case 12:case"end":return e.stop()}}),e,this)}))),function(e){return l.apply(this,arguments)}),initTrace:function(){var e,t,s=this;wx.j("dzp");var r=null===(e=this.data.homeInfo)||void 0===e||null===(t=e.hotel)||void 0===t?void 0:t.id,o=this.data.showHotel,i=this.data&&this.data.showBusinessHotel;1===o&&(j.showhotel(this,{hotelId:r}),i&&m.default.userBrowseRecord(r).then((function(e){wx.j("DnN"),e&&e.result&&j.showSharePic(s,{hotelId:r})}))),this.data.homeInfo.isMine&&1===this.data.homeInfo.assistStatus&&!this.data.isAssistTop&&j.shareFriendCircleShow(this,{orderid:this.data.orderId}),j.initPage(this,{objectType:this.data.homeInfo.isMine?1:2,orderId:this.data.orderId,pageId:this.pageId})},showPage:(p=i(o().mark((function e(t,s){var i,a,n,u,c,h,d,p,l,w,g,k,I,_,y,P,C,A,D,T,L,M,U,F,O,q,H,W,R,B,V,G,E,z,N=this;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("AjY"),e.next=3,v.default.all([m.default.getAssistList(this.option),this.getUniversalSwitches(["assist_cut_price_rule_text","cut_price_receive_wx_switch","cut_price_receive_wx_white_list","cut_price_receive_wx_message","cut_price_show_hotellist_switch","cut_price_wx_sub_message","wechat_cut_price_max_reward","cut_price_points_reward_switch"])]);case 3:if(a=e.sent,n=r(a,2),u=n[0],c=n[1],h=void 0===c?{result:{}}:c,(0,x.isResSuccess)(u)){e.next=12;break}return this.setData({showErrorPage:!0}),b.logException(this,1,"assistingCutPriceList",this.pageId),e.abrupt("return");case 12:if(d=t.isMine,p=t.countdown,t.assistStatus,l=t.abTest,w=void 0===l?"":l,g=t.prizeStatus,k=t.helperCount,"b"===w&&k>0&&d&&(this.setData({isShowFreeTask:!0,freeTaskUser:Math.min(k,5)}),I={orderid:this.data.orderId,buttonText:0===g?"去完成":1===g?"去抽奖":2===g?"去查看":"已结束"},j.showFreeTask(this,I)),_={},y={},P="true"==h.result.cut_price_receive_wx_switch,C=h.result.cut_price_receive_wx_white_list||"",A=t.hotel.id&&""!=t.hotel.id&&C.split(",").includes(t.hotel.id+""),D="1"==h.result.cut_price_show_hotellist_switch,T=h.result.cut_price_receive_wx_message||"",L=T.split(","),M=(0,x.processJumpLink)(null!==(i=h.assistIcons)&&void 0!==i&&i.length?h.assistIcons:[]),U=M.sponsorJumpLink,F=M.guestJumpLink,O="1"==h.result.wechat_cut_price_max_reward,y=(0,x.processCheckpointData)(u,t,O),!d){e.next=45;break}return s||(_=(0,x.processAssistPopup)(y,t),this.setData({assistPopup:_})),this.computeBubbleText(y,t),e.next=30,this.processWeworkPopup(y);case 30:if(H=e.sent,W=t.assistStatus,R=t.assistCashbackAmount,B=t.totalAmount,G=(V=y).currentStatus,E=V.current,z=!1,!(1===G&&1===W&&R<B)){e.next=40;break}return e.next=37,this.openNextCheckpoint(this.option.orderId,y,t);case 37:z=e.sent,e.next=41;break;case 40:t.nonRisk&&0===G&&E>1&&(z=this.showCheckpointSuccess(E,R,this.option.orderId));case 41:null!==(q=_)&&void 0!==q&&q.isAssistPopupShow&&j.popup(this,{orderid:this.data.orderId,keyid:"197554",type:1===W?"闯关成功":2===W?"风控":3===W?"闯关失败":"闯关结束",operate:1===W&&R!==B&&1!==G?"继续邀请，获更多返现；关闭":1===W&&R!==B&&1===G?"继续闯关;关闭":2===W?"我知道了；关闭":"知道了；关闭",content:"助力进度"}),(!s||s instanceof Object)&&!H&&!z&&"b"===t.abTest&&t.helperCount>0&&0===t.prizeStatus&&this.processFreeOrderPopup(t,u),this.getAssistingAvatar();case 45:S.checkLoginStatus(!0).then((function(e){wx.j("A6I"),N.setData({showHotellistSwitch:D&&e})})),this.setData({orderId:this.option.orderId,homeInfo:t,checkpointData:y,swiperCurrent:y.swiperCurrent,countdown:p?3600*p.hour+60*p.minute+p.second:0,showHotel:t.isMine?0:parseInt(this.option.sh||0,10),showBusinessHotel:t.signed&&!t.consumeLimit,rule:h.result.assist_cut_price_rule_text,cutSubscriptSwitch:P,isCutSubscriptHotelWhiteList:A,cutSubscriptTemplateIds:L,sponsorJumpLink:U,guestJumpLink:F,isAssistTop:t.assistCashbackAmount===t.totalAmount,showSubMessage:h.result.cut_price_wx_sub_message,showPointSwitch:"true"==h.result.cut_price_points_reward_switch},(function(){wx.j("hr0"),N.initTrace()})),f.cwx.hideLoading();case 48:case"end":return e.stop()}}),e,this)}))),function(e,t){return p.apply(this,arguments)}),getAssistingAvatar:(d=i(o().mark((function e(){var t,s;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("EuH"),e.next=3,m.default.assistingAvatarCarousel(this.option);case 3:null!=(s=e.sent)&&null!==(t=s.result)&&void 0!==t&&t.length&&this.setData({user:s.result.map((function(e){return{avatar:e.user.avatar,nick:e.user.nick,price:e.price}}))});case 5:case"end":return e.stop()}}),e,this)}))),function(){return d.apply(this,arguments)}),getUniversalSwitches:function(e){wx.j("Nre");var t=I.create();return k.default.getWechatSoaSwitchCutPrice(e,(function(e){wx.j("cJu"),t.resolve(e)}),"json"),t.promise},showVerification:function(e,t,s){wx.j("9Qq"),f.cwx.hideLoading();var r=this;r.curUserInfo=t,r.curTag=s,r.showVerifyModule(),r.setData({settings:{codeImageType:"popup",appId:"100023407",businessSite:"hotel_order_bargain_miniapp_pic",dev:"prd"===f.__global.env?"pro":"uat",width:"80%",height:"40px",margin:"auto",language:f.cwx.util.systemInfo.language,onSelectClose:function(){wx.j("Zds"),r.closeVerifyModule()},resultHandler:function(t){if(wx.j("k1k"),r.closeVerifyModule(),j.logCutTrace(r,{type:e}),"success"!=t.checkState&&"hidden"!=t.checkState)return 0==e?r.showerror("验证错误，无法发起助力"):r.showerror("验证错误，无法帮好友助力");var s={token:t.token||"",rid:t.rid||"",version:t.version||"",extensions:[{key:"miniappVerify2",value:"1"}]};m.default.cutPriceVerifyToken(s).then((function(t){return wx.j("Ahm"),t?0!==t.statusCode?r.showerror(t.message):void(0==e?(f.cwx.showLoading(),r.createCut()):1==e&&r.cutPrice(r.curUserInfo,r.curTag)):r.showerror("验证失败，请稍后重试")}))}}})},createCut:(h=i(o().mark((function e(){var t;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("hbz"),e.next=3,m.default.createCut(this.option);case 3:if(t=e.sent,f.cwx.hideLoading(),t&&t.result||b.logException(this,1,"createcutpriceaction",this.pageId),t){e.next=8;break}return e.abrupt("return",this.showerror("您已经无法参与啦！<br/>可能原因：已到发起次数限制/活动结束/订单发生变动等，具体可查看活动规则"));case 8:if(!t.result){e.next=11;break}return j.logCreateSuccess(this),e.abrupt("return",this.loadPage());case 11:if(!t.message){e.next=15;break}return e.abrupt("return",this.showerror("您已经无法参与啦！<br/>".concat(t.message)));case 15:return e.abrupt("return",this.showerror("网络出错啦，请点击分享卡片重新进入"));case 16:case"end":return e.stop()}}),e,this)}))),function(){return h.apply(this,arguments)}),onTapGuestAssist:function(e){wx.j("uAU"),this.showVerification(1)},onGuestShowMessage:function(e){wx.j("LAZ");var t=b.getAttr(e,"detail.message");b.isEmpty(t)||this.showerror(t)},cutPrice:function(){wx.j("j1l");var e=this.selectComponent("#com-guest"),t=this.option,s=t.from,r=void 0===s?"":s,o=t.appFrom,i=void 0===o?"":o,a=t.currentShareNo,n=void 0===a?0:a;e&&e.loadCutPrice({from:r,appFrom:i,openId:f.cwx.cwx_mkt.openid,currentCheckpoint:n})},showerror:function(e){wx.j("8OC"),this.data.homeInfo.isMine||j.popup(this,{orderid:this.data.orderId,keyid:"197554",type:"助力失败",operate:"我知道了"}),this.setData({"errorModal.show":!0,"errorModal.msg":e})},showVerifyModule:function(){wx.j("VEC"),this.setData({showVerify:!0})},closeVerifyModule:function(){wx.j("fXX"),this.setData({showVerify:!1})},handleSwiper:function(e){var t,s;wx.j("DpI");var r=null===(t=e.currentTarget)||void 0===t?void 0:t.dataset.type,o=null===(s=e.detail)||void 0===s?void 0:s.current,i=this.data.swiperCurrent;this.setData({swiperCurrent:"left"===r?i-1:"right"===r?i+1:o})},showLayer:function(){wx.j("eBU"),this.setData({showLayer:!this.data.showLayer})},closeAssistPopup:(c=i(o().mark((function e(t){var s,r,i,a,n,u,c,h,d,p,l,w,f;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:wx.j("Seo"),r=this.data,i=r.homeInfo,r.orderId,a=r.currentStatus,n=i.assistStatus,u=i.assistCashbackAmount,c=i.totalAmount,h=null===(s=t.currentTarget)||void 0===s?void 0:s.dataset,d=h.close,h.btntype,p=h.needreload,h.modaltype,l=1===n?"闯关成功":2===n?"风控":3===n?"闯关失败":"闯关结束",w=d?"关闭":1===n&&u!==c&&1!==a?"继续邀请，获更多返现":1===n&&u!==c&&1===a?"继续闯关":2===n?"我知道了":"知道了",j.popup(this,{orderid:this.data.orderId,keyid:"197555",type:l,operate:w,content:"助力进度"}),p&&this.loadPage(!0),f={"assistPopup.isAssistPopupShow":!1},this.setData(f);case 11:case"end":return e.stop()}}),e,this)}))),function(e){return c.apply(this,arguments)}),onShareAppMessage:function(){var e;return{bu:"hotel",title:"[有人@我] 就差你了！帮我助力送你大红包~",path:"pages/hotelplanning/market/assistcutprice/index?orderId=".concat(this.data.orderId,"&sh=").concat(this.data.showHotel?1:0,"&allianceid=263528&sid=1911556&from=").concat(f.cwx.cwx_mkt.openid,"&currentShareNo=").concat(null===(e=this.data.checkpointData)||void 0===e?void 0:e.current),imageUrl:"https://pages.c-ctrip.com/hotels/wechat/market/assistcutprice/weixin_share.png?v="+ +new Date}},getLastestOrderId:function(e){return wx.j("pIp"),this.pageStatus.idGroups=_.getStorage("OrderIdGroups")||[],0 in this.pageStatus.idGroups?(f._.each(this.pageStatus.idGroups,(function(t){wx.j("34P"),t.some((function(t){return t===e}))&&(e=t[t.length-1])})),e):e},setLastestOrderId:function(e,t){wx.j("UkL");var o,i=this.pageStatus.idGroups,a=-1,n=-1,u=s(i.entries());try{for(u.s();!(o=u.n()).done;){var c=r(o.value,2),h=c[0],d=c[1];a=d.some((function(t){return t===e}))?h:a,n=d.some((function(e){return e===t}))?h:n}}catch(e){u.e(e)}finally{u.f()}if(-1==a&&-1==n)i.push([e,t]);else if(-1!=a&&-1==n)i[a].push(t);else if(-1==a&&-1!=n)i[n].unshift(e);else if(-1!=a&&-1!=n&&a!=n){var p=i[a].concat(i[n]);delete i[a],delete i[n],(i=i.filter((function(e){return null!=e}))).push(p)}this.pageStatus.idGroups=i,_.setStorage("OrderIdGroups",i,72)},shareCutMessage:function(){wx.j("SUM"),j.shareWechatClick(this,{orderid:this.data.orderId,id_check_show_hotel:this.data.showHotel?"true":"false",host_guest:this.data.homeInfo.isMine?"true":"false"})},onGuestLoadMore:function(){wx.j("6Va"),this.selectComponent("#com-guest").loadMorelHotels()},showPoster:function(){wx.j("TnU"),this.sendSubscribeMessage(),j.shareFriendCircleClick(this,{orderid:this.data.orderId,id_check_show_hotel:this.data.showHotel?"true":"false",host_guest:"true"});var e=this.data,t=e.orderId,s=e.showHotel,r=e.checkpointData;this.setData({poster:{showPoster:!0,image:"".concat(this.pageStatus.host,"/webapp/hotelevents/assistingSharingPoster?orderId=").concat(t,"&sh=").concat(s?1:0,"&currentShareNo=").concat(r.current)}}),f.cwx.showLoading()},hidePoster:function(){wx.j("Hry"),this.setData({"poster.showPoster":!1})},onPullDownRefresh:function(e){this.loadPage()},onInvite:function(e){var t,s,r;wx.j("B7U"),1!==((null===(t=e.detail)||void 0===t||null===(s=t.currentTarget)||void 0===s?void 0:s.dataset)||(null===(r=e.currentTarget)||void 0===r?void 0:r.dataset)||{}).status?this.setData({"errorModal.show":!0,"errorModal.msg":"活动已结束"}):j.shareWechatClick(this,{orderid:this.data.orderId,id_check_show_hotel:this.data.showHotel?"true":"false",host_guest:this.data.homeInfo.isMine?"true":"false",is_h5_wechat:"wechat",page:"10650010043",type:"待邀请"})},noop:function(){},closeErrorPopup:function(){wx.j("unZ"),this.setData({"errorModal.show":!1,"errorModal.msg":""})},hideModifyAlert:function(){wx.j("KYU"),this.setData({showModifyAlert:!1,modifyOrderInfo:{}})},openNextCheckpoint:(u=i(o().mark((function e(s,r,i){var a,n,u,c;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("CKQ"),a=r.current,n=i.assistCashbackAmount,u=i.nonRisk,e.next=5,m.default.assistcheckpoint({orderId:s});case 5:if(c=e.sent,!(0,x.isResSuccess)(c)||!c.result){e.next=13;break}return this.sendSubscribeMessage(),this.setData({assistPopup:{isAssistPopupShow:n>0,title:"第".concat(a,"关闯关成功"),desc:"累计可返",btnTxt:"继续邀请，获更多返现",status:1,assistCashbackAmount:n,btnType:"share",needReload:!0,showHeaderImg:!u},checkpointData:t(t({},r),{},{current:a+1})}),_.setStorage("".concat(s,"_").concat(a),1),e.abrupt("return",n>0);case 13:return this.setData({"errorModal.show":!0,"errorModal.msg":(null==c?void 0:c.message)||"关卡开启失败，请刷新重试"}),b.logException(this,1,"assistcheckpoint",this.pageId),e.abrupt("return",!1);case 16:case"end":return e.stop()}}),e,this)}))),function(e,t,s){return u.apply(this,arguments)}),sendSubscribeMessage:function(){var e,t;(wx.j("Bxf"),"t"!==this.data.showSubMessage||null!==(e=this.data.homeInfo)&&void 0!==e&&e.nonRisk)||y.subscribeMessage("PROCESS",{orderId:this.data.orderId,point:null===(t=this.data.checkpointData)||void 0===t?void 0:t.current})},computeBubbleText:function(e,t){wx.j("WGn");var s=e.current,r=e.checkpointList;2!==s||null!=t&&t.nonRisk||(r.length>1?r[1]:{}).assistingUserList.every((function(e){return e.toBeInvited}))&&this.setData({bubbleText:"点这里分享第2关链接"});return""},showCheckpointSuccess:function(e,t,s){return wx.j("0h1"),!_.getStorage("".concat(s,"_").concat(e-1))&&(this.setData({assistPopup:{isAssistPopupShow:t>0,title:"第".concat(e-1,"关闯关成功"),desc:"累计可返",btnTxt:"继续邀请，获更多返现",status:1,assistCashbackAmount:t,btnType:"share",showHeaderImg:!1}}),_.setStorage("".concat(s,"_").concat(e-1),1),t>0)},processWeworkPopup:(n=i(o().mark((function e(t){var s,r,i,a,n,u,c,h,d,p,l,w;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("jjK"),e.next=3,m.default.assistingWeWorkWelfare({orderId:this.option.orderId});case 3:if(s=e.sent,r=s.status,this.setData({"weworkInfo.status":r}),i=t.checkpointList,a=t.current,null!=i&&i.length){e.next=9;break}return e.abrupt("return",!1);case 9:if(n=i[a-1]||{},u=n.assistingUserList,c=void 0===u?[]:u,h=n.canInvite,d=void 0===h?0:h,0!==(p=c.filter((function(e){return e.toBeInvited})).length)&&p!==d){e.next=14;break}return e.abrupt("return",!1);case 14:if(l=c.filter((function(e){return!e.toBeInvited})).map((function(e){return e.user.avatar})).filter((function(e){return e})),w="wework_".concat(this.data.orderId),!_.getStorage(w)){e.next=18;break}return e.abrupt("return",!1);case 18:return _.setStorage(w,!0),this.setData({weworkInfo:{isWeworkPopupShow:1===r,assistedUserAvatar:l,assistCashbackAmount:n.totalCashBackAmount,needUserCount:p,status:r}}),e.abrupt("return",1===r);case 21:case"end":return e.stop()}}),e,this)}))),function(e){return n.apply(this,arguments)}),processFreeOrderPopup:function(e,t){wx.j("dfj");var s=e.helperCount,r=void 0===s?0:s,o=e.prizeAmount,i=void 0===o?0:o,a=0;if(r>0&&r<5){if(a=5-r,_.getStorage("free_".concat(this.data.orderId)))return;_.setStorage("free_".concat(this.data.orderId),!0);var n=t.checkpointList,u=void 0===n?[]:n;if(null==u||!u.length)return;var c=u[0]||{},h=JSON.parse(JSON.stringify((null==c?void 0:c.assistingUserList)||[]));if(u.length>1){var d=u[1]||{},p=(null==d?void 0:d.assistingUserList)||[];p.length>0&&h.push(p[0])}var l=h.filter((function(e){return!e.toBeInvited})).map((function(e){return e.user.avatar})).filter((function(e){return e})).slice(-3);this.setData({freeInfo:{isFreePopupShow:!0,assistedUserAvatar:l,orderFreeAmount:i,needUserCount:a}})}},closeWeworkPopup:function(){wx.j("luV"),this.setData({"weworkInfo.isWeworkPopupShow":!1})},gotoAddWework:function(){wx.j("9zq");f.cwx.navigateTo({url:"/pages/market/web/index?from=https%3A%2F%2Fcontents.ctrip.com%2Factivitysetupapp%2Fmkt%2Findex%2F1000middlepage%3Fentryid%3D771%26innersid%3D400"})},receiveWeWorkWelfare:(a=i(o().mark((function e(){return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("Saq"),e.next=3,m.default.receiveAssistingWeWorkWelfare({orderId:this.data.orderId});case 3:1===e.sent.status?this.loadPage():f.cwx.showToast({title:"领取失败，请重试",icon:"none"});case 6:case"end":return e.stop()}}),e,this)}))),function(){return a.apply(this,arguments)}),closeFreePopup:function(){wx.j("WsU"),this.setData({"freeInfo.isFreePopupShow":!1})},handleFinish:function(){wx.j("raH");var e=this.data,t=e.homeInfo.prizeStatus,s=void 0===t?0:t,r={orderid:e.orderId,buttonText:0===s?"去完成":1===s?"去抽奖":2===s?"去查看":"已结束"};j.clickFreeTask(this,r)},gotoLottery:function(){wx.j("HbO");var e=this.data,t=e.homeInfo.prizeStatus,s=void 0===t?0:t,r=e.orderId,o={orderid:r,buttonText:0===s?"去完成":1===s?"去抽奖":2===s?"去查看":"已结束"};j.clickFreeTask(o);var i="fat"===f.__global.env?"https://m.ctrip.fat369.qa.nt.ctripcorp.com/webapp/hotel/eventsale/ninefloorzhuanpanhuodongye1?orderId=".concat(r):"https://m.ctrip.com/webapp/hotel/eventsale/nineflooryaohaoyouchoumiandan?orderId=".concat(r);f.cwx.navigateTo({url:"/pages/hotel/components/webview/webview?data="+JSON.stringify({url:encodeURIComponent(i)})})},pageImageSuccess:function(){wx.j("3WF"),this.setData({canShowWebp:!0})}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/market/assistcutprice/index.js'});require("pages/hotelplanning/market/assistcutprice/index.js");$gwx21_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_7 || [];
function gz$gwx21_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_7=true;
var x=['./pages/hotelplanning/market/authorize/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/market/authorize/index.wxml'] = [$gwx21_XC_7, './pages/hotelplanning/market/authorize/index.wxml'];else __wxAppCode__['pages/hotelplanning/market/authorize/index.wxml'] = $gwx21_XC_7( './pages/hotelplanning/market/authorize/index.wxml' );
	;__wxRoute = "pages/hotelplanning/market/authorize/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/market/authorize/index.js";define("pages/hotelplanning/market/authorize/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../cwx/cwx.js"),t=require("../../common/utils/util"),o=require("../../common/utils/url.js"),n=require("../../common/utils/storage.js");(0,e.CPage)({data:{hiddenAll:!0,canIUseProfile:wx.canIUse("getUserProfile")},pageId:"10650080116",onLoad:function(e){var t=this;this.options=e;var o=decodeURIComponent(e.title||"携程酒店");if(wx.setNavigationBarTitle({title:o}),this.data.canIUseProfile){var i=n.getStorage("CUT_PRICE_SAVE_USER_INFO");i?t.gotoEvent(i):t.setData({hiddenAll:!1})}else wx.getSetting({success:function(e){wx.j("bBn"),e.authSetting["scope.userInfo"]?wx.getUserInfo({success:function(e){wx.j("zrZ"),e.userInfo&&t.gotoEvent(e.userInfo)}}):t.setData({hiddenAll:!1})}})},onGotUserInfo:function(e){var t=this;if(wx.j("56C"),this.data.canIUseProfile&&!n.getStorage("CUT_PRICE_SAVE_USER_INFO"))wx.getUserProfile({desc:"获取您的头像昵称",success:function(e){wx.j("Vee"),e.userInfo&&(n.setStorage("CUT_PRICE_SAVE_USER_INFO",e.userInfo),t.gotoEvent(e.userInfo))}});else{var o=this.data.canIUseProfile?n.getStorage("CUT_PRICE_SAVE_USER_INFO"):e.detail.userInfo;o&&this.gotoEvent(o)}},formSubmit:function(t){wx.j("vyX");var o=t.detail.formId;try{e.cwx.mkt.saveUserFormID(o,2)}catch(t){console.error("上传formid失败",t)}},gotoEvent:function(n){wx.j("xTT");var i=t.clone(this.options),r=i.prefix,a=i.title;delete i.prefix,delete i.title;var s=t.extend({band:1,avatar:encodeURIComponent(encodeURIComponent(n.avatarUrl)),nick:encodeURIComponent(encodeURIComponent(n.nickName))},i||{},!0),c=o.param(s),l={needLogin:!0,title:encodeURIComponent(a),url:"".concat(r).concat(encodeURIComponent("?".concat(c)))},I="../../../hotel/components/webview/webview?data=".concat(JSON.stringify(l));e.cwx.navigateTo({url:I})}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/market/authorize/index.js'});require("pages/hotelplanning/market/authorize/index.js");$gwx21_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_8 || [];
function gz$gwx21_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_8=true;
var x=['./pages/hotelplanning/roomorder/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/roomorder/index.wxml'] = [$gwx21_XC_8, './pages/hotelplanning/roomorder/index.wxml'];else __wxAppCode__['pages/hotelplanning/roomorder/index.wxml'] = $gwx21_XC_8( './pages/hotelplanning/roomorder/index.wxml' );
	;__wxRoute = "pages/hotelplanning/roomorder/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/roomorder/index.js";define("pages/hotelplanning/roomorder/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js");(0,e.CPage)({pageId:"10650071309",onLoad:function(c){var n=null!=c?c:{},o=n.hotelId,r=void 0===o?0:o;n.funcId;e.cwx.redirectTo({url:"/pages/hotelplanning/roomservice/index?hotelId=".concat(r,"&funcId=28")})}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/roomorder/index.js'});require("pages/hotelplanning/roomorder/index.js");$gwx21_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_9 || [];
function gz$gwx21_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCustomNav']])
Z([[6],[[7],[3,'navigationBar']],[3,'back']])
Z([[6],[[7],[3,'navigationBar']],[3,'background']])
Z([3,'backTo'])
Z([[6],[[7],[3,'navigationBar']],[3,'color']])
Z([3,'mp-navigation'])
Z([3,'service-content-w'])
Z([1,true])
Z(z[7])
Z([[2,'&&'],[[7],[3,'showRoomOrder']],[[7],[3,'showGuestService']]])
Z([a,[3,'room-sercon-w '],[[2,'?:'],[[6],[[7],[3,'serviceTabList']],[3,'length']],[1,'has-bannertab'],[1,'no-bannertab']]])
Z([[2,'||'],[[2,'&&'],[[7],[3,'showRoomOrder']],[[2,'!'],[[7],[3,'showGuestService']]]],[[6],[[6],[[7],[3,'serviceTabList']],[1,0]],[3,'isActive']]])
Z([[8],'restaurantList',[[7],[3,'restaurantList']]])
Z([3,'room-order'])
Z([[2,'||'],[[2,'&&'],[[7],[3,'showGuestService']],[[2,'!'],[[7],[3,'showRoomOrder']]]],[[6],[[6],[[7],[3,'serviceTabList']],[1,1]],[3,'isActive']]])
Z([[9],[[8],'serviceList',[[7],[3,'serviceList']]],[[8],'facilityList',[[7],[3,'facilityList']]]])
Z([3,'guest-service'])
Z([3,'resturant-item'])
Z([3,'res-wrapper'])
Z([[2,'>'],[[7],[3,'len']],[1,1]])
Z([3,'productItem'])
Z([[7],[3,'productList']])
Z([[10],[[7],[3,'productItem']]])
Z([3,'product-item'])
Z([[2,'==='],[[7],[3,'len']],[1,1]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'len']],[1,1]],[[2,'>'],[[7],[3,'productLen']],[1,2]]])
Z(z[23])
Z(z[13])
Z([3,'restaurantIndex'])
Z([3,'restaurantItem'])
Z([[7],[3,'restaurantList']])
Z([[9],[[9],[[9],[[9],[[10],[[6],[[7],[3,'restaurantItem']],[3,'restaurantInfo']]],[[8],'len',[[6],[[7],[3,'restaurantList']],[3,'length']]]],[[8],'productList',[[6],[[7],[3,'restaurantItem']],[3,'newProductInfoList']]]],[[8],'restaurantIndex',[[7],[3,'restaurantIndex']]]],[[8],'productLen',[[6],[[6],[[7],[3,'restaurantItem']],[3,'productInfoList']],[3,'length']]]])
Z(z[17])
Z(z[16])
Z([3,'container'])
Z([[2,'||'],[[2,'&&'],[[7],[3,'serviceList']],[[2,'!=='],[[6],[[7],[3,'serviceList']],[3,'length']],[1,0]]],[[2,'&&'],[[7],[3,'facilityList']],[[2,'!=='],[[6],[[7],[3,'facilityList']],[3,'length']],[1,0]]]])
Z([3,'guest-body'])
Z([[2,'&&'],[[7],[3,'facilityList']],[[2,'!=='],[[6],[[7],[3,'facilityList']],[3,'length']],[1,0]]])
Z([3,'facItem'])
Z([[7],[3,'facilityList']])
Z([[6],[[7],[3,'facItem']],[3,'remark']])
Z([[2,'&&'],[[7],[3,'serviceList']],[[2,'!=='],[[6],[[7],[3,'serviceList']],[3,'length']],[1,0]]])
Z([3,'item'])
Z([[7],[3,'serviceList']])
Z([3,'right-detail'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'leftList']],[[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'leftList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'rightList']],[[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'rightList']],[3,'length']],[1,0]]])
Z(z[41])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_9=true;
var x=['./pages/hotelplanning/roomservice/index.wxml'];d_[x[0]]={}
d_[x[0]]["resturant-item"]=function(e,s,r,gg){
var z=gz$gwx21_XC_9_1()
var b=x[0]+':resturant-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/roomservice/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',18,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,19,e,s,gg)){xC.wxVkey=1
}
var cF=_v()
_(oB,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
var tM=_oz(z,23,cI,oH,gg)
var eN=_gd(x[0],tM,e_,d_)
if(eN){
var bO=_1z(z,22,cI,oH,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[0],36,103)
return oJ
}
cF.wxXCkey=2
_2z(z,21,hG,e,s,gg,cF,'productItem','index','')
var oD=_v()
_(oB,oD)
if(_oz(z,24,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,25,e,s,gg)){fE.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["product-item"]=function(e,s,r,gg){
var z=gz$gwx21_XC_9_1()
var b=x[0]+':product-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/roomservice/index.wxml"],"",1)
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
d_[x[0]]["room-order"]=function(e,s,r,gg){
var z=gz$gwx21_XC_9_1()
var b=x[0]+':room-order'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/roomservice/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,32,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,31,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],63,298)
return cF
}
oB.wxXCkey=2
_2z(z,30,xC,e,s,gg,oB,'restaurantItem','restaurantIndex','')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["guest-service"]=function(e,s,r,gg){
var z=gz$gwx21_XC_9_1()
var b=x[0]+':guest-service'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/roomservice/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',34,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,35,e,s,gg)){xC.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',36,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,37,e,s,gg)){cF.wxVkey=1
var oH=_v()
_(cF,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_v()
_(aL,eN)
if(_oz(z,40,lK,oJ,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
return aL
}
oH.wxXCkey=2
_2z(z,39,cI,e,s,gg,oH,'facItem','index','')
}
var hG=_v()
_(fE,hG)
if(_oz(z,41,e,s,gg)){hG.wxVkey=1
var bO=_v()
_(hG,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_n('view')
_rz(z,hU,'class',44,oR,xQ,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,45,oR,xQ,gg)){oV.wxVkey=1
}
var cW=_v()
_(hU,cW)
if(_oz(z,46,oR,xQ,gg)){cW.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
_(fS,hU)
return fS
}
bO.wxXCkey=2
_2z(z,43,oP,e,s,gg,bO,'item','index','')
}
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,fE)
}
var oD=_v()
_(oB,oD)
if(_oz(z,47,e,s,gg)){oD.wxVkey=1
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
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_9_1()
var o0K=_v()
_(r,o0K)
if(_oz(z,0,e,s,gg)){o0K.wxVkey=1
var fAL=_mz(z,'mp-navigation-bar',['back',1,'background',1,'bindback',2,'color',3,'id',4],[],e,s,gg)
_(o0K,fAL)
}
var cBL=_mz(z,'scroll-view',['class',6,'scrollWithAnimation',1,'scrollY',2],[],e,s,gg)
var hCL=_v()
_(cBL,hCL)
if(_oz(z,9,e,s,gg)){hCL.wxVkey=1
}
var oDL=_n('view')
_rz(z,oDL,'class',10,e,s,gg)
var cEL=_v()
_(oDL,cEL)
if(_oz(z,11,e,s,gg)){cEL.wxVkey=1
var lGL=_v()
_(cEL,lGL)
var aHL=_oz(z,13,e,s,gg)
var tIL=_gd(x[0],aHL,e_,d_)
if(tIL){
var eJL=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
lGL.wxXCkey=3
tIL(eJL,eJL,lGL,gg)
gg.f=cur_globalf
}
else _w(aHL,x[0],19,22)
}
var oFL=_v()
_(oDL,oFL)
if(_oz(z,14,e,s,gg)){oFL.wxVkey=1
var bKL=_v()
_(oFL,bKL)
var oLL=_oz(z,16,e,s,gg)
var xML=_gd(x[0],oLL,e_,d_)
if(xML){
var oNL=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
bKL.wxXCkey=3
xML(oNL,oNL,bKL,gg)
gg.f=cur_globalf
}
else _w(oLL,x[0],20,22)
}
cEL.wxXCkey=1
oFL.wxXCkey=1
_(cBL,oDL)
hCL.wxXCkey=1
_(r,cBL)
o0K.wxXCkey=1
o0K.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/roomservice/index.wxml'] = [$gwx21_XC_9, './pages/hotelplanning/roomservice/index.wxml'];else __wxAppCode__['pages/hotelplanning/roomservice/index.wxml'] = $gwx21_XC_9( './pages/hotelplanning/roomservice/index.wxml' );
	;__wxRoute = "pages/hotelplanning/roomservice/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/roomservice/index.js";define("pages/hotelplanning/roomservice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e,r=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),s=require("../../../cwx/cwx.js"),o=r(require("../common/apis/restapi")),n=r(require("../common/commonfunc"));(0,s.CPage)({pageId:"10650071309",checkPerformance:!0,data:{navigationBar:{title:"",back:!1,color:"#fff",background:""},serviceTabList:[],restaurantList:[],serviceList:[],facilityList:[],showCustomNav:n.default.showCustomNav(),showRoomOrder:!1,showGuestService:!1,topImageClass:"room-order-meal"},pageStatus:{servicePhone:""},onLoad:function(t){this.options=t;var e=t.hotelId,r=void 0===e?0:e,a=t.funcId,i=void 0===a?"":a;"28"!=i&&"41"!=i||this.fetchRestaurantProductInfoList(),"25"!=i&&"41"!=i||this.queryServiceList(r)},switchTab:function(t){var e;wx.j("F4j");var r=this.data.serviceTabList,a=void 0===r?[]:r,i=((null==t||null===(e=t.currentTarget)||void 0===e?void 0:e.dataset)||{}).key;this.ubtTrace("203088",{page:this.pageId,button:"roomOrder"==i?"客房点餐":"客房送物"}),a.map((function(t){wx.j("Xtx"),t.isActive=t.key===i})),this.setData({serviceTabList:a,topImageClass:"roomOrder"==i?"room-order-meal":"room-guest-service"})},fetchRestaurantProductInfoList:(e=i(a().mark((function t(){var e,r,i,s=this;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("2gM"),t.next=3,o.default.restaurantProductInfoList({masterHotelId:this.options.hotelId});case 3:e=t.sent,r=(e||{}).restaurantProductList,i=void 0===r?[]:r,this.handleRestaurant(i),this.setData({restaurantList:i,showRoomOrder:i.length>0},(function(){wx.j("J1Z"),s.handleShowContent()}));case 7:case"end":return t.stop()}}),t,this)}))),function(){return e.apply(this,arguments)}),handleRestaurant:function(t){wx.j("9Su"),t.map((function(e){wx.j("PW4");var r=e||{},a=(r.restaurantInfo,r.productInfoList),i=void 0===a?[]:a;e.restaurantInfo.showAll=!0,e.newProductInfoList=t.length>1?i.slice(0,2):i}))},showAllMeal:function(t){var e;wx.j("dzt");var r=this.data.restaurantList,a=void 0===r?[]:r,i=((null==t||null===(e=t.currentTarget)||void 0===e?void 0:e.dataset)||{}).index;a.map((function(t,e){if(wx.j("kNJ"),e==i){var r=t||{},a=r.restaurantInfo,s=void 0===a?{}:a,o=r.productInfoList,n=void 0===o?[]:o,u=s.showAll,c=void 0!==u&&u;t.restaurantInfo.showAll=!c,t.newProductInfoList=c?n:n.slice(0,2)}})),this.setData({restaurantList:a})},phoneOrder:function(t){var e;wx.j("alN");var r=(null==t||null===(e=t.currentTarget)||void 0===e?void 0:e.dataset)||{},a=r.phone,i=r.resname;this.ubtTrace("213094",{masterhotelid:this.options.hotelId,restaurauntname:i}),a&&s.cwx.makePhoneCall({phoneNumber:a})},queryServiceList:(t=i(a().mark((function t(e){var r,i,s,n,u,c,l,h,d=this;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("qIC"),t.next=3,o.default.guestServiceList({masterHotelId:parseInt(e)});case 3:if(t.t0=t.sent,t.t0){t.next=6;break}t.t0={};case 6:(r=t.t0)&&0===r.retCode&&(s=(i=r||{}).guestServiceList,n=void 0===s?[]:s,u=i.popularFacilityList,c=void 0===u?[]:u,l=i.servicePhone,h=void 0===l?"":l,this.pageStatus.servicePhone=h,n.map((function(t){wx.j("hFS");var e=t.guestServiceDetailList;e&&0!==e.length&&(t.leftList=e.filter((function(t,e){return e%2==0})),t.rightList=e.filter((function(t,e){return e%2!=0})))})),c.map((function(t){switch(wx.j("72X"),t.facilityType){case"breakfast":t.facilityName="早餐餐厅",t.order=0;break;case"gym":t.facilityName="健身房",t.order=1;break;case"swim_pool":t.facilityName="游泳池",t.order=2}})),c.sort((function(t,e){return t.order-e.order})),this.setData({serviceList:n,facilityList:c,showGuestService:(null==n?void 0:n.length)>0||(null==c?void 0:c.length)>0},(function(){wx.j("YgL"),d.handleShowContent()})));case 8:case"end":return t.stop()}}),t,this)}))),function(e){return t.apply(this,arguments)}),backTo:function(){wx.j("Wc3"),s.cwx.navigateBack()},contactHotel:function(){wx.j("PE1"),this.ubtTrace("203088",{page:this.pageId,button:"联系前台"}),this.pageStatus.servicePhone?s.cwx.makePhoneCall({phoneNumber:this.pageStatus.servicePhone}):s.cwx.showToast({title:"电话补录中",icon:"none",duration:2e3})},handleShowContent:function(){wx.j("FiD");var t=this.data,e=t.showRoomOrder,r=t.showGuestService;e&&r?this.setData({serviceTabList:[{name:"客房点餐",key:"roomOrder",isActive:!0},{name:"客房送物",key:"guestService",isActive:!1}]}):e&&!r?this.setData({topImageClass:"room-order-meal"}):!e&&r&&this.setData({topImageClass:"room-guest-service"})}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/roomservice/index.js'});require("pages/hotelplanning/roomservice/index.js");$gwx21_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_10 || [];
function gz$gwx21_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_10=true;
var x=['./pages/hotelplanning/router/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/router/index.wxml'] = [$gwx21_XC_10, './pages/hotelplanning/router/index.wxml'];else __wxAppCode__['pages/hotelplanning/router/index.wxml'] = $gwx21_XC_10( './pages/hotelplanning/router/index.wxml' );
	;__wxRoute = "pages/hotelplanning/router/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/router/index.js";define("pages/hotelplanning/router/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../@babel/runtime/helpers/Arrayincludes");var r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../cwx/cwx.js"),a=e(require("../common/trace/smztrace")),i=e(require("../common/apis/restapi")),c=e(require("../common/utils/util"));(0,n.CPage)({pageId:"10650026882",data:{},showLoading:function(e){wx.j("0mz"),wx.showToast({title:e||"加载中",icon:"loading",duration:2e4,mask:!0})},hideLoading:function(){wx.j("aQY"),wx.hideToast()},goToHotelList:function(){wx.j("RGz"),n.cwx.reLaunch({url:"/pages/hotelsearch/list/index?sourcefromtag=hotelplanning"})},onLoad:function(e){var a=this;return t(r().mark((function t(){var i,o,u,s,l,d,p;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(i=a,(o=e||{}).allianceid,o.sid,u=o.source,o.appid,o.path,o.query,o.a,o.officialuid,s=o.hotelid,l=o.q,d=o.appscan,"yunji"!==u||!s){r.next=5;break}return a.getWechatUrl({originUrl:"https://m.ctrip.com/events/w/".concat(s,".html?source=yunji")}),r.abrupt("return");case 5:if(l){r.next=9;break}return c.default.logException(a,1,"withoutQUrl",a.pageId),a.goToHotelList(),r.abrupt("return");case 9:p={originUrl:decodeURIComponent(l),scene:n.cwx.scene+"",appscan:d?"1":"0"},d?n.cwx.dynamicLogin.subscribe((function(e){wx.j("S39"),i.getWechatUrl(p)})):i.getWechatUrl(p);try{a.ubtDevTrace&&a.ubtDevTrace("d_HTL_WX_router_source",e)}catch(e){}case 12:case"end":return r.stop()}}),t)})))()},getWechatUrl:function(e){var o=this;return t(r().mark((function t(){var u,s,l;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return wx.j("uOY"),o.showLoading("...请稍后"),r.next=4,i.default.getWechatUrl(e);case 4:if(r.t0=r.sent,r.t0){r.next=7;break}r.t0={};case 7:if(s=r.t0,o.hideLoading(),"Success"!==(null==s||null===(u=s.ResponseStatus)||void 0===u?void 0:u.Ack)){r.next=14;break}return(l=(null==s?void 0:s.wechatUrl)||"").includes("guidelogin")&&a.default.traceGuideLoginPage(o,{sourceid:n.cwx.scene,cid:n.cwx.clientID}),n.cwx.redirectTo({url:l}),r.abrupt("return");case 14:c.default.logException(o,1,"getWechatUrlFail",o.pageId),o.goToHotelList();case 16:case"end":return r.stop()}}),t)})))()}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/router/index.js'});require("pages/hotelplanning/router/index.js");$gwx21_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_11 || [];
function gz$gwx21_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_11=true;
var x=['./pages/hotelplanning/weworklanding/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/weworklanding/index.wxml'] = [$gwx21_XC_11, './pages/hotelplanning/weworklanding/index.wxml'];else __wxAppCode__['pages/hotelplanning/weworklanding/index.wxml'] = $gwx21_XC_11( './pages/hotelplanning/weworklanding/index.wxml' );
	;__wxRoute = "pages/hotelplanning/weworklanding/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/weworklanding/index.js";define("pages/hotelplanning/weworklanding/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../cwx/cwx.js"),t=e(require("../common/apis/restapi"));(0,r.CPage)({pageId:"10650079793",data:{qrCodeUrl:""},onLoad:function(e){var r=this;t.default.getWeComQrCode({hotelId:e.hotelid,eid:e.eid}).then((function(e){wx.j("2uC");var t=e.resultCode,a=e.qrCodeUrl;0===t&&r.setData({qrCodeUrl:a})})),this.ubtTrace("220166",{page:this.pageId,masterhotelid:e.hotelid})}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/weworklanding/index.js'});require("pages/hotelplanning/weworklanding/index.js");$gwx21_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_12 || [];
function gz$gwx21_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'landing'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_12=true;
var x=['./pages/hotelplanning/aggregate/wifiaggregate.wxml','./revealPage/index'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_12_1()
var oRL=e_[x[0]].i
_ai(oRL,x[1],e_,x[0],1,1)
var cSL=_v()
_(r,cSL)
var oTL=_oz(z,0,e,s,gg)
var lUL=_gd(x[0],oTL,e_,d_)
if(lUL){
var aVL={}
var cur_globalf=gg.f
cSL.wxXCkey=3
lUL(aVL,aVL,cSL,gg)
gg.f=cur_globalf
}
else _w(oTL,x[0],2,14)
oRL.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/aggregate/wifiaggregate.wxml'] = [$gwx21_XC_12, './pages/hotelplanning/aggregate/wifiaggregate.wxml'];else __wxAppCode__['pages/hotelplanning/aggregate/wifiaggregate.wxml'] = $gwx21_XC_12( './pages/hotelplanning/aggregate/wifiaggregate.wxml' );
	;__wxRoute = "pages/hotelplanning/aggregate/wifiaggregate";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/aggregate/wifiaggregate.js";define("pages/hotelplanning/aggregate/wifiaggregate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../cwx/cwx.js"),a=e(require("./revealPage/index.js"));(0,i.CPage)(Object.assign({source:"wifi-landing"},r({},a.default)));
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/aggregate/wifiaggregate.js'});require("pages/hotelplanning/aggregate/wifiaggregate.js");$gwx21_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_13 || [];
function gz$gwx21_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'navigationBar']],[3,'animated']])
Z([[6],[[7],[3,'navigationBar']],[3,'back']])
Z([[6],[[7],[3,'navigationBar']],[3,'background']])
Z([[6],[[7],[3,'navigationBar']],[3,'color']])
Z([3,'mp-navigation'])
Z([[6],[[7],[3,'navigationBar']],[3,'show']])
Z([[2,'&&'],[[7],[3,'newCustomer']],[[2,'!'],[[7],[3,'received']]]])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_13=true;
var x=['./pages/hotelplanning/autosall/buy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_13_1()
var oZL=_mz(z,'mp-navigation-bar',['animated',0,'back',1,'background',1,'color',2,'id',3,'show',4],[],e,s,gg)
_(r,oZL)
var eXL=_v()
_(r,eXL)
if(_oz(z,6,e,s,gg)){eXL.wxVkey=1
}
var bYL=_v()
_(r,bYL)
if(_oz(z,7,e,s,gg)){bYL.wxVkey=1
}
eXL.wxXCkey=1
bYL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/autosall/buy/index.wxml'] = [$gwx21_XC_13, './pages/hotelplanning/autosall/buy/index.wxml'];else __wxAppCode__['pages/hotelplanning/autosall/buy/index.wxml'] = $gwx21_XC_13( './pages/hotelplanning/autosall/buy/index.wxml' );
	;__wxRoute = "pages/hotelplanning/autosall/buy/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/autosall/buy/index.js";define("pages/hotelplanning/autosall/buy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=e(require("../../common/apis/restapi")),a=require("../../../../cwx/cwx.js"),r=e(require("../../common/trace/smztrace"));(0,a.CPage)({pageId:"10650057994",checkPerformance:!0,isPIPGPage:!0,data:{navigationBar:{title:"",back:!1,color:"#fff",background:"transparent",show:!0,animated:!1,leftCls:"white"},showBuyBtn:!1,supplierConfig:{}},onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e||{},n=t.hotelid,i=t.devid,o=t.goodsstock,s=t.allianceid,c=t.sid,d=t.originurl,u=t.source,p=t.unionvip,h=t.status;this.hasLoadModuleList=!1,this.hasBindUnionVip=!1,this.isNotSupport="2"===h,this.unionVip="1"===p,this.setData({hotelId:n,devId:i,goodsstock:o,allianceid:s,sid:c,originUrl:d,source:u}),r.default.pageScene(this,{page:this.pageId,scene_value:a.cwx.scene,source:"charge-landing"}),this.getSupplierConfig(),"2"!==h&&(this.isHotelNewCustomer(),"1"===p&&this.checkVipCard(),this.getUcode())},onShow:function(){!this.hasBindUnionVip&&this.hasLoadModuleList&&!this.isNotSupport&&this.unionVip&&this.getVipCard()},getSupplierConfig:function(){var e=this;return n(t().mark((function n(){var a,r,o,s,c,d,u,p,h,l,g,f,v,m,w,I;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("TuB"),a={sourceFrom:e.data.source||"",devId:e.data.devId||""},r=e.options||{},o=r.appid,s=void 0===o?"":o,c=r.path,d=void 0===c?"":c,s&&(a.appId=s,a.path=d),t.next=6,i.default.roomVendingSupplierConfig(a);case 6:if(t.t0=t.sent,t.t0){t.next=9;break}t.t0={};case 9:u=t.t0,p=u.loginImg,h=u.supplierImg,l=u.appId,g=u.path,f=u.envVersion,v=u.querys,m=u.btnImg,w=u.getVipCard,I={loginImg:p,supplierImg:h,appId:l,path:g,envVersion:f,querys:v,devId:e.data.devid,btnImg:m},e.setData({supplierConfig:I,isGetVipCard:w}),e.isNotSupport&&e.setData({backImg:h,showBuyBtn:!0});case 14:case"end":return t.stop()}}),n)})))()},checkVipCard:function(){var e=this;return n(t().mark((function n(){var a,r,o,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("qf9"),a=e.data.hotelId,t.next=4,i.default.getSmzModuleListV3({hotelId:a,source:"vending_machine"});case 4:if(t.t0=t.sent,t.t0){t.next=7;break}t.t0={};case 7:r=t.t0,o=r.unionVip,s=void 0===o?{}:o,e.hasLoadModuleList=!0,s&&!1===s.hasBindUnionVip?e.getVipCard():e.hasBindUnionVip=s&&s.hasBindUnionVip;case 11:case"end":return t.stop()}}),n)})))()},getVipCard:function(){var e=this;wx.j("6lc");var t=this.data,n=t.hotelId,r=t.sid,o=t.allianceid;i.default.receiveUnionVip({hotelid:n,lat:0,lng:0,sid:r?r.toString():"",aid:o?o.toString():"",sceneId:a.cwx.scene||0}).then((function(t){wx.j("WS9"),e.hasBindUnionVip=!0}))},isHotelNewCustomer:function(){var e=this;return n(t().mark((function n(){var a,r,o,s,c,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("YMz"),t.next=3,i.default.getRoomVendingReward({});case 3:if(t.t0=t.sent,t.t0){t.next=6;break}t.t0={};case 6:a=t.t0,r=a.customerType,o=!(!a||1!=a.received),s=1==r,c=e.data.supplierConfig.loginImg,d=!1,s&&!o||(c=e.data.supplierConfig.supplierImg,d=!0),e.setData({newCustomer:s,received:o,backImg:c,showBuyBtn:d});case 14:case"end":return t.stop()}}),n)})))()},goBuy:function(){var e=this;return n(t().mark((function n(){var i,r,o,s,c,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("TSj"),i=e.options,r=i.appid,o=i.path,s=i.devid,e.isNotSupport&&r&&o&&s&&a.cwx.cwx_navigateToMiniProgram({appId:r,path:"".concat(o,"?q=").concat(s),complete:function(e){},fail:function(e){}}),c=e.data,d=e.data.supplierConfig,-1!==c.retCode&&c.ucode){t.next=8;break}return t.next=8,e.getUcode();case 8:if(c.ucode)try{a.cwx.cwx_navigateToMiniProgram({appId:d.appId,path:"".concat(d.path,"?code=").concat(c.ucode,"&q=").concat(c.devId),extraData:{},envVersion:d.envVersion,complete:function(e){},fail:function(e){}})}catch(e){a.cwx.showToast({title:"网络不稳定，请稍后再试",icon:"none",duration:2e3})}case 9:case"end":return t.stop()}}),n)})))()},getUcode:function(){var e=this;return n(t().mark((function n(){var a,r,o,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("7D1"),a=e.data,t.next=4,i.default.roomVendingRecord({hotelId:a.hotelId,devId:a.devId,goodsStockStatus:a.goodsstock,sourceFrom:a.source});case 4:if(t.t0=t.sent,t.t0){t.next=7;break}t.t0={};case 7:r=t.t0,o=r.retCode,s=r.ucode,e.setData({retCode:o,ucode:s});case 10:case"end":return t.stop()}}),n)})))()},clickCoupon:function(){wx.j("vLb");var e=this.data;this.setData({showBuyBtn:!0,backImg:e.supplierConfig.supplierImg,received:!0})},noImageTrace:function(e){var t;wx.j("45l");var n=(null==e||null===(t=e.detail)||void 0===t?void 0:t.errMsg)||"";this.triggerEvent("noImageTrace",{errMsg:n,type:"autobuy"})}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/autosall/buy/index.js'});require("pages/hotelplanning/autosall/buy/index.js");$gwx21_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_14 || [];
function gz$gwx21_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showForceLogin']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_14=true;
var x=['./pages/hotelplanning/autosall/login/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_14_1()
var o2L=_v()
_(r,o2L)
if(_oz(z,0,e,s,gg)){o2L.wxVkey=1
}
o2L.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/autosall/login/index.wxml'] = [$gwx21_XC_14, './pages/hotelplanning/autosall/login/index.wxml'];else __wxAppCode__['pages/hotelplanning/autosall/login/index.wxml'] = $gwx21_XC_14( './pages/hotelplanning/autosall/login/index.wxml' );
	;__wxRoute = "pages/hotelplanning/autosall/login/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/autosall/login/index.js";define("pages/hotelplanning/autosall/login/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../cwx/cwx"),u=e(require("../../common/loginCommon"));(0,i.CPage)(Object.assign({pageId:"10650054682"},r({},u.default)));
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/autosall/login/index.js'});require("pages/hotelplanning/autosall/login/index.js");$gwx21_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_15 || [];
function gz$gwx21_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'visible']]])
Z([3,'#fff'])
Z([3,'#333'])
Z([3,'mp-navigation'])
Z([[6],[[7],[3,'navigationBar']],[3,'back']])
Z([[6],[[7],[3,'navigationBar']],[3,'background']])
Z([[6],[[7],[3,'navigationBar']],[3,'color']])
Z(z[3])
Z([1,true])
Z([1,false])
Z(z[0])
Z([3,'handleCloseSearchList'])
Z([3,'c-invoice'])
Z([[2,'?:'],[[7],[3,'isShowSearchList']],[1,'position:fixed'],[1,'']])
Z([3,'c-invo-wrap'])
Z([3,'item title-item'])
Z([3,'invoiceTitle'])
Z([[6],[[7],[3,'errorInfo']],[3,'errorinvoTitle']])
Z([[2,'&&'],[[6],[[7],[3,'clearIcon']],[3,'invoiceTitle']],[[6],[[7],[3,'focus']],[3,'invoiceTitle']]])
Z([[7],[3,'isShowWxTitle']])
Z([[7],[3,'isShowSearchList']])
Z([3,'c-search-wrap'])
Z([[2,'>'],[[6],[[6],[[7],[3,'defaultTitle']],[3,'invoiceTitle']],[3,'length']],[1,0]])
Z([[7],[3,'searchTitleList']])
Z([3,'index'])
Z([3,'handleChangeTitle'])
Z([3,'item'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[2,'!='],[[6],[[7],[3,'currentTab']],[3,'type']],[1,0]])
Z(z[26])
Z([3,'taxPayNumber'])
Z([[6],[[7],[3,'errorInfo']],[3,'errortaxNum']])
Z([[2,'&&'],[[6],[[7],[3,'clearIcon']],[3,'taxPayNumber']],[[6],[[7],[3,'focus']],[3,'taxPayNumber']]])
Z(z[26])
Z([3,'personalPhone'])
Z([3,'c-start'])
Z([3,'smkp_sjh'])
Z([[6],[[7],[3,'errorInfo']],[3,'errorphone']])
Z([[6],[[7],[3,'errorInfo']],[3,'errorRightPhone']])
Z([[2,'&&'],[[6],[[7],[3,'clearIcon']],[3,'personalPhone']],[[6],[[7],[3,'focus']],[3,'personalPhone']]])
Z(z[26])
Z([3,'personalEmail'])
Z([[6],[[7],[3,'errorInfo']],[3,'errorRightEmail']])
Z([[2,'&&'],[[6],[[7],[3,'clearIcon']],[3,'personalEmail']],[[6],[[7],[3,'focus']],[3,'personalEmail']]])
Z([[7],[3,'roomNoSwitch']])
Z([[2,'&&'],[[6],[[7],[3,'clearIcon']],[3,'personalRoomNo']],[[6],[[7],[3,'focus']],[3,'personalRoomNo']]])
Z([[2,'&&'],[[7],[3,'isShowMore']],[[2,'!='],[[6],[[7],[3,'currentTab']],[3,'type']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'clearIcon']],[3,'address']],[[6],[[7],[3,'focus']],[3,'address']]])
Z([[2,'&&'],[[6],[[7],[3,'clearIcon']],[3,'phone']],[[6],[[7],[3,'focus']],[3,'phone']]])
Z([[2,'&&'],[[6],[[7],[3,'clearIcon']],[3,'bank']],[[6],[[7],[3,'focus']],[3,'bank']]])
Z([[2,'&&'],[[6],[[7],[3,'clearIcon']],[3,'bankAccount']],[[6],[[7],[3,'focus']],[3,'bankAccount']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShowMore']]],[[2,'!='],[[6],[[7],[3,'currentTab']],[3,'type']],[1,0]]])
Z(z[47])
Z([[7],[3,'visible']])
Z([[6],[[7],[3,'unionVip']],[3,'hasNextTrip']])
Z([[7],[3,'invoiceAlert']])
Z([3,'true'])
Z([3,'invoice-alert'])
Z([3,'invoice-body'])
Z([[6],[[7],[3,'successInfo']],[3,'phoneNumber']])
Z([[6],[[7],[3,'successInfo']],[3,'email']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_15=true;
var x=['./pages/hotelplanning/cinvoice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_15_1()
var c4L=_v()
_(r,c4L)
if(_oz(z,0,e,s,gg)){c4L.wxVkey=1
var c7L=_mz(z,'mp-navigation-bar',['background',1,'color',1,'id',2],[],e,s,gg)
_(c4L,c7L)
}
else{c4L.wxVkey=2
var o8L=_mz(z,'mp-navigation-bar',['back',4,'background',1,'color',2,'id',3,'show',4],[],e,s,gg)
_(c4L,o8L)
}
var l9L=_n('perinfo-protect-float')
_rz(z,l9L,'forceExitMiniapp',9,e,s,gg)
_(r,l9L)
var h5L=_v()
_(r,h5L)
if(_oz(z,10,e,s,gg)){h5L.wxVkey=1
var a0L=_mz(z,'view',['bindtap',11,'class',1,'style',2],[],e,s,gg)
var tAM=_n('view')
_rz(z,tAM,'class',14,e,s,gg)
var cHM=_mz(z,'view',['class',15,'id',1],[],e,s,gg)
var hIM=_v()
_(cHM,hIM)
if(_oz(z,17,e,s,gg)){hIM.wxVkey=1
}
var oJM=_v()
_(cHM,oJM)
if(_oz(z,18,e,s,gg)){oJM.wxVkey=1
}
var cKM=_v()
_(cHM,cKM)
if(_oz(z,19,e,s,gg)){cKM.wxVkey=1
}
hIM.wxXCkey=1
oJM.wxXCkey=1
cKM.wxXCkey=1
_(tAM,cHM)
var eBM=_v()
_(tAM,eBM)
if(_oz(z,20,e,s,gg)){eBM.wxVkey=1
var oLM=_n('view')
_rz(z,oLM,'class',21,e,s,gg)
var lMM=_v()
_(oLM,lMM)
if(_oz(z,22,e,s,gg)){lMM.wxVkey=1
var aNM=_v()
_(lMM,aNM)
var tOM=function(bQM,ePM,oRM,gg){
var oTM=_mz(z,'view',['catchtap',25,'class',1,'data-index',2],[],bQM,ePM,gg)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,28,bQM,ePM,gg)){fUM.wxVkey=1
}
fUM.wxXCkey=1
_(oRM,oTM)
return oRM
}
aNM.wxXCkey=2
_2z(z,23,tOM,e,s,gg,aNM,'item','index','index')
}
else{lMM.wxVkey=2
}
lMM.wxXCkey=1
_(eBM,oLM)
}
var bCM=_v()
_(tAM,bCM)
if(_oz(z,29,e,s,gg)){bCM.wxVkey=1
var cVM=_mz(z,'view',['class',30,'id',1],[],e,s,gg)
var hWM=_v()
_(cVM,hWM)
if(_oz(z,32,e,s,gg)){hWM.wxVkey=1
}
var oXM=_v()
_(cVM,oXM)
if(_oz(z,33,e,s,gg)){oXM.wxVkey=1
}
hWM.wxXCkey=1
oXM.wxXCkey=1
_(bCM,cVM)
}
var cYM=_mz(z,'view',['class',34,'id',1],[],e,s,gg)
var l1M=_mz(z,'view',['class',36,'data-ubt-key',1],[],e,s,gg)
var a2M=_v()
_(l1M,a2M)
if(_oz(z,38,e,s,gg)){a2M.wxVkey=1
}
var t3M=_v()
_(l1M,t3M)
if(_oz(z,39,e,s,gg)){t3M.wxVkey=1
}
a2M.wxXCkey=1
t3M.wxXCkey=1
_(cYM,l1M)
var oZM=_v()
_(cYM,oZM)
if(_oz(z,40,e,s,gg)){oZM.wxVkey=1
}
oZM.wxXCkey=1
_(tAM,cYM)
var e4M=_mz(z,'view',['class',41,'id',1],[],e,s,gg)
var b5M=_v()
_(e4M,b5M)
if(_oz(z,43,e,s,gg)){b5M.wxVkey=1
}
var o6M=_v()
_(e4M,o6M)
if(_oz(z,44,e,s,gg)){o6M.wxVkey=1
}
b5M.wxXCkey=1
o6M.wxXCkey=1
_(tAM,e4M)
var oDM=_v()
_(tAM,oDM)
if(_oz(z,45,e,s,gg)){oDM.wxVkey=1
var x7M=_v()
_(oDM,x7M)
if(_oz(z,46,e,s,gg)){x7M.wxVkey=1
}
x7M.wxXCkey=1
}
var xEM=_v()
_(tAM,xEM)
if(_oz(z,47,e,s,gg)){xEM.wxVkey=1
var o8M=_v()
_(xEM,o8M)
if(_oz(z,48,e,s,gg)){o8M.wxVkey=1
}
var f9M=_v()
_(xEM,f9M)
if(_oz(z,49,e,s,gg)){f9M.wxVkey=1
}
var c0M=_v()
_(xEM,c0M)
if(_oz(z,50,e,s,gg)){c0M.wxVkey=1
}
var hAN=_v()
_(xEM,hAN)
if(_oz(z,51,e,s,gg)){hAN.wxVkey=1
}
o8M.wxXCkey=1
f9M.wxXCkey=1
c0M.wxXCkey=1
hAN.wxXCkey=1
}
var oFM=_v()
_(tAM,oFM)
if(_oz(z,52,e,s,gg)){oFM.wxVkey=1
}
var fGM=_v()
_(tAM,fGM)
if(_oz(z,53,e,s,gg)){fGM.wxVkey=1
}
eBM.wxXCkey=1
bCM.wxXCkey=1
oDM.wxXCkey=1
xEM.wxXCkey=1
oFM.wxXCkey=1
fGM.wxXCkey=1
_(a0L,tAM)
_(h5L,a0L)
}
var o6L=_v()
_(r,o6L)
if(_oz(z,54,e,s,gg)){o6L.wxVkey=1
var oBN=_n('view')
var cCN=_v()
_(oBN,cCN)
if(_oz(z,55,e,s,gg)){cCN.wxVkey=1
}
var oDN=_v()
_(oBN,oDN)
if(_oz(z,56,e,s,gg)){oDN.wxVkey=1
var lEN=_mz(z,'view',['catchtouchmove',57,'class',1],[],e,s,gg)
var aFN=_n('view')
_rz(z,aFN,'class',59,e,s,gg)
var tGN=_v()
_(aFN,tGN)
if(_oz(z,60,e,s,gg)){tGN.wxVkey=1
}
var eHN=_v()
_(aFN,eHN)
if(_oz(z,61,e,s,gg)){eHN.wxVkey=1
}
tGN.wxXCkey=1
eHN.wxXCkey=1
_(lEN,aFN)
_(oDN,lEN)
}
cCN.wxXCkey=1
oDN.wxXCkey=1
_(o6L,oBN)
}
c4L.wxXCkey=1
c4L.wxXCkey=3
c4L.wxXCkey=3
h5L.wxXCkey=1
o6L.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/cinvoice/index.wxml'] = [$gwx21_XC_15, './pages/hotelplanning/cinvoice/index.wxml'];else __wxAppCode__['pages/hotelplanning/cinvoice/index.wxml'] = $gwx21_XC_15( './pages/hotelplanning/cinvoice/index.wxml' );
	;__wxRoute = "pages/hotelplanning/cinvoice/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/cinvoice/index.js";define("pages/hotelplanning/cinvoice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../cwx/cwx.js"),i=e(require("../common/hpage/hpage.js")),o=e(require("../common/hpage/hpromise")),r=e(require("../common/utils/storage")),n=e(require("../common/trace/cinvoicetrace")),s=e(require("../common/commonrest")),l=require("../cinvoice/cinvoicetitlerest.js"),c={0:"INVOICE_LIST_PERSONAL",1:"INVOICE_LIST_BUSINESS"},h={text:"企业",type:"1",historyKey:c[1],keyName:"qy"},d={text:"个人/其他",type:"0",historyKey:c[0],keyName:"other"},u=68,p=192,T=382;(0,i.default)({pageId:"10650005463",checkPerformance:!0,pageStatus:{fakePromotionId:""},data:{navigationBar:{title:"",back:!1,color:"#fff",background:""},isIPhoneXModel:!1,unavailableTitles:[],invoiveCode:"",hotelId:"",sellerName:"",channelCode:"",placeholderText:[{title:"必填，请填写个人姓名",tele:"选填，请填写手机号接收发票信息",email:"选填，请填写邮箱接收电子发票",roomNo:"选填，如需预约取票请填写房间号"},{title:"必填，请填写企业名称",taxPayNum:"必填，请填写纳税人识别号",addr:"选填，请填写企业地址",phone:"选填，请填写企业电话",bank:"选填，请填写企业开户行",bankAccount:"选填，请填写企业开户行账号",tele:"选填，请填写手机号接收发票信息",email:"选填，请填写邮箱接收电子发票",roomNo:"选填，如需预约取票请填写房间号"}],tabs:[h,d],currentTab:h,defaultTitle:{},CompanyTitle:{},govTitle:{},personTitle:{},personalPhone:"",personalEmail:"",personalRoomNo:"",isShowMore:!1,searchResult:"",searchTitleList:[],historyTitleList:{},isShowSearchList:!1,visible:!1,clearIcon:{},errorInfo:{},footMargin:p,focus:{invoiceTitle:!1,taxPayNumber:!1,address:!1,phone:!1,bank:!1,bankAccount:!1,personalPhone:!1,personalEmail:!1,roomNo:!1},successInfo:{},canShowPromotion:!0,unionVip:{yoyocardBg:"https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/yoyocard_HTLold.png",isHTLNewUser:!1,hasNextTrip:!1,yoyoRights:[],communityQrCodeUrl:"",telephone:""},invoiceAlert:!1,isShowWxTitle:!0},onLoad:function(e){this.data.invoiveCode=e.code||"",this.data.hotelId=e.hotelid||"",this.data.sellerName=e.hotel||"",this.data.channelCode=e.channelCode||"",this.setData({historyTitleList:r.default.getStorage("INVOICE_LIST")||{}});var t=r.default.getStorage("INVOICE_HISTORY");t&&(this.handleChangeTag(t.type),this.handleSetdefaultTitle(t)),n.default.cinvoiceLoad(this,{hotelId:this.data.hotelId}),this.checkUniversalSwitches(),this.getUnionEntity()},onShow:function(){a.cwx.Observer.addObserverForKeyOnly("privacy_authorize",this.handleAuthorize)},handleAuthorize:function(e){wx.j("1FP"),this.setData({isShowWxTitle:(null==e?void 0:e.agree)||!1})},getUnionEntity:function(){var e=this;wx.j("Ni2"),l.getUnionVipEntity(this.data.hotelId).then((function(t){wx.j("F5w"),t&&e.setData({unionVip:{yoyocardBg:t.isHTLNewUser?"https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/yoyocard_HTLnew.png":"https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/yoyocard_HTLold.png",isHTLNewUser:t.isHTLNewUser,hasNextTrip:t.showNextTrip,yoyoRights:t.yoyoRights,communityQrCodeUrl:t.communityQrCodeUrl||"",telephone:t.telephone||""}})}))},checkUniversalSwitches:function(){var e=this;wx.j("8bD");s.default.getWechatSoaSwitch(["smz_fake_hotel_promtionid","smz_cinvoice_hide_promotion","cinvoice_room_no"],(function(t){if(wx.j("3J3"),t){var a=t.result;e.pageStatus.fakePromotionId=~~a.smz_fake_hotel_promtionid||"-1",e.setData({canShowPromotion:"1"!=a.smz_cinvoice_hide_promotion,roomNoSwitch:"1"===a.cinvoice_room_no})}}),"json")},handleChangeTag:function(e){wx.j("JWr");var t=e.currentTarget?e.currentTarget.dataset.id:e;if(t!=this.data.currentTab.type){switch(this.data.currentTab.type){case"0":this.data.personTitle=this.data.defaultTitle;break;case"1":this.data.CompanyTitle=this.data.defaultTitle}switch(t){case"0":this.data.currentTab=d,this.data.defaultTitle=this.data.personTitle;break;case"1":this.data.currentTab=h,this.data.defaultTitle=this.data.CompanyTitle;break;default:this.data.currentTab=h}var a=p;0==t?a=T:this.data.isShowMore&&(a=u),this.setData({currentTab:this.data.currentTab,defaultTitle:this.data.defaultTitle,isShowSearchList:!1,errorInfo:{},clearIcon:{},footMargin:a})}},handleShowMore:function(){wx.j("Ho3");var e=!this.data.isShowMore,t=p;e&&(t=u),this.setData({isShowMore:e,footMargin:t})},handleCloseSearchList:function(e){wx.j("aQP"),"invoiceTitle"!=e.target.dataset.name&&"delete"!=e.target.dataset.name&&this.setData({isShowSearchList:!1})},getWxTitle:function(){wx.j("an9");var e=this;wx.chooseInvoiceTitle({success:function(t){wx.j("tP3");var a={invoiceTitle:t.title,taxPayNumber:t.taxNumber,address:t.companyAddress,phone:t.telephone,bank:t.bankName,bankAccount:t.bankAccount};e.setData({defaultTitle:a}),e.handleChangeTag(!t.type)}})},handleTextChange:function(e){wx.j("EDE");var t=this,a=e.detail.value.trim(),i=this.data.currentTab&&this.data.currentTab.text||"企业",o=[],r="";this.HandleInputInfo(e),"个人/其他"!=i&&(a&&a.length>=2?wx.request({url:"https://proxy.yipiaoyun.com/kaipiao-app/title/search",data:{keyword:a},method:"POST",header:{"content-type":"application/json"},success:function(e){wx.j("Fu4");var n=e&&e.data&&e.data.entry||[];if(n.length>0){r=a;for(var s=0;s<n.length&&s<10;s++)n[s].type=i,n[s].parts=t.gethighlightPart(a,n[s].buyerTitle),o.push(n[s]);t.setData({isShowSearchList:!0})}else t.setData({isShowSearchList:!1});t.setData({searchResult:r,searchTitleList:o})},error:function(e){console.error(e)}}):setTimeout((function(){wx.j("aID"),t.setData({searchResult:r,searchTitleList:o,isShowSearchList:!1})}),2e3))},HandleInputInfo:function(e){wx.j("Xhr");var a="";a=e.currentTarget.dataset.type&&"special"==e.currentTarget.dataset.type?e.currentTarget.dataset.name:"defaultTitle."+e.currentTarget.dataset.name;var i=e.detail.value.trim();this.setData(t({},a,i));var o="clearIcon."+e.currentTarget.dataset.name;i&&this.setData(t({},o,!0))},clearText:function(e){var a;wx.j("RwG");var i="";i=e.currentTarget.dataset.type&&"special"===e.currentTarget.dataset.type?e.currentTarget.dataset.name:"defaultTitle."+e.currentTarget.dataset.name;var o="clearIcon."+e.currentTarget.dataset.name,r="invoiceTitle"===e.currentTarget.dataset.name;this.setData((t(a={isShowSearchList:r},i,""),t(a,o,!1),t(a,"focus",this.handleFocus(e.currentTarget.dataset.name)),a))},handleFocus:function(e){wx.j("iZ4");var t=this.data.focus;return Object.keys(t).forEach((function(a){wx.j("VDY"),t[a]=a===e})),t},handleinputFocus:function(e){var a,i;wx.j("i0p");var o=e.currentTarget.dataset.name,r="clearIcon."+o,n=e.detail.value;this.setData({clearIcon:{},errorInfo:{},focus:this.handleFocus(o)}),n&&this.setData(t({},r,!0)),this.data.historyTitleList[this.data.currentTab.historyKey]&&"invoiceTitle"===o&&0===(null===(a=this.data.defaultTitle)||void 0===a||null===(i=a.invoiceTitle)||void 0===i?void 0:i.length)&&this.setData({isShowSearchList:!0})},handleinputBlur:function(e){wx.j("n0x");var t=e.currentTarget.dataset.name,a=this.data.focus;a[t]=!1,this.setData({focus:a})},gethighlightPart:function(e,t){wx.j("ICQ");var a=[],i=e||"";if(t){var o=new RegExp(this.escapeRegExp(i),"g");(t.replace(o,"|~|"+i+"|~|").split("|~|")||[]).forEach((function(e){wx.j("33H"),e&&a.push(e)}))}return a},escapeRegExp:function(e){return wx.j("OZE"),e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")},handleChangeTitle:function(e){wx.j("CQ3");var t=e.currentTarget.dataset.index,a=[];a="history"===e.currentTarget.dataset.type?this.data.historyTitleList[this.data.currentTab.historyKey]:this.data.searchTitleList,this.handleSetdefaultTitle(a[t]||{})},handleSetdefaultTitle:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("fAw");var t={};t.invoiceTitle=e.buyerTitle,t.taxPayNumber=e.taxNo,t.address=e.buyAddress,t.phone=e.buyPhone,t.bank=e.bankName,t.bankAccount=e.bankNo,this.setData({defaultTitle:t,isShowSearchList:!1,personalPhone:e.personalPhone||"",personalEmail:e.email||"",clearIcon:{}})},handleOnSubmit:function(e){var t=this;wx.j("BCI"),this.recordSubmit();var i=this,r={},s="";if(i.data.defaultTitle.invoiceTitle||(r.errorinvoTitle=!0,s||(s="invoiceTitle")),i.data.defaultTitle.taxPayNumber||"1"!=i.data.currentTab.type||(r.errortaxNum=!0,s||(s="taxPayNumber")),i.data.personalPhone&&""!=i.data.personalPhone){/^1\d{10}$/.test(i.data.personalPhone)||(r.errorRightPhone=!0,s||(s="personalPhone"))}if(i.data.personalEmail&&""!=i.data.personalEmail){/^\w+([-.]\w+)*\@\w+([-.]\w+)*\.\w+([-.]\w+)*$/.test(i.data.personalEmail)||(r.errorRightEmail=!0,s||(s="personalEmail"))}if(Object.keys(r).length){this.setData({errorInfo:r,isShowSearchList:!1});var c=wx.createSelectorQuery();c.select("#".concat(s)).boundingClientRect(),c.selectViewport().scrollOffset();var h=0;c.exec((function(e){wx.j("bAR"),h=e&&e[0]&&e[0].top,wx.pageScrollTo({scrollTop:h,duration:300})}))}else{var d={invoiceCode:i.data.invoiveCode,hotelId:i.data.hotelId,sellerName:i.data.sellerName,invoiceTitleType:i.data.currentTab.type,invoiceTitle:i.data.defaultTitle.invoiceTitle,taxPayNumber:i.data.defaultTitle.taxPayNumber,bank:i.data.defaultTitle.bank,bankAccount:i.data.defaultTitle.bankAccount,address:i.data.defaultTitle.address,phone:i.data.defaultTitle.phone,roomNo:i.data.personalRoomNo,email:i.data.personalEmail,phoneNumber:i.data.personalPhone,channelCode:i.data.channelCode};new o.default((function(e,t){wx.j("mUU"),l.onSubmit(d,e,t)})).then((function(e){wx.j("aIJ"),200===e.resultCode?(i.setData({visible:!0,successInfo:{invoiceTitle:i.data.defaultTitle.invoiceTitle||"",phoneNumber:i.maskCode("phone",i.data.personalPhone||""),taxPayNumber:i.data.defaultTitle.taxPayNumber||"",email:i.maskCode("email",i.data.personalEmail||"")}}),n.default.yoyoCardShow(t,{isYoyoCardShow:"T",discountType:t.data.unionVip.isHTLNewUser?1:2}),i.data.unionVip.communityQrCodeUrl&&n.default.wechatReserveShow(t,{page:i.pageId,window_type:1,masterhotelid:i.data.hotelId}),i.storeHistory(d)):a.cwx.showToast({title:"开票失败,请重试！",duration:2e3,icon:"none"})})).catch((function(e){wx.j("vtq"),console.error("error")}))}},maskCode:function(e,t){if(wx.j("3uJ"),!t)return"";if("phone"==e){t.length;return t.substring(0,3)+"****"+t.substring(t.length-4)}if("email"==e){var a=t.split("@");return a[0].substring(0,1)+"***@"+a[1]}},recordSubmit:function(){wx.j("kUH"),n.default.cinvoiceSubmit(this,{hotelId:this.data.hotelId})},handleDeleteHistory:function(e){wx.j("aK2");var t=e.currentTarget.dataset.index,a=this.data.currentTab.historyKey||"INVOICE_LIST_BUSINESS",i=this.data.historyTitleList;i[a].splice(t,1),this.setData({historyTitleList:i}),r.default.setStorage("INVOICE_LIST",i,720)},storeHistory:function(e){wx.j("mav");var t={buyerTitle:e.invoiceTitle,taxNo:e.taxPayNumber,buyAddress:e.address,buyPhone:e.phone,bankName:e.bank,bankNo:e.bankAccount,email:e.email,personalPhone:e.phoneNumber,type:e.invoiceTitleType};r.default.setStorage("INVOICE_HISTORY",t,720);var a=c[e.invoiceTitleType]||"INVOICE_LIST_BUSINESS",i=this.data.historyTitleList;if(!i[a])return i[a]=[t],void r.default.setStorage("INVOICE_LIST",i,720);var o=i[a].findIndex((function(e){return wx.j("n48"),e.buyerTitle===t.buyerTitle}));o>-1&&i[a].splice(o,1),i[a].length>=10&&i[a].pop(),i[a].unshift(t),r.default.setStorage("INVOICE_LIST",i,720)},handleClickYoyo:function(e){wx.j("fOg"),n.default.yoyoCardClick(this,{clickType:1})},handleClickYoyoBtns:function(e){wx.j("fwp");e.target.dataset.functionid;n.default.yoyoCardClick(this,{clickType:2}),a.cwx.navigateTo({url:"/pages/hotelsearch/search/index?sourcefromtag=hotelplanning"})},closeDialog:function(){wx.j("0gu"),this.setData({invoiceAlert:!1})},clickInvoiceDetail:function(){wx.j("LgU"),this.setData({invoiceAlert:!0})},backToHotelSearchPage:function(){wx.j("whX"),a.cwx.navigateBack()},calltoreserve:function(){wx.j("Qu1");var e=this.data.unionVip;a.cwx.makePhoneCall({phoneNumber:e.telephone}),n.default.reserveClick(this,{page:this.pageId,click_type:2,masterhotelid:this.data.hotelId})},handleClickQrcode:function(){wx.j("v3v"),n.default.reserveClick(this,{page:this.pageId,click_type:1,masterhotelid:this.data.hotelId})}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/cinvoice/index.js'});require("pages/hotelplanning/cinvoice/index.js");$gwx21_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_16 || [];
function gz$gwx21_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'onClick'])
Z([[2,'?:'],[[7],[3,'lockScroll']],[1,'noop'],[1,'']])
Z([a,[3,'cmask '],[[2,'?:'],[[7],[3,'fadeIn']],[1,'show-animation'],[1,'']]])
Z([a,[3,'animation-duration: '],[[7],[3,'duration']],[3,'ms']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_1
}
function gz$gwx21_XC_16_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_2)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_2
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'onClickMask'])
Z([[7],[3,'duration']])
Z([3,'modal-wrapper'])
Z([a,[3,'width:'],[[7],[3,'width']],[3,'; '],[[7],[3,'animateStyle']]])
Z([a,[3,'modal-footer '],[[2,'?:'],[[7],[3,'btnCol']],[1,'col'],[1,'']]])
Z([[2,'!'],[[7],[3,'cancelBtnHide']]])
Z([[2,'!'],[[7],[3,'confirmBtnHide']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_2);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_2
}
function gz$gwx21_XC_16_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_3)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_3
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'couponType']],[1,3]])
Z([a,[3,'wifi-cl-wrapper '],[[2,'&&'],[[7],[3,'isShowNewCouponStyle']],[1,'new-wifi-cl-wrapper']]])
Z([[7],[3,'isShowNewCouponStyle']])
Z([[7],[3,'allianceid']])
Z([3,'jumpLogin'])
Z([3,'jumpToLottery'])
Z([[7],[3,'inDay']])
Z([[7],[3,'outDay']])
Z([[7],[3,'hotelId']])
Z([3,'expan-coupon-list'])
Z([1,true])
Z([[7],[3,'sid']])
Z([3,'wifi-connect'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'newCouponInfoList']],[3,'length']]],[[2,'!'],[[6],[[7],[3,'rightItemListBar']],[3,'length']]]])
Z([[2,'||'],[[2,'&&'],[[7],[3,'newCouponInfoList']],[[6],[[7],[3,'newCouponInfoList']],[3,'length']]],[[2,'&&'],[[7],[3,'rightItemListBar']],[[6],[[7],[3,'rightItemListBar']],[3,'length']]]])
Z([3,'toggleBenefitList'])
Z([3,'wifi-coupon'])
Z([[9],[[9],[[9],[[8],'isOrderCode',[[7],[3,'isOrderCode']]],[[8],'needReceive',[[7],[3,'needReceive']]]],[[8],'newCouponInfoList',[[7],[3,'newCouponInfoList']]]],[[8],'rightItemListBar',[[7],[3,'rightItemListBar']]]])
Z([3,'coupon-right'])
Z([a,[3,'cl-module rm-blue-theme '],[[2,'&&'],[[7],[3,'isShowNewCouponStyle']],[1,'roomlist-new-wrapper']]])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'newCouponInfoList']],[3,'length']]],[[2,'!'],[[6],[[7],[3,'rightItemListBar']],[3,'length']]]],[1,'padding-top: 50rpx;'],[1,'']])
Z(z[3])
Z([3,'receiveCouponBooking'])
Z([3,'clickReloadCoupon'])
Z([3,'setVipLayerShow'])
Z([[7],[3,'disablePlatformDiscount']])
Z(z[10])
Z(z[8])
Z([3,'room-list-new'])
Z(z[6])
Z(z[2])
Z(z[10])
Z(z[7])
Z([3,'10650022492'])
Z([[7],[3,'scanPriceTag']])
Z(z[10])
Z(z[10])
Z(z[11])
Z(z[12])
Z([[7],[3,'sourceFrom']])
Z([[7],[3,'unionVipType']])
Z([[7],[3,'showRoomList']])
Z([[8],'couponIconList',[[7],[3,'couponIconList']]])
Z([3,'bottom-desc'])
Z(z[2])
Z(z[3])
Z([3,'hasExpCoupon'])
Z(z[4])
Z(z[5])
Z([3,'navigateToMango'])
Z([3,'scrollToCoupon'])
Z([[7],[3,'checkInDay']])
Z([[7],[3,'checkOutDay']])
Z(z[8])
Z(z[9])
Z([[7],[3,'isFromYoyoWifi']])
Z([[7],[3,'isYoyoTest']])
Z([[7],[3,'pageId']])
Z(z[11])
Z([[7],[3,'source']])
Z([[2,'!'],[[7],[3,'hasLogin']]])
Z([[2,'||'],[[2,'&&'],[[7],[3,'newCouponInfoList']],[[6],[[7],[3,'newCouponInfoList']],[3,'length']]],[[2,'&&'],[[7],[3,'rightItemListBar']],[[6],[[7],[3,'rightItemListBar']],[3,'length']]]])
Z(z[15])
Z([3,'continue-packet'])
Z([1,'margin: 0 0 36rpx 0;'])
Z([[9],[[9],[[9],[[9],[[8],'isOrderCode',[[7],[3,'isOrderCode']]],[[8],'needReceive',[[7],[3,'needReceive']]]],[[8],'newCouponInfoList',[[7],[3,'newCouponInfoList']]]],[[8],'rightItemListBar',[[7],[3,'rightItemListBar']]]],[[8],'canShowBenefitModal',[[7],[3,'canShowBenefitModal']]]])
Z(z[18])
Z(z[42])
Z(z[43])
Z([[2,'||'],[[2,'==='],[[7],[3,'source']],[1,'wifi-landing']],[[2,'==='],[[7],[3,'source']],[1,'high-star-aggregate']]])
Z(z[15])
Z([3,'noop'])
Z([3,'cmask'])
Z([[2,'!'],[[7],[3,'showBenefitList']]])
Z([3,'benefit-layer-wrapper'])
Z([[2,'||'],[[2,'&&'],[[7],[3,'discount']],[[6],[[7],[3,'discount']],[3,'discountName']]],[[2,'&&'],[[7],[3,'couponItemList']],[[6],[[7],[3,'couponItemList']],[3,'length']]]])
Z([3,'package-wrapper'])
Z([[2,'&&'],[[7],[3,'discount']],[[6],[[7],[3,'discount']],[3,'discountName']]])
Z([[2,'&&'],[[7],[3,'couponItemList']],[[6],[[7],[3,'couponItemList']],[3,'length']]])
Z([3,'couponInfoItem'])
Z([[7],[3,'couponItemList']])
Z([3,'desc-wrapper'])
Z([[6],[[7],[3,'couponInfoItem']],[3,'couponDesc']])
Z([[6],[[7],[3,'couponInfoItem']],[3,'condition']])
Z([[6],[[7],[3,'couponInfoItem']],[3,'couponUseRule']])
Z([[2,'&&'],[[7],[3,'rightItemList']],[[6],[[7],[3,'rightItemList']],[3,'length']]])
Z(z[18])
Z([[7],[3,'canShowBenefitModal']])
Z([3,'benefit-list'])
Z([[2,'&&'],[[7],[3,'newCouponInfoList']],[[6],[[7],[3,'newCouponInfoList']],[3,'length']]])
Z([[2,'&&'],[[7],[3,'rightItemListBar']],[[6],[[7],[3,'rightItemListBar']],[3,'length']]])
Z(z[43])
Z([3,'onAuthRealNameCallback'])
Z([3,'onCloseRealName'])
Z([[6],[[7],[3,'realNamePop']],[3,'enable']])
Z([[6],[[7],[3,'realNamePop']],[3,'message']])
Z([[6],[[7],[3,'realNamePop']],[3,'promotionID']])
Z([[6],[[7],[3,'realNamePop']],[3,'skey']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_3);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_3
}
function gz$gwx21_XC_16_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_4)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_4
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'&&'],[[7],[3,'filteredExpList']],[[6],[[7],[3,'filteredExpList']],[3,'length']]],[[2,'&&'],[[7],[3,'rightExpansionList']],[[6],[[7],[3,'rightExpansionList']],[3,'length']]]])
Z([[7],[3,'isExpansionStyle']])
Z([[2,'&&'],[[7],[3,'filteredExpList']],[[6],[[7],[3,'filteredExpList']],[3,'length']]])
Z([[9],[[8],'filteredExpList',[[7],[3,'filteredExpList']]],[[8],'isExpansionStyle',[[7],[3,'isExpansionStyle']]]])
Z([3,'expansion-coupon-list'])
Z([3,'clickExpansion'])
Z(z[5])
Z([a,[3,'expansion-coupon-bar '],[[2,'&&'],[[7],[3,'isFromWifi']],[1,'wifi-coupon-bar']],[3,' autoExpose unexpansion-coupon-bar']])
Z([[7],[3,'exposeObj1']])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[1])
Z([3,'goMango'])
Z([[7],[3,'isPop']])
Z([[7],[3,'isShowMango']])
Z([[7],[3,'isFromYoyoWifi']])
Z([[7],[3,'isYoyoTest']])
Z([[7],[3,'pageId']])
Z([[2,'&&'],[[7],[3,'isPop']],[[2,'||'],[[2,'&&'],[[7],[3,'filteredExpList']],[[6],[[7],[3,'filteredExpList']],[3,'length']]],[[2,'&&'],[[7],[3,'rightExpansionList']],[[6],[[7],[3,'rightExpansionList']],[3,'length']]]]])
Z([3,'noop'])
Z([a,[3,'expansion-coupon-modal autoExpose '],[[2,'&&'],[[7],[3,'isShowAutoStyle']],[1,'yoyo-wifi-auto']]])
Z([[7],[3,'exposeObj3']])
Z(z[15])
Z(z[13])
Z([[10],[[7],[3,'mgBannerItem']]])
Z([3,'mango-card'])
Z(z[2])
Z([[9],[[9],[[8],'filteredExpList',[[7],[3,'filteredExpList']]],[[8],'isExpansionStyle',[[7],[3,'isExpansionStyle']]]],[[8],'isPop',[[7],[3,'isPop']]]])
Z(z[4])
Z([[2,'&&'],[[7],[3,'rightExpansionList']],[[6],[[7],[3,'rightExpansionList']],[3,'length']]])
Z([[8],'rightExpansionList',[[7],[3,'rightExpansionList']]])
Z([3,'expansion-right-list'])
Z([[7],[3,'isShowAutoStyle']])
Z(z[4])
Z(z[32])
Z([3,'toggleCouponList'])
Z(z[20])
Z([3,'cmask'])
Z([[2,'!'],[[7],[3,'isShowCouponList']]])
Z(z[30])
Z(z[31])
Z(z[32])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_4);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_4
}
function gz$gwx21_XC_16_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_5)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_5
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[6],[[7],[3,'giftInfo']],[3,'packageInfoList']],[1,0]],[3,'xItems']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'elements']],[[6],[[6],[[7],[3,'item']],[3,'elements']],[3,'length']]])
Z([[6],[[7],[3,'giftInfo']],[3,'specialInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_5);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_5
}
function gz$gwx21_XC_16_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_6)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_6
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_6);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_6
}
function gz$gwx21_XC_16_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_7)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_7
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pc-box'])
Z([[2,'&&'],[[7],[3,'tagList']],[[6],[[7],[3,'tagList']],[3,'length']]])
Z([3,'tag'])
Z([[7],[3,'tagList']])
Z([3,'text'])
Z([[2,'>'],[[7],[3,'index']],[1,0]])
Z([[2,'&&'],[[7],[3,'fromLS']],[[2,'!'],[[6],[[7],[3,'roomMultiPointInfo']],[3,'isMultiPoint']]]])
Z([[2,'||'],[[7],[3,'discountText']],[[2,'!'],[[7],[3,'hideIcon']]]])
Z([[2,'||'],[[2,'!'],[[7],[3,'fromLS']]],[[6],[[7],[3,'roomMultiPointInfo']],[3,'isMultiPoint']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_7);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_7
}
function gz$gwx21_XC_16_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_8)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_8
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_8);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_8
}
function gz$gwx21_XC_16_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_9)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_9
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cancel'])
Z([3,'toAuthRealName'])
Z([[7],[3,'message']])
Z([3,'领券需要实名认证'])
Z([[2,'!'],[[2,'!'],[[7],[3,'skey']]]])
Z([[2,'?:'],[[7],[3,'skey']],[1,'不领券，直接订'],[1,'放弃优惠券']])
Z([3,'去认证'])
Z([[2,'&&'],[[7],[3,'enable']],[[7],[3,'message']]])
Z([3,'title-class'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_9);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_9
}
function gz$gwx21_XC_16_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_10)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_10
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShown']])
Z([3,'noop'])
Z([a,[3,'global-layer modal autoExpose zidx9999 '],[[2,'?:'],[[2,'!=='],[[7],[3,'from']],[1,'orderdetail']],[1,'full-modal'],[1,'half-modal']]])
Z([[7],[3,'roomLayerExposeObj']])
Z([[2,'?:'],[[2,'&&'],[[2,'||'],[[6],[[7],[3,'subRoom']],[3,'isCalendarSuite']],[[2,'==='],[[7],[3,'from']],[1,'orderdetail']]],[[7],[3,'menuBottom']]],[[2,'+'],[[2,'+'],[1,'height: calc(100% - '],[[7],[3,'menuBottom']]],[1,'px)']],[1,'']])
Z([[6],[[7],[3,'subRoom']],[3,'isCalendarSuite']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'from']],[1,'detail']],[[2,'!'],[[7],[3,'isQuickApp']]]])
Z([3,'onScroll'])
Z([a,[3,'bd '],[[2,'?:'],[[2,'==='],[[7],[3,'from']],[1,'detail']],[[2,'?:'],[[6],[[7],[3,'subRoom']],[3,'isCalendarSuite']],[1,'suite-layer-detail'],[1,'layer-detail']],[1,'layer-booking']]])
Z([[7],[3,'priceId']])
Z([1,false])
Z([[2,'&&'],[[6],[[7],[3,'subRoom']],[3,'roomPackageInfo']],[[6],[[6],[[7],[3,'subRoom']],[3,'roomPackageInfo']],[3,'packageInfoList']]])
Z([[2,'&&'],[[6],[[7],[3,'room']],[3,'roomAtmosphereInfo']],[[6],[[7],[3,'subRoom']],[3,'isCalendarSuite']]])
Z([3,'roomSceneLayerClick'])
Z([[6],[[7],[3,'room']],[3,'name']])
Z([[6],[[7],[3,'room']],[3,'roomAtmosphereInfo']])
Z([[7],[3,'subRoom']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'room']],[3,'roomAtmosphereInfo']]],[[6],[[7],[3,'subRoom']],[3,'isCalendarSuite']]])
Z([[9],[[9],[[9],[[8],'pictureList',[[6],[[7],[3,'room']],[3,'pictureList']]],[[8],'isCalendarSuite',[[6],[[7],[3,'subRoom']],[3,'isCalendarSuite']]]],[[8],'imageIndex',[[7],[3,'currentImageIndex']]]],[[8],'type',[1,'live']]])
Z([3,'swiper-img'])
Z([[6],[[7],[3,'subRoom']],[3,'timeLimitInterval']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'subRoom']],[3,'isCalendarSuite']]],[[2,'!'],[[6],[[7],[3,'room']],[3,'roomAtmosphereInfo']]]])
Z([3,'head-info'])
Z([[6],[[7],[3,'subRoom']],[3,'roomNo']])
Z([[2,'||'],[[6],[[7],[3,'subRoom']],[3,'name']],[[6],[[7],[3,'room']],[3,'name']]])
Z([[2,'&&'],[[6],[[7],[3,'subRoom']],[3,'isHourRoom']],[[6],[[7],[3,'subRoom']],[3,'hourInfoName']]])
Z([3,'hourroom-info'])
Z([3,'toggle-btn'])
Z([[6],[[7],[3,'subRoom']],[3,'hourInfoDesc']])
Z([[2,'&&'],[[6],[[7],[3,'subRoom']],[3,'hourInfoDesc']],[[7],[3,'showHourDescInfo']]])
Z([[2,'&&'],[[6],[[7],[3,'room']],[3,'roomAtmosphereInfo']],[[2,'!'],[[6],[[7],[3,'subRoom']],[3,'isCalendarSuite']]]])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z([a,[3,'base-info '],[[2,'&&'],[[6],[[6],[[7],[3,'room']],[3,'facilityCategoryList']],[3,'length']],[1,'pb0']],[3,' '],[[2,'?:'],[[6],[[7],[3,'room']],[3,'roomAtmosphereInfo']],[1,'mt32'],[1,'']]])
Z([3,'base-box'])
Z([[6],[[6],[[7],[3,'room']],[3,'areaInfo']],[3,'desc']])
Z([[6],[[6],[[7],[3,'room']],[3,'areaInfo']],[3,'icon']])
Z([[6],[[6],[[7],[3,'room']],[3,'floorInfo']],[3,'desc']])
Z([[6],[[6],[[7],[3,'room']],[3,'floorInfo']],[3,'icon']])
Z([[6],[[6],[[7],[3,'room']],[3,'wirelessBroadInfo']],[3,'desc']])
Z([[6],[[6],[[7],[3,'room']],[3,'wirelessBroadInfo']],[3,'icon']])
Z([[6],[[6],[[7],[3,'subRoom']],[3,'windowInfo']],[3,'desc']])
Z([[6],[[6],[[7],[3,'subRoom']],[3,'windowInfo']],[3,'icon']])
Z([[6],[[6],[[7],[3,'subRoom']],[3,'smokeInfo']],[3,'desc']])
Z([[6],[[6],[[7],[3,'subRoom']],[3,'smokeInfo']],[3,'icon']])
Z([3,'base-detail-box'])
Z([[2,'&&'],[[6],[[7],[3,'room']],[3,'complicatedBedInfo']],[[6],[[6],[[7],[3,'room']],[3,'complicatedBedInfo']],[3,'title']]])
Z([[6],[[7],[3,'room']],[3,'addBed']])
Z([[10],[[7],[3,'room']]])
Z([3,'complex-bed'])
Z([[2,'||'],[[6],[[7],[3,'subRoom']],[3,'bedWidth']],[[6],[[7],[3,'room']],[3,'addBed']]])
Z(z[49])
Z([[7],[3,'hasMealInfo']])
Z([3,'meal-info'])
Z([[2,'||'],[[6],[[6],[[7],[3,'subRoom']],[3,'mealInfo']],[3,'icon']],[[6],[[6],[[7],[3,'subRoom']],[3,'mealExchangeInfo']],[3,'icon']]])
Z([3,'flex1'])
Z([[2,'&&'],[[6],[[7],[3,'subRoom']],[3,'isShowReward']],[[6],[[7],[3,'subRoom']],[3,'mealExchangeInfo']]])
Z([[9],[[8],'exchangeInfo',[[6],[[7],[3,'subRoom']],[3,'mealExchangeInfo']]],[[8],'type',[1,'free-breakfast']]])
Z([3,'vip-free-exchange'])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'from']],[1,'orderdetail']],[[2,'!'],[[6],[[6],[[6],[[7],[3,'subRoom']],[3,'mealInfo']],[3,'dailyMealInfos']],[3,'length']]]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'subRoom']],[3,'mealInfo']],[3,'dailyMealInfos']],[[6],[[6],[[6],[[7],[3,'subRoom']],[3,'mealInfo']],[3,'dailyMealInfos']],[3,'length']]])
Z([[6],[[6],[[7],[3,'subRoom']],[3,'mealInfo']],[3,'dailyMealInfos']])
Z([[6],[[7],[3,'item']],[3,'displayDesc']])
Z([[6],[[7],[3,'room']],[3,'addBreakfast']])
Z([[6],[[6],[[7],[3,'subRoom']],[3,'mealInfo']],[3,'mealInfoTip']])
Z([3,'facility'])
Z([[6],[[7],[3,'room']],[3,'facilityCategoryList']])
Z([3,'facility.categoryId'])
Z([3,'fac-item'])
Z([[2,'!'],[[7],[3,'showMoreFacility']]])
Z([[6],[[7],[3,'facility']],[3,'icon']])
Z([[6],[[7],[3,'facility']],[3,'facilityList']])
Z([3,'item.id'])
Z([a,[3,'fac-txt '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'normalShow']],[1,''],[1,'no-facility']],z[35][3],[[2,'?:'],[[6],[[7],[3,'item']],[3,'facilityDetailInfo']],[1,'no-mr24'],[1,'max-wid']]])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[6],[[7],[3,'item']],[3,'brandName']])
Z([[6],[[7],[3,'item']],[3,'provisionInfo']])
Z([[6],[[7],[3,'item']],[3,'feeInfo']])
Z([[6],[[7],[3,'item']],[3,'facilityDetailInfo']])
Z([[6],[[6],[[7],[3,'room']],[3,'facilityCategoryList']],[3,'length']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'subRoom']],[3,'giftInfo']],[3,'packageInfoList']],[[6],[[6],[[6],[[6],[[7],[3,'subRoom']],[3,'giftInfo']],[3,'packageInfoList']],[1,0]],[3,'name']]])
Z([[6],[[7],[3,'subRoom']],[3,'giftInfo']])
Z(z[11])
Z([3,'packageItem'])
Z([[6],[[6],[[7],[3,'subRoom']],[3,'roomPackageInfo']],[3,'packageInfoList']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'packageItem']],[3,'type']],[1,2]],[[2,'==='],[[6],[[7],[3,'packageItem']],[3,'type']],[1,3]]])
Z([3,'index'])
Z([3,'xItem'])
Z([[6],[[7],[3,'packageItem']],[3,'xItems']])
Z([3,'xItem.xProID'])
Z([3,'pac-content'])
Z([[9],[[9],[[9],[[9],[[8],'pictureList',[[6],[[7],[3,'xItem']],[3,'imgs']]],[[8],'isCalendarSuite',[1,true]]],[[8],'imageIndex',[[6],[[6],[[7],[3,'suiteImgIndex']],[[6],[[7],[3,'packageItem']],[3,'type']]],[[7],[3,'index']]]]],[[8],'suiteType',[[6],[[7],[3,'packageItem']],[3,'type']]]],[[8],'index',[[7],[3,'index']]]])
Z(z[19])
Z([[9],[[9],[[9],[[9],[[9],[[8],'xItem',[[7],[3,'xItem']]],[[8],'packageItem',[[7],[3,'packageItem']]]],[[8],'showMoreMenu',[[6],[[6],[[7],[3,'hiddenMoreMenu']],[[6],[[7],[3,'packageItem']],[3,'type']]],[[7],[3,'index']]]]],[[8],'showMoreInfo',[[6],[[6],[[7],[3,'hiddenMoreInfo']],[[6],[[7],[3,'packageItem']],[3,'type']]],[[7],[3,'index']]]]],[[8],'index',[[7],[3,'index']]]],[[8],'showToggleBtn',[1,true]]])
Z([3,'packageDetailLayer'])
Z([[6],[[7],[3,'subRoom']],[3,'memberRewardStrengthenInfo']])
Z([[10],[[6],[[7],[3,'subRoom']],[3,'memberRewardStrengthenInfo']]])
Z([3,'member-reward'])
Z([[2,'&&'],[[6],[[7],[3,'subRoom']],[3,'benefits']],[[6],[[6],[[7],[3,'subRoom']],[3,'benefits']],[3,'length']]])
Z([3,'common-card policy-info'])
Z([[2,'&&'],[[6],[[7],[3,'subRoom']],[3,'specialRemindList']],[[6],[[6],[[7],[3,'subRoom']],[3,'specialRemindList']],[3,'length']]])
Z([[6],[[7],[3,'subRoom']],[3,'cancelPolicyInfo']])
Z([[6],[[6],[[7],[3,'subRoom']],[3,'cancelExchangeInfo']],[3,'exchangeContent']])
Z([[9],[[8],'exchangeInfo',[[6],[[7],[3,'subRoom']],[3,'cancelExchangeInfo']]],[[8],'type',[1,'free-cancel']]])
Z(z[60])
Z([[2,'&&'],[[6],[[6],[[7],[3,'subRoom']],[3,'cancelPolicyInfo']],[3,'details']],[[6],[[6],[[6],[[7],[3,'subRoom']],[3,'cancelPolicyInfo']],[3,'details']],[1,1]]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'subRoom']],[3,'cancelExchangeInfo']],[3,'exchangeContent']],[[2,'||'],[[2,'&&'],[[6],[[6],[[7],[3,'subRoom']],[3,'cancelPolicyInfo']],[3,'details']],[[6],[[6],[[6],[[7],[3,'subRoom']],[3,'cancelPolicyInfo']],[3,'details']],[1,1]]],[[6],[[6],[[7],[3,'subRoom']],[3,'cancelPolicyInfo']],[3,'desc']]]])
Z([[6],[[7],[3,'subRoom']],[3,'confirmInfo']])
Z([[6],[[7],[3,'subRoom']],[3,'quickCheckInDesc']])
Z([[6],[[7],[3,'subRoom']],[3,'invoiceInfo']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'subRoom']],[3,'depositPolicy']],[[6],[[6],[[7],[3,'subRoom']],[3,'depositPolicy']],[3,'depositPolicyTable']]],[[6],[[6],[[6],[[7],[3,'subRoom']],[3,'depositPolicy']],[3,'depositPolicyTable']],[3,'rows']]])
Z([[9],[[8],'depositPolicyTable',[[6],[[6],[[7],[3,'subRoom']],[3,'depositPolicy']],[3,'depositPolicyTable']]],[[8],'desc',[[6],[[6],[[7],[3,'subRoom']],[3,'depositPolicy']],[3,'desc']]]])
Z([3,'deposit-policy-table'])
Z([[6],[[7],[3,'subRoom']],[3,'paymentInfo']])
Z([[6],[[7],[3,'room']],[3,'childPolicyDisplayInfo']])
Z([3,'subCategoryItem'])
Z([[6],[[6],[[7],[3,'room']],[3,'childPolicyDisplayInfo']],[3,'subCategoryInfos']])
Z(z[88])
Z([[2,'&&'],[[6],[[7],[3,'subCategoryItem']],[3,'title']],[[7],[3,'showMoreChildPolicy']]])
Z([[2,'&&'],[[6],[[7],[3,'subCategoryItem']],[3,'descriptions']],[[6],[[6],[[7],[3,'subCategoryItem']],[3,'descriptions']],[3,'length']]])
Z([3,'subIndex'])
Z([3,'descItem'])
Z([[6],[[7],[3,'subCategoryItem']],[3,'descriptions']])
Z([3,'*this'])
Z([3,'item-desc no-mb mb28'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'==='],[[7],[3,'subIndex']],[1,0]]])
Z([[2,'&&'],[[2,'||'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'>'],[[7],[3,'subIndex']],[1,0]]],[[2,'>'],[[7],[3,'index']],[1,0]]],[[7],[3,'showMoreChildPolicy']]])
Z([[2,'&&'],[[6],[[7],[3,'subCategoryItem']],[3,'tableInfo']],[[7],[3,'showMoreChildPolicy']]])
Z([3,'tabItem'])
Z([[6],[[6],[[7],[3,'subCategoryItem']],[3,'tableInfo']],[3,'tableItems']])
Z(z[125])
Z([3,'tbody'])
Z([[6],[[7],[3,'tabItem']],[3,'title']])
Z([[6],[[7],[3,'tabItem']],[3,'items']])
Z(z[118])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'subRoom']],[3,'price']],[1,0]],[[6],[[7],[3,'subRoom']],[3,'priceStr']]]],[[7],[3,'showPriceDetail']]],[[2,'==='],[[6],[[7],[3,'subRoom']],[3,'status']],[1,1]]])
Z([[9],[[10],[[7],[3,'subRoom']]],[[8],'totalDays',[[7],[3,'totalDays']]]])
Z([3,'cost-detail'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'from']],[1,'detail']],[[2,'!'],[[7],[3,'isQuickApp']]]],[[2,'!'],[[6],[[7],[3,'subRoom']],[3,'isCalendarSuite']]]])
Z(z[19])
Z([[2,'&&'],[[7],[3,'pictureList']],[[6],[[7],[3,'pictureList']],[3,'length']]])
Z([3,'checkBigPhoto'])
Z([a,[3,'slider '],[[2,'&&'],[[2,'>'],[[7],[3,'index']],[1,0]],[1,'pt12']],z[35][3],[[2,'&&'],[[2,'!'],[[7],[3,'isCalendarSuite']]],[[7],[3,'type']]]])
Z([3,'roomImgSwiperChange'])
Z([a,[3,'swiper '],[[2,'&&'],[[7],[3,'isCalendarSuite']],[1,'suite-swiper']]])
Z([[2,'||'],[[7],[3,'imageIndex']],[1,0]])
Z([[7],[3,'index']])
Z([[7],[3,'suiteType']])
Z([[7],[3,'type']])
Z([[2,'?:'],[[2,'||'],[[2,'!'],[[7],[3,'isCalendarSuite']]],[[2,'==='],[[6],[[7],[3,'pictureList']],[3,'length']],[1,1]]],[1,''],[1,'110rpx']])
Z(z[122])
Z([[7],[3,'pictureList']])
Z([3,'handlePreviewImg'])
Z([3,'^slide-image'])
Z(z[148])
Z([[2,'||'],[[7],[3,'type']],[[7],[3,'suiteType']]])
Z([[7],[3,'item']])
Z([3,'aspectFill'])
Z([[2,'&&'],[[7],[3,'type']],[1,'noImageTrace']])
Z(z[158])
Z(z[60])
Z([[7],[3,'exchangeInfo']])
Z(z[51])
Z([[2,'&&'],[[6],[[7],[3,'complicatedBedInfo']],[3,'roomBedEntity']],[[6],[[6],[[7],[3,'complicatedBedInfo']],[3,'roomBedEntity']],[3,'length']]])
Z([3,'roomBed'])
Z([[6],[[7],[3,'complicatedBedInfo']],[3,'roomBedEntity']])
Z([3,'roomName'])
Z([3,'cb-room'])
Z([[6],[[7],[3,'roomBed']],[3,'roomName']])
Z([3,'bed'])
Z([[6],[[7],[3,'roomBed']],[3,'bedGroups']])
Z([3,'subTitle'])
Z([3,'cb-con'])
Z([[6],[[7],[3,'complicatedBedInfo']],[3,'hasBedGroup']])
Z([3,'childBed'])
Z([[6],[[7],[3,'bed']],[3,'childBedInfos']])
Z([[6],[[7],[3,'childBed']],[3,'bedIconUrl']])
Z(z[99])
Z([[7],[3,'description']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_10);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_10
}
function gz$gwx21_XC_16_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_11)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_11
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'room-mod '],[[2,'&&'],[[2,'==='],[[7],[3,'pageId']],[1,'10650054742']],[1,'ls-wifi']],[3,' '],[[2,'&&'],[[2,'!'],[[7],[3,'isWifi']]],[1,'new-main-wifi']],[3,' '],[[2,'&&'],[[7],[3,'isShowNewCouponStyle']],[1,'wifi-roomlist-wrapper']]])
Z([3,'room_mod'])
Z([[2,'&&'],[[7],[3,'showCalender']],[[2,'==='],[[7],[3,'source']],[1,'wifi-connect']]])
Z([[9],[[9],[[10],[[7],[3,'dateInfo']]],[[8],'isFromWifi',[1,true]]],[[8],'isBaseDate',[[2,'||'],[[2,'||'],[[6],[[7],[3,'dateInfo']],[3,'isLongRent']],[[2,'==='],[[6],[[7],[3,'dateInfo']],[3,'days']],[1,0]]],[[2,'!'],[[7],[3,'hasLogin']]]]]])
Z([3,'calendar'])
Z([[7],[3,'showCalender']])
Z([[9],[[10],[[7],[3,'dateInfo']]],[[8],'isBaseDate',[[2,'||'],[[2,'||'],[[6],[[7],[3,'dateInfo']],[3,'isLongRent']],[[2,'==='],[[6],[[7],[3,'dateInfo']],[3,'days']],[1,0]]],[[2,'!'],[[7],[3,'hasLogin']]]]]])
Z(z[4])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showFilter']],[[2,'!'],[[6],[[7],[3,'dateInfo']],[3,'isLongRent']]]],[[6],[[7],[3,'quickFilterIds']],[3,'length']]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'quickFilterIds',[[7],[3,'quickFilterIds']]],[[8],'priceFilter',[[7],[3,'priceFilter']]]],[[8],'filterSummary',[[7],[3,'filterSummary']]]],[[8],'filterSelectedMap',[[7],[3,'filterSelectedMap']]]],[[8],'hasSelectedItem',[[7],[3,'hasSelectedItem']]]],[[8],'cancelPriceFilter',[[7],[3,'cancelPriceFilter']]]],[[8],'filterSelect',[[7],[3,'filterSelect']]]],[[8],'showFilterLayer',[[7],[3,'showFilterLayer']]]])
Z([3,'quick-filter'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'showFilterLayer',[[7],[3,'showFilterLayer']]],[[8],'closeFilterLayer',[[7],[3,'closeFilterLayer']]]],[[8],'isIphoneX',[[7],[3,'isIphoneX']]]],[[8],'filterInfo',[[7],[3,'filterInfo']]]],[[8],'filterSelectedMap',[[7],[3,'filterSelectedMap']]]],[[8],'filterSelect',[[7],[3,'filterSelect']]]],[[8],'handleFilterReset',[[7],[3,'handleFilterReset']]]])
Z([3,'filter-layer'])
Z([a,[3,'dt-room transz0 '],[[2,'&&'],[[2,'==='],[[7],[3,'pageId']],[1,'10650054742']],[1,'ls-wifi-border']]])
Z([3,'roomList'])
Z([[7],[3,'noRoomRes']])
Z([[7],[3,'isRoomLoading']])
Z([[6],[[7],[3,'friendShareRoom']],[3,'id']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'keyMap',[[7],[3,'friendShareRoom']]],[[8],'isShareShow',[1,false]]],[[8],'room',[[6],[[7],[3,'baseRoomMap']],[[6],[[7],[3,'friendShareRoom']],[3,'key']]]]],[[8],'subRoom',[[6],[[7],[3,'subRoomMap']],[[6],[[7],[3,'friendShareRoom']],[3,'skey']]]]],[[8],'dateInfo',[[7],[3,'dateInfo']]]],[[8],'showPlanetStyle',[[7],[3,'showPlanetStyle']]]],[[8],'showPresalePackage',[[7],[3,'showPresalePackage']]]],[[8],'type',[1,1]]],[[8],'fromLS',[[7],[3,'fromLS']]]],[[8],'hasLogin',[[7],[3,'hasLogin']]]],[[8],'scanPriceTag',[[7],[3,'scanPriceTag']]]])
Z([3,'tilingroom'])
Z([[6],[[7],[3,'guessLikeRoom']],[3,'id']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'keyMap',[[7],[3,'guessLikeRoom']]],[[8],'room',[[6],[[7],[3,'baseRoomMap']],[[6],[[7],[3,'guessLikeRoom']],[3,'key']]]]],[[8],'subRoom',[[6],[[7],[3,'subRoomMap']],[[6],[[7],[3,'guessLikeRoom']],[3,'skey']]]]],[[8],'dateInfo',[[7],[3,'dateInfo']]]],[[8],'showPlanetStyle',[[7],[3,'showPlanetStyle']]]],[[8],'showPresalePackage',[[7],[3,'showPresalePackage']]]],[[8],'isGuessLike',[1,true]]],[[8],'isShareShow',[[7],[3,'isShareShow']]]],[[8],'type',[1,2]]],[[8],'fromLS',[[7],[3,'fromLS']]]],[[8],'hasLogin',[[7],[3,'hasLogin']]]],[[8],'scanPriceTag',[[7],[3,'scanPriceTag']]]])
Z(z[19])
Z([[6],[[7],[3,'tilingRoomList']],[3,'length']])
Z([3,'tIndex'])
Z([[7],[3,'tilingRoomList']])
Z([3,'id'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'skey']],[[6],[[7],[3,'guessLikeRoom']],[3,'skey']]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'keyMap',[[7],[3,'item']]],[[8],'room',[[6],[[7],[3,'baseRoomMap']],[[6],[[7],[3,'item']],[3,'key']]]]],[[8],'subRoom',[[6],[[7],[3,'subRoomMap']],[[6],[[7],[3,'item']],[3,'skey']]]]],[[8],'dateInfo',[[7],[3,'dateInfo']]]],[[8],'showPlanetStyle',[[7],[3,'showPlanetStyle']]]],[[8],'showPresalePackage',[[7],[3,'showPresalePackage']]]],[[8],'isShareShow',[[7],[3,'isShareShow']]]],[[8],'type',[1,3]]],[[8],'index',[[7],[3,'tIndex']]]],[[8],'fromLS',[[7],[3,'fromLS']]]],[[8],'hasLogin',[[7],[3,'hasLogin']]]],[[8],'scanPriceTag',[[7],[3,'scanPriceTag']]]])
Z(z[19])
Z([[6],[[7],[3,'baseRoomList']],[3,'length']])
Z([3,'bIndex'])
Z([[7],[3,'baseRoomList']])
Z(z[26])
Z([3,'m-room'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'keyMap',[[8],'key',[[6],[[7],[3,'item']],[3,'key']]]],[[8],'room',[[6],[[7],[3,'baseRoomMap']],[[6],[[7],[3,'item']],[3,'key']]]]],[[8],'minPriceRoom',[[6],[[7],[3,'subRoomMap']],[[6],[[6],[[7],[3,'baseRoomMap']],[[6],[[7],[3,'item']],[3,'key']]],[3,'minPriceSkey']]]]],[[8],'dateInfo',[[7],[3,'dateInfo']]]],[[8],'showPlanetStyle',[[7],[3,'showPlanetStyle']]]],[[8],'showPresalePackage',[[7],[3,'showPresalePackage']]]],[[8],'fromLS',[[7],[3,'fromLS']]]],[[8],'mpNavHeight',[[7],[3,'mpNavHeight']]]],[[8],'hasLogin',[[7],[3,'hasLogin']]]],[[8],'scanPriceTag',[[7],[3,'scanPriceTag']]]])
Z([3,'baseroom'])
Z([3,'sub'])
Z([[6],[[6],[[7],[3,'baseRoomMap']],[[6],[[7],[3,'item']],[3,'key']]],[3,'hiddenSub']])
Z(z[37])
Z([[6],[[7],[3,'item']],[3,'subRoomList']])
Z([3,'sub.id'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'keyMap',[[7],[3,'sub']]],[[8],'room',[[6],[[7],[3,'baseRoomMap']],[[6],[[7],[3,'item']],[3,'key']]]]],[[8],'item',[[6],[[7],[3,'subRoomMap']],[[6],[[7],[3,'sub']],[3,'skey']]]]],[[8],'dateInfo',[[7],[3,'dateInfo']]]],[[8],'showPlanetStyle',[[7],[3,'showPlanetStyle']]]],[[8],'showPresalePackage',[[7],[3,'showPresalePackage']]]],[[8],'isShareShow',[[7],[3,'isShareShow']]]],[[8],'type',[1,3]]],[[8],'index',[[7],[3,'bIndex']]]],[[8],'fromLS',[[7],[3,'fromLS']]]],[[8],'scanPriceTag',[[7],[3,'scanPriceTag']]]])
Z([3,'subroom'])
Z([[6],[[6],[[7],[3,'baseRoomMap']],[[6],[[7],[3,'item']],[3,'key']]],[3,'moreSubRoomTxt']])
Z([[7],[3,'moreBaseRoomTxt']])
Z([[2,'&&'],[[6],[[7],[3,'hourRoomList']],[3,'length']],[[2,'!=='],[[7],[3,'source']],[1,'wifi-connect']]])
Z([3,'hIndex'])
Z([[7],[3,'hourRoomList']])
Z(z[26])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'keyMap',[[7],[3,'item']]],[[8],'room',[[6],[[7],[3,'baseRoomMap']],[[6],[[7],[3,'item']],[3,'key']]]]],[[8],'subRoom',[[6],[[7],[3,'subRoomMap']],[[6],[[7],[3,'item']],[3,'skey']]]]],[[8],'dateInfo',[[7],[3,'dateInfo']]]],[[8],'isShareShow',[[7],[3,'isShareShow']]]],[[8],'type',[1,4]]],[[8],'index',[[7],[3,'hIndex']]]],[[8],'hasLogin',[[7],[3,'hasLogin']]]],[[8],'scanPriceTag',[[7],[3,'scanPriceTag']]]])
Z(z[19])
Z([[2,'!'],[[7],[3,'noRoomRes']]])
Z([[2,'==='],[[7],[3,'source']],[1,'wifi-connect']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'showPriceDetail',[[7],[3,'showPriceDetail']]],[[8],'dateInfo',[[7],[3,'dateInfo']]]],[[8],'priceDetail',[[7],[3,'priceDetail']]]],[[8],'priceDetailSkey',[[7],[3,'priceDetailSkey']]]],[[8],'confirmBtnText',[[7],[3,'confirmBtnText']]]],[[8],'cofirmFunc',[[7],[3,'priceDetailConfirmFuc']]]])
Z([3,'price-detail'])
Z([[6],[[7],[3,'roomLayer']],[3,'isShown']])
Z([3,'hiddenRoomLayer'])
Z([3,'noImageTrace'])
Z([3,'roomSceneLayerClick'])
Z([[6],[[6],[[7],[3,'subRoomMap']],[[6],[[7],[3,'roomLayer']],[3,'skey']]],[3,'id']])
Z([3,'room'])
Z([3,'detail'])
Z([[7],[3,'isIphoneX']])
Z([[7],[3,'isQuickApp']])
Z(z[56])
Z([[7],[3,'priceId']])
Z([[6],[[7],[3,'baseRoomMap']],[[6],[[7],[3,'roomLayer']],[3,'key']]])
Z([[6],[[7],[3,'roomLayer']],[3,'roomLayerExposeObj']])
Z([[6],[[7],[3,'subRoomMap']],[[6],[[7],[3,'roomLayer']],[3,'skey']]])
Z([[6],[[7],[3,'dateInfo']],[3,'days']])
Z([[9],[[9],[[9],[[8],'subRoom',[[6],[[7],[3,'subRoomMap']],[[6],[[7],[3,'roomLayer']],[3,'skey']]]],[[8],'isIphoneX',[[7],[3,'isIphoneX']]]],[[8],'roomLayer',[[7],[3,'roomLayer']]]],[[8],'fromLS',[[7],[3,'fromLS']]]])
Z([3,'room-layer-bottom'])
Z([3,'onAuthRealNameCallback'])
Z([3,'onCloseRealName'])
Z([[6],[[7],[3,'realNamePop']],[3,'enable']])
Z([[6],[[7],[3,'realNamePop']],[3,'message']])
Z([[6],[[7],[3,'realNamePop']],[3,'promotionID']])
Z([[6],[[7],[3,'realNamePop']],[3,'skey']])
Z(z[72])
Z([a,[3,'des-bottom '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphonx-bottom'],[1,'pb30']]])
Z([[6],[[7],[3,'subRoom']],[3,'isFullRoomCanApply']])
Z([3,'cell-v'])
Z([[2,'==='],[[6],[[7],[3,'subRoom']],[3,'status']],[1,1]])
Z([3,'price-layout pr10 relative'])
Z([3,'lnumb'])
Z([[6],[[7],[3,'subRoom']],[3,'priceLabelDesc']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'subRoom']],[3,'showFuzzyPrice']]],[[2,'||'],[[6],[[7],[3,'subRoom']],[3,'minusAmount']],[[6],[[7],[3,'subRoom']],[3,'refundAmount']]]])
Z([3,'price2 constant-color'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'dateInfo']],[3,'days']],[1,1]],[[2,'!'],[[6],[[7],[3,'dateInfo']],[3,'isLongRent']]]])
Z([[10],[[7],[3,'subRoom']]])
Z([3,'roomPrice'])
Z([[9],[[9],[[10],[[7],[3,'subRoom']]],[[8],'keyMap',[[7],[3,'roomLayer']]]],[[8],'from',[1,'layer']]])
Z([3,'taxExtraDesc'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'subRoom']],[3,'showFuzzyPrice']]],[[6],[[7],[3,'subRoom']],[3,'priceTags']]],[[6],[[6],[[7],[3,'subRoom']],[3,'priceTags']],[3,'length']]])
Z([3,'scrollPriceDetail'])
Z([3,'xcx_xqy_jgdj'])
Z([3,'autotest_xcx_xqy_jgdj'])
Z([[6],[[7],[3,'subRoom']],[3,'priceTags']])
Z([[6],[[7],[3,'subRoom']],[3,'roomMultiPointInfo']])
Z([3,'noop'])
Z([3,'xcx_hotel_detail_sellroomdetailbutton'])
Z([[9],[[9],[[9],[[8],'subRoom',[[7],[3,'subRoom']]],[[8],'keyMap',[[7],[3,'roomLayer']]]],[[8],'autoTestKey',[1,'autotest_detailpage_likebookbutton']]],[[8],'comeFrom',[1,'roomLayer']]])
Z([3,'bookingBtn'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_11);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_11
}
function gz$gwx21_XC_16_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_12)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_12
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'speacial-room '],[[2,'?:'],[[6],[[7],[3,'subRoom']],[3,'isCalendarSuite']],[1,'sp-live'],[1,'']]])
Z([[7],[3,'bgColor']])
Z([3,'goStaticPage'])
Z([3,'head-line'])
Z([a,[3,'background-image: url('],[[7],[3,'upPicture']],[3,')']])
Z([[6],[[7],[3,'subRoom']],[3,'isCalendarSuite']])
Z([[7],[3,'name']])
Z([[7],[3,'proprietaryTag']])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_12);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_12
}
function gz$gwx21_XC_16_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_13)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_13
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noCatch'])
Z([a,[3,'service-wrapper '],[[2,'&&'],[[2,'=='],[[7],[3,'sourceFrom']],[1,'wifi-connect']],[1,'mb-36']],[3,' '],[[2,'&&'],[[7],[3,'isShowNewCouponStyle']],[1,'service-module-wrapper']]])
Z([[2,'=='],[[7],[3,'sourceFrom']],[1,'wifi-connect']])
Z([3,'service'])
Z([[7],[3,'serviceGroup']])
Z([3,'id'])
Z([3,'jump'])
Z([3,'service-item cell'])
Z([[6],[[7],[3,'service']],[3,'id']])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'service']],[3,'open']],[[6],[[7],[3,'service']],[3,'moduleSwitch']]],[[2,'==='],[[6],[[7],[3,'service']],[3,'id']],[1,'24']]],[1,''],[1,'filter: grayscale(100%); opacity: 0.7']])
Z([[6],[[7],[3,'service']],[3,'label']])
Z([[7],[3,'isShowNewCouponStyle']])
Z([[7],[3,'isExpand']])
Z([3,'service-content'])
Z([a,[3,'service-main-card '],[[2,'&&'],[[7],[3,'isShowNewCouponStyle']],[1,'service-main-card-test']]])
Z(z[11])
Z([[9],[[9],[[9],[[8],'hotelname',[[7],[3,'hotelname']]],[[8],'hotellstar',[[7],[3,'hotellstar']]]],[[8],'hotelSubtitle',[[7],[3,'hotelSubtitle']]]],[[8],'multiPointInfo',[[7],[3,'multiPointInfo']]]])
Z([3,'hotel-title'])
Z([a,[3,'service-info-list '],[[2,'&&'],[[7],[3,'isExpand']],[1,'expand-service-first']],z[1][3],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'serviceInfo']],[3,'isMoreThan5']]],[1,'less-service-list']]])
Z([3,'serviceItem'])
Z([[6],[[7],[3,'serviceInfo']],[3,'outterList']])
Z([3,'index'])
Z([[9],[[8],'serviceItem',[[7],[3,'serviceItem']]],[[8],'jump',[[7],[3,'jump']]]])
Z([3,'service-info-item'])
Z([[2,'&&'],[[6],[[7],[3,'serviceInfo']],[3,'innerList']],[[6],[[6],[[7],[3,'serviceInfo']],[3,'innerList']],[3,'length']]])
Z(z[12])
Z([[9],[[8],'serviceItem',[[7],[3,'closeIconInfo']]],[[8],'jump',[[7],[3,'jump']]]])
Z(z[23])
Z([[9],[[9],[[9],[[8],'serviceItem',[[7],[3,'moreIconInfo']]],[[8],'moreServiceList',[[6],[[6],[[7],[3,'serviceInfo']],[3,'innerList']],[1,0]]]],[[8],'isMoreIcon',[1,true]]],[[8],'jump',[[7],[3,'jump']]]])
Z(z[23])
Z(z[12])
Z([3,'innerList'])
Z([[6],[[7],[3,'serviceInfo']],[3,'innerList']])
Z(z[21])
Z([3,'innerItem'])
Z([[7],[3,'innerList']])
Z(z[21])
Z([[9],[[9],[[8],'serviceItem',[[7],[3,'innerItem']]],[[8],'isServiceExpand',[1,true]]],[[8],'jump',[[7],[3,'jump']]]])
Z(z[23])
Z([[2,'&&'],[[7],[3,'matrixFunc']],[[2,'>'],[[6],[[7],[3,'matrixFunc']],[3,'length']],[1,1]]])
Z([3,'swiperAnimationFinishNew'])
Z([3,'catchTouchMove'])
Z([3,'common-height'])
Z([3,'100'])
Z([3,'linear'])
Z([3,'funcs'])
Z([[7],[3,'matrixFunc']])
Z([3,'index1'])
Z([3,'func'])
Z([[7],[3,'funcs']])
Z(z[5])
Z(z[6])
Z([3,'common-serivce wrap-icon'])
Z([[6],[[7],[3,'func']],[3,'id']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'func']],[3,'name']])
Z([[6],[[7],[3,'func']],[3,'page']])
Z([[6],[[7],[3,'func']],[3,'label']])
Z([[2,'&&'],[[7],[3,'matrixFunc']],[[2,'==='],[[6],[[7],[3,'matrixFunc']],[3,'length']],[1,1]]])
Z(z[48])
Z([[6],[[7],[3,'matrixFunc']],[1,0]])
Z(z[5])
Z(z[6])
Z(z[52])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[56])
Z(z[57])
Z(z[39])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'sourceFrom']],[1,'wifi-connect']],[[6],[[7],[3,'highlightService']],[3,'id']]],[[6],[[7],[3,'highlightService']],[3,'open']]],[[6],[[7],[3,'highlightService']],[3,'moduleSwitch']]])
Z(z[23])
Z(z[6])
Z([a,[3,'service-info-item '],[[2,'&&'],[[7],[3,'isServiceExpand']],[1,'expand-service-info']],z[1][3],[[2,'&&'],[[6],[[7],[3,'serviceItem']],[3,'label']],[1,'service-label-info']]])
Z([[6],[[7],[3,'serviceItem']],[3,'id']])
Z([[7],[3,'isMoreIcon']])
Z([[8],'moreServiceList',[[7],[3,'moreServiceList']]])
Z([3,'more-service'])
Z([[6],[[7],[3,'serviceItem']],[3,'label']])
Z(z[77])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_13);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_13
}
function gz$gwx21_XC_16_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_14)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_14
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'isExploreStore']]],[[2,'||'],[[6],[[7],[3,'waterfallLeftList']],[3,'length']],[[6],[[7],[3,'waterfallRightList']],[3,'length']]]])
Z([[7],[3,'isNew']])
Z([[2,'||'],[[6],[[7],[3,'waterfallLeftList']],[3,'length']],[[6],[[7],[3,'waterfallRightList']],[3,'length']]])
Z([3,'itemName'])
Z([[4],[[5],[[5],[1,1]],[1,2]]])
Z(z[3])
Z([[2,'?:'],[[2,'=='],[[7],[3,'itemName']],[1,1]],[[7],[3,'waterfallLeftList']],[[7],[3,'waterfallRightList']]])
Z([3,'id'])
Z([3,'jumpToDetail'])
Z([3,'wf-item-inner wf-item-left'])
Z([[6],[[7],[3,'item']],[3,'ext']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'jumpUrl']])
Z([a,[[2,'?:'],[[2,'=='],[[7],[3,'itemName']],[1,1]],[1,'left'],[1,'right']],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'itemimg'])
Z([[6],[[7],[3,'item']],[3,'protag']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'isVideo']],[[6],[[6],[[7],[3,'item']],[3,'videoUrl']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'poiName']],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'isVideo']],[[6],[[6],[[7],[3,'item']],[3,'videoUrl']],[3,'length']]]]])
Z(z[18])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'isadvert']],[1,'1']])
Z([3,'infotext'])
Z([[6],[[7],[3,'item']],[3,'subtitle1']])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'price']],[1,undefined]])
Z([3,'price-num cell'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'price']],[1,0]])
Z(z[25])
Z(z[25])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'price']],[1,undefined]],[[6],[[7],[3,'item']],[3,'author']]],[[6],[[6],[[7],[3,'item']],[3,'author']],[3,'avatUrl']]],[[6],[[6],[[7],[3,'item']],[3,'author']],[3,'nickName']]])
Z([3,'linewrap cell'])
Z([[6],[[6],[[7],[3,'item']],[3,'author']],[3,'vicon']])
Z([[6],[[6],[[7],[3,'item']],[3,'author']],[3,'identitycomment']])
Z([[2,'=='],[[7],[3,'loadingState']],[1,1]])
Z(z[2])
Z(z[1])
Z(z[3])
Z(z[4])
Z(z[3])
Z(z[6])
Z(z[7])
Z([3,'handleClickExplore'])
Z([3,'wf-item-inner es-item-inner'])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'pictureType']],[1,1]])
Z([3,'user-wrapper cell'])
Z([[6],[[7],[3,'item']],[3,'authorVipIcon']])
Z([3,'user-info-group cell column'])
Z([[6],[[7],[3,'item']],[3,'nickName']])
Z([[6],[[7],[3,'item']],[3,'authorTypeName']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_14);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_14
}
function gz$gwx21_XC_16_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_15)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_15
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSuccessSmall']])
Z([[7],[3,'showConnecting']])
Z([[2,'&&'],[[7],[3,'showSuccessSmall']],[[2,'!'],[[7],[3,'isShowMango']]]])
Z([[2,'&&'],[[7],[3,'showSuccessSmall']],[[7],[3,'isShowMango']]])
Z([3,'true'])
Z([3,'yoyo-toast-container yoyo-has-mango autoExpose'])
Z([[7],[3,'exposeObj4']])
Z([3,'flat-yoyo-toast'])
Z([3,'goMango'])
Z([3,'single-card'])
Z([[10],[[7],[3,'mgBannerItem']]])
Z([3,'mango-card'])
Z([[7],[3,'showSuccessBig']])
Z(z[4])
Z([3,'yoyo-toast-container yoyo-expan-top autoExpose'])
Z([[7],[3,'exposeObj3']])
Z(z[7])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_15);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_15
}
function gz$gwx21_XC_16_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_16)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_16
__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showVipLayer']],[[2,'==='],[[7],[3,'unionVipType']],[1,'pendingVip']]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_16_16);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_16_16
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_16=true;
var x=['./pages/hotelplanning/common/components/cMask/cMask.wxml','./pages/hotelplanning/common/components/cModal/cModal.wxml','./pages/hotelplanning/components/coupon/coupon.wxml','../calendar/calendar.wxml','./pages/hotelplanning/components/expanCoupon/expanCoupon.wxml','../../components/mangoCard/index.wxml','./pages/hotelplanning/components/giftinfo/giftinfo.wxml','./pages/hotelplanning/components/pricedesc/pricedesc.wxml','./pages/hotelplanning/components/pricetagnew/pricetagnew.wxml','./pages/hotelplanning/components/qrCodeToast/qrCodeToast.wxml','./pages/hotelplanning/components/realnamepop/realnamepop.wxml','./pages/hotelplanning/components/roomlayer/roomlayer.wxml','../roomlist/templates/pricedetail/pricedetail.wxml','../roomlist/templates/roompackage/package.wxml','../roomlist/templates/deposit/deposit','./pages/hotelplanning/components/roomlist/index.wxml','./templates/roompackage/package.wxml','./templates/rooms/rooms.wxml','./templates/filter/filter.wxml','./templates/pricedetail/pricedetail.wxml','./pages/hotelplanning/components/specialroom/specialroom.wxml','./pages/hotelplanning/components/storeservice/storeservice.wxml','../hotelTitle/hotelTitle.wxml','./pages/hotelplanning/components/waterfall/waterfall.wxml','./pages/hotelplanning/components/yoyoToast/index.wxml','./pages/hotelplanning/components/yoyocard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_16_1()
var oJN=_v()
_(r,oJN)
if(_oz(z,0,e,s,gg)){oJN.wxVkey=1
var xKN=_mz(z,'view',['bind:tap',1,'catch:touchmove',1,'class',2,'style',3],[],e,s,gg)
var oLN=_n('slot')
_(xKN,oLN)
_(oJN,xKN)
}
oJN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx21_XC_16_2()
var cNN=_v()
_(r,cNN)
if(_oz(z,0,e,s,gg)){cNN.wxVkey=1
var hON=_n('view')
var oPN=_mz(z,'cMask',['bind:click',1,'duration',1],[],e,s,gg)
_(hON,oPN)
var cQN=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oRN=_n('slot')
_(cQN,oRN)
var lSN=_n('view')
_rz(z,lSN,'class',5,e,s,gg)
var aTN=_v()
_(lSN,aTN)
if(_oz(z,6,e,s,gg)){aTN.wxVkey=1
}
var tUN=_v()
_(lSN,tUN)
if(_oz(z,7,e,s,gg)){tUN.wxVkey=1
}
aTN.wxXCkey=1
tUN.wxXCkey=1
_(cQN,lSN)
_(hON,cQN)
_(cNN,hON)
}
cNN.wxXCkey=1
cNN.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["coupon-right"]=function(e,s,r,gg){
var z=gz$gwx21_XC_16_3()
var b=x[2]+':coupon-right'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/coupon/coupon.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,87,e,s,gg)){oB.wxVkey=1
}
var xC=_n('view')
_rz(z,xC,'class',88,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,89,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,90,e,s,gg)){fE.wxVkey=1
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
d_[x[2]]["bottom-desc"]=function(e,s,r,gg){
var z=gz$gwx21_XC_16_3()
var b=x[2]+':bottom-desc'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/coupon/coupon.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx21_XC_16_3()
var bWN=e_[x[2]].i
_ai(bWN,x[3],e_,x[2],1,1)
var oXN=_v()
_(r,oXN)
if(_oz(z,0,e,s,gg)){oXN.wxVkey=1
var xYN=_n('view')
_rz(z,xYN,'class',1,e,s,gg)
var oZN=_v()
_(xYN,oZN)
if(_oz(z,2,e,s,gg)){oZN.wxVkey=1
var f1N=_mz(z,'expan-coupon',['aid',3,'bind:jumpLogin',1,'bind:jumpToLottery',2,'checkIn',3,'checkOut',4,'hotelId',5,'id',6,'isFromWifi',7,'sid',8,'source',9],[],e,s,gg)
_(oZN,f1N)
}
else{oZN.wxVkey=2
var c2N=_v()
_(oZN,c2N)
if(_oz(z,13,e,s,gg)){c2N.wxVkey=1
}
var h3N=_v()
_(oZN,h3N)
if(_oz(z,14,e,s,gg)){h3N.wxVkey=1
var o4N=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var c5N=_v()
_(o4N,c5N)
var o6N=_oz(z,18,e,s,gg)
var l7N=_gd(x[2],o6N,e_,d_)
if(l7N){
var a8N=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
c5N.wxXCkey=3
l7N(a8N,a8N,c5N,gg)
gg.f=cur_globalf
}
else _w(o6N,x[2],23,30)
_(h3N,o4N)
}
c2N.wxXCkey=1
h3N.wxXCkey=1
}
var t9N=_mz(z,'view',['class',19,'style',1],[],e,s,gg)
var bAO=_mz(z,'roomlist',['allianceid',21,'bind:receiveCouponBooking',1,'bind:resetInAndOutDay',2,'bind:showVipLayer',3,'disablePlatformDiscount',4,'fromLS',5,'hotelId',6,'id',7,'inday',8,'isShowNewCouponStyle',9,'isWifi',10,'outday',11,'pageId',12,'scanPriceTag',13,'showCalender',14,'showFilter',15,'sid',16,'source',17,'sourceFrom',18,'unionVipType',19],[],e,s,gg)
_(t9N,bAO)
var e0N=_v()
_(t9N,e0N)
if(_oz(z,41,e,s,gg)){e0N.wxVkey=1
}
var oBO=_v()
_(t9N,oBO)
var xCO=_oz(z,43,e,s,gg)
var oDO=_gd(x[2],xCO,e_,d_)
if(oDO){
var fEO=_1z(z,42,e,s,gg) || {}
var cur_globalf=gg.f
oBO.wxXCkey=3
oDO(fEO,fEO,oBO,gg)
gg.f=cur_globalf
}
else _w(xCO,x[2],52,30)
e0N.wxXCkey=1
_(xYN,t9N)
oZN.wxXCkey=1
oZN.wxXCkey=3
_(oXN,xYN)
}
else{oXN.wxVkey=2
var cFO=_v()
_(oXN,cFO)
if(_oz(z,44,e,s,gg)){cFO.wxVkey=1
var hGO=_mz(z,'expan-coupon',['aid',45,'bind:hasExpCoupon',1,'bind:jumpLogin',2,'bind:jumpToLottery',3,'bind:navigateToMango',4,'bind:scrollToCoupon',5,'checkIn',6,'checkOut',7,'hotelId',8,'id',9,'isFromYoyoWifi',10,'isYoyoTest',11,'pageId',12,'sid',13,'source',14],[],e,s,gg)
_(cFO,hGO)
}
else if(_oz(z,60,e,s,gg)){cFO.wxVkey=2
}
else{cFO.wxVkey=3
var oHO=_v()
_(cFO,oHO)
if(_oz(z,61,e,s,gg)){oHO.wxVkey=1
var cIO=_mz(z,'view',['bindtap',62,'class',1,'style',2],[],e,s,gg)
var oJO=_v()
_(cIO,oJO)
var lKO=_oz(z,66,e,s,gg)
var aLO=_gd(x[2],lKO,e_,d_)
if(aLO){
var tMO=_1z(z,65,e,s,gg) || {}
var cur_globalf=gg.f
oJO.wxXCkey=3
aLO(tMO,tMO,oJO,gg)
gg.f=cur_globalf
}
else _w(lKO,x[2],90,26)
var eNO=_v()
_(cIO,eNO)
var bOO=_oz(z,68,e,s,gg)
var oPO=_gd(x[2],bOO,e_,d_)
if(oPO){
var xQO=_1z(z,67,e,s,gg) || {}
var cur_globalf=gg.f
eNO.wxXCkey=3
oPO(xQO,xQO,eNO,gg)
gg.f=cur_globalf
}
else _w(bOO,x[2],92,30)
_(oHO,cIO)
}
else if(_oz(z,69,e,s,gg)){oHO.wxVkey=2
}
oHO.wxXCkey=1
}
cFO.wxXCkey=1
cFO.wxXCkey=3
}
var oRO=_mz(z,'view',['bindtap',70,'catchtouchmove',1,'class',2,'hidden',3],[],e,s,gg)
var fSO=_n('view')
_rz(z,fSO,'class',74,e,s,gg)
var cTO=_v()
_(fSO,cTO)
if(_oz(z,75,e,s,gg)){cTO.wxVkey=1
var oVO=_n('view')
_rz(z,oVO,'class',76,e,s,gg)
var cWO=_v()
_(oVO,cWO)
if(_oz(z,77,e,s,gg)){cWO.wxVkey=1
}
var oXO=_v()
_(oVO,oXO)
if(_oz(z,78,e,s,gg)){oXO.wxVkey=1
var lYO=_v()
_(oXO,lYO)
var aZO=function(e2O,t1O,b3O,gg){
var x5O=_n('view')
_rz(z,x5O,'class',81,e2O,t1O,gg)
var o6O=_v()
_(x5O,o6O)
if(_oz(z,82,e2O,t1O,gg)){o6O.wxVkey=1
}
var f7O=_v()
_(x5O,f7O)
if(_oz(z,83,e2O,t1O,gg)){f7O.wxVkey=1
}
var c8O=_v()
_(x5O,c8O)
if(_oz(z,84,e2O,t1O,gg)){c8O.wxVkey=1
}
o6O.wxXCkey=1
f7O.wxXCkey=1
c8O.wxXCkey=1
_(b3O,x5O)
return b3O
}
lYO.wxXCkey=2
_2z(z,80,aZO,e,s,gg,lYO,'couponInfoItem','index','')
}
cWO.wxXCkey=1
oXO.wxXCkey=1
_(cTO,oVO)
}
var hUO=_v()
_(fSO,hUO)
if(_oz(z,85,e,s,gg)){hUO.wxVkey=1
}
cTO.wxXCkey=1
hUO.wxXCkey=1
_(oRO,fSO)
_(r,oRO)
var h9O=_mz(z,'real-name-pop',['bind:authRealNameCallback',92,'bind:closeRealName',1,'enable',2,'message',3,'promotionID',4,'skey',5],[],e,s,gg)
_(r,h9O)
oXN.wxXCkey=1
oXN.wxXCkey=3
oXN.wxXCkey=3
bWN.pop()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[x[3]],ic:[]}
d_[x[4]]={}
d_[x[4]]["expansion-coupon-list"]=function(e,s,r,gg){
var z=gz$gwx21_XC_16_4()
var b=x[4]+':expansion-coupon-list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/expanCoupon/expanCoupon.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["expansion-right-list"]=function(e,s,r,gg){
var z=gz$gwx21_XC_16_4()
var b=x[4]+':expansion-right-list'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/expanCoupon/expanCoupon.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx21_XC_16_4()
var cAP=e_[x[4]].i
_ai(cAP,x[5],e_,x[4],1,1)
var oBP=_v()
_(r,oBP)
if(_oz(z,0,e,s,gg)){oBP.wxVkey=1
var tEP=_v()
_(oBP,tEP)
if(_oz(z,1,e,s,gg)){tEP.wxVkey=1
var eFP=_v()
_(tEP,eFP)
if(_oz(z,2,e,s,gg)){eFP.wxVkey=1
var bGP=_v()
_(eFP,bGP)
var oHP=_oz(z,4,e,s,gg)
var xIP=_gd(x[4],oHP,e_,d_)
if(xIP){
var oJP=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
bGP.wxXCkey=3
xIP(oJP,oJP,bGP,gg)
gg.f=cur_globalf
}
else _w(oHP,x[4],15,34)
}
eFP.wxXCkey=1
}
else{tEP.wxVkey=2
var fKP=_mz(z,'view',['catchtap',5,'catchtouchstart',1,'class',2,'data-expose',3],[],e,s,gg)
var cLP=_v()
_(fKP,cLP)
if(_oz(z,9,e,s,gg)){cLP.wxVkey=1
var hMP=_v()
_(cLP,hMP)
var oNP=_oz(z,11,e,s,gg)
var cOP=_gd(x[4],oNP,e_,d_)
if(cOP){
var oPP=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
hMP.wxXCkey=3
cOP(oPP,oPP,hMP,gg)
gg.f=cur_globalf
}
else _w(oNP,x[4],28,34)
}
cLP.wxXCkey=1
_(tEP,fKP)
}
tEP.wxXCkey=1
}
var lCP=_v()
_(r,lCP)
if(_oz(z,12,e,s,gg)){lCP.wxVkey=1
var lQP=_mz(z,'yoyo-toast',['bind:goMango',13,'isPop',1,'isShowMango',2,'isWifiSuccess',3,'isYoyoTest',4,'pageId',5],[],e,s,gg)
_(lCP,lQP)
}
var aDP=_v()
_(r,aDP)
if(_oz(z,19,e,s,gg)){aDP.wxVkey=1
var aRP=_mz(z,'view',['catchtouchmove',20,'class',1,'data-expose',2],[],e,s,gg)
var tSP=_v()
_(aRP,tSP)
if(_oz(z,23,e,s,gg)){tSP.wxVkey=1
var xWP=_n('view')
_rz(z,xWP,'catchtap',24,e,s,gg)
var oXP=_v()
_(xWP,oXP)
var fYP=_oz(z,26,e,s,gg)
var cZP=_gd(x[4],fYP,e_,d_)
if(cZP){
var h1P=_1z(z,25,e,s,gg) || {}
var cur_globalf=gg.f
oXP.wxXCkey=3
cZP(h1P,h1P,oXP,gg)
gg.f=cur_globalf
}
else _w(fYP,x[4],50,26)
_(tSP,xWP)
}
var eTP=_v()
_(aRP,eTP)
if(_oz(z,27,e,s,gg)){eTP.wxVkey=1
var o2P=_v()
_(eTP,o2P)
var c3P=_oz(z,29,e,s,gg)
var o4P=_gd(x[4],c3P,e_,d_)
if(o4P){
var l5P=_1z(z,28,e,s,gg) || {}
var cur_globalf=gg.f
o2P.wxXCkey=3
o4P(l5P,l5P,o2P,gg)
gg.f=cur_globalf
}
else _w(c3P,x[4],56,26)
}
var bUP=_v()
_(aRP,bUP)
if(_oz(z,30,e,s,gg)){bUP.wxVkey=1
var a6P=_v()
_(bUP,a6P)
var t7P=_oz(z,32,e,s,gg)
var e8P=_gd(x[4],t7P,e_,d_)
if(e8P){
var b9P=_1z(z,31,e,s,gg) || {}
var cur_globalf=gg.f
a6P.wxXCkey=3
e8P(b9P,b9P,a6P,gg)
gg.f=cur_globalf
}
else _w(t7P,x[4],60,26)
}
else{bUP.wxVkey=2
}
var oVP=_v()
_(aRP,oVP)
if(_oz(z,33,e,s,gg)){oVP.wxVkey=1
}
tSP.wxXCkey=1
eTP.wxXCkey=1
bUP.wxXCkey=1
oVP.wxXCkey=1
_(aDP,aRP)
}
var o0P=_mz(z,'view',['catchtap',36,'catchtouchmove',1,'class',2,'hidden',3],[],e,s,gg)
var xAQ=_v()
_(o0P,xAQ)
if(_oz(z,40,e,s,gg)){xAQ.wxVkey=1
var oBQ=_v()
_(xAQ,oBQ)
var fCQ=_oz(z,42,e,s,gg)
var cDQ=_gd(x[4],fCQ,e_,d_)
if(cDQ){
var hEQ=_1z(z,41,e,s,gg) || {}
var cur_globalf=gg.f
oBQ.wxXCkey=3
cDQ(hEQ,hEQ,oBQ,gg)
gg.f=cur_globalf
}
else _w(fCQ,x[4],180,34)
}
xAQ.wxXCkey=1
_(r,o0P)
oBP.wxXCkey=1
lCP.wxXCkey=1
lCP.wxXCkey=3
aDP.wxXCkey=1
cAP.pop()
return r
}
e_[x[4]]={f:m3,j:[],i:[],ti:[x[5]],ic:[]}
d_[x[6]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx21_XC_16_5()
var oHQ=_v()
_(r,oHQ)
var lIQ=function(tKQ,aJQ,eLQ,gg){
var oNQ=_v()
_(eLQ,oNQ)
if(_oz(z,1,tKQ,aJQ,gg)){oNQ.wxVkey=1
}
oNQ.wxXCkey=1
return eLQ
}
oHQ.wxXCkey=2
_2z(z,0,lIQ,e,s,gg,oHQ,'item','index','')
var cGQ=_v()
_(r,cGQ)
if(_oz(z,2,e,s,gg)){cGQ.wxVkey=1
}
cGQ.wxXCkey=1
return r
}
e_[x[6]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx21_XC_16_6()
return r
}
e_[x[7]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx21_XC_16_7()
var fQQ=_n('view')
_rz(z,fQQ,'class',0,e,s,gg)
var cRQ=_v()
_(fQQ,cRQ)
if(_oz(z,1,e,s,gg)){cRQ.wxVkey=1
var cUQ=_v()
_(cRQ,cUQ)
var oVQ=function(aXQ,lWQ,tYQ,gg){
var b1Q=_v()
_(tYQ,b1Q)
if(_oz(z,5,aXQ,lWQ,gg)){b1Q.wxVkey=1
}
b1Q.wxXCkey=1
return tYQ
}
cUQ.wxXCkey=2
_2z(z,3,oVQ,e,s,gg,cUQ,'tag','index','text')
}
var hSQ=_v()
_(fQQ,hSQ)
if(_oz(z,6,e,s,gg)){hSQ.wxVkey=1
}
var oTQ=_v()
_(fQQ,oTQ)
if(_oz(z,7,e,s,gg)){oTQ.wxVkey=1
var o2Q=_v()
_(oTQ,o2Q)
if(_oz(z,8,e,s,gg)){o2Q.wxVkey=1
}
o2Q.wxXCkey=1
}
cRQ.wxXCkey=1
hSQ.wxXCkey=1
oTQ.wxXCkey=1
_(r,fQQ)
return r
}
e_[x[8]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx21_XC_16_8()
var o4Q=_v()
_(r,o4Q)
if(_oz(z,0,e,s,gg)){o4Q.wxVkey=1
}
o4Q.wxXCkey=1
return r
}
e_[x[9]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx21_XC_16_9()
var c6Q=_mz(z,'cModal',['bind:cancel',0,'bind:confirm',1,'bodyContent',1,'bodyTitle',2,'btnCol',3,'cancelText',4,'confirmText',5,'isShow',6,'titleClass',7],[],e,s,gg)
_(r,c6Q)
return r
}
e_[x[10]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
d_[x[11]]["swiper-img"]=function(e,s,r,gg){
var z=gz$gwx21_XC_16_10()
var b=x[11]+':swiper-img'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlayer/roomlayer.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,142,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtap',143,'class',1],[],e,s,gg)
var oD=_mz(z,'swiper',['skipHiddenItemLayout',-1,'snapToEdge',-1,'bindchange',145,'class',1,'current',2,'data-index',3,'data-suitetype',4,'data-type',5,'nextMargin',6],[],e,s,gg)
var fE=_v()
_(oD,fE)
var cF=function(oH,hG,cI,gg){
var lK=_mz(z,'cimage',['bindtap',154,'c_className',1,'data-index',2,'data-type',3,'data-url',4,'mode',5,'onImageerror',6,'src',7],[],oH,hG,gg)
_(cI,lK)
return cI
}
fE.wxXCkey=4
_2z(z,153,cF,e,s,gg,fE,'item','subIndex','')
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[11]]["vip-free-exchange"]=function(e,s,r,gg){
var z=gz$gwx21_XC_16_10()
var b=x[11]+':vip-free-exchange'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlayer/roomlayer.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,163,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[11]]["complex-bed"]=function(e,s,r,gg){
var z=gz$gwx21_XC_16_10()
var b=x[11]+':complex-bed'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlayer/roomlayer.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,165,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_n('view')
_rz(z,cI,'class',169,cF,fE,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,170,cF,fE,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
var aL=function(eN,tM,bO,gg){
var xQ=_n('view')
_rz(z,xQ,'class',174,eN,tM,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,175,eN,tM,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
var cT=function(oV,hU,cW,gg){
var lY=_v()
_(cW,lY)
if(_oz(z,178,oV,hU,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
return cW
}
fS.wxXCkey=2
_2z(z,177,cT,eN,tM,gg,fS,'childBed','index','')
oR.wxXCkey=1
_(bO,xQ)
return bO
}
lK.wxXCkey=2
_2z(z,172,aL,cF,fE,gg,lK,'bed','index','subTitle')
oJ.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,167,oD,e,s,gg,xC,'roomBed','index','roomName')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[11]]["member-reward"]=function(e,s,r,gg){
var z=gz$gwx21_XC_16_10()
var b=x[11]+':member-reward'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlayer/roomlayer.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,180,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx21_XC_16_10()
var o8Q=e_[x[11]].i
_ai(o8Q,x[12],e_,x[11],1,1)
_ai(o8Q,x[13],e_,x[11],2,2)
_ai(o8Q,x[14],e_,x[11],3,2)
var c9Q=_v()
_(r,c9Q)
if(_oz(z,0,e,s,gg)){c9Q.wxVkey=1
var o0Q=_mz(z,'view',['catchtouchmove',1,'class',1,'data-expose',2,'style',3],[],e,s,gg)
var lAR=_v()
_(o0Q,lAR)
if(_oz(z,5,e,s,gg)){lAR.wxVkey=1
var tCR=_v()
_(lAR,tCR)
if(_oz(z,6,e,s,gg)){tCR.wxVkey=1
}
tCR.wxXCkey=1
}
var eDR=_mz(z,'scroll-view',['enhanced',-1,'scrollWithAnimation',-1,'scrollY',-1,'bindscroll',7,'class',1,'scrollIntoView',2,'showScrollbar',3],[],e,s,gg)
var bER=_v()
_(eDR,bER)
if(_oz(z,11,e,s,gg)){bER.wxVkey=1
}
var oFR=_v()
_(eDR,oFR)
if(_oz(z,12,e,s,gg)){oFR.wxVkey=1
var aPR=_mz(z,'room-special',['bind:roomSceneLayerClick',13,'name',1,'roomAtmosphereInfo',2,'subRoom',3],[],e,s,gg)
_(oFR,aPR)
}
var xGR=_v()
_(eDR,xGR)
if(_oz(z,17,e,s,gg)){xGR.wxVkey=1
}
var tQR=_v()
_(eDR,tQR)
var eRR=_oz(z,19,e,s,gg)
var bSR=_gd(x[11],eRR,e_,d_)
if(bSR){
var oTR=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
tQR.wxXCkey=3
bSR(oTR,oTR,tQR,gg)
gg.f=cur_globalf
}
else _w(eRR,x[11],57,26)
var oHR=_v()
_(eDR,oHR)
if(_oz(z,20,e,s,gg)){oHR.wxVkey=1
}
var fIR=_v()
_(eDR,fIR)
if(_oz(z,21,e,s,gg)){fIR.wxVkey=1
var xUR=_n('view')
_rz(z,xUR,'class',22,e,s,gg)
var oVR=_v()
_(xUR,oVR)
if(_oz(z,23,e,s,gg)){oVR.wxVkey=1
}
var fWR=_v()
_(xUR,fWR)
if(_oz(z,24,e,s,gg)){fWR.wxVkey=1
}
oVR.wxXCkey=1
fWR.wxXCkey=1
_(fIR,xUR)
}
var cJR=_v()
_(eDR,cJR)
if(_oz(z,25,e,s,gg)){cJR.wxVkey=1
var cXR=_n('view')
_rz(z,cXR,'class',26,e,s,gg)
var hYR=_v()
_(cXR,hYR)
if(_oz(z,28,e,s,gg)){hYR.wxVkey=1
}
var oZR=_v()
_(cXR,oZR)
if(_oz(z,29,e,s,gg)){oZR.wxVkey=1
}
hYR.wxXCkey=1
oZR.wxXCkey=1
_(cJR,cXR)
}
var hKR=_v()
_(eDR,hKR)
if(_oz(z,30,e,s,gg)){hKR.wxVkey=1
var c1R=_mz(z,'room-special',['bind:roomSceneLayerClick',31,'name',1,'roomAtmosphereInfo',2,'subRoom',3],[],e,s,gg)
_(hKR,c1R)
}
var o2R=_n('view')
_rz(z,o2R,'class',35,e,s,gg)
var l3R=_n('view')
_rz(z,l3R,'class',36,e,s,gg)
var a4R=_v()
_(l3R,a4R)
if(_oz(z,37,e,s,gg)){a4R.wxVkey=1
var x9R=_v()
_(a4R,x9R)
if(_oz(z,38,e,s,gg)){x9R.wxVkey=1
}
x9R.wxXCkey=1
}
var t5R=_v()
_(l3R,t5R)
if(_oz(z,39,e,s,gg)){t5R.wxVkey=1
var o0R=_v()
_(t5R,o0R)
if(_oz(z,40,e,s,gg)){o0R.wxVkey=1
}
o0R.wxXCkey=1
}
var e6R=_v()
_(l3R,e6R)
if(_oz(z,41,e,s,gg)){e6R.wxVkey=1
var fAS=_v()
_(e6R,fAS)
if(_oz(z,42,e,s,gg)){fAS.wxVkey=1
}
fAS.wxXCkey=1
}
var b7R=_v()
_(l3R,b7R)
if(_oz(z,43,e,s,gg)){b7R.wxVkey=1
var cBS=_v()
_(b7R,cBS)
if(_oz(z,44,e,s,gg)){cBS.wxVkey=1
}
cBS.wxXCkey=1
}
var o8R=_v()
_(l3R,o8R)
if(_oz(z,45,e,s,gg)){o8R.wxVkey=1
var hCS=_v()
_(o8R,hCS)
if(_oz(z,46,e,s,gg)){hCS.wxVkey=1
}
hCS.wxXCkey=1
}
a4R.wxXCkey=1
t5R.wxXCkey=1
e6R.wxXCkey=1
b7R.wxXCkey=1
o8R.wxXCkey=1
_(o2R,l3R)
var oDS=_n('view')
_rz(z,oDS,'class',47,e,s,gg)
var cES=_v()
_(oDS,cES)
if(_oz(z,48,e,s,gg)){cES.wxVkey=1
var aHS=_v()
_(cES,aHS)
if(_oz(z,49,e,s,gg)){aHS.wxVkey=1
}
var tIS=_v()
_(cES,tIS)
var eJS=_oz(z,51,e,s,gg)
var bKS=_gd(x[11],eJS,e_,d_)
if(bKS){
var oLS=_1z(z,50,e,s,gg) || {}
var cur_globalf=gg.f
tIS.wxXCkey=3
bKS(oLS,oLS,tIS,gg)
gg.f=cur_globalf
}
else _w(eJS,x[11],126,30)
aHS.wxXCkey=1
}
else if(_oz(z,52,e,s,gg)){cES.wxVkey=2
var xMS=_v()
_(cES,xMS)
if(_oz(z,53,e,s,gg)){xMS.wxVkey=1
}
xMS.wxXCkey=1
}
var oFS=_v()
_(oDS,oFS)
if(_oz(z,54,e,s,gg)){oFS.wxVkey=1
var oNS=_n('view')
_rz(z,oNS,'class',55,e,s,gg)
var fOS=_v()
_(oNS,fOS)
if(_oz(z,56,e,s,gg)){fOS.wxVkey=1
}
var cPS=_n('view')
_rz(z,cPS,'class',57,e,s,gg)
var hQS=_v()
_(cPS,hQS)
if(_oz(z,58,e,s,gg)){hQS.wxVkey=1
var oTS=_v()
_(hQS,oTS)
var lUS=_oz(z,60,e,s,gg)
var aVS=_gd(x[11],lUS,e_,d_)
if(aVS){
var tWS=_1z(z,59,e,s,gg) || {}
var cur_globalf=gg.f
oTS.wxXCkey=3
aVS(tWS,tWS,oTS,gg)
gg.f=cur_globalf
}
else _w(lUS,x[11],140,38)
}
else{hQS.wxVkey=2
var eXS=_v()
_(hQS,eXS)
if(_oz(z,61,e,s,gg)){eXS.wxVkey=1
}
var bYS=_v()
_(hQS,bYS)
if(_oz(z,62,e,s,gg)){bYS.wxVkey=1
var oZS=_v()
_(bYS,oZS)
var x1S=function(f3S,o2S,c4S,gg){
var o6S=_v()
_(c4S,o6S)
if(_oz(z,64,f3S,o2S,gg)){o6S.wxVkey=1
}
o6S.wxXCkey=1
return c4S
}
oZS.wxXCkey=2
_2z(z,63,x1S,e,s,gg,oZS,'item','index','')
}
eXS.wxXCkey=1
bYS.wxXCkey=1
}
var oRS=_v()
_(cPS,oRS)
if(_oz(z,65,e,s,gg)){oRS.wxVkey=1
}
var cSS=_v()
_(cPS,cSS)
if(_oz(z,66,e,s,gg)){cSS.wxVkey=1
}
hQS.wxXCkey=1
oRS.wxXCkey=1
cSS.wxXCkey=1
_(oNS,cPS)
fOS.wxXCkey=1
_(oFS,oNS)
}
var c7S=_v()
_(oDS,c7S)
var o8S=function(a0S,l9S,tAT,gg){
var bCT=_mz(z,'view',['class',70,'hidden',1],[],a0S,l9S,gg)
var oDT=_v()
_(bCT,oDT)
if(_oz(z,72,a0S,l9S,gg)){oDT.wxVkey=1
}
var xET=_v()
_(bCT,xET)
var oFT=function(cHT,fGT,hIT,gg){
var cKT=_n('view')
_rz(z,cKT,'class',75,cHT,fGT,gg)
var oLT=_v()
_(cKT,oLT)
if(_oz(z,76,cHT,fGT,gg)){oLT.wxVkey=1
}
var lMT=_v()
_(cKT,lMT)
if(_oz(z,77,cHT,fGT,gg)){lMT.wxVkey=1
}
var aNT=_v()
_(cKT,aNT)
if(_oz(z,78,cHT,fGT,gg)){aNT.wxVkey=1
}
var tOT=_v()
_(cKT,tOT)
if(_oz(z,79,cHT,fGT,gg)){tOT.wxVkey=1
}
var ePT=_v()
_(cKT,ePT)
if(_oz(z,80,cHT,fGT,gg)){ePT.wxVkey=1
}
oLT.wxXCkey=1
lMT.wxXCkey=1
aNT.wxXCkey=1
tOT.wxXCkey=1
ePT.wxXCkey=1
_(hIT,cKT)
return hIT
}
xET.wxXCkey=2
_2z(z,73,oFT,a0S,l9S,gg,xET,'item','index','item.id')
oDT.wxXCkey=1
_(tAT,bCT)
return tAT
}
c7S.wxXCkey=2
_2z(z,68,o8S,e,s,gg,c7S,'facility','index','facility.categoryId')
var lGS=_v()
_(oDS,lGS)
if(_oz(z,81,e,s,gg)){lGS.wxVkey=1
}
cES.wxXCkey=1
oFS.wxXCkey=1
lGS.wxXCkey=1
_(o2R,oDS)
_(eDR,o2R)
var oLR=_v()
_(eDR,oLR)
if(_oz(z,82,e,s,gg)){oLR.wxVkey=1
var bQT=_n('gift-info')
_rz(z,bQT,'giftInfo',83,e,s,gg)
_(oLR,bQT)
}
var cMR=_v()
_(eDR,cMR)
if(_oz(z,84,e,s,gg)){cMR.wxVkey=1
var oRT=_v()
_(cMR,oRT)
var xST=function(fUT,oTT,cVT,gg){
var oXT=_v()
_(cVT,oXT)
if(_oz(z,87,fUT,oTT,gg)){oXT.wxVkey=1
var cYT=_v()
_(oXT,cYT)
var oZT=function(a2T,l1T,t3T,gg){
var b5T=_n('view')
_rz(z,b5T,'class',92,a2T,l1T,gg)
var o6T=_v()
_(b5T,o6T)
var x7T=_oz(z,94,a2T,l1T,gg)
var o8T=_gd(x[11],x7T,e_,d_)
if(o8T){
var f9T=_1z(z,93,a2T,l1T,gg) || {}
var cur_globalf=gg.f
o6T.wxXCkey=3
o8T(f9T,f9T,o6T,gg)
gg.f=cur_globalf
}
else _w(x7T,x[11],202,34)
var c0T=_v()
_(b5T,c0T)
var hAU=_oz(z,96,a2T,l1T,gg)
var oBU=_gd(x[11],hAU,e_,d_)
if(oBU){
var cCU=_1z(z,95,a2T,l1T,gg) || {}
var cur_globalf=gg.f
c0T.wxXCkey=3
oBU(cCU,cCU,c0T,gg)
gg.f=cur_globalf
}
else _w(hAU,x[11],208,34)
_(t3T,b5T)
return t3T
}
cYT.wxXCkey=2
_2z(z,90,oZT,fUT,oTT,gg,cYT,'xItem','index','xItem.xProID')
}
oXT.wxXCkey=1
return cVT
}
oRT.wxXCkey=2
_2z(z,86,xST,e,s,gg,oRT,'packageItem','index','')
}
var oNR=_v()
_(eDR,oNR)
if(_oz(z,97,e,s,gg)){oNR.wxVkey=1
var oDU=_v()
_(oNR,oDU)
var lEU=_oz(z,99,e,s,gg)
var aFU=_gd(x[11],lEU,e_,d_)
if(aFU){
var tGU=_1z(z,98,e,s,gg) || {}
var cur_globalf=gg.f
oDU.wxXCkey=3
aFU(tGU,tGU,oDU,gg)
gg.f=cur_globalf
}
else _w(lEU,x[11],216,26)
}
else{oNR.wxVkey=2
var eHU=_v()
_(oNR,eHU)
if(_oz(z,100,e,s,gg)){eHU.wxVkey=1
}
eHU.wxXCkey=1
}
var bIU=_n('view')
_rz(z,bIU,'class',101,e,s,gg)
var oJU=_v()
_(bIU,oJU)
if(_oz(z,102,e,s,gg)){oJU.wxVkey=1
}
var xKU=_v()
_(bIU,xKU)
if(_oz(z,103,e,s,gg)){xKU.wxVkey=1
var cQU=_v()
_(xKU,cQU)
if(_oz(z,104,e,s,gg)){cQU.wxVkey=1
var aTU=_v()
_(cQU,aTU)
var tUU=_oz(z,106,e,s,gg)
var eVU=_gd(x[11],tUU,e_,d_)
if(eVU){
var bWU=_1z(z,105,e,s,gg) || {}
var cur_globalf=gg.f
aTU.wxXCkey=3
eVU(bWU,bWU,aTU,gg)
gg.f=cur_globalf
}
else _w(tUU,x[11],250,85)
}
var oRU=_v()
_(xKU,oRU)
if(_oz(z,107,e,s,gg)){oRU.wxVkey=1
}
var lSU=_v()
_(xKU,lSU)
if(_oz(z,108,e,s,gg)){lSU.wxVkey=1
}
cQU.wxXCkey=1
oRU.wxXCkey=1
lSU.wxXCkey=1
}
var oLU=_v()
_(bIU,oLU)
if(_oz(z,109,e,s,gg)){oLU.wxVkey=1
}
var fMU=_v()
_(bIU,fMU)
if(_oz(z,110,e,s,gg)){fMU.wxVkey=1
}
var cNU=_v()
_(bIU,cNU)
if(_oz(z,111,e,s,gg)){cNU.wxVkey=1
}
var hOU=_v()
_(bIU,hOU)
if(_oz(z,112,e,s,gg)){hOU.wxVkey=1
var oXU=_v()
_(hOU,oXU)
var xYU=_oz(z,114,e,s,gg)
var oZU=_gd(x[11],xYU,e_,d_)
if(oZU){
var f1U=_1z(z,113,e,s,gg) || {}
var cur_globalf=gg.f
oXU.wxXCkey=3
oZU(f1U,f1U,oXU,gg)
gg.f=cur_globalf
}
else _w(xYU,x[11],293,30)
}
else if(_oz(z,115,e,s,gg)){hOU.wxVkey=2
}
var oPU=_v()
_(bIU,oPU)
if(_oz(z,116,e,s,gg)){oPU.wxVkey=1
var h3U=_v()
_(oPU,h3U)
var o4U=function(o6U,c5U,l7U,gg){
var t9U=_v()
_(l7U,t9U)
if(_oz(z,120,o6U,c5U,gg)){t9U.wxVkey=1
}
var e0U=_v()
_(l7U,e0U)
if(_oz(z,121,o6U,c5U,gg)){e0U.wxVkey=1
var oBV=_v()
_(e0U,oBV)
var xCV=function(fEV,oDV,cFV,gg){
var oHV=_n('view')
_rz(z,oHV,'class',126,fEV,oDV,gg)
var cIV=_v()
_(oHV,cIV)
if(_oz(z,127,fEV,oDV,gg)){cIV.wxVkey=1
}
var oJV=_v()
_(oHV,oJV)
if(_oz(z,128,fEV,oDV,gg)){oJV.wxVkey=1
}
cIV.wxXCkey=1
oJV.wxXCkey=1
_(cFV,oHV)
return cFV
}
oBV.wxXCkey=2
_2z(z,124,xCV,o6U,c5U,gg,oBV,'descItem','subIndex','*this')
}
var bAV=_v()
_(l7U,bAV)
if(_oz(z,129,o6U,c5U,gg)){bAV.wxVkey=1
var lKV=_v()
_(bAV,lKV)
var aLV=function(eNV,tMV,bOV,gg){
var xQV=_n('view')
_rz(z,xQV,'class',133,eNV,tMV,gg)
var oRV=_v()
_(xQV,oRV)
if(_oz(z,134,eNV,tMV,gg)){oRV.wxVkey=1
}
var fSV=_v()
_(xQV,fSV)
if(_oz(z,135,eNV,tMV,gg)){fSV.wxVkey=1
}
oRV.wxXCkey=1
fSV.wxXCkey=1
_(bOV,xQV)
return bOV
}
lKV.wxXCkey=2
_2z(z,131,aLV,o6U,c5U,gg,lKV,'tabItem','index','*this')
}
t9U.wxXCkey=1
e0U.wxXCkey=1
bAV.wxXCkey=1
return l7U
}
h3U.wxXCkey=2
_2z(z,118,o4U,e,s,gg,h3U,'subCategoryItem','index','')
var c2U=_v()
_(oPU,c2U)
if(_oz(z,136,e,s,gg)){c2U.wxVkey=1
}
c2U.wxXCkey=1
}
oJU.wxXCkey=1
xKU.wxXCkey=1
oLU.wxXCkey=1
fMU.wxXCkey=1
cNU.wxXCkey=1
hOU.wxXCkey=1
oPU.wxXCkey=1
_(eDR,bIU)
var lOR=_v()
_(eDR,lOR)
if(_oz(z,137,e,s,gg)){lOR.wxVkey=1
var cTV=_v()
_(lOR,cTV)
var hUV=_oz(z,139,e,s,gg)
var oVV=_gd(x[11],hUV,e_,d_)
if(oVV){
var cWV=_1z(z,138,e,s,gg) || {}
var cur_globalf=gg.f
cTV.wxXCkey=3
oVV(cWV,cWV,cTV,gg)
gg.f=cur_globalf
}
else _w(hUV,x[11],347,26)
}
bER.wxXCkey=1
oFR.wxXCkey=1
oFR.wxXCkey=3
xGR.wxXCkey=1
oHR.wxXCkey=1
fIR.wxXCkey=1
cJR.wxXCkey=1
hKR.wxXCkey=1
hKR.wxXCkey=3
oLR.wxXCkey=1
oLR.wxXCkey=3
cMR.wxXCkey=1
oNR.wxXCkey=1
lOR.wxXCkey=1
_(o0Q,eDR)
var aBR=_v()
_(o0Q,aBR)
if(_oz(z,140,e,s,gg)){aBR.wxVkey=1
}
var oXV=_n('slot')
_(o0Q,oXV)
lAR.wxXCkey=1
aBR.wxXCkey=1
_(c9Q,o0Q)
}
c9Q.wxXCkey=1
c9Q.wxXCkey=3
o8Q.pop()
o8Q.pop()
o8Q.pop()
return r
}
e_[x[11]]={f:m9,j:[],i:[],ti:[x[12],x[13],x[14]],ic:[]}
d_[x[15]]={}
d_[x[15]]["room-layer-bottom"]=function(e,s,r,gg){
var z=gz$gwx21_XC_16_11()
var b=x[15]+':room-layer-bottom'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/roomlist/index.wxml"],"",1)
if(p_[b]){_wl(b,x[15]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',80,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,81,e,s,gg)){xC.wxVkey=1
}
var oD=_n('view')
_rz(z,oD,'class',82,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,83,e,s,gg)){fE.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',84,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',85,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,86,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,87,e,s,gg)){oJ.wxVkey=1
}
var lK=_n('text')
_rz(z,lK,'class',88,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,89,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
var eN=_oz(z,91,e,s,gg)
var bO=_gd(x[15],eN,e_,d_)
if(bO){
var oP=_1z(z,90,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[15],150,42)
aL.wxXCkey=1
_(oH,lK)
cI.wxXCkey=1
oJ.wxXCkey=1
_(cF,oH)
var xQ=_v()
_(cF,xQ)
var oR=_oz(z,93,e,s,gg)
var fS=_gd(x[15],oR,e_,d_)
if(fS){
var cT=_1z(z,92,e,s,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[15],153,34)
var hG=_v()
_(cF,hG)
if(_oz(z,94,e,s,gg)){hG.wxVkey=1
var hU=_mz(z,'view',['catchtap',95,'data-ubt-key',1,'id',2],[],e,s,gg)
var oV=_mz(z,'price-tag-new',['priceCalcItems',98,'roomMultiPointInfo',1],[],e,s,gg)
_(hU,oV)
_(hG,hU)
}
hG.wxXCkey=1
hG.wxXCkey=3
_(fE,cF)
}
var cW=_mz(z,'view',['bindtap',100,'data-ubt-key',1],[],e,s,gg)
var oX=_v()
_(cW,oX)
var lY=_oz(z,103,e,s,gg)
var aZ=_gd(x[15],lY,e_,d_)
if(aZ){
var t1=_1z(z,102,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[15],161,34)
_(oD,cW)
fE.wxXCkey=1
fE.wxXCkey=3
_(oB,oD)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx21_XC_16_11()
var aZV=e_[x[15]].i
_ai(aZV,x[16],e_,x[15],1,1)
_ai(aZV,x[17],e_,x[15],2,2)
_ai(aZV,x[18],e_,x[15],3,2)
_ai(aZV,x[19],e_,x[15],4,2)
_ai(aZV,x[3],e_,x[15],5,2)
var b3V=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var o4V=_v()
_(b3V,o4V)
if(_oz(z,2,e,s,gg)){o4V.wxVkey=1
var o6V=_v()
_(o4V,o6V)
var f7V=_oz(z,4,e,s,gg)
var c8V=_gd(x[15],f7V,e_,d_)
if(c8V){
var h9V=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
o6V.wxXCkey=3
c8V(h9V,h9V,o6V,gg)
gg.f=cur_globalf
}
else _w(f7V,x[15],12,22)
}
else if(_oz(z,5,e,s,gg)){o4V.wxVkey=2
var o0V=_v()
_(o4V,o0V)
var cAW=_oz(z,7,e,s,gg)
var oBW=_gd(x[15],cAW,e_,d_)
if(oBW){
var lCW=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
o0V.wxXCkey=3
oBW(lCW,lCW,o0V,gg)
gg.f=cur_globalf
}
else _w(cAW,x[15],16,22)
}
var x5V=_v()
_(b3V,x5V)
if(_oz(z,8,e,s,gg)){x5V.wxVkey=1
var aDW=_v()
_(x5V,aDW)
var tEW=_oz(z,10,e,s,gg)
var eFW=_gd(x[15],tEW,e_,d_)
if(eFW){
var bGW=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
aDW.wxXCkey=3
eFW(bGW,bGW,aDW,gg)
gg.f=cur_globalf
}
else _w(tEW,x[15],19,90)
}
var oHW=_v()
_(b3V,oHW)
var xIW=_oz(z,12,e,s,gg)
var oJW=_gd(x[15],xIW,e_,d_)
if(oJW){
var fKW=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
oHW.wxXCkey=3
oJW(fKW,fKW,oHW,gg)
gg.f=cur_globalf
}
else _w(xIW,x[15],21,18)
var cLW=_mz(z,'view',['class',13,'id',1],[],e,s,gg)
var hMW=_v()
_(cLW,hMW)
if(_oz(z,15,e,s,gg)){hMW.wxVkey=1
}
var oNW=_v()
_(cLW,oNW)
if(_oz(z,16,e,s,gg)){oNW.wxVkey=1
}
else{oNW.wxVkey=2
var cOW=_v()
_(oNW,cOW)
if(_oz(z,17,e,s,gg)){cOW.wxVkey=1
var tSW=_v()
_(cOW,tSW)
var eTW=_oz(z,19,e,s,gg)
var bUW=_gd(x[15],eTW,e_,d_)
if(bUW){
var oVW=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
tSW.wxXCkey=3
bUW(oVW,oVW,tSW,gg)
gg.f=cur_globalf
}
else _w(eTW,x[15],36,26)
}
var oPW=_v()
_(oNW,oPW)
if(_oz(z,20,e,s,gg)){oPW.wxVkey=1
var xWW=_v()
_(oPW,xWW)
var oXW=_oz(z,22,e,s,gg)
var fYW=_gd(x[15],oXW,e_,d_)
if(fYW){
var cZW=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
xWW.wxXCkey=3
fYW(cZW,cZW,xWW,gg)
gg.f=cur_globalf
}
else _w(oXW,x[15],42,22)
}
var lQW=_v()
_(oNW,lQW)
if(_oz(z,23,e,s,gg)){lQW.wxVkey=1
var h1W=_v()
_(lQW,h1W)
var o2W=function(o4W,c3W,l5W,gg){
var t7W=_v()
_(l5W,t7W)
if(_oz(z,27,o4W,c3W,gg)){t7W.wxVkey=1
var e8W=_v()
_(t7W,e8W)
var b9W=_oz(z,29,o4W,c3W,gg)
var o0W=_gd(x[15],b9W,e_,d_)
if(o0W){
var xAX=_1z(z,28,o4W,c3W,gg) || {}
var cur_globalf=gg.f
e8W.wxXCkey=3
o0W(xAX,xAX,e8W,gg)
gg.f=cur_globalf
}
else _w(b9W,x[15],49,26)
}
t7W.wxXCkey=1
return l5W
}
h1W.wxXCkey=2
_2z(z,25,o2W,e,s,gg,h1W,'item','tIndex','id')
}
else if(_oz(z,30,e,s,gg)){lQW.wxVkey=2
var fCX=_v()
_(lQW,fCX)
var cDX=function(oFX,hEX,cGX,gg){
var lIX=_n('view')
_rz(z,lIX,'class',34,oFX,hEX,gg)
var aJX=_v()
_(lIX,aJX)
var tKX=_oz(z,36,oFX,hEX,gg)
var eLX=_gd(x[15],tKX,e_,d_)
if(eLX){
var bMX=_1z(z,35,oFX,hEX,gg) || {}
var cur_globalf=gg.f
aJX.wxXCkey=3
eLX(bMX,bMX,aJX,gg)
gg.f=cur_globalf
}
else _w(tKX,x[15],58,30)
var oNX=_mz(z,'view',['class',37,'hidden',1],[],oFX,hEX,gg)
var oPX=_v()
_(oNX,oPX)
var fQX=function(hSX,cRX,oTX,gg){
var oVX=_v()
_(oTX,oVX)
var lWX=_oz(z,43,hSX,cRX,gg)
var aXX=_gd(x[15],lWX,e_,d_)
if(aXX){
var tYX=_1z(z,42,hSX,cRX,gg) || {}
var cur_globalf=gg.f
oVX.wxXCkey=3
aXX(tYX,tYX,oVX,gg)
gg.f=cur_globalf
}
else _w(lWX,x[15],63,38)
return oTX
}
oPX.wxXCkey=2
_2z(z,40,fQX,oFX,hEX,gg,oPX,'sub','index','sub.id')
var xOX=_v()
_(oNX,xOX)
if(_oz(z,44,oFX,hEX,gg)){xOX.wxVkey=1
}
xOX.wxXCkey=1
_(lIX,oNX)
_(cGX,lIX)
return cGX
}
fCX.wxXCkey=2
_2z(z,32,cDX,e,s,gg,fCX,'item','bIndex','id')
var oBX=_v()
_(lQW,oBX)
if(_oz(z,45,e,s,gg)){oBX.wxVkey=1
}
oBX.wxXCkey=1
}
var aRW=_v()
_(oNW,aRW)
if(_oz(z,46,e,s,gg)){aRW.wxVkey=1
var eZX=_v()
_(aRW,eZX)
var b1X=function(x3X,o2X,o4X,gg){
var c6X=_v()
_(o4X,c6X)
var h7X=_oz(z,51,x3X,o2X,gg)
var o8X=_gd(x[15],h7X,e_,d_)
if(o8X){
var c9X=_1z(z,50,x3X,o2X,gg) || {}
var cur_globalf=gg.f
c6X.wxXCkey=3
o8X(c9X,c9X,c6X,gg)
gg.f=cur_globalf
}
else _w(h7X,x[15],87,30)
return o4X
}
eZX.wxXCkey=2
_2z(z,48,b1X,e,s,gg,eZX,'item','hIndex','id')
}
cOW.wxXCkey=1
oPW.wxXCkey=1
lQW.wxXCkey=1
aRW.wxXCkey=1
}
hMW.wxXCkey=1
oNW.wxXCkey=1
_(b3V,cLW)
o4V.wxXCkey=1
x5V.wxXCkey=1
_(r,b3V)
var t1V=_v()
_(r,t1V)
if(_oz(z,52,e,s,gg)){t1V.wxVkey=1
var o0X=_n('pricedesc')
_rz(z,o0X,'isWifi',53,e,s,gg)
_(t1V,o0X)
}
var lAY=_v()
_(r,lAY)
var aBY=_oz(z,55,e,s,gg)
var tCY=_gd(x[15],aBY,e_,d_)
if(tCY){
var eDY=_1z(z,54,e,s,gg) || {}
var cur_globalf=gg.f
lAY.wxXCkey=3
tCY(eDY,eDY,lAY,gg)
gg.f=cur_globalf
}
else _w(aBY,x[15],98,14)
var e2V=_v()
_(r,e2V)
if(_oz(z,56,e,s,gg)){e2V.wxVkey=1
var bEY=_mz(z,'roomlayer',['bind:hiddenLayer',57,'bind:noImageTrace',1,'bind:roomSceneLayerClick',2,'data-id',3,'data-type',4,'from',5,'isIphoneX',6,'isQuickApp',7,'isShown',8,'priceId',9,'room',10,'roomLayerExposeObj',11,'subRoom',12,'totalDays',13],[],e,s,gg)
var oFY=_v()
_(bEY,oFY)
var xGY=_oz(z,72,e,s,gg)
var oHY=_gd(x[15],xGY,e_,d_)
if(oHY){
var fIY=_1z(z,71,e,s,gg) || {}
var cur_globalf=gg.f
oFY.wxXCkey=3
oHY(fIY,fIY,oFY,gg)
gg.f=cur_globalf
}
else _w(xGY,x[15],118,18)
_(e2V,bEY)
}
var cJY=_mz(z,'real-name-pop',['bind:authRealNameCallback',73,'bind:closeRealName',1,'enable',2,'message',3,'promotionID',4,'skey',5],[],e,s,gg)
_(r,cJY)
t1V.wxXCkey=1
t1V.wxXCkey=3
e2V.wxXCkey=1
e2V.wxXCkey=3
aZV.pop()
aZV.pop()
aZV.pop()
aZV.pop()
aZV.pop()
return r
}
e_[x[15]]={f:m10,j:[],i:[],ti:[x[16],x[17],x[18],x[19],x[3]],ic:[]}
d_[x[20]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx21_XC_16_12()
var oLY=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oNY=_mz(z,'view',['catchtap',2,'class',1,'style',2],[],e,s,gg)
var lOY=_v()
_(oNY,lOY)
if(_oz(z,5,e,s,gg)){lOY.wxVkey=1
}
var aPY=_n('view')
var tQY=_v()
_(aPY,tQY)
if(_oz(z,6,e,s,gg)){tQY.wxVkey=1
}
var eRY=_v()
_(aPY,eRY)
if(_oz(z,7,e,s,gg)){eRY.wxVkey=1
}
tQY.wxXCkey=1
eRY.wxXCkey=1
_(oNY,aPY)
lOY.wxXCkey=1
_(oLY,oNY)
var cMY=_v()
_(oLY,cMY)
if(_oz(z,8,e,s,gg)){cMY.wxVkey=1
}
cMY.wxXCkey=1
_(r,oLY)
return r
}
e_[x[20]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
d_[x[21]]["service-info-item"]=function(e,s,r,gg){
var z=gz$gwx21_XC_16_13()
var b=x[21]+':service-info-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/storeservice/storeservice.wxml"],"",1)
if(p_[b]){_wl(b,x[21]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',72,'class',1,'data-id',2],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,75,e,s,gg)){xC.wxVkey=1
var fE=_v()
_(xC,fE)
var cF=_oz(z,77,e,s,gg)
var hG=_gd(x[21],cF,e_,d_)
if(hG){
var oH=_1z(z,76,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[21],101,26)
}
else{xC.wxVkey=2
}
var oD=_v()
_(oB,oD)
if(_oz(z,78,e,s,gg)){oD.wxVkey=1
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
d_[x[21]]["more-service"]=function(e,s,r,gg){
var z=gz$gwx21_XC_16_13()
var b=x[21]+':more-service'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/storeservice/storeservice.wxml"],"",1)
if(p_[b]){_wl(b,x[21]);return}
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
var z=gz$gwx21_XC_16_13()
var oTY=e_[x[21]].i
_ai(oTY,x[22],e_,x[21],1,1)
var xUY=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var oVY=_v()
_(xUY,oVY)
if(_oz(z,2,e,s,gg)){oVY.wxVkey=1
var cXY=_v()
_(oVY,cXY)
var hYY=function(c1Y,oZY,o2Y,gg){
var a4Y=_mz(z,'view',['bindtap',6,'class',1,'data-id',2,'style',3],[],c1Y,oZY,gg)
var t5Y=_v()
_(a4Y,t5Y)
if(_oz(z,10,c1Y,oZY,gg)){t5Y.wxVkey=1
}
t5Y.wxXCkey=1
_(o2Y,a4Y)
return o2Y
}
cXY.wxXCkey=2
_2z(z,4,hYY,e,s,gg,cXY,'service','index','id')
}
else{oVY.wxVkey=2
var e6Y=_v()
_(oVY,e6Y)
if(_oz(z,11,e,s,gg)){e6Y.wxVkey=1
var b7Y=_v()
_(e6Y,b7Y)
if(_oz(z,12,e,s,gg)){b7Y.wxVkey=1
}
var o8Y=_n('view')
_rz(z,o8Y,'class',13,e,s,gg)
var o0Y=_n('view')
_rz(z,o0Y,'class',14,e,s,gg)
var fAZ=_v()
_(o0Y,fAZ)
if(_oz(z,15,e,s,gg)){fAZ.wxVkey=1
var cBZ=_v()
_(fAZ,cBZ)
var hCZ=_oz(z,17,e,s,gg)
var oDZ=_gd(x[21],hCZ,e_,d_)
if(oDZ){
var cEZ=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
cBZ.wxXCkey=3
oDZ(cEZ,cEZ,cBZ,gg)
gg.f=cur_globalf
}
else _w(hCZ,x[21],20,38)
}
var oFZ=_n('view')
_rz(z,oFZ,'class',18,e,s,gg)
var aHZ=_v()
_(oFZ,aHZ)
var tIZ=function(bKZ,eJZ,oLZ,gg){
var oNZ=_v()
_(oLZ,oNZ)
var fOZ=_oz(z,23,bKZ,eJZ,gg)
var cPZ=_gd(x[21],fOZ,e_,d_)
if(cPZ){
var hQZ=_1z(z,22,bKZ,eJZ,gg) || {}
var cur_globalf=gg.f
oNZ.wxXCkey=3
cPZ(hQZ,hQZ,oNZ,gg)
gg.f=cur_globalf
}
else _w(fOZ,x[21],25,42)
return oLZ
}
aHZ.wxXCkey=2
_2z(z,20,tIZ,e,s,gg,aHZ,'serviceItem','index','index')
var lGZ=_v()
_(oFZ,lGZ)
if(_oz(z,24,e,s,gg)){lGZ.wxVkey=1
var oRZ=_v()
_(lGZ,oRZ)
if(_oz(z,25,e,s,gg)){oRZ.wxVkey=1
var cSZ=_v()
_(oRZ,cSZ)
var oTZ=_oz(z,27,e,s,gg)
var lUZ=_gd(x[21],oTZ,e_,d_)
if(lUZ){
var aVZ=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
cSZ.wxXCkey=3
lUZ(aVZ,aVZ,cSZ,gg)
gg.f=cur_globalf
}
else _w(oTZ,x[21],30,46)
}
else{oRZ.wxVkey=2
var tWZ=_v()
_(oRZ,tWZ)
var eXZ=_oz(z,29,e,s,gg)
var bYZ=_gd(x[21],eXZ,e_,d_)
if(bYZ){
var oZZ=_1z(z,28,e,s,gg) || {}
var cur_globalf=gg.f
tWZ.wxXCkey=3
bYZ(oZZ,oZZ,tWZ,gg)
gg.f=cur_globalf
}
else _w(eXZ,x[21],34,46)
}
oRZ.wxXCkey=1
}
lGZ.wxXCkey=1
_(o0Y,oFZ)
fAZ.wxXCkey=1
_(o8Y,o0Y)
var x9Y=_v()
_(o8Y,x9Y)
if(_oz(z,30,e,s,gg)){x9Y.wxVkey=1
var x1Z=_v()
_(x9Y,x1Z)
var o2Z=function(c4Z,f3Z,h5Z,gg){
var c7Z=_v()
_(h5Z,c7Z)
var o8Z=function(a0Z,l9Z,tA1,gg){
var bC1=_v()
_(tA1,bC1)
var oD1=_oz(z,38,a0Z,l9Z,gg)
var xE1=_gd(x[21],oD1,e_,d_)
if(xE1){
var oF1=_1z(z,37,a0Z,l9Z,gg) || {}
var cur_globalf=gg.f
bC1.wxXCkey=3
xE1(oF1,oF1,bC1,gg)
gg.f=cur_globalf
}
else _w(oD1,x[21],43,42)
return tA1
}
c7Z.wxXCkey=2
_2z(z,35,o8Z,c4Z,f3Z,gg,c7Z,'innerItem','index','index')
return h5Z
}
x1Z.wxXCkey=2
_2z(z,32,o2Z,e,s,gg,x1Z,'innerList','index','index')
}
x9Y.wxXCkey=1
_(e6Y,o8Y)
b7Y.wxXCkey=1
}
else{e6Y.wxVkey=2
var fG1=_v()
_(e6Y,fG1)
if(_oz(z,39,e,s,gg)){fG1.wxVkey=1
var hI1=_mz(z,'swiper',['bindanimationfinish',40,'catchtouchmove',1,'class',2,'duration',3,'easingFunction',4],[],e,s,gg)
var oJ1=_v()
_(hI1,oJ1)
var cK1=function(lM1,oL1,aN1,gg){
var eP1=_v()
_(aN1,eP1)
var bQ1=function(xS1,oR1,oT1,gg){
var cV1=_mz(z,'view',['catchtap',51,'class',1,'data-id',2,'data-index',3,'data-name',4,'data-page',5],[],xS1,oR1,gg)
var hW1=_v()
_(cV1,hW1)
if(_oz(z,57,xS1,oR1,gg)){hW1.wxVkey=1
}
hW1.wxXCkey=1
_(oT1,cV1)
return oT1
}
eP1.wxXCkey=2
_2z(z,49,bQ1,lM1,oL1,gg,eP1,'func','index','id')
return aN1
}
oJ1.wxXCkey=2
_2z(z,46,cK1,e,s,gg,oJ1,'funcs','index','index1')
_(fG1,hI1)
}
else if(_oz(z,58,e,s,gg)){fG1.wxVkey=2
var oX1=_v()
_(fG1,oX1)
var cY1=function(l11,oZ1,a21,gg){
var e41=_mz(z,'view',['catchtap',62,'class',1,'data-id',2,'data-index',3,'data-name',4,'data-page',5],[],l11,oZ1,gg)
var b51=_v()
_(e41,b51)
if(_oz(z,68,l11,oZ1,gg)){b51.wxVkey=1
}
b51.wxXCkey=1
_(a21,e41)
return a21
}
oX1.wxXCkey=2
_2z(z,60,cY1,e,s,gg,oX1,'func','index','id')
}
var cH1=_v()
_(e6Y,cH1)
if(_oz(z,69,e,s,gg)){cH1.wxVkey=1
}
fG1.wxXCkey=1
cH1.wxXCkey=1
}
e6Y.wxXCkey=1
}
var fWY=_v()
_(xUY,fWY)
if(_oz(z,70,e,s,gg)){fWY.wxVkey=1
}
oVY.wxXCkey=1
fWY.wxXCkey=1
_(r,xUY)
oTY.pop()
return r
}
e_[x[21]]={f:m12,j:[],i:[],ti:[x[22]],ic:[]}
d_[x[23]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx21_XC_16_14()
var x71=_v()
_(r,x71)
if(_oz(z,0,e,s,gg)){x71.wxVkey=1
var o81=_v()
_(x71,o81)
if(_oz(z,1,e,s,gg)){o81.wxVkey=1
}
var f91=_v()
_(x71,f91)
if(_oz(z,2,e,s,gg)){f91.wxVkey=1
var hA2=_v()
_(f91,hA2)
var oB2=function(oD2,cC2,lE2,gg){
var tG2=_v()
_(lE2,tG2)
var eH2=function(oJ2,bI2,xK2,gg){
var fM2=_mz(z,'view',['bindtap',8,'class',1,'data-extinfo',2,'data-id',3,'data-jump',4,'data-location',5,'data-title',6],[],oJ2,bI2,gg)
var cN2=_n('view')
_rz(z,cN2,'class',15,oJ2,bI2,gg)
var hO2=_v()
_(cN2,hO2)
if(_oz(z,16,oJ2,bI2,gg)){hO2.wxVkey=1
}
var oP2=_v()
_(cN2,oP2)
if(_oz(z,17,oJ2,bI2,gg)){oP2.wxVkey=1
}
var cQ2=_v()
_(cN2,cQ2)
if(_oz(z,18,oJ2,bI2,gg)){cQ2.wxVkey=1
}
var oR2=_v()
_(cN2,oR2)
if(_oz(z,19,oJ2,bI2,gg)){oR2.wxVkey=1
}
var lS2=_v()
_(cN2,lS2)
if(_oz(z,20,oJ2,bI2,gg)){lS2.wxVkey=1
}
hO2.wxXCkey=1
oP2.wxXCkey=1
cQ2.wxXCkey=1
oR2.wxXCkey=1
lS2.wxXCkey=1
_(fM2,cN2)
var aT2=_n('view')
_rz(z,aT2,'class',21,oJ2,bI2,gg)
var tU2=_v()
_(aT2,tU2)
if(_oz(z,22,oJ2,bI2,gg)){tU2.wxVkey=1
}
var eV2=_v()
_(aT2,eV2)
if(_oz(z,23,oJ2,bI2,gg)){eV2.wxVkey=1
var oX2=_n('view')
_rz(z,oX2,'class',24,oJ2,bI2,gg)
var xY2=_v()
_(oX2,xY2)
if(_oz(z,25,oJ2,bI2,gg)){xY2.wxVkey=1
}
var oZ2=_v()
_(oX2,oZ2)
if(_oz(z,26,oJ2,bI2,gg)){oZ2.wxVkey=1
}
var f12=_v()
_(oX2,f12)
if(_oz(z,27,oJ2,bI2,gg)){f12.wxVkey=1
}
xY2.wxXCkey=1
oZ2.wxXCkey=1
f12.wxXCkey=1
_(eV2,oX2)
}
var bW2=_v()
_(aT2,bW2)
if(_oz(z,28,oJ2,bI2,gg)){bW2.wxVkey=1
var c22=_n('view')
_rz(z,c22,'class',29,oJ2,bI2,gg)
var h32=_v()
_(c22,h32)
if(_oz(z,30,oJ2,bI2,gg)){h32.wxVkey=1
}
var o42=_v()
_(c22,o42)
if(_oz(z,31,oJ2,bI2,gg)){o42.wxVkey=1
}
h32.wxXCkey=1
o42.wxXCkey=1
_(bW2,c22)
}
tU2.wxXCkey=1
eV2.wxXCkey=1
bW2.wxXCkey=1
_(fM2,aT2)
_(xK2,fM2)
return xK2
}
tG2.wxXCkey=2
_2z(z,6,eH2,oD2,cC2,gg,tG2,'item','index','id')
return lE2
}
hA2.wxXCkey=2
_2z(z,4,oB2,e,s,gg,hA2,'itemName','index','itemName')
}
var c01=_v()
_(x71,c01)
if(_oz(z,32,e,s,gg)){c01.wxVkey=1
}
o81.wxXCkey=1
f91.wxXCkey=1
c01.wxXCkey=1
}
else if(_oz(z,33,e,s,gg)){x71.wxVkey=2
var c52=_n('view')
var o62=_v()
_(c52,o62)
if(_oz(z,34,e,s,gg)){o62.wxVkey=1
}
var l72=_v()
_(c52,l72)
var a82=function(e02,t92,bA3,gg){
var xC3=_v()
_(bA3,xC3)
var oD3=function(cF3,fE3,hG3,gg){
var cI3=_mz(z,'view',['bindtap',40,'class',1,'data-itemdata',2],[],cF3,fE3,gg)
var oJ3=_v()
_(cI3,oJ3)
if(_oz(z,43,cF3,fE3,gg)){oJ3.wxVkey=1
}
var lK3=_n('view')
_rz(z,lK3,'class',44,cF3,fE3,gg)
var aL3=_v()
_(lK3,aL3)
if(_oz(z,45,cF3,fE3,gg)){aL3.wxVkey=1
}
var tM3=_n('view')
_rz(z,tM3,'class',46,cF3,fE3,gg)
var eN3=_v()
_(tM3,eN3)
if(_oz(z,47,cF3,fE3,gg)){eN3.wxVkey=1
}
var bO3=_v()
_(tM3,bO3)
if(_oz(z,48,cF3,fE3,gg)){bO3.wxVkey=1
}
eN3.wxXCkey=1
bO3.wxXCkey=1
_(lK3,tM3)
aL3.wxXCkey=1
_(cI3,lK3)
oJ3.wxXCkey=1
_(hG3,cI3)
return hG3
}
xC3.wxXCkey=2
_2z(z,38,oD3,e02,t92,gg,xC3,'item','index','id')
return bA3
}
l72.wxXCkey=2
_2z(z,36,a82,e,s,gg,l72,'itemName','index','itemName')
o62.wxXCkey=1
_(x71,c52)
}
x71.wxXCkey=1
return r
}
e_[x[23]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
d_[x[24]]["flat-yoyo-toast"]=function(e,s,r,gg){
var z=gz$gwx21_XC_16_15()
var b=x[24]+':flat-yoyo-toast'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/components/yoyoToast/index.wxml"],"",1)
if(p_[b]){_wl(b,x[24]);return}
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
var z=gz$gwx21_XC_16_15()
var xQ3=e_[x[24]].i
_ai(xQ3,x[5],e_,x[24],1,1)
var oR3=_v()
_(r,oR3)
if(_oz(z,0,e,s,gg)){oR3.wxVkey=1
}
var fS3=_v()
_(r,fS3)
if(_oz(z,1,e,s,gg)){fS3.wxVkey=1
}
var cT3=_v()
_(r,cT3)
if(_oz(z,2,e,s,gg)){cT3.wxVkey=1
}
var hU3=_v()
_(r,hU3)
if(_oz(z,3,e,s,gg)){hU3.wxVkey=1
var cW3=_mz(z,'view',['catchtouchmove',4,'class',1,'data-expose',2],[],e,s,gg)
var oX3=_v()
_(cW3,oX3)
var lY3=_oz(z,7,e,s,gg)
var aZ3=_gd(x[24],lY3,e_,d_)
if(aZ3){
var t13={}
var cur_globalf=gg.f
oX3.wxXCkey=3
aZ3(t13,t13,oX3,gg)
gg.f=cur_globalf
}
else _w(lY3,x[24],29,22)
var e23=_mz(z,'view',['catchtap',8,'class',1],[],e,s,gg)
var b33=_v()
_(e23,b33)
var o43=_oz(z,11,e,s,gg)
var x53=_gd(x[24],o43,e_,d_)
if(x53){
var o63=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
b33.wxXCkey=3
x53(o63,o63,b33,gg)
gg.f=cur_globalf
}
else _w(o43,x[24],31,26)
_(cW3,e23)
_(hU3,cW3)
}
var oV3=_v()
_(r,oV3)
if(_oz(z,12,e,s,gg)){oV3.wxVkey=1
var f73=_mz(z,'view',['catchtouchmove',13,'class',1,'data-expose',2],[],e,s,gg)
var c83=_v()
_(f73,c83)
var h93=_oz(z,16,e,s,gg)
var o03=_gd(x[24],h93,e_,d_)
if(o03){
var cA4={}
var cur_globalf=gg.f
c83.wxXCkey=3
o03(cA4,cA4,c83,gg)
gg.f=cur_globalf
}
else _w(h93,x[24],39,22)
_(oV3,f73)
}
oR3.wxXCkey=1
fS3.wxXCkey=1
cT3.wxXCkey=1
hU3.wxXCkey=1
oV3.wxXCkey=1
xQ3.pop()
return r
}
e_[x[24]]={f:m14,j:[],i:[],ti:[x[5]],ic:[]}
d_[x[25]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx21_XC_16_16()
var lC4=_v()
_(r,lC4)
if(_oz(z,0,e,s,gg)){lC4.wxVkey=1
}
lC4.wxXCkey=1
return r
}
e_[x[25]]={f:m15,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/common/components/cMask/cMask.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/common/components/cMask/cMask.wxml'];else __wxAppCode__['pages/hotelplanning/common/components/cMask/cMask.wxml'] = $gwx21_XC_16( './pages/hotelplanning/common/components/cMask/cMask.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/common/components/cModal/cModal.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/common/components/cModal/cModal.wxml'];else __wxAppCode__['pages/hotelplanning/common/components/cModal/cModal.wxml'] = $gwx21_XC_16( './pages/hotelplanning/common/components/cModal/cModal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/coupon/coupon.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/components/coupon/coupon.wxml'];else __wxAppCode__['pages/hotelplanning/components/coupon/coupon.wxml'] = $gwx21_XC_16( './pages/hotelplanning/components/coupon/coupon.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/expanCoupon/expanCoupon.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/components/expanCoupon/expanCoupon.wxml'];else __wxAppCode__['pages/hotelplanning/components/expanCoupon/expanCoupon.wxml'] = $gwx21_XC_16( './pages/hotelplanning/components/expanCoupon/expanCoupon.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/giftinfo/giftinfo.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/components/giftinfo/giftinfo.wxml'];else __wxAppCode__['pages/hotelplanning/components/giftinfo/giftinfo.wxml'] = $gwx21_XC_16( './pages/hotelplanning/components/giftinfo/giftinfo.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/pricedesc/pricedesc.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/components/pricedesc/pricedesc.wxml'];else __wxAppCode__['pages/hotelplanning/components/pricedesc/pricedesc.wxml'] = $gwx21_XC_16( './pages/hotelplanning/components/pricedesc/pricedesc.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/pricetagnew/pricetagnew.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/components/pricetagnew/pricetagnew.wxml'];else __wxAppCode__['pages/hotelplanning/components/pricetagnew/pricetagnew.wxml'] = $gwx21_XC_16( './pages/hotelplanning/components/pricetagnew/pricetagnew.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/qrCodeToast/qrCodeToast.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/components/qrCodeToast/qrCodeToast.wxml'];else __wxAppCode__['pages/hotelplanning/components/qrCodeToast/qrCodeToast.wxml'] = $gwx21_XC_16( './pages/hotelplanning/components/qrCodeToast/qrCodeToast.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/realnamepop/realnamepop.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/components/realnamepop/realnamepop.wxml'];else __wxAppCode__['pages/hotelplanning/components/realnamepop/realnamepop.wxml'] = $gwx21_XC_16( './pages/hotelplanning/components/realnamepop/realnamepop.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/roomlayer/roomlayer.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/components/roomlayer/roomlayer.wxml'];else __wxAppCode__['pages/hotelplanning/components/roomlayer/roomlayer.wxml'] = $gwx21_XC_16( './pages/hotelplanning/components/roomlayer/roomlayer.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/roomlist/index.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/components/roomlist/index.wxml'];else __wxAppCode__['pages/hotelplanning/components/roomlist/index.wxml'] = $gwx21_XC_16( './pages/hotelplanning/components/roomlist/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/specialroom/specialroom.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/components/specialroom/specialroom.wxml'];else __wxAppCode__['pages/hotelplanning/components/specialroom/specialroom.wxml'] = $gwx21_XC_16( './pages/hotelplanning/components/specialroom/specialroom.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/storeservice/storeservice.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/components/storeservice/storeservice.wxml'];else __wxAppCode__['pages/hotelplanning/components/storeservice/storeservice.wxml'] = $gwx21_XC_16( './pages/hotelplanning/components/storeservice/storeservice.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/waterfall/waterfall.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/components/waterfall/waterfall.wxml'];else __wxAppCode__['pages/hotelplanning/components/waterfall/waterfall.wxml'] = $gwx21_XC_16( './pages/hotelplanning/components/waterfall/waterfall.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/yoyoToast/index.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/components/yoyoToast/index.wxml'];else __wxAppCode__['pages/hotelplanning/components/yoyoToast/index.wxml'] = $gwx21_XC_16( './pages/hotelplanning/components/yoyoToast/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/yoyocard/index.wxml'] = [$gwx21_XC_16, './pages/hotelplanning/components/yoyocard/index.wxml'];else __wxAppCode__['pages/hotelplanning/components/yoyocard/index.wxml'] = $gwx21_XC_16( './pages/hotelplanning/components/yoyocard/index.wxml' );
	;__wxRoute = "pages/hotelplanning/common/components/cMask/cMask";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/common/components/cMask/cMask.js";define("pages/hotelplanning/common/components/cMask/cMask.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!0},lockScroll:{type:Boolean,value:!0},zIndex:{type:Number,value:1e3},duration:{type:Number,value:150},fadeIn:{type:Boolean,value:!0}},data:{},methods:{onClick:function(){wx.j("zDn"),this.triggerEvent("click")},noop:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/common/components/cMask/cMask.js'});require("pages/hotelplanning/common/components/cMask/cMask.js");;__wxRoute = "pages/hotelplanning/common/components/cModal/cModal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/common/components/cModal/cModal.js";define("pages/hotelplanning/common/components/cModal/cModal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({externalClasses:["title-class","confirm-btn-class","cancel-btn-class"],properties:{isShow:{type:Boolean,value:!1},bodyTitle:{type:String,value:""},bodyContent:{type:String,value:""},content:{type:String,value:""},confirmText:{type:String,value:"确定"},duration:{type:Number,value:150},isModalAnimate:{type:Boolean,value:!0},animateObj:{type:Object,value:{name:"modalExpand",duration:200,timingFunction:"ease"}},cancelText:{type:String,value:"取消"},cancelBtnHide:{type:Boolean,value:!1},confirmBtnHide:{type:Boolean,value:!1},confirmCloseBtn:{type:Boolean,value:!1},cancelCloseBtn:{type:Boolean,value:!1},width:{type:String,value:"562rpx"},closeOnClickMask:{type:Boolean,value:!0},btnCol:{type:Boolean,value:!1},closeIconType:{type:String,value:""},confirmBtnOpenType:String},data:{animateStyle:""},lifetimes:{attached:function(){var t=this.data.animateObj;this.setData({animateStyle:this.data.isModalAnimate?"animation: ".concat(null==t?void 0:t.name," ").concat(null==t?void 0:t.duration,"ms ").concat(null==t?void 0:t.timingFunction," both;"):""})}},methods:{closeModal:function(){wx.j("YHC"),this.setData({isShow:!1}),this.triggerEvent("close")},onClickMask:function(){wx.j("bes"),this.triggerEvent("click-mask"),this.data.closeOnClickMask&&this.closeModal()},onConfirm:function(){wx.j("3AU"),this.data.confirmCloseBtn&&this.closeModal(),this.triggerEvent("confirm")},onCancel:function(){wx.j("2Aw"),this.data.cancelCloseBtn&&this.closeModal(),this.triggerEvent("cancel")}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/common/components/cModal/cModal.js'});require("pages/hotelplanning/common/components/cModal/cModal.js");;__wxRoute = "pages/hotelplanning/components/coupon/coupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/coupon/coupon.js";define("pages/hotelplanning/components/coupon/coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../@babel/runtime/helpers/defineProperty"),o=require("../../../../@babel/runtime/helpers/toConsumableArray"),i=require("../../../../cwx/cwx.js"),n=t(require("../../common/utils/date.js")),a=t(require("../../common/commonfunc")),s=t(require("../components")),r=t(require("../../common/commonrest")),u=t(require("../../common/Const.js")),c=(t(require("../../common/apis/restapi")),require("./couponlistrest")),l=require("./getcouponrest"),d=(require("../roomlist/detaildata.js"),require("../../common/utils/util.js")),h=require("../../common/market/card.js");Component({properties:{hotelBaseInfo:{type:Object,value:{}},hotelId:{type:String,value:""},source:{type:String,value:""},pageId:{type:String,value:""},sourceFrom:{type:String,value:""},couponType:{type:Number,value:0},discountValue:{type:String,value:""},unionVipType:{type:String,value:""},allianceid:{type:String,value:""},sid:{type:String,value:""},hasLogin:{type:Boolean,value:!1},scanPriceTag:{type:String,value:""},showBenefitList:{type:Boolean,value:!1},checkInDay:{type:String,value:""},checkOutDay:{type:String,value:""},disablePlatformDiscount:Boolean,calendarLimitChooseDay:{type:Number,value:0},rightItemListNew:{type:Array,value:[]},isShowNewCouponStyle:{type:Boolean,value:!1,observer:function(){wx.j("7gM"),i.cwx.sendUbtExpose.refreshObserve(this)}},isYoyoTest:{type:Boolean,value:!1},isFromYoyoWifi:{type:Boolean,value:!1}},data:{inDay:"",outDay:"",timeZoneDate:null,selectMorning:!1,totalDays:1,inDay_disp:[],outDay_disp:[],couponIconList:[{title:"续住不换房",icon:"https://pages.c-ctrip.com/hotels/wechat/market/smz/unionvip/continue-origin-room.png"},{title:"灵活退改",icon:"https://pages.c-ctrip.com/hotels/wechat/market/smz/unionvip/flexible-cancellation.png"},{title:"入住保障",icon:"https://pages.c-ctrip.com/hotels/wechat/market/smz/unionvip/ccupancy-guarantee.png"}],discount:{},needReceive:!0,rightItemListBar:[],rightItemList:[],newCouponInfoList:[],showRoomList:!1,isOrderCode:!1,couponItemList:[],canShowBenefitModal:!1},lifetimes:{ready:function(){this.pageOnload()},attached:function(){i.cwx.sendUbtExpose.observe(this)}},methods:{pageOnload:function(){var t=this;wx.j("yUY");var e=this.data,o=e.source;3===e.couponType||"front-desk"!==o&&"employee"!==o||this.setData({isOrderCode:!0});var a=this.getInDay(),s=this.getOutDay(),r=n.default.TimeZoneDate.create();this.setData({inDay:a,outDay:s,timeZoneDate:r});var u=this.getDateDisp(a),c=this.getDateDisp(s);this.setData({inDay_disp:u,outDay_disp:c}),i.cwx.user.isLogin()&&this.couponListReq().then((function(e){wx.j("QP5"),t.getBenefitInfo(e)}))},checkCouponStatus:function(){var t=this;wx.j("SJE"),this.couponListReq().then((function(e){wx.j("1ut"),t.triggerEvent("reloadRoomList"),t.getBenefitInfo(e)}))},clickReloadCoupon:function(t){var e=this;wx.j("vUh"),t&&t.detail&&(this.data.inDay=t.detail.inDay,this.data.outDay=t.detail.outDay),this.couponListReq().then((function(t){wx.j("PPs"),e.getBenefitInfo(t)}))},couponListReq:function(){wx.j("I0R");var t=this.data,e=t.checkInDay,o=t.checkOutDay,i=t.hotelId,a=t.hotelBaseInfo,s=void 0===a?{}:a,r=t.inDay,u=t.outDay,l={hotelId:parseInt(i,10),pageFrom:2,checkIn:e||r||n.default.today(),checkOut:o||u||n.default.tomorrow(),desCity:s.cityId},d={isOversea:(s||{}).isOversea||0,userCouponGetInfo:l,isFirstPage:0,isNewCoupon:1};return new Promise((function(t){wx.j("aq7"),c.doRequest(d,(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("hyn"),t(e)}),(function(e){wx.j("1MN"),t({})}))}))},getBenefitInfo:function(t){if(wx.j("izk"),t){var e,i=this,n=t.discount,a=void 0===n?{}:n,s=t.needReceive,r=void 0!==s&&s,u=t.newCouponInfoList,c=void 0===u?[]:u,l=t.couponItemList,d=void 0===l?[]:l,h=t.rightItemList,p=void 0===h?[]:h,f=[],m=JSON.parse(JSON.stringify(c));a&&a.discountName&&(c=[{couponTitle:a.discountName,couponUnit:a.discountUnit,couponValue:a.discountValue}].concat(o(c))),c&&(c=c.slice(0,2)),e=c&&c.length||p&&p.length,p&&(f=p.slice(0,2)),d&&d.forEach((function(t){wx.j("SUb"),t.assistActivity&&(t.shareBeforeBinding=t.assistActivity.shareBeforeBinding||!1,t.canStartAssist=t.assistActivity.canStartAssist||!1,t.needIdCardAuth=t.assistActivity.needIdCardAuth||!1,t.shareActivityUrl=t.assistActivity.shareActivityUrl||"",t.assistActivity.assistDetail&&(t.needTotalNum=t.assistActivity.assistDetail.needTotalNum,t.totalNum=t.assistActivity.assistDetail.assistUserList.length||0),t.shareBeforeBinding&&!t.canStartAssist&&(t.needReceive=!1))})),this.setData({discount:a,needReceive:r,newCouponInfoList:c,originNewCouponInfoList:m,couponItemList:d,rightItemList:p,rightItemListBar:f,canShowBenefitModal:e},(function(){wx.j("MXi"),i.logShowTrace()}));var y=this.data.source,g=!(c&&c.length||p&&p.length),D=("wifi-landing"===y||"high-star-aggregate"===y)&&g;this.triggerEvent("updateNoBenefit",{noBenefit:D})}},handleCouponReceive:function(t){var o,n=this;wx.j("ecW");var a=(null==t||null===(o=t.currentTarget)||void 0===o?void 0:o.dataset)||{},s=a.id,r=a.name,u=this.data,c=u.hotelId,l=u.source,h=u.couponItemList,p=d.clone(h);this.logWithUbtTrace("201560",{masterhotelid:c,source:l,promotionContent:r}),this.receiveCouponReq(s,p).then((function(t){wx.j("96p");var o=p.findIndex((function(t){return t.promotionID===s})),a=e({},"couponItemList[".concat(o,"].needReceive"),!1);t.disableDate&&i._.assignIn(a,e({},"couponItemList[".concat(o,"].couponUseRule"),t.disableDate)),n.setData(a),n.addWechatCards(["".concat(s)]),n.triggerEvent("reloadRoomList")})).catch((function(t){}))},handleHelpCoupon:function(t){var e;wx.j("sor");var o=(null==t||null===(e=t.currentTarget)||void 0===e?void 0:e.dataset)||{},n=o.canstartassist,a=void 0!==n&&n,s=o.shareUrl;a&&(i.cwx.navigateTo({url:s}),this.toggleBenefitList())},addWechatCards:function(t){wx.j("ZZ8");var e=this;t&&t.length&&r.default.getWechatSoaSwitch([u.default.WECHAT_CARD_BOUND_COUPON],(function(o){if(wx.j("bOL"),null!=o&&o.result){var n=o.result[u.default.WECHAT_CARD_BOUND_COUPON]||"";if(n){var a=n.split(","),s=t.filter((function(t){return wx.j("MMl"),e._includes(t,a)}));h.addWxCard(e,s,(function(){wx.j("wMB"),i.cwx.showToast({title:"领取成功，已放至您的微信卡包",icon:"none"})}),(function(){wx.j("0Yp"),i.cwx.showToast({title:"领取成功",icon:"none"})}))}}}),"json")},_includes:function(t,e){wx.j("QjJ");var o=!1;if(e)for(var i=0,n=e.length;i<n;i++)if(t===e[i]){o=!0;break}return o},receiveCouponReq:function(t,e){wx.j("wCF");var o=e.find((function(e){return e.promotionID===t}));if(!o)return new Promise((function(t,e){wx.j("B9G"),e()}));var i={promotionId:t,type:o.type,sourceFrom:o.sourceFrom,hotelId:this.data.hotelId};return this.handelTheCoupon(i,t)},handelTheCoupon:function(t,e){var o=this;return wx.j("BW9"),new Promise((function(n,a){wx.j("er2"),l.getCouponById(t,(function(t){wx.j("0sY"),t&&t.responseHead?0===t.responseHead.code?n(t):53===t.responseHead.code?o.onShowRealNamePop({msg:t.responseHead.message,promotionID:e}):(i.cwx.showToast({title:"领券失败",icon:"none"}),a()):(i.cwx.showToast({title:"领券失败",icon:"none"}),a())}),(function(){wx.j("S8q"),console.error("error")}))}))},toHelpGetCoupon:function(t){var e;wx.j("AMu");var o=(null==t||null===(e=t.currentTarget)||void 0===e?void 0:e.dataset)||{},n=o.id,a=o.unitid,s=o.name,r=this.data,u=r.hotelId,c=r.source;this.logWithUbtTrace("201560",{masterhotelid:u,source:c,promotionContent:s}),i.cwx.navigateTo({url:"/pages/market/directory/assistNew/index?activityId="+n+"&assistActivityId="+a})},noop:function(){},logWithUbtTrace:function(t,e){(wx.j("Pu5"),t)&&(i.cwx.sendUbtByPage.ubtTrace||this.ubtTrace)(t,e)},logShowTrace:function(){wx.j("MiL");var t=this.data,e=t.hotelId,o=t.source,i=t.discount,n=t.originNewCouponInfoList,a=t.rightItemList,s=t.isOrderCode;if(i&&i.discountName||n&&n.length||a&&a.length){var r=s?2:4;this.logWithUbtTrace("194558",{masterhotelid:e,source:o,couponshow:r,is85discountShow:i&&i.discountName?1:0,isCouponCardShow:n&&n.length?1:0,isHotelInterestCardShow:a&&a.length?1:0,coupon_id:JSON.stringify((null==n?void 0:n.map((function(t){return t.couponFrom})))||[])})}},showCalender:function(){wx.j("P60");var t={inDay:this.data.inDay,outDay:this.data.outDay},e=n.default.addDay(n.default.today(),365);s.default.calendar(Object.assign({inDay:n.default.formatTime("yyyy-M-d",n.default.parse(t.inDay)),endDate:e,timeZoneDate:this.data.timeZoneDate,title:"选择日期",isMorning:this.data.isMorning,source:"wifi-connect",maxStayDays:this.data.calendarLimitChooseDay},{outDay:n.default.formatTime("yyyy-M-d",n.default.parse(t.outDay))}),this.calendarChoseBack.bind(this))},calendarChoseBack:function(t){wx.j("9BI");var e=t||{},o=e.inDay,i=e.outDay,a={};a.inDay=n.default.formatTime("yyyy-MM-dd",n.default.parse(o)),a.outDay=n.default.formatTime("yyyy-MM-dd",n.default.parse(i));var s=this.data.timeZoneDate&&this.data.timeZoneDate.yesterday();this.data.selectMorning=this.data.selectMorning&&a.inDay===s,a=this.checkOutDay(a),this.data.inDay=a.inDay,this.data.outDay=a.outDay,this.clickReloadCoupon(),this.resetDate()},checkOutDay:function(t){wx.j("M8S");var e={inDay:t.inDay,outDay:t.outDay},o=n.default.parse(e.inDay);return n.default.parse(e.outDay)<=o&&(e.outDay=n.default.addDay(e.inDay,1)),e},resetDate:function(t){wx.j("0JQ"),t=t||this.data;var e=this.data.inDay,o=this.data.outDay;t.inDay_disp=this.getDateDisp(e),t.outDay_disp=this.getDateDisp(o),t.totalDays=n.default.calDays(e,o),this.__isOneDay(),this.setData(t)},getDateDisp:function(t){return wx.j("Xeo"),a.default.getDateDisp(t,this.data.timeZoneDate,this.data.selectMorning)},__isOneDay:function(){wx.j("eXb");var t=this.data,e=n.default.dateStrToDate(t.inDay),o=n.default.dateStrToDate(t.outDay);if(null!=e&&null!=o)return e.setDate(e.getDate()+1),this.data.isOneDay=e.getTime()===o.getTime(),(o.getTime()-e.getTime())/24/60/60/1e3},getInDay:function(){return wx.j("6rI"),(new Date).getHours()<14?n.default.today():n.default.tomorrow()},getOutDay:function(){return wx.j("rWD"),(new Date).getHours()<14?n.default.tomorrow():n.default.aftertomorrow()},handleClickCLBtn:function(){wx.j("6gU"),this.setData({showRoomList:!0})},continueLiveNow:function(){wx.j("Rsv"),3===this.data.couponType&&this.handleClickCLBtn(),this.toggleBenefitList()},setVipLayerShow:function(){wx.j("kIu"),this.triggerEvent("setVipLayerShow")},toggleBenefitList:function(){wx.j("xWD");var t=this.data,e=t.showBenefitList,o=t.newCouponInfoList,i=t.rightItemList,n=t.hotelId,a=t.source,s=t.discount,r=t.couponItemList;if(t.canShowBenefitModal&&(this.setData({showBenefitList:!e}),!e)){this.clickReloadCoupon();var u=[];o.map((function(t){wx.j("lRD"),t.promotionID&&u.push(t.promotionID)})),this.logWithUbtTrace("194559",{promotionIDList:u,masterhotelid:n,source:a});var c=r.map((function(t){return wx.j("Br8"),{promotions_id:t.promotionID,promotions_name:t.couponName}})),l=i.map((function(t){return wx.j("UPF"),{propertyid:t.rewardId,propertyname:t.rightName}}));this.logWithUbtTrace("217083",{masterhotelid:n,is85discountShow:s&&s.discountName?1:0,promotionlist:c,propertylist:l})}},onAuthRealNameCallback:function(t){wx.j("9g0");var e=((null==t?void 0:t.detail)||{}).promotionID,o=void 0===e?"":e;o&&this.handleCouponReceive({currentTarget:{dataset:{id:o}}})},onShowRealNamePop:function(t){wx.j("a8w");var e=t||{},o=e.msg,i=e.promotionID;this.setData({realNamePop:{enable:!0,message:o||"",promotionID:i}})},onCloseRealName:function(t){wx.j("X75"),this.setData({"realNamePop.enable":!1})},refreshExpanCouponList:function(){wx.j("hIv");var t=this.selectComponent("#expan-coupon-list");null==t||t.getCouponExpansionList()},jumpToLottery:function(){wx.j("vVI"),this.triggerEvent("jumpToLottery")},jumpLogin:function(){wx.j("paB"),this.triggerEvent("jumpLogin")},scrollToCoupon:function(){wx.j("EXE"),this.triggerEvent("scrollToCoupon")},navigateToMango:function(){wx.j("5On"),this.triggerEvent("navigateToMango")},hasExpCoupon:function(t){var e;wx.j("PXV"),this.triggerEvent("hasExpCoupon",null!==(e=t.detail)&&void 0!==e&&e)}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/coupon/coupon.js'});require("pages/hotelplanning/components/coupon/coupon.js");;__wxRoute = "pages/hotelplanning/components/expanCoupon/expanCoupon";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/expanCoupon/expanCoupon.js";define("pages/hotelplanning/components/expanCoupon/expanCoupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../cwx/cwx"),i=e(require("../../common/apis/restapi")),s=e(require("../../common/utils/storage.js")),n=require("../../common/utils/util"),r=e(require("../../common/Const")),u=require("../../common/hpage/huser");Component({properties:{aid:{type:String,value:""},sid:{type:String,value:""},checkIn:{type:String,value:""},checkOut:{type:String,value:""},source:{type:String,value:""},pageId:{type:String,value:""},hotelId:{type:String,value:""},isFromWifi:{type:Boolean,value:!1},isYoyoTest:{type:Boolean,value:!1},isFromYoyoWifi:{type:Boolean,value:!1}},data:{filteredExpList:[],couponExpansionList:[],rightExpansionList:[],isShowCouponList:!1,isExpansionStyle:!1,isPop:!1,couponTitleImage:"",popImage:"",couponImage:"",floatImage:"",buttonText:"",exposeObj1:{ubtKeyName:"293334",data:{status:0,source:""}},exposeObj2:{ubtKeyName:"293334",data:{status:1,source:""}},exposeObj3:{ubtKeyName:"293336",data:{source:""}},exposeObj4:{ubtKeyName:"297943",data:{pop_scenes:"2",source:""}},exposeObj5:{ubtKeyName:"297943",data:{pop_scenes:"1",source:""}},isLogin:!1,isShowAutoStyle:!1,isShowMango:!1,mgBannerItem:{}},ready:function(){this.getCouponExpansionList()},attached:function(){var e=this;this.setData({"exposeObj1.data.source":this.data.source,"exposeObj2.data.source":this.data.source,"exposeObj3.data.source":this.data.source,"exposeObj4.data.source":this.data.source,"exposeObj5.data.source":this.data.source},(function(){wx.j("9iH"),a.cwx.sendUbtExpose.observe(e)}))},methods:{getCouponExpansionList:function(){var e=this;return o(t().mark((function o(){var n,c,p,l,g,d,h,x,v,m,f,b,E,y,w,S,I,j,L,T,O,C,_,k,U,q,P,W,M,A,D,N,B,K,F,Y,G,R;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("43P"),p=e,l=e.properties,g=l.source,d=l.hotelId,h=l.aid,x=l.sid,v=l.checkIn,m=l.checkOut,f=l.isYoyoTest,b=l.isFromYoyoWifi,E=null!==(n=s.default.getStorage("expansion_click_".concat(d)))&&void 0!==n&&n,y=s.default.getStorage("expansion_state_".concat(d)),f&&b&&!y&&(E=!0),t.next=8,u.checkLoginStatus(!0);case 8:return w=t.sent,t.next=11,i.default.getCouponExpansion({isClickExpand:E,source:g,hotelId:d,aid:h,sid:x,checkIn:v,checkOut:m});case 11:S=t.sent,j=(I=null!=S?S:{}).couponExpansionList,L=void 0===j?[]:j,T=I.rightExpansionList,O=void 0===T?[]:T,C=I.isExpansionStyle,_=void 0!==C&&C,k=I.isPop,U=void 0!==k&&k,q=I.couponTitleImage,P=void 0===q?"":q,W=I.popImage,M=void 0===W?r.default.POP_IMAGE:W,A=I.floatImage,D=void 0===A?r.default.FLOAT_IMAGR:A,N=I.couponImage,B=void 0===N?"":N,K=I.buttonText,F=void 0===K?"":K,_&&s.default.setStorage("expansion_state_".concat(d),!0),Y=L.filter((function(e){return"8"!==e.source})),G=null!==(c=s.default.getStorage("MANGO_BANNER_ITEM"))&&void 0!==c?c:{},f&&G.icon&&p.setData({isShowMango:!0}),R=(null==Y?void 0:Y.length)>0||(null==O?void 0:O.length)>0,e.hasExpCoupon(R),p.setData({filteredExpList:Y,couponExpansionList:L,rightExpansionList:O,isExpansionStyle:_,isPop:U,couponTitleImage:P,popImage:M,floatImage:D,couponImage:B,buttonText:F,isLogin:w,isShowAutoStyle:U&&f&&b,mgBannerItem:G},(function(){wx.j("Af6"),a.cwx.sendUbtExpose.refreshObserve(p)}));case 20:case"end":return t.stop()}}),o)})))()},toggleCouponList:function(){wx.j("2EK");var e=this.data.isShowCouponList;this.setData({isShowCouponList:!e}),e||(0,n.logWithUbtTrace)("293339")},clickExpansion:function(){var e=this;return o(t().mark((function o(){var a,i,r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:wx.j("T2P"),(0,n.logWithUbtTrace)("293335"),a=e.data,a.isExpansionStyle,a.isPop,i=a.hotelId,r=a.isLogin,s.default.setStorage("expansion_click_".concat(i),!0),s.default.setStorage("expansion_state_".concat(i),!0),r?e.getCouponExpansionList():e.triggerEvent("jumpLogin");case 6:case"end":return t.stop()}}),o)})))()},closeExpansionModal:function(){wx.j("Upa");var e=this.data.source;this.setData({isPop:!1}),(0,n.logWithUbtTrace)("293337",{source:e})},closeExpansionAndUse:function(){wx.j("ULl");var e=this.data.source;this.setData({isPop:!1}),(0,n.logWithUbtTrace)("296264",{source:e}),this.triggerEvent("scrollToCoupon")},closeYoyoExpansionModal:function(){wx.j("xFW");var e=this.data.source;this.setData({isPop:!1}),(0,n.logWithUbtTrace)("296007",{source:e})},goLottery:function(e){var t,o;wx.j("Cbf");var a=this.data.source;0===(null!==(t=null==e||null===(o=e.currentTarget)||void 0===o?void 0:o.dataset)&&void 0!==t?t:{}).type?(0,n.logWithUbtTrace)("293340",{source:a}):(0,n.logWithUbtTrace)("293338",{source:a}),this.triggerEvent("jumpToLottery")},goMango:function(){wx.j("6IX"),this.triggerEvent("navigateToMango")},noop:function(){wx.j("45x")},hasExpCoupon:function(e){wx.j("m5q"),this.triggerEvent("hasExpCoupon",e)}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/expanCoupon/expanCoupon.js'});require("pages/hotelplanning/components/expanCoupon/expanCoupon.js");;__wxRoute = "pages/hotelplanning/components/giftinfo/giftinfo";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/giftinfo/giftinfo.js";define("pages/hotelplanning/components/giftinfo/giftinfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{giftInfo:{type:Object,value:{}}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/giftinfo/giftinfo.js'});require("pages/hotelplanning/components/giftinfo/giftinfo.js");;__wxRoute = "pages/hotelplanning/components/pricedesc/pricedesc";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/pricedesc/pricedesc.js";define("pages/hotelplanning/components/pricedesc/pricedesc.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isWifi:Boolean},data:{priceDescList:["本页面的报价仅限客人在酒店扫码获取的由酒店直接提供的“在线付”客房资源（该类资源可能不参与部分优惠活动），更多渠道资源和价格可前往携程APP查询。","划线价格为参考价，该价格指商品或服务的门市价、服务提供商的指导价、零售价或该商品或服务曾经展示过的销售价等，并非原价；由于产品信息实时更新、市场价格波动等可能会与您预订时展示的不一致，该价格仅供您参考。","未划线价格指商品或服务的实时标价，为划线价基础上计算出的优惠金额。具体成交价格根据商品或服务参加活动，或会员使用优惠券等发生变化，最终以订单结算页价格为准。","如有疑问，您可在预订前联系客服进行咨询。","此说明仅当出现价格比较时有效。若服务提供商单独对划线价格进行说明的，以服务提供商的表述为准。"],showAll:!0},ready:function(){},methods:{openBtn:function(){wx.j("GIB");var t=!this.data.showAll;this.setData({showAll:t})}},attached:function(){}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/pricedesc/pricedesc.js'});require("pages/hotelplanning/components/pricedesc/pricedesc.js");;__wxRoute = "pages/hotelplanning/components/pricetagnew/pricetagnew";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/pricetagnew/pricetagnew.js";define("pages/hotelplanning/components/pricetagnew/pricetagnew.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{priceCalcItems:{type:Array,value:[],observer:"setPriceCalcTag"},hideIcon:{type:Boolean,value:!1},fromLS:{type:Boolean,value:!1},scanPriceTag:{type:String,value:""},roomMultiPointInfo:{type:Object,value:{}}},data:{tagList:[],discountText:""},methods:{setPriceCalcTag:function(){wx.j("GOF"),this.setData({tagList:[],discountText:""}),this.setData(this.getPriceCalcTag(this.data.priceCalcItems))},getPriceCalcTag:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];wx.j("Uy5");var a=this.data,i=a.roomMultiPointInfo,o=void 0===i?{}:i,n=(a.fromLS,null!=o?o:{}),s=n.isMultiPoint,r=void 0!==s&&s,c=n.multiAmount,l=void 0===c?"0":c,u={tagList:[]},g=e.length;if(!g)return u;var d=g>2?2:1;return e.forEach((function(t){wx.j("HKj"),u.tagList.length<d&&u.tagList.push({text:t.title})})),r?u.tagList=[{text:"返价值¥".concat(l,"积分")}]:this.data.fromLS&&(u.tagList=u.tagList.filter((function(e){return e.text===t.data.scanPriceTag}))),u.discountText=g>1?e[g-1].title:"",u}},attached:function(){}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/pricetagnew/pricetagnew.js'});require("pages/hotelplanning/components/pricetagnew/pricetagnew.js");;__wxRoute = "pages/hotelplanning/components/qrCodeToast/qrCodeToast";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/qrCodeToast/qrCodeToast.js";define("pages/hotelplanning/components/qrCodeToast/qrCodeToast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../cwx/cwx"));e(require("../../common/Const.js"));Component({properties:{communityQRCode:{type:Object,value:{}},isShowModal:{type:Boolean,value:!1},type:{type:String,value:""}},data:{},methods:{closeModal:function(){wx.j("DVg"),this.setData({isShowModal:!1})},onLongPress:function(){var e,t;wx.j("3bF"),"wifi_wework"!==(null===(e=this.data.communityQRCode)||void 0===e?void 0:e.type)&&2!==(null===(t=this.data.communityQRCode)||void 0===t?void 0:t.qrCodeType)||this.logWithUbtTrace("221378",{})},logWithUbtTrace:function(e,o){(wx.j("K7W"),e)&&(t.default.sendUbtByPage.ubtTrace||this.ubtTrace)(e,o)}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/qrCodeToast/qrCodeToast.js'});require("pages/hotelplanning/components/qrCodeToast/qrCodeToast.js");;__wxRoute = "pages/hotelplanning/components/realnamepop/realnamepop";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/realnamepop/realnamepop.js";define("pages/hotelplanning/components/realnamepop/realnamepop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../cwx/cwx");Component({properties:{enable:{type:Boolean,value:!1},message:{type:String,value:""},coupons:{type:Array,value:[]},promotionID:{type:String,value:""},skey:{type:String,value:""}},data:{},methods:{close:function(){wx.j("dcG"),this.triggerEvent("closeRealName")},toAuthRealName:function(){wx.j("xhH");var a=e.cwx.getCurrentPage()||{},t=this,n=t.data,l=n.skey,i=void 0===l?"":l,o=n.promotionID,r=void 0===o?"":o,c=r?parseInt(r):"";a.navigateTo&&a.navigateTo({url:"/pages/wallet/setrealname/index",data:{pageSource:"ctripwechatmini_hoteldianping_realname",isNavBack:"true"},callback:function(e){wx.j("6UZ"),null!=e&&e.realNamed&&t.triggerEvent("authRealNameCallback",{skey:i,cancelAuthRealName:!1,promotionID:c})}}),this.close()},cancel:function(){wx.j("wRo"),this.data.skey&&this.triggerEvent("authRealNameCallback",{skey:this.data.skey,cancelAuthRealName:!0}),this.close()}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/realnamepop/realnamepop.js'});require("pages/hotelplanning/components/realnamepop/realnamepop.js");;__wxRoute = "pages/hotelplanning/components/roomlayer/roomlayer";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/roomlayer/roomlayer.js";define("pages/hotelplanning/components/roomlayer/roomlayer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/defineProperty"),o=require("../../../../@babel/runtime/helpers/objectSpread2"),i=e(require("../../common/Const.js")),n=require("../../../../cwx/cwx.js"),a=e(require("../../common/commonfunc")),l=e(require("../../common/utils/util")),r={imgSwitching:!1},c=function(){return wx.j("5Km"),{currentImageIndex:0,showGiftDesc:!1,showMoreFacility:!1,showHourDescInfo:!1,hasMealInfo:!0,suiteImgIndex:{2:{},3:{}},hiddenMoreInfo:{2:{},3:{}},hiddenMoreMenu:{2:{},3:{}},showMoreChilcPolicy:!1}};Component({properties:{isShown:{type:Boolean,value:!1,observer:function(){}},subRoom:{type:Object,value:{},observer:"onChangeVipExchange"},room:{type:Object,value:{}},isIphoneX:{type:Boolean,value:!1},totalDays:{type:Number,value:1,observer:"onChangeTotalDays"},priceId:{type:String,value:""},isQuickApp:{type:Boolean,value:!1},from:{type:String,value:""},roomLayerExposeObj:{type:Object,value:{},observe:"refreshExposeNode"}},data:o({menuBottom:0},c()),attached:function(){this.onChangeTotalDays(),this.onChangeChildPolicy(),this.buildComplicatedBedInfo(),this.getMenuInfo(),this.bindObserve(),this.buildRoomPicture()},methods:{closeRoomLayer:function(e){wx.j("87c"),this.triggerEvent("hiddenLayer"),this.setData(o({priceId:""},c()))},roomImgSwiperChange:function(e){var o;wx.j("CBl");var i=e.detail.current,n=(null===(o=e.currentTarget)||void 0===o?void 0:o.dataset)||{},a=n.type,l=void 0===a?"":a,c=n.suitetype,s=n.index;r.imgSwitching||(r.imgSwitching=!0,"live"===l?this.setData({currentImageIndex:i}):this.setData(t({},"suiteImgIndex.".concat(c,".").concat(s),i)),r.subRoomSwiperTimeOut=setTimeout((function(){wx.j("jBE"),r.imgSwitching=!1}),100))},toggleGiftDesc:function(e){wx.j("H1y"),this.setData({showGiftDesc:!this.data.showGiftDesc})},toggleMoreFacility:function(e){wx.j("b8L"),this.setData({showMoreFacility:!this.data.showMoreFacility})},toggleMoreChildPolicy:function(){wx.j("0n8"),this.setData({showMoreChildPolicy:!this.data.showMoreChildPolicy})},toggleMoreSuite:function(e){var o;wx.j("XXQ");var i=(null===(o=e.currentTarget)||void 0===o?void 0:o.dataset)||{},n=i.index,a=i.type;if(a&&void 0!==n){var l=!!this.data.hiddenMoreInfo[a][n];this.setData(t({},"hiddenMoreInfo.".concat(a,".").concat(n),!l))}},toggleMoreMenu:function(e){var o;wx.j("8Y0");var i=(null===(o=e.currentTarget)||void 0===o?void 0:o.dataset)||{},n=i.index,a=i.type;a&&void 0!==n&&this.setData(t({},"hiddenMoreMenu.".concat(a,".").concat(n),!this.data.hiddenMoreMenu[a][n]))},toggleHourDescInfo:function(){wx.j("rQo"),this.setData({showHourDescInfo:!this.data.showHourDescInfo})},onChangeTotalDays:function(){var e;wx.j("7ef");var t=this.data,o=t.subRoom,n=t.from,a=t.totalDays;this.setData({showPriceDetail:!(a>i.default.LONE_RENT_LIMIT_DAY)&&("detail"===n||(null==o||null===(e=o.priceCalcItems)||void 0===e?void 0:e.length))})},noImageTrace:function(e){var t;wx.j("AoB");var o=(null==e||null===(t=e.detail)||void 0===t?void 0:t.errMsg)||"";this.triggerEvent("noImageTrace",{errMsg:o,type:"房型浮层"})},roomSceneLayerClick:function(e){var t;wx.j("yDK"),this.triggerEvent("roomSceneLayerClick",{staticPage:null==e||null===(t=e.detail)||void 0===t?void 0:t.staticPage})},onChangeChildPolicy:function(){var e;wx.j("XEH");var t=this.data.room||{};((null==t||null===(e=t.childPolicyDisplayInfo)||void 0===e?void 0:e.subCategoryInfos)||[]).forEach((function(e){if(wx.j("H5S"),null!=e&&e.tableInfo){var t,o,i,n,a=e.tableInfo,l=[],r=null===(t=a.tableItems)||void 0===t||null===(o=t[0])||void 0===o||null===(i=o.tableDetails)||void 0===i||null===(n=i[0])||void 0===n?void 0:n.content,c=[];r&&(a.tableItems.forEach((function(e){var t;wx.j("xWF");var o=null===(t=e.tableDetails[0])||void 0===t?void 0:t.content,i=e.tableDetails.slice(1),n=[];i.forEach((function(e){wx.j("oUr");var t=null==e?void 0:e.highlight,o=null==e?void 0:e.lowLight,i=[null==e?void 0:e.content];if(t||o){var a,l=new RegExp("(".concat(t,"|").concat(o,")"),"g");i=null==e||null===(a=e.content)||void 0===a?void 0:a.split(l)}var r=[];i.forEach((function(e){wx.j("g7X"),e&&r.push({content:e,highlight:e===t,lowlight:e===o})})),n.push(r)})),o===r?c.push(n):(l.push({title:r.split("\n"),items:c}),r=o,c=[n])})),l.push({title:r.split("\n"),items:c})),e.tableInfo.tableItems=l;var s;if("japaneseChildPolicy"===(null==e?void 0:e.type))e.tableInfo.rowWidth=18;else e.tableInfo.rowWidth=Math.ceil(100/(null==a||null===(s=a.headers)||void 0===s?void 0:s.length))||33}})),this.setData({room:t})},onChangeVipExchange:function(){wx.j("0W1");var e=this.data,t=e.subRoom,o=e.room;if(t){var i=t.rewardMealInfo,n=void 0===i?{}:i,a=t.cancelPolicyInfo,l=void 0===a?{}:a,r=t.isShowReward,c=t.mealInfo,s=void 0===c?{}:c,u=s.dailyMealInfos,d=s.title,h=s.mealInfoTip,v=!0;if(d||h||u&&u.length||o.addBreakfast||(v=!1),r){var f,g=function(e,t){if(wx.j("1RJ"),e){var o={};return e.forEach((function(e){wx.j("8kD");var i=e["".concat(t)];o["".concat(i)]=e.value})),o}},m=null==n||null===(f=n.mealDetailModel)||void 0===f?void 0:f.extensionInfos;if(m){var p=g(m,"key"),w=p.TagIcon,I=p.OriginMeal,x=p.FloatingMealDesc,b={tagIcon:w,styleId:p.MealRewardStyleId,icon:p.icon};I&&(b.originContent=I.split("|")[1],b.originRoom=I.split("|")[0]),x&&(b.exchangeContent=x.split("|")[1],b.vipExchange=x.split("|")[0]),t.mealExchangeInfo=b}else v||(v=!1);var y=null==l?void 0:l.labelExtensions,D=(null==l?void 0:l.cardTitle)||"",j=null==y?void 0:y.find((function(e){return"AnXinCancel"===e.type}));if(y&&(!j||"F"===j)){var C=g(y,"type"),M={originContent:D,originRoom:C.CurrentCancelRewardTitle,exchangeContent:C.ConvertibleCancelRewardDesc,vipExchange:C.ConvertibleCancelRewardTitle,tagIcon:C.TagIcon,styleId:C.CancelRewardStyleId};t.cancelExchangeInfo=M}}this.setData({subRoom:t,hasMealInfo:v})}},handlePreviewImg:function(e){wx.j("dM3");var t,o,i=this.data,a=i.room,l=i.subRoom,r=e.currentTarget.dataset,c=r.url,s=r.type,u=r.index;"live"===s?t=a.pictureList:((null===(o=l.roomPackageInfo)||void 0===o?void 0:o.packageInfoList)||[]).filter((function(e){return(null==e?void 0:e.type)===s})).forEach((function(e){var o;wx.j("tFk"),t=null==e||null===(o=e.xItems[u])||void 0===o?void 0:o.imgs}));n.cwx.previewImage({urls:t,current:c})},buildComplicatedBedInfo:function(){wx.j("4lo");var e=this.data.room.complicatedBedInfo||{},t=e.roomBedEntity||[];if(t.length){var o=!1;t.forEach((function(e){wx.j("vp9"),e.roomName=t.length>1?e.roomName:"";var i=e.bedGroups||[],n=i.length;n>1&&(o=!0),e.bedGroups=i.map((function(e,t){var o;return wx.j("XKk"),null===(o=e.childBedInfos)||void 0===o||o.forEach((function(e){wx.j("QQ9"),e.bedWidth=Number(e.bedWidth)?"".concat(e.bedWidth,"米"):e.bedRangeInfo.displayDesc})),{subTitle:n>1?"选项".concat(t+1):"",childBedInfos:e.childBedInfos}}))})),e.hasBedGroup=o,this.setData({"room.complicatedBedInfo":e})}},getMenuInfo:function(){wx.j("PhE");try{var e=n.cwx.getMenuButtonBoundingClientRect(),t=e.bottom,o=void 0===t?0:t,i=e.top,a=void 0===i?0:i,l=e.height,r=void 0===l?0:l;this.setData({menuBottom:o,menuTop:a,menuHeight:r})}catch(e){}},buildRoomPicture:function(){var e;wx.j("FqU");var t=this.properties.room,o=t.pictureList,i=t.newPictureList;null!==(e=o)&&void 0!==e&&e.length&&(null!=i&&i.length&&(o=i.map((function(e){wx.j("abF");var t=e.urlBody,o=e.urlExtend;return a.default.getDynamicImageUrl({urlBody:t,urlExtend:o,type:"C",width:1280,height:853,quality:50,waterMarkName:"ht8",waterMarkPosition:3})}))),this.setData({"room.pictureList":o}))},bindObserve:function(){wx.j("LIf"),n.cwx.sendUbtExpose.observe(this)},refreshExposeNode:function(){wx.j("fWR"),n.cwx.sendUbtExpose.refreshObserve(this)},onScroll:l.default.throttle((function(e){var t;(wx.j("o2b"),e&&e.detail)&&(t=e.detail.scrollTop>174,this.setData({showRoomLayerNav:t}))}),150,!0)},detached:function(){r.subRoomSwiperTimeOut&&clearTimeout(r.subRoomSwiperTimeOut)},noop:function(){}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/roomlayer/roomlayer.js'});require("pages/hotelplanning/components/roomlayer/roomlayer.js");;__wxRoute = "pages/hotelplanning/components/roomlist/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/roomlist/index.js";define("pages/hotelplanning/components/roomlist/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../@babel/runtime/helpers/defineProperty"),a=require("../../../../@babel/runtime/helpers/objectSpread2");require("../../../../@babel/runtime/helpers/Objectvalues");var r=require("../../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../../cwx/cwx.js"),s=e(require("./requtil.js")),u=e(require("../../common/utils/util.js")),c=e(require("../../common/utils/url.js")),l=e(require("../../common/utils/date.js")),d=e(require("../../common/utils/storage.js")),m=e(require("../../common/commonfunc")),h=e(require("../components")),f=e(require("../../common/commonrest")),p=e(require("../../common/Const.js")),g=e(require("../../common/apis/restapi")),v=require("../../common/hpage/huser");Component({properties:{inday:String,outday:String,source:String,hotelId:String,sourceFrom:String,showFilter:Boolean,showCalender:Boolean,sid:String,allianceid:String,pageId:String,eid:String,fromLS:Boolean,mpNavHeight:Number,enableFullRoomApply:Boolean,unionVipType:String,noBenefit:Boolean,appscan:Number,scanPriceTag:String,isWifi:Boolean,disablePlatformDiscount:Boolean,calendarLimitChooseDay:Number,isShowNewCouponStyle:Boolean,isYoyoTest:Boolean,extendedStayDiscountTestResut:Object},data:{dateInfo:{inDay:l.default.today(),inDayText:"",inDayDesc:"",outDay:l.default.tomorrow(),outDayText:"",outDayDesc:"",days:1,selectMorning:!1,isMorning:!1,isLongRent:!1},isIphoneX:u.default.isIPhoneX(),quickFilterIds:[],filterSelectedMap:{},priceFilter:{},isRoomLoading:!0,noRoomRes:!1,friendShareRoom:{},guessLikeRoom:{},baseRoomList:[],tilingRoomList:[],moreTilingRoomBtn:!1,hourRoomList:[],baseRoomMap:{},subRoomMap:{},roomLayer:{isShown:!1,key:"",skey:""},showPriceDetail:!1},pageLifetimes:{show:function(){(this.pageStatus||{}).calendarJumping=!1,this.getLoginStatus()}},lifetimes:{ready:function(){this.pageStatus={timeZoneDate:null,calendarJumping:!1,isHourroomDate:!1,payType:0,minpPriceInfo:"",veilDifPriceInfo:"",lastCouponId:null,cityId:0,cityName:"",allSubRoomMap:{},originRoomList:[],originHourRoomList:[],hasSetFilterInfo:!1,subRoomSwiperTimeOut:null,imgSwitching:!1,channelList:"",preLoadDetailInterval:null,firstReqRoomList:!0,preTime:Date.now(),isCheckMultiPoints:!1},this.initDate(),this.reqRoomList(),this.initTrace(),this.getLoginStatus()}},methods:{initTrace:function(){wx.j("IPL");var e=this.data,t=e.hotelId,o=e.allianceid,i=e.sid;this.logWithUbtTrace("212024",{masterhotelid:t,aid:o,sid:i})},initDate:function(){wx.j("cbD");var e=this.data,t=e.source,o=e.sourceFrom,i=e.inday,a=e.outday,r=e.extendedStayDiscountTestResut,n=e.disablePlatformDiscount,s={inDay:i,inDayText:"",inDayDesc:"",outDay:a,outDayText:"",outDayDesc:"",days:1,selectMorning:!1,isMorning:!1},u="",c="unionVipWifiScan"===(u=t===p.default.HIGH_WIFI_AGGREGATE_SOURCE||o===p.default.HIGH_WIFI_AGGREGATE_SOURCE||t===p.default.WIFI_AGGREGATE_SOURCE||o===p.default.WIFI_AGGREGATE_SOURCE?"unionVipWifiScan":"unionVipScan")&&!!r&&"b"===r.abResult&&!n;this.setData({dateInfo:s,sourcePageType:u,enableExtendedStayDiscount:c})},reqRoomList:function(){var e=this;wx.j("GYK");var t=this.pageStatus;if(t){var o=this.pageStatus,i=o.payType,a=o.minpPriceInfo,r=void 0===a?"":a,n=o.veilDifPriceInfo,u=o.planetBatchCode,c=o.fromPlanetFlagShip,l=o.starPlanetId,d=o.channelList;this.setData({isRoomLoading:!0}),t.calendarJumping=!1;var m=this.data.dateInfo,h=m.inDay,f=m.outDay,p=m.isLongRent,g={hotelId:+this.data.hotelId,checkinDate:h,checkoutDate:f,payType:i,isHourRoomSearch:function(){wx.j("MCu");return e.data.isHourroomModule||e.pageStatus.isHourroomDate||(wx.j("ldg"),(e.data.filterSelectedMap||{})["1|99999999"])}(),minpPriceInfo:r,filterItemList:[],veilDifPriceInfo:n,planetBatchCode:u,fromPlanetFlagShip:c,starPlanetId:l,enableFullRoomApply:!!this.data.enableFullRoomApply&&!p,disablePlatformDiscount:this.data.disablePlatformDiscount};g.head={extension:[{name:"sourceFrom",value:"fromscan"},{name:"sourcePageType",value:this.data.sourcePageType},{name:"enableExtendedStayDiscount",value:this.data.enableExtendedStayDiscount}]},g.mtbABResult="B",d&&g.head.extension.push({name:"channelList",value:d}),s.default.getRoomList(g,this.roomListSuccess.bind(this),this.roomListErr.bind(this))}},roomListSuccess:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("zvs");var o=this.pageStatus||{};function i(e){if(wx.j("cMG"),!e||!e.length)return[];var o=t.subRoomMap||{};return e.sort((function(e,t){return wx.j("U8K"),o[e.skey]&&o[t.skey]?o[e.skey].price-o[t.skey].price:0})),[].concat(r(e.filter((function(e){var t;return 1===(null===(t=o[e.skey])||void 0===t?void 0:t.status)}))),r(e.filter((function(e){var t;return 1!==(null===(t=o[e.skey])||void 0===t?void 0:t.status)}))))}o.originRoomList=t.roomList,o.originHourRoomList=i(t.hourSaleRoomList),o.guessLikeRoom=t.favoriteRoom||{},o.hasSetFilterInfo?this.afterRoomSuccess(t):(o.hasSetFilterInfo=!0,this.setData({quickFilterIds:this.data.isHourroomModule?[]:t.quickFilterIds,filterSummary:this.getFilterSummary(t),filterInfo:this.getFilterInfo(t)},(function(){wx.j("EBd"),e.afterRoomSuccess(t)})))},afterRoomSuccess:function(e){wx.j("v5S");var t=this.filterRooms(e.subRoomMap),o=t.roomList,i=t.hourRoomList,a=this.pageStatus||{};a.filteredRoomList=o,a.trackId=e.trackId,a.requestId=m.default.getResponseLogId(e,"request-id");var r=this.getRoomData({baseRoomMap:e.baseRoomMap||{},subRoomMap:e.subRoomMap||{},guessLikeRoom:e.favoriteRoom||{},roomList:o,hourRoomList:i,fromRoomReq:!0}),n=e.modifyInfo||{},s=n.checkinDate,u=n.checkoutDate,c=n.timeZoneInfo,l=void 0===c?{}:c;if(s||u||l){var d=(null==l?void 0:l.timeZone)||0;r.dateInfo=this.getDateInfo(s,u,e.serverTime,d)}this.setData(r);Date.now(),a.preTime;this.setLimitedTime(e.subRoomMap),a.needTimeConsumeTrace&&(a.needTimeConsumeTrace=!1),this.triggerEvent("getRoomListSuccess")},roomListErr:function(e){wx.j("LPZ"),console.error(e)},setLimitedTime:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("wng");var o=!1;clearInterval(this.pageStatus.promotionTimeInterval),this.pageStatus.promotionTimeInterval=setInterval((function(){wx.j("S2e"),Object.keys(t).forEach((function(e){var i;wx.j("S78");var a=(null===(i=t[e].roomInspireInfo)||void 0===i?void 0:i.limitedTimePromotionTip)||{},r=a.endTime,n=void 0===r?0:r;if(n>0){var s=function(e){return wx.j("RGo"),(e<10?"0":"")+e},u=Math.floor(n/1e3),c="";if(u>0)o=!0,u--,c=[s(Math.floor(u/3600)),s(Math.floor(u/60%60)),s(Math.floor(u%60))].join(":");else c="";a.countdown=c,a.endTime=n-1e3}})),e.setData({subRoomMap:t}),o||clearInterval(e.pageStatus.promotionTimeInterval),o=!1}),1e3)},handleFilterReset:function(){wx.j("XO8"),this.setData({filterSelectedMap:{},hasSelectedItem:!1},this.updateRoomsByFilter)},cancelPriceFilter:function(e){wx.j("OkE"),this.setData({priceFilter:{}},this.updateRoomsByFilter)},getFilterInfo:function(e){return wx.j("Q1J"),JSON.parse(e.filterInfo||"[]")},buildSubroomExtraInfo:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("W4r");var o=[],i={1:"住",2:"食",3:"享"},a=this.data.dateInfo.isLongRent;return Object.values(t).forEach((function(t){var r,n;wx.j("0nP");var s=e.data.fromLS&&!t.isHourRoom,c="订",l=t.status,d=t.receivableCouponInfo,m=t.roomPackageInfo,h=t.isLongRentAutoCoverd,f=t.incentiveText,p=t.isFullRoomCanApply,g=t.memberRewardStrengthenInfo,v=void 0===g?{}:g,y=t.price,R=t.originPrice,I=t.showFuzzyPrice,b=t.enableRewardMealAndCancel,x=t.newMbBenefits,w=d||{};w.strategyIds,w.strategyId;if(s?c="续住":(p||h)&&(c="申请"),1!==l&&(c="订完"),t.paymentInfo)if(1!==l||I){var D,k;t.paymentInfo.subTitle=null!==(D=null===(k=t.paymentInfo)||void 0===k?void 0:k.title)&&void 0!==D?D:""}else if(R){var S=Math.round(y/R*100)/10;t.paymentInfo.subTitle=S.toFixed(1)+"折"}else t.paymentInfo.subTitle="在线付";else t.paymentInfo={subTitle:"在线付"};if(t.incentiveText=p?"询问前台是否有房":/折/.test(f)?null:f,t.isShowReward=b,t.saleBtnText=c,t.showContinueLive=s,t.customSaleTextCls="fs28",o.length&&(t.isFriendRecommendRoom=o.includes(t.id)),null!=m&&m.pkId&&null!=m&&null!==(r=m.packageInfoList)&&void 0!==r&&r.length&&(t.isCalendarSuite=!0,m.packageInfoList.forEach((function(e){wx.j("1fv"),e.icon=i[e.type],null!=e&&e.xItems&&null!=e&&e.xItems.length&&e.xItems.map((function(e){return wx.j("WY4"),null!=e&&e.imgs&&null!=e&&e.imgs.length&&(e.imgs=e.imgs.map((function(e){return u.default.convertCrop(e,"C",750,340,0,50)}))),e}))}))),a){var T=t.totalPriceInfo||{},L=T.price,j=T.originPrice,M=T.priceStr;(t.showFuzzyPrice?M:L)&&(t.priceAvg=t.price,t.price=L,t.priceStr=M,t.originPrice=j)}if(b&&null!==(n=t.cancelPolicyInfo)&&void 0!==n&&n.labelExtensions){var P,C=t.cancelPolicyInfo.labelExtensions;t.limitCancelDesc=null===(P=C.find((function(e){return"LimitCancelDesc"===e.type})))||void 0===P?void 0:P.value}if(e.data.isYoyoTest){var F=e.getMultiPointInfo(v),E=F.isMultiPoint,B=void 0!==E&&E,A=F.multiFactor,q=void 0===A?0:A;B&&(t.roomMultiPointInfo=F,e.pageStatus.isCheckMultiPoints||(e.pageStatus.isCheckMultiPoints=!0,e.triggerEvent("getMultiPoint",{isMultiPointHotel:!0,multiFactor:q})))}x&&x.length>0&&(t.memberBenefits=x)})),t},isInRoomList:function(e,t){return wx.j("gt7"),!!t&&e.some((function(e){return wx.j("082"),(e.subRoomList||[]).some((function(e){return e.skey===t}))}))},getTilingRooms:function(e){wx.j("R2P");var t={moreTilingRoomBtn:!1,rooms:[]},o=e.roomList,i=void 0===o?[]:o,r=e.subRoomMap,n=void 0===r?{}:r,s=[],u=[],c=!0,l=!0;return i.some((function(e){wx.j("1Wv");var t=0;if((e.subRoomList||[]).some((function(e){wx.j("nWR");var o=e.skey,i=n[o]||{},r=i.status,d=i.flatRank,m=r?u.length>0:s.length>=10,h=a(a({},e),{},{hidden:m,flatRank:d});if(r?(t++,s.push(h)):u.push(h),t>1&&(c=!1),s.length>10&&!c)return l=!1,!0})),!l)return!0})),l?(s.sort((function(e,t){return t.flatRank-e.flatRank})),u.sort((function(e,t){return t.flatRank-e.flatRank})),t.rooms=s.concat(u),(t.rooms.length>10||u.length>1)&&(t.moreTilingRoomBtn=!0),t):t},toggleSubRoom:function(e){var t,o=this;wx.j("DHm");var a=e.currentTarget.dataset.key,r=!this.data.baseRoomMap[a].hiddenSub,n="b".concat(a);this.setData((i(t={},"baseRoomMap.".concat(a,".hiddenSub"),r),i(t,"toView",n),i(t,"needScrollTop",!0),t));wx.createSelectorQuery().in(this).select("#".concat(n)).boundingClientRect().exec((function(e){wx.j("a31"),o.triggerEvent("onToggleSubRoom",{rect:e[0]||{}})}))},moreBaseRoomShow:function(e){wx.j("NQL");var t=(this.pageStatus||{}).moreBaseRooms,o=void 0===t?[]:t;o.length&&(this.setData({baseRoomList:[].concat(r(this.data.baseRoomList),r(o)),moreBaseRoomTxt:""}),this.roomsClickTrace(0,3,-1,!1))},moreSubRoomShow:function(e){wx.j("sb6");var t=e.currentTarget.dataset,o=t.baseKey,a=t.baseIndex,r=(this.pageStatus||{}).moreSubRooms,n=(void 0===r?{}:r)[o]||[],s=n.length;if(s){var u=this.data.baseRoomList[a].subRoomList;if(s<=10){var c;this.setData((i(c={},"baseRoomList[".concat(a,"].subRoomList"),u.concat(n)),i(c,"baseRoomMap.".concat(o,".moreSubRoomTxt"),""),c)),this.pageStatus.moreSubRooms[o]=[]}else{var l,d=n.slice(10);this.getMoreSubRoomTxt(d.length),this.setData((i(l={},"baseRoomList[".concat(a,"].subRoomList"),u.concat(n.slice(0,10))),i(l,"baseRoomMap.".concat(o,".moreSubRoomTxt"),this.getMoreSubRoomTxt(d.length)),l)),this.pageStatus.moreSubRooms[o]=d}this.roomsClickTrace(o,3,-1,!1)}},getMoreSubRoomTxt:function(e){return wx.j("qjI"),e>10?"查看更多10个房型":"查看剩余".concat(e,"个房型")},showRoomImgLayer:function(e){var t;wx.j("6xr");var o,a=e.currentTarget.dataset.key,r=this.data.baseRoomMap[a]||{},n=r.pictureList,s=r.newPictureList,u=void 0===s?[]:s,c=r.previewPictureList,l=void 0===c?[]:c;null!==(t=l)&&void 0!==t&&t.length||!u.length||(l=u.map((function(e){wx.j("HNI");var t=e.urlBody,o=e.urlExtend;return m.default.getDynamicImageUrl({urlBody:t,urlExtend:o,type:"C",width:1280,height:853,quality:90,waterMarkName:"ht8",waterMarkPosition:3})})),this.setData(i({},"baseRoomMap.".concat(a,".previewPictureList"),l))),o=l,wx.previewImage({current:o[0],urls:o})},showRoomLayer:function(e){var t;wx.j("8Un");var o=e.currentTarget.dataset,i=o.key,a=o.skey,r=o.type,n=o.index,s=this.data,u=s.baseRoomMap,c=s.subRoomMap;if(u[i]&&c[a]){var l=(null===(t=u[i])||void 0===t?void 0:t.roomAtmosphereInfo)||{},d=l.headTitle,m=void 0===d?"":d,h=l.skipPage,f=void 0===h?"":h,p=l.roomAtmosphereFacilityInfos,g=void 0===p?{}:p,v={data:{triggerTime:(new Date).getTime(),page:this.pageId,roomAtmosphereInfo:{headTitle:m,showIcon:f?"T":"F",roomAtmosphereFacilityInfos:JSON.stringify(g)}},ubtKeyName:"htl_c_applet_detailpage_roomlayer_exposure"};this.setData({roomLayer:{isShown:!0,key:i,skey:a,roomLayerExposeObj:v}}),r&&this.roomsClickTrace(i,1,this.calcRoomIdx(r,n),c[a].isHourRoom),this.triggerEvent("handleNav",!1),this.triggerEvent("handleTopIcon",!1)}},hiddenRoomLayer:function(e){wx.j("yr5"),this.setData({"roomLayer.isShown":!1}),this.triggerEvent("handleNav",!0),this.triggerEvent("handleTopIcon",!0)},starPriceDetailInfo:function(e){var t;wx.j("4WH");var o=this.data,i=o.subRoomMap,a=o.dateInfo,r=o.nearbyHotels,n=e.currentTarget.dataset,s=n.hid,u=n.type,c=n.key,l=a.isLongRent,d=void 0!==l&&l;if(c&&this.roomsClickTrace(c,4,-1,!1),"hotelRoom"===u){var h=e.currentTarget.dataset.skey;if(!h)return;return this.setData({showPriceDetail:!0,priceDetail:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("W4w");var t=d&&e.totalPriceInfo,o=t||e,i=o.price,a=void 0===i?0:i,r=o.priceFloatInfo,n=void 0===r?{}:r,s=o.priceCalcItems;return{name:e.name,roomNo:e.roomNo,isHourRoom:e.isHourRoom,price:a,priceFloatInfo:n,priceCalcItems:s}}(i[h]),priceDetailSkey:h,confirmBtnText:"去预订",priceDetailConfirmFuc:"toBooking"}),void this.triggerEvent("handleTopIcon",!1)}a.shortInDay=a.inDay,a.shortOutDay=a.outDay;var f=null===(t=r.filter((function(e){return e.hotelId===s})))||void 0===t?void 0:t[0];if(f){var p=m.default.priceDetailNew(f,d);this.setData({showPriceDetail:!0,priceDetail:p,confirmBtnText:"关闭",priceDetailConfirmFuc:"closePriceDetail"})}this.triggerEvent("handleTopIcon",!1)},scrollPriceDetail:function(){wx.j("0yE"),this.setData({priceId:"price-detail"})},closePriceDetail:function(e){wx.j("bQL"),this.setData({showPriceDetail:!1}),this.triggerEvent("handleTopIcon",!0)},toBooking:u.default.throttle(function(){var e=o(t().mark((function e(o){var i,a,r,s,u,c,d,m,h,f;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(wx.j("8rq"),a=(null==o||null===(i=o.currentTarget)||void 0===i?void 0:i.dataset)||{},r=a.skey,s=a.key,u=a.type,c=a.index,r){e.next=4;break}return e.abrupt("return");case 4:if(d=this,!this.data.dateInfo.selectMorning){e.next=12;break}if(m=this.pageStatus||{},h=m.timeZoneDate,l.default.checkIsMorning(h)){e.next=12;break}return this.showCalenderTips(),e.abrupt("return");case 12:if(this.data.skipForceLogin){e.next=19;break}return e.next=15,v.checkLoginStatus(!0);case 15:if(e.sent){e.next=19;break}return n.cwx.user.login({callback:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("uY4"),"0"===e.ReturnCode&&d.jumpBooking(r,null,"skipForceLogin")}}),e.abrupt("return");case 19:if("unionvip"===this.data.unionVipType){e.next=22;break}return this.triggerEvent("showVipLayer"),e.abrupt("return");case 22:return e.next=24,this.receiveCouponsBeforeBooking(r);case 24:if(this.jumpBooking(r,null,"bookingBtn"),!u){e.next=30;break}if(f=this.data.subRoomMap[r]){e.next=29;break}return e.abrupt("return");case 29:this.roomsClickTrace(s,2,this.calcRoomIdx(u,c),f.isHourRoom,f.saleBtnText);case 30:case"end":return e.stop()}}),e,this)})));return function(t){return e.apply(this,arguments)}}(),400),receiveCouponsBeforeBooking:function(e){var i=this;return o(t().mark((function o(){var a,r,n,s,u,c,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("GGB"),a=i.data.subRoomMap[e]||{},r=a.receivableCouponInfo||{},n=r.strategyIds,s=void 0===n?[]:n,(u=r.strategyId)||s.length){t.next=5;break}return t.abrupt("return");case 5:return c={coupons:s.length?s.map((function(e){return{promotionId:+e}})):[{promotionId:u}],hotelId:i.data.hotelId},l=i.pageStatus||{},i.triggerEvent("receiveCouponBooking"),t.next=10,i.handelReceiveMutilCoupon(c,l,e);case 10:case"end":return t.stop()}}),o)})))()},handelReceiveMutilCoupon:function(e){var i=arguments,a=this;return o(t().mark((function o(){var r,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=i.length>1&&void 0!==i[1]?i[1]:{},n=i.length>2?i[2]:void 0,wx.j("tM5"),t.abrupt("return",new Promise((function(t,o){wx.j("ATC"),f.default.receiveMutilCoupon(e,(function(e){wx.j("76H"),1===e.success?(r.receiveCouponFailed="0",t()):(r.receiveCouponFailed="1",53===e.resultCode&&e.macaoNeedAuthMsg?a.onShowRealNamePop({msg:e.macaoNeedAuthMsg,skey:n}):t())}),(function(){wx.j("wrf"),r.receiveCouponFailed="1",t()}))})));case 4:case"end":return t.stop()}}),o)})))()},onShowRealNamePop:function(e){wx.j("A42");var t=e.msg,o=e.skey;this.setData({realNamePop:{enable:!0,message:t||"",skey:o}})},onCloseRealName:function(e){wx.j("5g2"),this.setData({"realNamePop.enable":!1})},onAuthRealNameCallback:function(e){wx.j("cxk");var t=e.detail,o=t.skey,i=t.cancelAuthRealName;o&&(void 0!==i&&i?this.jumpBooking(o,null,"authRealName"):(this.triggerEvent("reloadCouponList"),this.jumpBooking(o,{cancelReceiveCoupons:!0},"authRealName")))},jumpBooking:function(e){var i=arguments,a=this;return o(t().mark((function o(){var r,s,u,l,d,m,h,f,p,g,v,y,R,I,b,x,w,D,k,S,T,L,j,M,P;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=i.length>1&&void 0!==i[1]?i[1]:{},s=i.length>2?i[2]:void 0,wx.j("Zg5"),u=a.data.subRoomMap[e]){t.next=6;break}return t.abrupt("return");case 6:if(l=(r||{}).cancelReceiveCoupons,d=void 0!==l&&l,a.preLoadReservation(u),!d){t.next=11;break}return t.next=11,a.receiveCouponsBeforeBooking(e);case 11:m=u.id,h=u.shadowId,f=u.paymentInfo,p=u.rateId,g=u.rateAdult,v=u.checkAVId,y=void 0===v?0:v,R=u.ratePlanId,I=void 0===R?"":R,b=u.passToOrderInput,x=u.isPriceWithDecimal,w="/pages/hotel/booking/thirdbook?",D=a.data,k=D.dateInfo,S=D.hotelId,T=D.source,L=a.pageStatus||{},j=L.receiveCouponFailed,M={hotelid:S,roomid:m,shadowid:h,indate:k.inDay,outdate:k.outDay,paytype:f.type,subpaytype:f.subType,rateid:p,rateadult:g,checkavid:y,rateplanid:I,passfromdetail:b,disableplatformdiscount:a.data.disablePlatformDiscount?1:0},void 0!==j&&(M.receiveCouponFailed=j),"wifi-landing"!==T&&"wifi-connect"!==T&&"high-star-aggregate"!==T||(M.fromscan=1),a.data.eid&&(M.eid=a.data.eid),a.data.appscan&&(M.appscan=1),M.detailtraceprice=a.getPriceTraceInfo(u),w+=c.default.paramString(M),void 0!==x&&(w+="&price_decimal=".concat(x?"1":"0")),P=a,n.cwx.navigateTo({url:w,events:{},success:function(){wx.j("xNn");var e=P.data.pageId;P.logWithUbtTrace("219300",{page:e,dimension:"预订跳转",scene:s})}});case 25:case"end":return t.stop()}}),o)})))()},getPriceTraceInfo:function(e){var t,o,i;wx.j("V3M");var a=this.data,r=a.dateInfo,n=a.hotelId,s=a.hotelBaseInfo,u=a.biz,c=r.inDay,l=r.outDay,d=(this.pageStatus||{}).trackId,m=e.traceInfo||{};return JSON.stringify({status:e.status,id:e.id,originPrice:e.originPrice,shadowId:e.shadowId,taxAmount:(null===(t=e.priceFloatInfo)||void 0===t||null===(o=t.taxFee)||void 0===o||null===(i=o.priceSum)||void 0===i?void 0:i.price)||0,quickCheckin:e.quickCheckInDesc?1:0,ismemberlogin:!0,trackId:d,ticketTotal:m.cashbackAmount||0,isCouponTicket:0,isOversea:1!==u,totalPriceAfterDiscountIncludeTax:m.totalPriceAfterDiscountIncludeTax,exchange:e.exchange||1,baseInfo:{id:n,groupId:null==s?void 0:s.groupId},inDay:c,outDay:l})},getRoomData:function(e){wx.j("LC0");var t=e.baseRoomMap,o=e.subRoomMap,i=e.guessLikeRoom,a=e.roomList,r=void 0===a?[]:a,n=e.hourRoomList,s=void 0===n?[]:n,c=e.fromRoomReq,l=this.data.hasLogin;o=this.buildSubroomExtraInfo(o);var d=this.getTilingRooms(e),m=d.moreTilingRoomBtn,h=d.rooms,f={friendShareRoom:{},tilingRoomList:h,moreTilingRoomBtn:m,hourRoomList:s,subRoomMap:o};f.noRoomRes=!r.length&&!s.length,f.isRoomLoading=!1;var p=this.isInRoomList(r,i.skey);f.guessLikeRoom=p?i:{};var g=[],v=[];if(!h.length){r.every((function(e){if(wx.j("AK0"),!e.subRoomList||!e.subRoomList.length)return!0;var i=0,a=0,r="",n="";return e.subRoomList.forEach((function(e){wx.j("7oV");var t=o[e.skey]||{},s=t.price,u=t.status;1===u&&(!i||s<i)&&(i=s,r=e.skey),1!==u&&(!a||s<a)&&(a=s,n=e.skey)})),!l||i?(t[e.key].minPriceSkey=r,e.minPrice=i,g.push(e)):(t[e.key].minPriceSkey=n,e.minPrice=a,v.push(e)),!0})),g.sort((function(e,t){return e.minPrice-t.minPrice})),v.sort((function(e,t){return e.minPrice-t.minPrice}));var y=this.doRoomPage(g.concat(v),t),R=y.roomListShow,I=y.moreBaseRoomTxt;f.baseRoomList=R,f.moreBaseRoomTxt=I}return c&&(Object.keys(t).forEach((function(e){wx.j("Qg3"),t[e].hiddenSub=!0})),f.subRoomMap=o),Object.keys(t).forEach((function(e){var o,i,a,r;wx.j("zbz"),null!==(o=t[e])&&void 0!==o&&o.logo&&(t[e].logo=u.default.convertCrop(t[e].logo,"C",200,200,0,70)),null!==(i=t[e])&&void 0!==i&&i.pictureList&&null!==(a=t[e])&&void 0!==a&&null!==(r=a.pictureList)&&void 0!==r&&r.length&&(t[e].pictureList=t[e].pictureList.map((function(e){return u.default.convertCrop(e,"C",750,340,0,50)})))})),f.baseRoomMap=t,f},getDateInfo:function(e,t,o){var i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:0;wx.j("7Wu"),o&&(this.pageStatus.timeZoneDate=new l.default.TimeZoneDate(new Date(o),new Date,i));var a=this.data.dateInfo;!e&&(e=a.inDay),!t&&(t=a.outDay),!this.pageStatus.timeZoneDate&&(this.pageStatus.timeZoneDate=new l.default.TimeZoneDate);var r=this.pageStatus||{},n=r.timeZoneDate,s=r.isHourroomDate,u=l.default.checkIsMorning(n),c=u&&e===n.yesterday(),d=m.default.getDateDisp(e,n,c)||[],h=m.default.getDateDisp(s?e:t,n,c)||[],f=s?0:l.default.calDays(e,t);return this.checkMorningExpired(u),{inDay:e,inDayText:!s&&c?d[2]:d[0],inDayDesc:d[1],outDay:t,outDayText:h[0],outDayDesc:h[1],days:f,selectMorning:!1,isMorning:u,showMorningOutTips:u&&t===n.today(),showMorningTips:u&&t===n.tomorrow(),isLongRent:f>p.default.LONE_RENT_LIMIT_DAY}},checkMorningExpired:function(e){wx.j("jY1");var t=this.pageStatus||{};t.fromMorning&&!e&&(t.fromMorning=!1,this.showCalenderTips())},preLoadReservation:function(e){wx.j("4Qd");var t=this.data,o=t.dateInfo,i=t.hotelId,a=e.id,r=e.shadowId,s=e.paymentInfo,u=e.rateId,c=e.rateAdult,l=e.checkAVId,m=void 0===l?0:l,h=e.ratePlanId,f=void 0===h?"":h,p=e.isPriceWithDecimal,g={disableQuickCheckin:!!d.default.getStorage("P_HOTEL_USER_REJECT_QUICKCHECKIN"),userSelectQuickCheckin:!1,userArrivalTime:"",lastPage:1,sessionData:"",checkIn:o.inDay,checkOut:o.outDay,hotelId:+i,roomId:a,shadowId:r,roomQuantity:1,adult:1,children:0,ages:0,payType:s.type,subPayType:s.subType,disableCoupon:!1,userSelectPromotionId:"",userSelectCouponCode:"",rateId:u,rateAdult:c,checkAVId:m,ratePlanId:f,rmsToken:n.cwx.clientID,passFromDetail:""};void 0!==p&&(g.isPriceWithDecimal=p)},showCalenderTips:function(){var e=this;wx.j("kH3"),n.cwx.showModal({title:"日期已过期,请重新选择入离日期",confirmText:"知道了",showCancel:!1,success:function(t){wx.j("K8I"),t.confirm&&e.showCalender()}})},showCalender:function(e){var i=this;return o(t().mark((function o(){var a,r,n,s,u,c,d,m,f,g,v,y,R,I,b,x,w;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("HNB"),a=i.pageStatus||{},r=a.calendarJumping,n=a.timeZoneDate,s=i.data,u=s.hasLogin,c=s.dateInfo,d=void 0===c?{}:c,m=s.calendarLimitChooseDay,f=s.biz,s.source,v=(g=null!=d?d:{}).inDay,y=g.outDay,R=g.isMorning,I=g.isLongRent,!e||!r){t.next=6;break}return t.abrupt("return");case 6:if(i.pageStatus.calendarJumping=!0,n){t.next=9;break}return t.abrupt("return");case 9:if(!u||I){t.next=14;break}return t.next=12,i.reqPriceCalendar();case 12:x=t.sent,b=i.convertHotelPriceToCalendar(x);case 14:w={inDay:l.default.formatTime("yyyy-M-d",l.default.parse(v)),outDay:l.default.formatTime("yyyy-M-d",l.default.parse(y)),endDate:l.default.addDay(l.default.today(),365),timeZoneDate:n,title:"选择日期",isMorning:R,maxStayDays:m},"calendar"===i.calendarPlugin&&(w.allowHourroomDate=1===f,i.pageStatus.isHourroomDate&&(w.outDay=w.inDay)),b&&(w.info=b,w.tips=p.default.PRICE_CALENDAR_TIP_INLAND),h.default.calendar(w,i.calendarChoseBack.bind(i));case 18:case"end":return t.stop()}}),o)})))()},reqPriceCalendar:function(){var e=this;return o(t().mark((function o(){var i,a,r,n,s,u,c,d,m,h,f,p,v,y,R,I,b,x;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("v2x"),a=e.data,r=a.dateInfo,n=a.hotelBaseInfo,s=a.hotelId,u=a.roomFilter,c=void 0===u?{}:u,d=a.filterSummary,m=a.disablePlatformDiscount,h=a.sourcePageType,f=a.enableExtendedStayDiscount,p=void 0!==f&&f,v=e.pageStatus.timeZoneDate,y=l.default.checkIsMorning(v),R=y?v.yesterday():v.today(),I={startDate:l.default.formatTime("yyyyMMdd",R),checkInDate:l.default.formatTime("yyyyMMdd",l.default.parse(r.inDay)),checkOutDate:l.default.formatTime("yyyyMMdd",l.default.parse(r.outDay)),cityID:null==n?void 0:n.cityId,hotelID:null==s?void 0:s.toString(),quantity:c.quantity,strRoomIds:[],extention:[{key:"JointMember",value:"T"},{key:"DisablePlatformDiscount",value:m?"T":"F"},{key:"sourcePageType",value:h}]},p&&I.extention.push({key:"enableExtendedStayDiscount",value:"T"}),b=e.buildFilters(c,d),I.roomFilters=b,I.listFilters=b,I.quickFilters=[],t.next=13,g.default.getCalendarPrice(I);case 13:return x=t.sent,t.abrupt("return",null==x||null===(i=x.data)||void 0===i?void 0:i.priceInfos);case 15:case"end":return t.stop()}}),o)})))()},buildFilters:function(e,t){wx.j("CUx");var o=e.adult,i=void 0===o?0:o,a=e.children,r=void 0===a?0:a,n=e.childAges,s=void 0===n?[]:n,u=this.getSelectedFilters(),c=m.default.getFilterParamsForRoom(u,t);return(i||r)&&c.push({subType:"",propertyValue:"",filterId:"29|1",title:"".concat(i,"成人,").concat(r,"儿童"),sceneBitMap:0,value:"1|".concat(i),type:"29",childValue:""}),r&&null!=s&&s.length&&s.forEach((function(e,t){wx.j("0TN");var o="".concat(t+2,"|").concat(e),i={childValue:"",filterId:"29|".concat(o),propertyValue:"",sceneBitMap:0,subType:"",title:"".concat(e,"岁"),type:"29",value:o};c.push(i)})),c},convertHotelPriceToCalendar:function(e){if(wx.j("fAT"),!e||!e.length)return null;var t={};return e.forEach((function(e){wx.j("XM4");var o=l.default.formatTime("yyyy-M-d",l.default.parse(e.date)),i={title:e.price,titleColor:e.isMinPrice?"#FF0000":"#111111",subTitle:e.isMinPrice?"低价":"",subTitleColor:e.isMinPrice?"#FF0000":"",disable:!1};t[o]=i})),t},calendarChoseBack:function(e){var t=e.inDay,o=e.outDay,i=e.isHourroomDate;wx.j("RXx"),this.pageStatus.isHourroomDate=i,this.setData({isRoomLoading:!0,noRoomRes:!1,dateInfo:this.getDateInfo(t,o)}),this.resetInAndOutDay(),this.reqRoomList()},doRoomPage:function(e,t){var o=this;wx.j("gac");var i=u.default.clone(e),a={};i.forEach((function(e){wx.j("3aw");var i=e.subRoomList;if(i.length>5){e.subRoomList=i.slice(0,5);var r=i.slice(5),n=e.key;a[n]=r,t[n].moreSubRoomTxt=o.getMoreSubRoomTxt(r.length)}else{var s=e.key;t[s].moreSubRoomTxt=""}})),this.pageStatus.moreSubRooms=a;var r="";if(i.length>10){var n=i.slice(10);this.pageStatus.moreBaseRooms=n,r="查看其他".concat(n.length,"个房型")}return{roomListShow:i.slice(0,10),moreBaseRoomTxt:r}},filterRooms:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.data.subRoomMap;wx.j("tpW");var t=this.pageStatus||{},o=t.originRoomList,i=void 0===o?[]:o,a=t.originHourRoomList,r=void 0===a?[]:a,n=t.isHourroomDate;n&&(i=[]);var s={roomList:i,hourRoomList:r};if(this.data.dateInfo.isLongRent)return s;var u=this.getSelectedFilters(),c=this.data.priceFilter,l=void 0===c?{}:c;if(!u.length&&!l.isShown)return s;var d=[];i.forEach((function(t){var o;wx.j("ebH");var i={id:t.id,key:t.key,subRoomList:[]};null===(o=t.subRoomList)||void 0===o||o.forEach((function(t){wx.j("Vmy"),h(e[t.skey])&&i.subRoomList.push(t)})),i.subRoomList.length&&d.push(i)}));var m=[];return r.forEach((function(t){wx.j("Zn9"),h(e[t.skey])&&m.push(t)})),{roomList:d,hourRoomList:m};function h(e){wx.j("69y");var t=e||{},o=t.filterIds,i=void 0===o?[]:o,a=t.price,r=l.isShown,n=l.low,s=l.high;if(r)if(s){if(a<n||a>s)return!1}else if(a<n)return!1;return!u.some((function(e){return!i.includes(e)}))}},getFilterSummary:function(e){wx.j("PrF");var t=JSON.parse(e.filterSummary||"{}"),o={};return Object.keys(t).forEach((function(e){wx.j("9qU");var i=t[e],a=i.title,r=i.key,n=i.nodeType,s=i.paths,u=i.data,c=void 0===u?{}:u,l=c.filterId;o[e]={title:a,filterId:l,oldKey:r,excludeBrothers:2===n,path:s[0]||[],data:c}})),o},showFilterLayer:function(e){wx.j("crX"),this.setData({showFilterLayer:!0})},closeFilterLayer:function(e){wx.j("cXb"),this.setData({showFilterLayer:!1})},filterSelect:function(e){wx.j("6B8");var t=e.currentTarget.dataset.key,o=!this.data.filterSelectedMap[t],a=this.getSelectedFilters();if(this.pageStatus.filtered=!0,o){var n=this.getBrotherMutexIds(t),s=this.getOtherMutexIds(t),u=[].concat(r(n),r(s)),c=[].concat(r(a),[t]).filter((function(e){return!u.includes(e)})),l={};c.forEach((function(e){wx.j("qmm"),l[e]=!0})),this.setData({filterSelectedMap:l,hasSelectedItem:!0},this.updateRoomsByFilter)}else{var d;this.setData((i(d={},"filterSelectedMap.".concat(t),!1),i(d,"hasSelectedItem",1!==(null==a?void 0:a.length)),d),this.updateRoomsByFilter)}},updateRoomsByFilter:function(){wx.j("69w"),this.setData({isRoomLoading:!0,noRoomRes:!1});var e=this.filterRooms(),t=e.roomList,o=e.hourRoomList,i=this.data,a=this.pageStatus||{},r=this.getRoomData({baseRoomMap:i.baseRoomMap,subRoomMap:i.subRoomMap,guessLikeRoom:a.guessLikeRoom,roomList:t,hourRoomList:o,fromRoomReq:!1});this.setData(r)},getSelectedFilters:function(){wx.j("VDR");var e=this.data,t=e.filterSelectedMap,o=e.filterSummary,i=void 0===o?{}:o;return Object.keys(t).filter((function(e){return wx.j("CVH"),t[e]&&(o=e,wx.j("QRH"),Object.keys(i).includes(o));var o}))},getBrotherMutexIds:function(e){wx.j("yDg");var t=[],o=this.data,i=o.filterSummary,a=o.filterInfo,r=i[e]||{},n=r.path,s=void 0===n?[]:n,u=r.excludeBrothers,c=s[0];if(!c)return t;var l=a[c]||{},d=(l.operation||{}).isMultiSelect;if(!u&&d)return t;var m=l.subItems;return(void 0===m?[]:m).forEach((function(o){var i;wx.j("gM1");var a=null===(i=o.data)||void 0===i?void 0:i.filterId;a&&a!==e&&t.push(a)})),t},getOtherMutexIds:function(e){var t=this;wx.j("4C3");var o=this.getMutexType(e,"otherMutexIds");return o?this.getSelectedFilters().filter((function(e){wx.j("r2d");for(var i=t.getMutexType(e,"selfMutexIds"),a=!1,r=0,n=i.length;r<n;r++)if(o.includes(i[r])){a=!0;break}return a})):[]},getMutexType:function(e,t){wx.j("8e5");var o=this.data,i=o.filterInfo,a=(o.filterSummary[e]||{}).path,n=void 0===a?[]:a,s={},u=new Set;return n.forEach((function(e,o){var a,r;wx.j("m3w"),((null===(a=s=0===o?i[e]:s.subItems[e])||void 0===a||null===(r=a.operation)||void 0===r?void 0:r[t])||[]).forEach((function(e){return u.add(e)}))})),r(u)},roomsClickTrace:function(e,t,o,i,a){wx.j("7ne");var r=this.data,n=r.hotelId,s=r.source,u=r.pageId,c=r.dateInfo,l=r.allianceid,d=r.sid,m=c.inDay,h=c.outDay;this.logWithUbtTrace("189251",{masterhotelid:n,source:s,roomid:e,clicktype:t,roomrank:o,checkindate:m,checkoutdate:h,roomtype:i?"HourRoom":"FullDayRoom",pageId:u,buttonname:a,aid:l,sid:d})},roomSceneLayerClick:function(e){wx.j("PQ9"),this.logWithUbtTrace("htl_c_applet_inldtl_roomlayer_room_scene_click",e)},logWithUbtTrace:function(e,t){(wx.j("Xe6"),e)&&(n.cwx.sendUbtByPage.ubtTrace||this.ubtTrace)(e,t)},calcRoomIdx:function(e,t){wx.j("WLE");var o=this.data,i=o.friendShareRoom,a=void 0===i?{}:i,r=o.guessLikeRoom,n=void 0===r?{}:r,s=o.tilingRoomList,u=void 0===s?[]:s,c=o.baseRoomList,l=void 0===c?[]:c,d=0,m=0===Object.keys(a).length?0:1,h=0===Object.keys(n).length?0:1;switch(e){case 1:d+=m;break;case 2:d+=m+h;break;case 3:d+=m+h+t+1;break;case 4:d+=m+h+(u.length?u.length:l.length)+t+1}return d},resetInAndOutDay:function(){wx.j("7cd");var e=this.data.dateInfo,t=e.inDay,o=e.outDay;this.triggerEvent("resetInAndOutDay",{inDay:t,outDay:o})},getLoginStatus:function(){var e=this;wx.j("YeL"),v.checkLoginStatus(!0).then((function(t){wx.j("u5B"),e.setData({hasLogin:t})}))},noImageTrace:function(e){var t;wx.j("tSB");var o=(null==e||null===(t=e.detail)||void 0===t?void 0:t.errMsg)||"";this.triggerEvent("noImageTrace",{errMsg:o,type:"房型列表"})},getMultiPointInfo:function(e){wx.j("hNt");var t={isMultiPoint:!1};if(!e)return t;var o=e.memberRewardItem,i=void 0===o?[]:o,a=p.default.MULTI_POINT_TAG_ID,r=p.default.IS_MULTI_POINT_KEY,n=p.default.MULTI_FACTOR,s=p.default.MULTI_AMOUNT,u=i.find((function(e){return e.itemId===a}));if(!u)return t;var c=u.extendParams,l=!1,d="0",m="0";return(void 0===c?[]:c).forEach((function(e){wx.j("AjI");var t=null!=e?e:{},o=t.key,i=void 0===o?"":o,a=t.value,u=void 0===a?"":a;i===r?l="true"===u:i===n?d=u:i===s&&(m=u)})),{isMultiPoint:l,multiFactor:d,multiAmount:m,icon:"https://pages.ctrip.com/hotels/wechat/market/smz/aggregate/icon-tag.png"}}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/roomlist/index.js'});require("pages/hotelplanning/components/roomlist/index.js");;__wxRoute = "pages/hotelplanning/components/specialroom/specialroom";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/specialroom/specialroom.js";define("pages/hotelplanning/components/specialroom/specialroom.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../cwx/cwx.js"),t=3;Component({properties:{roomAtmosphereInfo:{type:Object,value:{},observer:function(){}},name:{type:String,value:"",observer:function(){}},subRoom:{type:Object,value:{},observer:function(){}}},data:{},attached:function(){var e=this.properties.roomAtmosphereInfo,o=e.headTitle,r=e.roomAtmosphereFacilityInfos,a=e.facilityShowStyle,i=e.upPicture,c=e.downPicture,n=e.color,s=e.proprietaryTag,p=e.skipPage,l="";if(n){var u=n.split("|");l=(null==u?void 0:u.length)>1?"background: linear-gradient(to bottom, ".concat(u[0]," 0%, ").concat(u[1]," 20%, ").concat(u[1]," 100%);"):"background-color: ".concat(u[0],";")}this.setData({headTitle:o,skipPage:p,roomAtmosphereFacilityInfos:r,downPicture:c,upPicture:i,proprietaryTag:s,showVertical:a===t,bgColor:l})},methods:{goStaticPage:function(){wx.j("1WM");var t=this.data,o=t.skipPage,r=t.headTitle;o&&(this.triggerEvent("roomSceneLayerClick",{staticPage:o}),e.cwx.component.cwebview({data:{url:o,title:r}}))}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/specialroom/specialroom.js'});require("pages/hotelplanning/components/specialroom/specialroom.js");;__wxRoute = "pages/hotelplanning/components/storeservice/storeservice";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/storeservice/storeservice.js";define("pages/hotelplanning/components/storeservice/storeservice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../cwx/cwx.js"),r=(t(require("../../common/trace/smztrace")),t(require("../../common/utils/date.js"))),o=t(require("../../common/apis/restapi")),l=t(require("../../common/Const.js")),c=t(require("../../common/utils/storage")),s=require("../../common/hpage/huser"),u=1,d=2,h=3,p=1;Component({properties:{functionList:{type:Array,value:[]},hotelId:{type:String,value:""},hotelname:{type:String,value:""},hotellstar:{type:String,value:""},hotelSubtitle:{type:String,value:""},sourceFrom:{type:String,value:""},allianceid:{type:String,value:""},sid:{type:String,value:""},codeID:{type:String,value:""},cityId:{type:String,value:""},lat:{type:String,value:""},lng:{type:String,value:""},communityQRCode:{type:Object,value:!1},materialKey:{type:String,value:""},isOrderCode:{type:Boolean,value:!1},pageId:{type:Boolean,value:""},scene:{type:String,value:""},wifiPageUrl:{type:String,value:""},telephone:{type:String,value:""},showWaterfall:{type:Boolean,value:!1},continueLive:{type:Boolean,value:!1},isShowNewCouponStyle:{type:Boolean,value:!1},multiPointInfo:{type:Object,value:{}}},data:{serviceGroup:[],highlightService:{},swiperPoint:0,percent:0,left:0,supplierConfig:{},serviceInfo:{outterList:[],innerList:[],isMoreThan5:!1},isExpand:!1,moreIconInfo:{name:"更多功能"},closeIconInfo:{icon:"https://pages.ctrip.com/hotels/wechat/market/smz/aggregate/is-close-icon.png",name:"收起"}},lifetimes:{ready:function(){var e=this;n.cwx.mkt.getUnion((function(t){wx.j("i7J"),e.allianceid=t&&t.allianceid||"",e.sid=t&&t.sid||""}));var t=this.data,i=t.functionList,a=t.hotelId,r=t.sourceFrom,l=t.isShowNewCouponStyle,c=[],s={},u=[];i.map((function(t){if(wx.j("V04"),"15"===t.id||"23"===t.id){if("23"===t.id&&t.moduleSwitch){var i=e;o.default.hotelMiniProgramUrlGet({requestHead:{mktOpenId:n.cwx.cwx_mkt.openid,clientId:n.cwx.clientID},masterHotelId:e.data.hotelId}).then((function(e){if(wx.j("qG0"),e){var a=e||{},n=a.supportJump,r=a.miniProgramAppId,o=a.miniProgramUrl;if(n){t.targetType=3,t.miniProgram={appId:r,path:o,key:"199247"},u.push(t);var l=i.listToMatrix(u,10),c=i.getServiceInfo(u);i.setData({matrixFunc:l,serviceInfo:c,percent:100/l.length})}}}))}}else(t.moduleSwitch&&t.open&&"24"!==t.id&&t.icon||t.moduleSwitch&&"6"===t.id&&!t.open)&&u.push(t)}));for(var d=this.listToMatrix(u,10),h=this.getServiceInfo(u),p=0;p<i.length;p++)switch(i[p].id){case"6":case"3":case"11":case"13":case"16":c.push(i[p]);break;case"15":s=i[p]}if(this.setData({serviceGroup:c,highlightService:s,matrixFunc:d,serviceInfo:h,percent:100/d.length}),l)this.logOutterService();else{var g=d.length?d[0].map((function(e){return wx.j("L2R"),e.name})):[];this.logServiceExp(a,r,g)}}},methods:{noCatch:function(){},jump:(e=a(i().mark((function e(t){var a,r,o,g,f,v,m,x,w,b,I,y,S,T,k,j,E,C;return i().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(C=function(){if(wx.j("RUo"),S!==d)if(S!==u)if(S!==h);else{var e=j.appId,t=j.path,i=j.key;n.cwx.navigateToMiniProgram({appId:e,path:t,envVersion:"trial",success:function(){wx.j("YpY"),r.logWithUbtTrace(i,{masterhotelid:r.data.hotelId,jump_content:"1",click_type:"T"})},fail:function(e){wx.j("lS8"),r.logWithUbtTrace(i,{masterhotelid:r.data.hotelId,jump_content:"1",click_type:"F"})}})}else r.doJump(E,"/pages/hotel/components/webview/webview?data=".concat(JSON.stringify({needLogin:null==T?void 0:T.needLogin,url:encodeURIComponent(null==T?void 0:T.url)})));else r.doJump(E,null==k?void 0:k.url)},wx.j("kWq"),r=this,o=(null==t||null===(a=t.currentTarget)||void 0===a?void 0:a.dataset)||{},g=5*this.data.swiperPoint+o.index+1,this.logFunc(o.id,this.data.hotelId,this.data.sourceFrom,g,o.name),(f=r.data.functionList&&r.data.functionList.find((function(e){return e.id===o.id}))||{}).id){e.next=10;break}return this.toggleExpand(),e.abrupt("return");case 10:return e.next=12,s.checkLoginStatus(!0);case 12:if(e.sent){e.next=17;break}return f.id===l.default.FUNC_WIFI&&c.default.setStorage("HAS_CLICK_WIFI","true"),this.triggerEvent("goLogin"),e.abrupt("return");case 17:if("22"!==f.id){e.next=20;break}return this.goEatPlay(t),e.abrupt("return");case 20:if("25"!==f.id&&"28"!==f.id&&"41"!==f.id){e.next=24;break}return this.logWithUbtTrace("203087",{page:this.data.pageId}),n.cwx.navigateTo({url:"/pages/hotelplanning/roomservice/index?hotelId=".concat(this.data.hotelId,"&funcId=").concat(f.id)}),e.abrupt("return");case 24:if("23"===f.id||f.moduleSwitch){e.next=27;break}return n.cwx.showToast({title:"服务升级中，功能暂不可用",icon:"none",duration:2e3}),e.abrupt("return");case 27:if("23"===f.id||"6"===f.id||f.open){e.next=30;break}return n.cwx.showToast({title:"暂未开通此功能，请联系酒店开通",icon:"none",duration:2e3}),e.abrupt("return");case 30:if("11"!==o.id&&"12"!==o.id&&"29"!==o.id&&"30"!==o.id){e.next=33;break}return 1===(null===(v=this.data.communityQRCode)||void 0===v?void 0:v.qrCodeType)?(m={modalName:l.default.FRONT_DESK},this.triggerEvent("openCModal",m)):this.showHotelTelModal(),e.abrupt("return");case 33:if("15"!==o.id){e.next=36;break}return this.goHotelDetail(),e.abrupt("return");case 36:if("6"!==o.id){e.next=46;break}if("wifi-connect"!==this.data.sourceFrom){e.next=40;break}return this.triggerEvent("showWifiList",{}),e.abrupt("return");case 40:if(!1!==f.open){e.next=44;break}return x={modalName:l.default.ZERO_WIFI},this.triggerEvent("openCModal",x),e.abrupt("return");case 44:return this.triggerEvent("handleClickWiFi"),e.abrupt("return");case 46:if("36"!==o.id){e.next=51;break}return w=this.data,b=w.pageId,I=w.hotelId,this.logWithUbtTrace("249572",{page:b,masterhotelid:I}),n.cwx.navigateTo({url:"/pages/hotelplanning/feedback/index?hotelId=".concat(I)}),e.abrupt("return");case 51:if("39"!==o.id){e.next=56;break}if(!this.data.showWaterfall){e.next=56;break}return this.triggerEvent("scrollToWaterFall"),e.abrupt("return");case 56:y=f.jumpType,S=f.targetType,T=f.h5,k=f.page,j=f.miniProgram,f.id,E=y===p?"navigateTo":"redirectTo",C();case 59:case"end":return e.stop()}}),e,this)}))),function(t){return e.apply(this,arguments)}),doJump:function(e,t){wx.j("glw");try{n.cwx[e]({url:t,complete:function(){}})}catch(e){}},showHotelTelModal:function(){wx.j("GHk");var e=this.data.telephone;e?n.cwx.makePhoneCall({phoneNumber:e}):n.cwx.showToast({title:"电话补录中",icon:"none",duration:2e3})},goHotelDetail:function(){wx.j("Nl4");var e=this.data.sid?this.data.sid.toString():"",t=this.data.allianceid?this.data.allianceid.toString():"";n.cwx.navigateTo({url:"/pages/hotel/detail/index?id=".concat(this.data.hotelId,"&inday=").concat(r.default.tomorrow(),"&outday=").concat(r.default.aftertomorrow(),"&allianceid=").concat(t,"&sid=").concat(e)})},showWifiList:function(){},noop:function(){},listToMatrix:function(e,t){wx.j("7fI");var i,a,n=[];for(i=0,a=-1;i<e.length;i++)i%t==0&&(n[++a]=[]),e[i].label&&e[i].label.length&&(2===e[i].label.length?e[i].labelClass="two-label":3===e[i].label.length?e[i].labelClass="three-label":e[i].labelClass="four-label"),n[a].push(e[i]);return n},swiperAnimationFinishNew:function(e){if(wx.j("Qr9"),e&&e.detail){var t=e.detail.current,i=this.data,a=i.percent,n=i.matrixFunc,r=i.hotelId,o=i.sourceFrom,l=t*a;this.setData({swiperPoint:t,left:l});var c=n[t].map((function(e){return wx.j("bPK"),e.name}));this.logServiceExp(r,o,c)}},goEatPlay:function(e){var t;wx.j("nYJ");var i=((null==e||null===(t=e.currentTarget)||void 0===t?void 0:t.dataset)||{}).page,a=((void 0===i?{}:i)||{}).url,r=void 0===a?"":a;n.cwx.navigateTo({url:r})},logWithUbtTrace:function(e,t){wx.j("c2z");try{if(!e)return;(n.cwx.sendUbtByPage.ubtTrace||this.ubtTrace)(e,t)}catch(t){console.log(e,t)}},logFunc:function(e,t,i,a,n){wx.j("Tv6"),e&&("dmhy-landing"===i?this.logWithUbtTrace("108916",{masterhotelid:t,functionid:e,source:i}):this.logWithUbtTrace("187926",{functionid:e,masterhotelid:t,source:i,rank:a,functionname:n,aid:this.allianceid,sid:this.sid}))},logServiceExp:function(e,t,i){wx.j("Opi"),this.logWithUbtTrace("208464",{masterhotelid:e,functionname:i,source:t,aid:this.allianceid,sid:this.sid})},getServiceInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];wx.j("Raf");var t=e.length>5,i=t?4:5,a=e.slice(0,i),n=e.slice(i);return{outterList:a,innerList:this.listToMatrix(n,4),isMoreThan5:t}},toggleExpand:function(){wx.j("Pkn");var e=this.data.isExpand;this.logWithUbtTrace(e?"293708":"293707"),this.triggerEvent("expandChange",{isExpand:!e}),this.setData({isExpand:!e}),e||this.logInnerService()},logInnerService:function(){wx.j("XGy");var e=this.data,t=e.hotelId,i=e.sourceFrom,a=e.serviceInfo,n=(null!=a?a:{}).innerList,r=void 0===n?[]:n,o=null==r?void 0:r.reduce((function(e,t){var i;return e.concat(null!==(i=null==t?void 0:t.map((function(e){return e.name})))&&void 0!==i?i:[])}),[]);this.logServiceExp(t,i,o)},logOutterService:function(){wx.j("3ZE");var e=this.data,t=e.hotelId,i=e.sourceFrom,a=e.serviceInfo,n=(null!=a?a:{}).outterList,r=void 0===n?[]:n,o=null==r?void 0:r.map((function(e){return e.name}));this.logServiceExp(t,i,o)}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/storeservice/storeservice.js'});require("pages/hotelplanning/components/storeservice/storeservice.js");;__wxRoute = "pages/hotelplanning/components/waterfall/waterfall";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/waterfall/waterfall.js";define("pages/hotelplanning/components/waterfall/waterfall.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../@babel/runtime/helpers/slicedToArray"),a=require("../../../../cwx/cwx"),i=t(require("../../common/apis/restapi")),r=t(require("../../common/utils/util.js")),l=t(require("../../common/commonrest")),o=t(require("../../common/Const.js")),n=[],s=1,u={latitude:null,longitude:null},c={type:3,id:null,name:""},g={},d={};Component({properties:{cityId:{type:String},cityName:{type:String},coordinate:{type:Object,value:{latitude:null,longitude:null}},hotelId:{type:String},sourceFrom:{type:String,value:"-1"},isNew:{type:Boolean,value:!1},lotteryJumpUrl:{type:String,value:"",observer:"oberverLottery"}},data:{waterfallLeftList:[],waterfallRightList:[],waterfallLeftHeight:0,waterfallRightHeight:0,loadingState:1,windowHeight:a.cwx.wxSystemInfo.windowHeight,isExploreStore:!1,firstLoadExploreStore:!0,exploreCommentCount:0},lifetimes:{attached:function(){var t=this.data,e=t.cityId,a=t.cityName,i=t.coordinate,r=void 0===i?{latitude:null,longitude:null}:i,l=r.latitude,o=r.longitude;c.id=e,c.name=a,u={latitude:l,longitude:o},this.getAdvertiseConfig(),this.initRelevantData()},detached:function(){this._observer&&this._observer.disconnect()}},methods:{getWaterList:function(){var t=this;wx.j("dLa");var e=[],a=1;"high-star-aggregate"===this.data.sourceFrom&&this.data.firstLoadExploreStore||this.data.isExploreStore?this.getExploreStoreData():this.getWaterflowInfo((function(i){(wx.j("hsF"),200==i.statusCode&&"Success"==i.data.ResponseStatus.Ack&&i.data.data&&i.data.data.items&&i.data.data.items.length>0)?(1===s&&t.triggerEvent("getCount",(i.data.data.items||[]).length),i.data.data.items.map((function(a,i){var l,o,n,s;wx.j("UqD");var u={};try{u=JSON.parse(a)}catch(e){return void t.setData({loadingState:3})}var c={};c.id=u.id,c.price=u.price?Math.round(u.price):void 0,c.text=u.text,c.jumpUrl=u.jumpurl,c.ext=u.ext,c.biztype=null===(l=u.ext)||void 0===l?void 0:l.biztype,c.isadvert=u.isadvert,c.protag=u.protag;var g={};if(g.url=null!==(o=u.img)&&void 0!==o&&o.img3?u.img.img3.url:"",g.width=null!==(n=u.img)&&void 0!==n&&n.img3?u.img.img3.width:"",g.height=null!==(s=u.img)&&void 0!==s&&s.img3?u.img.img3.height:"",g.url=r.default.convertCrop(g.url,"R",500,500,5,80),c.image=g,u.user){var d=u.user,p=d.isbusinessuser,h=d.nickname,m=d.icon,f=d.identitycomment,v=void 0===f?[]:f,w=v&&v.length?"0"===p?"https://pic.c-ctrip.com/platform/h5/mini_programe/v2021.1.7/home/C-user.png":"1"===p?"https://pic.c-ctrip.com/platform/h5/mini_programe/v2021.1.7/home/B-user.png":"":"";c.author={isbusinessuser:p,nickName:h,avatUrl:r.default.convertCrop(m,"R",70,70,0,70),vicon:w,identitycomment:v}}var x=u,_=x.title,y=x.subtitle1,j=x.itag,S=x.stag,L=x.tag,I=x.ext,b=x.showvideoicon,U=x.preloadVideoUrl,C=x.author;Object.assign(c,{title:_,subtitle1:y,itag:j,stag:S,tag:L,poiName:I?I.cityname:"",isVideo:"1"==!!b,videoUrl:U,isVip:C?C.isVip:"",itemIndex:i}),e.push(c)})),a=0,s++,e.length&&(n=e,t.getWaterFallList(1)),t.setData({loadingState:a})):i.data&&i.data.data&&0==(i.data.data.items||[]).length?t.setData({loadingState:2}):t.setData({loadingState:3})}))},getWaterFallList:function(t){var a=this;wx.j("tjH");var i,l,u,c,p=this.data,h=p.waterfallLeftList,m=p.waterfallRightList,f=p.waterfallLeftHeight,v=p.waterfallRightHeight,w=p.sourceFrom,x=this,_=h,y=m,j=f,S=v,L=o.default.HIGH_WIFI_AGGREGATE_SOURCE,I=o.default.WIFI_AGGREGATE_SOURCE;1===t&&(s<=2&&null!==(i=n)&&void 0!==i&&i.length&&null!==(l=g)&&void 0!==l&&l.adSwitch&&n.splice(0,0,g),s<=2&&null!==(u=n)&&void 0!==u&&u.length&&(w===L||w===I)&&null!==(c=d)&&void 0!==c&&c.title&&n.splice(n.length-1,0,d),n.forEach((function(t,i){wx.j("UH6");var r=a.processImageSize(343,t.image.width,t.image.height),l=e(r,2),o=l[0],n=l[1];t.image.picHeight=n,t.image.picWidth=o,j<=S?(_.push(t),j+=x.getWaterFallPicHeight(t.image.picHeight),f=j):(y.push(t),S+=x.getWaterFallPicHeight(t.image.picHeight),v=S)})));2===t&&n.filter((function(t){return 3!==t.dataType})).forEach((function(t,i){wx.j("Ceh");var l=a.processImageSize(343,t.width,t.height),o=e(l,2),n=o[0],s=o[1];t.picWidth=n,t.picHeight=s;"1"===t.authorLevel&&1===t.dataType?t.authorVipIcon="https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/yellow_vip.png":"2"===t.authorLevel&&1===t.dataType&&(t.authorVipIcon="https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/blue_vip.png");var u=[];if(t.checkInDate&&u.push("".concat(t.checkInDate,"入住")),t.createDate&&u.push("".concat(t.createDate,"发表")),t.roomName&&u.push(t.roomName),t.mediaTitle=u.join(" | "),"点评新星"===t.authorTypeName?t.authorTypeClass="user-tag-blue":"点评专家"===t.authorTypeName?t.authorTypeClass="user-tag-red":t.authorTypeClass="user-tag-orange",t.avatarUrl){var c=r.default.convertCrop(t.avatarUrl,"C",75,75,0,70);c===t.avatarUrl?(t.avatarUrl=t.avatarUrl.replace("_C_180_180","_C_75_75"),t.avatarUrl=t.avatarUrl.replace("_Q90","_Q70")):t.avatUrl=c}if(t.pictureUrl){var g=r.default.convertCrop(t.pictureUrl,"R",320,1e4,0,70,"source/tripcommunity");g===t.pictureUrl?(t.pictureUrl=t.pictureUrl.replace("_R_640_10000","_R_320_10000"),t.pictureUrl=t.pictureUrl.replace("_Q90","_Q70")):t.pictureUrl=g}j<=S?(_.push(t),j+=x.getWaterFallPicHeight(t.picHeight),f=j):(y.push(t),S+=x.getWaterFallPicHeight(t.picHeight),v=S)})),x.setData({waterfallLeftList:_,waterfallRightList:y,waterfallLeftHeight:f,waterfallRightHeight:v})},getAdvertiseConfig:function(){var t=this;wx.j("EDa");l.default.getWechatSoaSwitch(["waterfall_old_friend_image","waterfall_old_friend_title","waterfall_old_friend_jump_url","waterfall_old_friend_switch","lottery_banner_title"],(function(e){wx.j("BJh");var a=(null==e?void 0:e.result)||{},i=a.waterfall_old_friend_image||"https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/waterfall_old_friend.jpg",r=a.waterfall_old_friend_title||"携程老友会福利大派送~更有千元礼包等你来领",l=a.waterfall_old_friend_jump_url||"https://contents.ctrip.com/activitysetupapp/mkt/index/jdpbljiafen?popup=close&allianceid=4243072&sid=46910655",o="1"==a.waterfall_old_friend_switch,n=a.lottery_banner_title||"下续住单赢礼品卡，最高价值500元";g={id:Math.floor(1e4*Math.random()),title:r,image:{url:i,width:320,height:370},jumpUrl:l,ext:{biztype:"socialEntryH5"},adSwitch:o},d={id:Math.floor(1e4*Math.random()),title:n,image:{url:"https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/lottery-icon.png",width:320,height:370},jumpUrl:t.data.lotteryJumpUrl,ext:{biztype:"下单抽奖"}}}),"json")},processImageSize:function(t,e,a){wx.j("dQG"),e&&"0"!=e||(e=t),a&&"0"!=a||(a=t);var i=t/e*a,r=t;return(i=parseInt(i||0))<t&&(i=t),i>parseInt(4*t/3)&&(i=parseInt(4*t/3)),[r,i]},getWaterFallPicHeight:function(t){return wx.j("Yaj"),t+56+38+38+52},getListMore:function(){wx.j("4L1"),0==this.data.loadingState&&(this.setData({loadingState:1}),this.getWaterList())},refreshList:function(){wx.j("1uo"),this.setData({loadingState:1}),this.getWaterList()},initRelevantData:function(){wx.j("nrw");var t=this;s=1,this.setData({waterfallLeftList:[],waterfallRightList:[],waterfallLeftHeight:0,waterfallRightHeight:0},(function(){wx.j("yW6"),t.getWaterList()}))},jumpToDetail:function(t){wx.j("8im");var e=t.currentTarget.dataset,i=e.jump,r={jumpurl:i,biztype:e.extinfo.biztype,masterhotelid:this.data.hotelId,source:this.data.sourceFrom};this.logWithUbtTrace("htl_c_applet_wifi_waterfall_click",r),/^(https?:)?\/\//.test(i)?a.cwx.navigateTo({url:"/pages/hotel/components/webview/webview?data="+JSON.stringify({url:encodeURIComponent(i)})}):a.cwx.navigateTo({url:i})},getWaterflowInfo:function(t){wx.j("0Rr"),a.cwx.request({url:"/restapi/soa2/13012/getwaterflowinfo",data:{appId:"99999999",source:"yoyocard",componentType:"",pageInfo:{index:s,size:20},globalInfo:c,coordinate:u||{latitude:null,longitude:null},ext:{cver:"9999.000"}},success:function(e){wx.j("rHm"),t(e)},fail:function(e){wx.j("8iI"),t(e)}})},getExploreStoreData:function(){var t=this;wx.j("2Rm");var e=this.data.hotelId;i.default.groupArticleInfoListGet({hotelId:e,pageIndex:s,pageSize:20,commentCount:this.data.exploreCommentCount}).then((function(e){wx.j("Y05");var a=e.commentCount,i=e.hasMoreData,r=e.groupArticleInfoList,l=e.ResponseStatus;if((!r||!r.length||"Success"!==(null==l?void 0:l.Ack))&&t.data.firstLoadExploreStore)return t.setData({firstLoadExploreStore:!1}),void t.initRelevantData();t.setData({loadingState:i?0:2,firstLoadExploreStore:!1}),1===s&&(t.setData({isExploreStore:!0}),t.triggerEvent("getCount",(null==r?void 0:r.length)||0)),n=r,s++,t.setData({exploreCommentCount:a}),t.getWaterFallList(2)})).catch((function(e){wx.j("0J8"),t.setData({loadingState:3,firstLoadExploreStore:!1},(function(){}))}))},logWithUbtTrace:function(t,e){(wx.j("ZXp"),t)&&(a.cwx.sendUbtByPage.ubtTrace||this.ubtTrace)(t,e)},handleClickExplore:function(t){wx.j("Jnx"),this.triggerEvent("onClickExplore",t.currentTarget.dataset.itemdata)},noImageTrace:function(t){var e;wx.j("sar");var a=(null==t||null===(e=t.detail)||void 0===e?void 0:e.errMsg)||"";this.triggerEvent("noImageTrace",{errMsg:a,type:"信息流"})},oberverLottery:function(){wx.j("QPR"),d.jumpUrl=this.data.lotteryJumpUrl}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/waterfall/waterfall.js'});require("pages/hotelplanning/components/waterfall/waterfall.js");;__wxRoute = "pages/hotelplanning/components/yoyoToast/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/yoyoToast/index.js";define("pages/hotelplanning/components/yoyoToast/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../cwx/cwx"),s=e(require("../../common/utils/storage"));Component({properties:{isWifiSuccess:{type:Boolean,value:!1},isConnecting:{type:Boolean,value:!1},isYoyoTest:{type:Boolean,value:!1},isPop:{type:Boolean,value:!1},pageId:{type:String,value:""},isShowMango:{type:Boolean,value:!1}},data:{lastExpanState:!1,showSuccessSmall:!1,showSuccessBig:!1,showConnecting:!1,timerId:null,mgBannerItem:{},exposeObj1:{ubtKeyName:"296006",data:{status:0,pageId:""}},exposeObj2:{ubtKeyName:"296006",data:{status:1,pageId:""}},exposeObj3:{ubtKeyName:"296006",data:{status:2,pageId:""}},exposeObj4:{ubtKeyName:"296006",data:{status:3,pageId:""}}},observers:{"isYoyoTest, isWifiSuccess, isPop":function(){var e=this;wx.j("Qut");var a=this.data,i=a.isYoyoTest,o=a.isWifiSuccess,n=a.isPop,u=(a.isShowMango,i&&o),d=u&&!n&&!this.data.showSuccessBig,c=u&&n;this.setData({showSuccessSmall:d,showSuccessBig:c},(function(){wx.j("JfV"),d&&e.showSuccessPopup(),(d||c)&&s.default.setStorage("HAS_SHOWN_YOYO_TOAST",!0),t.cwx.sendUbtExpose.refreshObserve(e)}))},isConnecting:function(){var e=this;wx.j("Bsr"),this.setData({showConnecting:this.data.isYoyoTest&&this.data.isConnecting},(function(){wx.j("66Q"),t.cwx.sendUbtExpose.refreshObserve(e)}))}},lifetimes:{attached:function(){var e,a=this,i=null!==(e=s.default.getStorage("MANGO_BANNER_ITEM"))&&void 0!==e?e:{};i.icon&&this.setData({mgBannerItem:i}),this.setData({"exposeObj1.data.pageId":this.data.pageId,"exposeObj2.data.pageId":this.data.pageId,"exposeObj3.data.pageId":this.data.pageId,"exposeObj4.data.pageId":this.data.pageId},(function(){wx.j("cuT"),t.cwx.sendUbtExpose.observe(a)}))},detached:function(){this.data.timerId&&(clearTimeout(this.data.timerId),this.setData({timerId:null}))}},methods:{showSuccessPopup:function(){var e=this;wx.j("0Ep"),this.data.timerId&&clearTimeout(this.data.timerId);var t=setTimeout((function(){wx.j("JH1"),e.setData({showSuccessSmall:!1}),e.setData({timerId:null})}),3e3);this.setData({timerId:t})},goMango:function(e){wx.j("uCP"),this.triggerEvent("goMango")}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/yoyoToast/index.js'});require("pages/hotelplanning/components/yoyoToast/index.js");;__wxRoute = "pages/hotelplanning/components/yoyocard/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/yoyocard/index.js";define("pages/hotelplanning/components/yoyocard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../cwx/cwx"),t=e(require("../../common/apis/restapi")),a=(e(require("../../common/utils/date.js")),require("../../common/utils/util")),n=require("../../common/hpage/huser");Component({properties:{allianceid:String,sid:String,hotelId:String,unionVipType:String,unionVipFunc:Object,source:String,autoGetVipCard:Boolean,isShowVipCardToast:{type:Boolean,value:!0}},data:{vipcardToastMsg:"",showVipLayer:!1,isOrderCode:!1},ready:function(){this.pageStatus={};var e=this.data,i=e.unionVipType,t=e.autoGetVipCard;"pendingVip"===i&&t&&this.handleGetVip(!0,!0,!1);var a=this.data.source,n=void 0===a?"":a;"front-desk"!==n&&"employee"!==n||this.setData({isOrderCode:!0})},pageLifetimes:{show:function(){"pendingVip"===this.data.unionVipType&&this.data.autoGetVipCard&&this.handleGetVip(!0,!0,!1)}},methods:{handleGetVip:function(){var e=this;wx.j("pkA"),n.checkLoginStatus(!0).then((function(i){wx.j("MBR"),i&&e.fetchVipCard()}))},fetchVipCard:function(e){var n=this;wx.j("GRt"),t.default.receiveUnionVip({hotelid:this.data.hotelId,lat:(null==e?void 0:e.lat)||0,lng:(null==e?void 0:e.lng)||0,sid:this.data.sid?this.data.sid.toString():"",aid:this.data.allianceid?this.data.allianceid.toString():"",newCoupon:!0,sceneId:(null===i.cwx||void 0===i.cwx?void 0:i.cwx.scene)||0}).then((function(e){wx.j("8vl");var t=e||{},o=t.message,s=t.retCode;0===s||2===s?(n.triggerEvent("onGetVipCardSuccess"),n.closeVipLayer(),2===s?i.cwx.showToast({title:o,icon:"none"}):n.setData({vipcardToastMsg:e.message,unionVipType:"unionVip"}),n.triggerEvent("onGetVipCardFinish")):e.message?(i.cwx.showToast({title:e.message,icon:"none"}),n.triggerEvent("onGetVipCardFinish")):a.logException(n,1,"receiveUnionVip",n.pageId)}))},noop:function(){},logWithUbtTrace:function(e,t){(wx.j("mQz"),e)&&(i.cwx.sendUbtByPage.ubtTrace||this.ubtTrace)(e,t)},setVipLayerShow:function(){wx.j("UNf"),this.setData({showVipLayer:!0})},closeVipLayer:function(){wx.j("o3a"),this.setData({showVipLayer:!1})}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/yoyocard/index.js'});require("pages/hotelplanning/components/yoyocard/index.js");$gwx21_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_17 || [];
function gz$gwx21_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([[7],[3,'icon']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_17_1
}
function gz$gwx21_XC_17_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_17_2)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_17_2
__WXML_GLOBAL__.ops_cached.$gwx21_XC_17_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCustomNav']])
Z([1,true])
Z([3,'#fff'])
Z([3,'backTo'])
Z([3,'#000'])
Z([3,'mp-navigation'])
Z([[7],[3,'pageTitle']])
Z([3,'video-wrapper'])
Z(z[1])
Z(z[1])
Z([[7],[3,'isCanReceive']])
Z([[7],[3,'isLock']])
Z([[6],[[7],[3,'ruleDesc']],[3,'length']])
Z([[7],[3,'toastIcon']])
Z([[7],[3,'toastMsg']])
Z([[7],[3,'showToast']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_17_2);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_17_2
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_17=true;
var x=['./pages/hotelplanning/common/components/cToast/cToast.wxml','./pages/hotelplanning/videovip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_17_1()
var tE4=_v()
_(r,tE4)
if(_oz(z,0,e,s,gg)){tE4.wxVkey=1
var eF4=_v()
_(tE4,eF4)
if(_oz(z,1,e,s,gg)){eF4.wxVkey=1
}
eF4.wxXCkey=1
}
tE4.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx21_XC_17_2()
var oH4=_v()
_(r,oH4)
if(_oz(z,0,e,s,gg)){oH4.wxVkey=1
var xI4=_mz(z,'mp-navigation-bar',['back',1,'background',1,'bindback',2,'color',3,'id',4,'title',5],[],e,s,gg)
_(oH4,xI4)
}
var oJ4=_mz(z,'scroll-view',['class',7,'scrollWithAnimation',1,'scrollY',2],[],e,s,gg)
var fK4=_v()
_(oJ4,fK4)
if(_oz(z,10,e,s,gg)){fK4.wxVkey=1
}
else{fK4.wxVkey=2
var hM4=_v()
_(fK4,hM4)
if(_oz(z,11,e,s,gg)){hM4.wxVkey=1
}
hM4.wxXCkey=1
}
var cL4=_v()
_(oJ4,cL4)
if(_oz(z,12,e,s,gg)){cL4.wxVkey=1
}
fK4.wxXCkey=1
cL4.wxXCkey=1
_(r,oJ4)
var oN4=_mz(z,'cToast',['icon',13,'title',1,'visible',2],[],e,s,gg)
_(r,oN4)
oH4.wxXCkey=1
oH4.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/common/components/cToast/cToast.wxml'] = [$gwx21_XC_17, './pages/hotelplanning/common/components/cToast/cToast.wxml'];else __wxAppCode__['pages/hotelplanning/common/components/cToast/cToast.wxml'] = $gwx21_XC_17( './pages/hotelplanning/common/components/cToast/cToast.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/videovip/index.wxml'] = [$gwx21_XC_17, './pages/hotelplanning/videovip/index.wxml'];else __wxAppCode__['pages/hotelplanning/videovip/index.wxml'] = $gwx21_XC_17( './pages/hotelplanning/videovip/index.wxml' );
	;__wxRoute = "pages/hotelplanning/common/components/cToast/cToast";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/common/components/cToast/cToast.js";define("pages/hotelplanning/common/components/cToast/cToast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{visible:{type:Boolean,value:!1},icon:{type:String,value:""},title:{type:String,value:""}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/common/components/cToast/cToast.js'});require("pages/hotelplanning/common/components/cToast/cToast.js");;__wxRoute = "pages/hotelplanning/videovip/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/videovip/index.js";define("pages/hotelplanning/videovip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../cwx/cwx.js"),i=e(require("../common/apis/restapi")),n=e(require("../common/commonfunc")),s=e(require("../common/trace/smztrace"));(0,o.CPage)({pageId:"10651172758",autoExpose:2,exposeThreshold:.3,exposeDuration:500,tipIcon:"https://pages.ctrip.com/hotels/wechat/market/smz/aggregate/important-tip.png",data:{showCustomNav:n.default.showCustomNav(),pageTitle:"",videoBg:"",cardBg:"",isLock:!0,isCanReceive:!1,btnText:"立即续住，解锁权益",ruleDesc:[],phone:"",isShowConfirmLayer:!1,popPhoneText:"",showToast:!1,toastMsg:"",toastIcon:""},pageStatus:{isShowingToast:!1,isReceivingCard:!1},onLoad:function(e){var t=this,a=e.hotelId,o=e.targetUrl;this.setData({hotelId:a,targetUrl:o},(function(){wx.j("Qfe"),t.fetchVideoInfo()}))},fetchVideoInfo:function(){var e=this;return a(t().mark((function a(){var n,s,r,c,u,h,d,p,l,g,f,w,v,x,m,I;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("PUA"),n=e.data.hotelId,t.next=4,i.default.getMangoInfo({hotelId:n});case 4:s=t.sent,c=(r=null!=s?s:{}).ruleList,u=void 0===c?[]:c,h=r.btnText,d=r.status,p=void 0===d?1:d,l=r.videoBg,g=void 0===l?"":l,f=r.cardBg,w=void 0===f?"":f,v=r.pageTitle,x=void 0===v?"":v,m=r.popPhoneText,I=void 0===m?"":m,e.setData({ruleDesc:e.getRuleDesc(u),btnText:h,videoBg:g,cardBg:w,pageTitle:x,popPhoneText:I,isCanReceive:3===p,isLock:1===p,exposeObj:{ubtKeyName:"299260",data:{status:String(p),page:e.page,masterhotelid:e.data.hotelId}}},(function(){wx.j("JAA"),o.cwx.sendUbtExpose.refreshObserve(e)}));case 7:case"end":return t.stop()}}),a)})))()},backToLanding:function(){wx.j("hu1");var e=this.data,t=e.targetUrl;e.hotelId;this.traceClick("1");var a=decodeURIComponent(t).replace("&fromWifi=success","");o.cwx.redirectTo({url:"/".concat(decodeURIComponent(a),"&scene=scrollToOrder")})},backTo:function(){wx.j("Q5j"),o.cwx.navigateBack()},getRuleDesc:function(e){return wx.j("j23"),e.length?[{name:"div",attrs:{class:"detail"},children:e.map((function(e){return wx.j("3tI"),{name:"p",children:[{type:"text",text:e}]}}))}]:[]},confirmPhone:function(){var e=this;return a(t().mark((function a(){var o,n,s,r,c,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("dt8"),o=e.data,n=o.hotelId,s=o.phone,!e.pageStatus.isReceivingCard){t.next=4;break}return t.abrupt("return");case 4:return e.pageStatus.isReceivingCard=!0,t.next=7,i.default.fetchVideoVip({hotelId:n,phone:s});case 7:r=t.sent,e.pageStatus.isReceivingCard=!1,u=(c=null!=r?r:{}).message,0===c.retCode?(e.showToastTip("领取成功"),e.fetchVideoInfo()):e.showToastTip(null!=u?u:"领取失败，请稍后重试",e.tipIcon),e.closeLayer();case 12:case"end":return t.stop()}}),a)})))()},receiveCard:function(){wx.j("wr2");var e=this.data,t=e.phone;e.hotelId;this.traceClick("3"),t&&/^1\d{10}$/.test(t)?this.setData({isShowConfirmLayer:!0}):this.showToastTip("请输入正确的手机号码",this.tipIcon)},showToastTip:function(e,t){var a=this;wx.j("GdS"),this.pageStatus.isShowingToast||(this.setData({showToast:!0,toastMsg:e,toastIcon:t}),this.pageStatus.isShowingToast=!0,setTimeout((function(){wx.j("HG7"),a.setData({showToast:!1}),a.pageStatus.isShowingToast=!1}),2e3))},handlePhoneInput:function(e){var t;wx.j("pHe");var a=(null!==(t=null==e?void 0:e.detail)&&void 0!==t?t:{}).value;this.setData({phone:a})},onUnload:function(){s.default.promoBackClick(this,{pageId:this.pageId,hotelId:this.data.hotelId})},closeLayer:function(){wx.j("S3b"),this.setData({isShowConfirmLayer:!1})},noop:function(){wx.j("WvJ")},traceClick:function(e){wx.j("Gi6");var t=this.data.hotelId;s.default.promoButtonClick(this,{pageId:this.pageId,hotelId:t,status:e})}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/videovip/index.js'});require("pages/hotelplanning/videovip/index.js");$gwx21_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_18 || [];
function gz$gwx21_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowCar']])
Z([3,'car-model'])
Z([[2,'&&'],[[7],[3,'hotelName']],[[2,'>'],[[6],[[7],[3,'hotelName']],[3,'length']],[1,0]]])
Z([[7],[3,'isShowShuttle']])
Z([[7],[3,'isShowBycity']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_18_1
}
function gz$gwx21_XC_18_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_18_2)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_18_2
__WXML_GLOBAL__.ops_cached.$gwx21_XC_18_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isNearbyScenic']])
Z([[7],[3,'scenicList']])
Z([3,'jumpToMarket'])
Z([3,'nearby-item'])
Z([[6],[[7],[3,'item']],[3,'wechatUrl']])
Z([3,'nearby-item-content'])
Z([[6],[[7],[3,'item']],[3,'level']])
Z([[6],[[7],[3,'item']],[3,'rankingDesc']])
Z([3,'nearby-item-comment'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'commentScore']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'commentCount']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'commentCount']],[3,'length']],[1,0]]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'commentCount']],[1,'0']]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'free']],[[2,'>'],[[6],[[7],[3,'item']],[3,'price']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_18_2);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_18_2
}
function gz$gwx21_XC_18_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_18_3)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_18_3
__WXML_GLOBAL__.ops_cached.$gwx21_XC_18_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'showServiceComponent']],[[2,'!='],[[7],[3,'connectedIndex']],[[2,'-'],[1,1]]]],[[2,'==='],[[7],[3,'uninonVipType']],[1,'unionvip']]],[[7],[3,'showFailPage']]],[1,''],[1,'#fff']])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'showServiceComponent']],[[2,'!='],[[7],[3,'connectedIndex']],[[2,'-'],[1,1]]]],[[2,'==='],[[7],[3,'uninonVipType']],[1,'unionvip']]],[[7],[3,'showFailPage']]],[1,'#fff'],[1,'#000']])
Z([3,'mp-navigation'])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'showServiceComponent']],[[2,'!='],[[7],[3,'connectedIndex']],[[2,'-'],[1,1]]]],[[2,'==='],[[7],[3,'uninonVipType']],[1,'unionvip']]],[[7],[3,'showFailPage']]],[1,''],[1,'一键连WiFi']])
Z(z[0])
Z([[9],[[8],'isShowModal',[[7],[3,'isShowModal']]],[[8],'communityQRCode',[[7],[3,'communityQRCode']]]])
Z([3,'qr-code-model'])
Z([[9],[[9],[[9],[[9],[[9],[[8],'showPasswordToast',[[7],[3,'showPasswordToast']]],[[8],'wifiList',[[7],[3,'wifiList']]]],[[8],'handlePasswordToast',[[7],[3,'handlePasswordToast']]]],[[8],'connectedIndex',[[7],[3,'connectedIndex']]]],[[8],'isShowNearByWifi',[[7],[3,'isShowNearByWifi']]]],[[8],'commonPassword',[[7],[3,'commonPassword']]]])
Z([3,'wifi-password-toast'])
Z([3,'onScroll'])
Z([a,[3,'sm-wifi '],[[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'showServiceComponent']],[[2,'!='],[[7],[3,'connectedIndex']],[[2,'-'],[1,1]]]],[[2,'==='],[[7],[3,'uninonVipType']],[1,'unionvip']]],[[7],[3,'showFailPage']]],[1,'dt'],[1,'']]])
Z([1,true])
Z([[7],[3,'scrollTop']])
Z(z[12])
Z([3,'true'])
Z([3,'height: 100%'])
Z([[7],[3,'showIosWifiGuide']])
Z([3,'signal-guide'])
Z([[2,'>'],[[7],[3,'showStep']],[1,1]])
Z([[2,'>'],[[7],[3,'showStep']],[1,2]])
Z([[7],[3,'showInitFail']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isIOS']]],[[2,'=='],[[2,'+'],[[6],[[7],[3,'wifiList']],[3,'length']],[[6],[[7],[3,'addList']],[3,'length']]],[1,0]]],[[2,'!'],[[7],[3,'showOpenWifiGPSConfirm']]]])
Z([[2,'&&'],[[2,'||'],[[2,'&&'],[[7],[3,'showOpenWifiGPSConfirm']],[[2,'||'],[[2,'==='],[[7],[3,'getWifiListErrCode']],[1,12005]],[[2,'==='],[[7],[3,'getWifiListErrCode']],[1,12006]]]],[[2,'&&'],[[2,'==='],[[7],[3,'connectedIndex']],[[2,'-'],[1,1]]],[[7],[3,'showIOSGetSignal']]]],[[2,'!=='],[[7],[3,'needSignal']],[1,'load']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isHideHead']]],[[2,'==='],[[7],[3,'connectedIndex']],[[2,'-'],[1,1]]]],[[2,'||'],[[2,'=='],[[7],[3,'needSignal']],[1,'']],[[2,'=='],[[7],[3,'needSignal']],[1,'init']]]],[[2,'!'],[[7],[3,'showFailPage']]]])
Z([3,'relative'])
Z([[7],[3,'isIOS']])
Z([[7],[3,'isWifiMoreThen10']])
Z([[9],[[8],'wifi_search_keyword',[[7],[3,'wifi_search_keyword']]],[[8],'isFocus',[[7],[3,'isFocus']]]])
Z([3,'search-input-box'])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isHideHead']]],[[7],[3,'showServiceComponent']]],[[2,'!='],[[7],[3,'connectedIndex']],[[2,'-'],[1,1]]]],[[2,'==='],[[7],[3,'uninonVipType']],[1,'unionvip']]],[[7],[3,'showFailPage']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isHideHead']]],[[2,'!='],[[7],[3,'connectedIndex']],[[2,'-'],[1,1]]]])
Z(z[27])
Z(z[28])
Z(z[29])
Z([[2,'!'],[[7],[3,'isHideHead']]])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'!=='],[[7],[3,'connectedIndex']],[[2,'-'],[1,1]]],[[7],[3,'showServiceComponent']]],[[7],[3,'wifiPageComponentSwitch']]],[[7],[3,'showFailPage']]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'uninonVipType']],[1,'unionvip']],[1,'component-group-yoyo'],[1,'component-group']])
Z([[2,'==='],[[7],[3,'uninonVipType']],[1,'unionvip']])
Z([3,'title-btn-wrapper'])
Z([[7],[3,'isNetSupervisorHotel']])
Z([[7],[3,'isShowSwitchWifi']])
Z([3,'serviceList'])
Z([[7],[3,'showFailPage']])
Z(z[41])
Z([3,'handleCopyPassword'])
Z([3,'new-success-service-btn mr-20 copy-password-btn'])
Z([[7],[3,'showCopyToast']])
Z(z[41])
Z([[2,'||'],[[7],[3,'showPassword']],[[2,'&&'],[[7],[3,'showFailPage']],[[2,'!'],[[7],[3,'isNetSupervisorHotel']]]]])
Z([[7],[3,'uninonVipType']])
Z([[7],[3,'allianceid']])
Z(z[0])
Z([3,'onGetVipCardSuccess'])
Z([[7],[3,'hotelID']])
Z([3,'yoyocard'])
Z([[7],[3,'sid']])
Z([3,'wifi-connect'])
Z([[7],[3,'unionVipFunc']])
Z(z[50])
Z([3,'seqItem'])
Z([[7],[3,'sequence']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'lowDiscount',[[7],[3,'lowDiscount']]],[[8],'hotelId',[[7],[3,'hotelID']]]],[[8],'hotelBaseInfo',[[7],[3,'hotelBaseInfo']]]],[[8],'nucleicImageUrl',[[7],[3,'nucleicImageUrl']]]],[[8],'pageId',[[7],[3,'pageId']]]],[[8],'discountValue',[[7],[3,'discountValue']]]],[[8],'rightsTag',[[7],[3,'rightsTag']]]],[[8],'communityQRCode',[[7],[3,'communityQRCode']]]],[[8],'uninonVipType',[[7],[3,'uninonVipType']]]],[[8],'allianceid',[[7],[3,'allianceid']]]],[[8],'sid',[[7],[3,'sid']]]],[[8],'scanPriceTag',[[7],[3,'scanPriceTag']]]],[[8],'disablePlatformDiscount',[[7],[3,'disablePlatformDiscount']]]],[[8],'calendarLimitChooseDay',[[7],[3,'calendarLimitChooseDay']]]],[[8],'showLottery',[[7],[3,'showLottery']]]],[[8],'lotteryTitle',[[7],[3,'lotteryTitle']]]],[[8],'lotterySubTitle',[[7],[3,'lotterySubTitle']]]],[[8],'lotteryButtonText',[[7],[3,'lotteryButtonText']]]],[[8],'isShowNewCouponStyle',[[7],[3,'isShowNewCouponStyle']]]],[[8],'sourceFrom',[[7],[3,'sourceFrom']]]])
Z([[7],[3,'seqItem']])
Z([[6],[[7],[3,'functions']],[3,'length']])
Z(z[51])
Z([3,'onClickShowWifiList'])
Z([[7],[3,'functions']])
Z(z[54])
Z([[7],[3,'hotelTel']])
Z([3,'10650022492'])
Z(z[56])
Z(z[57])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'waterModuleSwitch']],[[7],[3,'hotelBaseInfo']]],[[6],[[7],[3,'hotelBaseInfo']],[3,'cityId']]])
Z([3,'getShowFlowListStatus'])
Z([[6],[[7],[3,'hotelBaseInfo']],[3,'cityId']])
Z([[6],[[7],[3,'hotelBaseInfo']],[3,'cityName']])
Z([3,'waterfall-content'])
Z([[6],[[7],[3,'hotelBaseInfo']],[3,'coordinate']])
Z(z[54])
Z([3,'waterfallInfo'])
Z(z[57])
Z([[7],[3,'showGoTop']])
Z([a,[3,'content-wrapper '],[[7],[3,'topStyle']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isIOS']]],[[7],[3,'showOpenWifiGPSConfirm']]])
Z([[2,'&&'],[[7],[3,'isIOS']],[[7],[3,'showOpenWifiGPSConfirm']]])
Z([[7],[3,'showIOSGetSignal']])
Z(z[35])
Z([[2,'||'],[[2,'&&'],[[2,'>'],[[7],[3,'connectedIndex']],[[2,'-'],[1,1]]],[[2,'>'],[[2,'+'],[[6],[[7],[3,'wifiList']],[3,'length']],[[6],[[7],[3,'addList']],[3,'length']]],[1,1]]],[[2,'&&'],[[2,'=='],[[7],[3,'connectedIndex']],[[2,'-'],[1,1]]],[[2,'>'],[[2,'+'],[[6],[[7],[3,'wifiList']],[3,'length']],[[6],[[7],[3,'addList']],[3,'length']]],[1,0]]]])
Z([3,'wifi'])
Z([[7],[3,'searchWifiList']])
Z([3,'index'])
Z([[2,'||'],[[2,'!='],[[7],[3,'index']],[[7],[3,'connectedIndex']]],[[2,'&&'],[[2,'=='],[[7],[3,'index']],[[7],[3,'connectedIndex']]],[[7],[3,'isIntersection']]]])
Z([3,'bindConnectWifi'])
Z([a,[3,'wifi-wrapper '],[[2,'&&'],[[6],[[7],[3,'wifi']],[3,'isShowPassword']],[1,'pb51']]])
Z([[7],[3,'wifi']])
Z([[7],[3,'index']])
Z([3,'wifi-main-wrapper'])
Z([[2,'&&'],[[7],[3,'whiteList']],[[6],[[7],[3,'wifi']],[3,'publicFlag']]])
Z([[2,'>='],[[6],[[7],[3,'wifi']],[3,'signalStrength']],[1,0]])
Z([[6],[[7],[3,'wifi']],[3,'isShowPassword']])
Z([[6],[[7],[3,'wifi']],[3,'roomId']])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'scrollViewHeight']],[1,300]],[[2,'!'],[[7],[3,'showOpenWifiGPSConfirm']]]],[[2,'!'],[[7],[3,'showIOSGetSignal']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'needSignal']],[1,'stay']],[[2,'!'],[[7],[3,'isAlertShow']]]],[[2,'!'],[[7],[3,'neverShowStay']]]],[[2,'&&'],[[7],[3,'isHotelWhiteList']],[[2,'!'],[[7],[3,'isCopyWifiAlertShow']]]]])
Z([[7],[3,'isAlertShow']])
Z([[2,'&&'],[[7],[3,'isAlertShow']],[[2,'!'],[[7],[3,'isIOS']]]])
Z([[2,'&&'],[[7],[3,'isCopyWifiAlertShow']],[[2,'!'],[[7],[3,'showFailPage']]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isCopyWifiAlertShow']],[[7],[3,'curWifi']]],[[2,'!'],[[7],[3,'showFailPage']]]])
Z(z[15])
Z([a,[3,'sm-wifi-alert-pwd wifi-copy '],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'curWifi']],[3,'password']],[[2,'==='],[[6],[[7],[3,'curWifi']],[3,'status']],[1,3]]],[1,''],[[2,'?:'],[[7],[3,'isIOS']],[1,'wifi-ios-nopwd'],[1,'wifi-nopwd']]]])
Z([3,'closeCopyWifiAlert'])
Z([3,'copyOrConnectWifi'])
Z([3,'sm-ft'])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'curWifi']],[3,'password']],[[7],[3,'isShowNearByWifi']]],[[2,'==='],[[6],[[7],[3,'curWifi']],[3,'status']],[1,3]]])
Z([[2,'==='],[[6],[[7],[3,'curWifi']],[3,'status']],[1,3]])
Z([[2,'&&'],[[7],[3,'isShowConnectBtn']],[[7],[3,'hotelTel']]])
Z([[2,'!'],[[2,'&&'],[[7],[3,'isIOS']],[[2,'!'],[[6],[[7],[3,'curWifi']],[3,'password']]]]])
Z([[2,'&&'],[[7],[3,'isAlertShow']],[[7],[3,'isIOS']]])
Z(z[15])
Z([3,'sm-ios-postwifi sm-ios-postwifi-alert'])
Z([[8],'postSSID',[[7],[3,'postSSID']]])
Z([3,'post-wifi'])
Z([[7],[3,'showSignalAlert']])
Z(z[122])
Z([[7],[3,'isDoingConnect']])
Z([[2,'&&'],[[7],[3,'isDoingConnect']],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'connectState']],[1,'error']],[[2,'==='],[[7],[3,'connectState']],[1,'loading']]],[[2,'!'],[[7],[3,'isYoyoTest']]]]])
Z([[2,'&&'],[[7],[3,'isDoingConnect']],[[2,'==='],[[7],[3,'connectState']],[1,'']]])
Z([[7],[3,'isYoyoTest']])
Z([[7],[3,'pageId']])
Z([[7],[3,'showSignalTip']])
Z(z[15])
Z([3,'sm-signal-alert'])
Z([3,'tip'])
Z([[6],[[7],[3,'tipInfo']],[3,'tipList']])
Z(z[91])
Z([[2,'>='],[[7],[3,'tipIndex']],[[7],[3,'index']]])
Z([[7],[3,'isShowSearchMask']])
Z(z[121])
Z([3,'continue-live'])
Z(z[51])
Z([3,'goLottery'])
Z([3,'setVipLayerShow'])
Z([[7],[3,'calendarLimitChooseDay']])
Z([3,'3'])
Z([[7],[3,'disablePlatformDiscount']])
Z([[7],[3,'discountValue']])
Z([[7],[3,'hotelBaseInfo']])
Z([[7],[3,'hotelId']])
Z([[7],[3,'isShowNewCouponStyle']])
Z(z[128])
Z([[7],[3,'rightsTag']])
Z([[7],[3,'scanPriceTag']])
Z(z[56])
Z([3,'front-desk'])
Z([[7],[3,'sourceFrom']])
Z(z[50])
Z([3,'scenic-ticket'])
Z(z[147])
Z(z[128])
Z([3,'shuttle-car'])
Z([[2,'?:'],[[7],[3,'hotelBaseInfo']],[[6],[[7],[3,'hotelBaseInfo']],[3,'coordinate']],[1,'']])
Z(z[147])
Z([[2,'?:'],[[7],[3,'hotelBaseInfo']],[[6],[[7],[3,'hotelBaseInfo']],[3,'name']],[1,'']])
Z([[2,'?:'],[[7],[3,'hotelBaseInfo']],[[6],[[7],[3,'hotelBaseInfo']],[3,'isOversea']],[1,0]])
Z(z[128])
Z([3,'group'])
Z([[2,'&&'],[[7],[3,'communityQRCode']],[[6],[[7],[3,'communityQRCode']],[3,'title']]])
Z(z[7])
Z([[7],[3,'communityQRCode']])
Z([[7],[3,'isShowModal']])
Z(z[9])
Z([[7],[3,'showPasswordToast']])
Z(z[29])
Z([[7],[3,'wifi_search_keyword']])
Z([3,'lottery'])
Z([[7],[3,'showLottery']])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_18_3);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_18_3
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_18=true;
var x=['./pages/hotelplanning/components/carModel/carModel.wxml','./pages/hotelplanning/components/nearbyScenic/nearbyScenic.wxml','./pages/hotelplanning/market/wifi/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_18_1()
var oP4=_v()
_(r,oP4)
if(_oz(z,0,e,s,gg)){oP4.wxVkey=1
var lQ4=_n('view')
_rz(z,lQ4,'class',1,e,s,gg)
var aR4=_v()
_(lQ4,aR4)
if(_oz(z,2,e,s,gg)){aR4.wxVkey=1
}
var tS4=_v()
_(lQ4,tS4)
if(_oz(z,3,e,s,gg)){tS4.wxVkey=1
}
var eT4=_v()
_(lQ4,eT4)
if(_oz(z,4,e,s,gg)){eT4.wxVkey=1
}
aR4.wxXCkey=1
tS4.wxXCkey=1
eT4.wxXCkey=1
_(oP4,lQ4)
}
oP4.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx21_XC_18_2()
var oV4=_v()
_(r,oV4)
if(_oz(z,0,e,s,gg)){oV4.wxVkey=1
var xW4=_v()
_(oV4,xW4)
var oX4=function(cZ4,fY4,h14,gg){
var c34=_mz(z,'view',['bindtap',2,'class',1,'data-url',2],[],cZ4,fY4,gg)
var o44=_n('view')
_rz(z,o44,'class',5,cZ4,fY4,gg)
var l54=_v()
_(o44,l54)
if(_oz(z,6,cZ4,fY4,gg)){l54.wxVkey=1
}
var a64=_v()
_(o44,a64)
if(_oz(z,7,cZ4,fY4,gg)){a64.wxVkey=1
}
var e84=_n('view')
_rz(z,e84,'class',8,cZ4,fY4,gg)
var b94=_v()
_(e84,b94)
if(_oz(z,9,cZ4,fY4,gg)){b94.wxVkey=1
}
var o04=_v()
_(e84,o04)
if(_oz(z,10,cZ4,fY4,gg)){o04.wxVkey=1
}
b94.wxXCkey=1
o04.wxXCkey=1
_(o44,e84)
var t74=_v()
_(o44,t74)
if(_oz(z,11,cZ4,fY4,gg)){t74.wxVkey=1
}
l54.wxXCkey=1
a64.wxXCkey=1
t74.wxXCkey=1
_(c34,o44)
_(h14,c34)
return h14
}
xW4.wxXCkey=2
_2z(z,1,oX4,e,s,gg,xW4,'item','index','')
}
oV4.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["post-wifi"]=function(e,s,r,gg){
var z=gz$gwx21_XC_18_3()
var b=x[2]+':post-wifi'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/wifi/index.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["continue-live"]=function(e,s,r,gg){
var z=gz$gwx21_XC_18_3()
var b=x[2]+':continue-live'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/wifi/index.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'coupon',['allianceid',139,'bind:jumpToLottery',1,'bind:setVipLayerShow',2,'calendarLimitChooseDay',3,'couponType',4,'disablePlatformDiscount',5,'discountValue',6,'hotelBaseInfo',7,'hotelId',8,'isShowNewCouponStyle',9,'pageId',10,'rightsTag',11,'scanPriceTag',12,'sid',13,'source',14,'sourceFrom',15,'unionVipType',16],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["scenic-ticket"]=function(e,s,r,gg){
var z=gz$gwx21_XC_18_3()
var b=x[2]+':scenic-ticket'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/wifi/index.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'nearbyScenic',['hotelId',157,'pageId',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["shuttle-car"]=function(e,s,r,gg){
var z=gz$gwx21_XC_18_3()
var b=x[2]+':shuttle-car'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/wifi/index.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'carModel',['coordinate',160,'hotelId',1,'hotelName',2,'isOversea',3,'pageId',4],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["group"]=function(e,s,r,gg){
var z=gz$gwx21_XC_18_3()
var b=x[2]+':group'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/wifi/index.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,166,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["qr-code-model"]=function(e,s,r,gg){
var z=gz$gwx21_XC_18_3()
var b=x[2]+':qr-code-model'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/wifi/index.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'qrCodeToast',['communityQRCode',168,'isShowModal',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["wifi-password-toast"]=function(e,s,r,gg){
var z=gz$gwx21_XC_18_3()
var b=x[2]+':wifi-password-toast'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/wifi/index.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,171,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["search-input-box"]=function(e,s,r,gg){
var z=gz$gwx21_XC_18_3()
var b=x[2]+':search-input-box'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/wifi/index.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,173,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["lottery"]=function(e,s,r,gg){
var z=gz$gwx21_XC_18_3()
var b=x[2]+':lottery'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotelplanning/market/wifi/index.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,175,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx21_XC_18_3()
var oB5=_mz(z,'mp-navigation-bar',['back',0,'background',1,'color',1,'id',2,'title',3],[],e,s,gg)
_(r,oB5)
var fC5=_n('perinfo-protect-float')
_rz(z,fC5,'forceExitMiniapp',5,e,s,gg)
_(r,fC5)
var cD5=_v()
_(r,cD5)
var hE5=_oz(z,7,e,s,gg)
var oF5=_gd(x[2],hE5,e_,d_)
if(oF5){
var cG5=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
cD5.wxXCkey=3
oF5(cG5,cG5,cD5,gg)
gg.f=cur_globalf
}
else _w(hE5,x[2],15,14)
var oH5=_v()
_(r,oH5)
var lI5=_oz(z,9,e,s,gg)
var aJ5=_gd(x[2],lI5,e_,d_)
if(aJ5){
var tK5=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
oH5.wxXCkey=3
aJ5(tK5,tK5,oH5,gg)
gg.f=cur_globalf
}
else _w(lI5,x[2],16,14)
var eL5=_mz(z,'scroll-view',['bindscroll',10,'class',1,'enableBackToTop',2,'scrollTop',3,'scrollWithAnimation',4,'scrollY',5,'style',6],[],e,s,gg)
var bM5=_v()
_(eL5,bM5)
if(_oz(z,17,e,s,gg)){bM5.wxVkey=1
var eZ5=_n('view')
_rz(z,eZ5,'class',18,e,s,gg)
var b15=_v()
_(eZ5,b15)
if(_oz(z,19,e,s,gg)){b15.wxVkey=1
}
var o25=_v()
_(eZ5,o25)
if(_oz(z,20,e,s,gg)){o25.wxVkey=1
}
b15.wxXCkey=1
o25.wxXCkey=1
_(bM5,eZ5)
}
else if(_oz(z,21,e,s,gg)){bM5.wxVkey=2
}
else if(_oz(z,22,e,s,gg)){bM5.wxVkey=3
}
else{bM5.wxVkey=4
var x35=_v()
_(bM5,x35)
if(_oz(z,23,e,s,gg)){x35.wxVkey=1
}
else if(_oz(z,24,e,s,gg)){x35.wxVkey=2
var f55=_n('view')
_rz(z,f55,'class',25,e,s,gg)
var c65=_v()
_(f55,c65)
if(_oz(z,26,e,s,gg)){c65.wxVkey=1
var h75=_v()
_(c65,h75)
if(_oz(z,27,e,s,gg)){h75.wxVkey=1
var o85=_v()
_(h75,o85)
var c95=_oz(z,29,e,s,gg)
var o05=_gd(x[2],c95,e_,d_)
if(o05){
var lA6=_1z(z,28,e,s,gg) || {}
var cur_globalf=gg.f
o85.wxXCkey=3
o05(lA6,lA6,o85,gg)
gg.f=cur_globalf
}
else _w(c95,x[2],96,34)
}
else{h75.wxVkey=2
}
h75.wxXCkey=1
}
else{c65.wxVkey=2
}
c65.wxXCkey=1
_(x35,f55)
}
else if(_oz(z,30,e,s,gg)){x35.wxVkey=3
}
else if(_oz(z,31,e,s,gg)){x35.wxVkey=4
var aB6=_v()
_(x35,aB6)
if(_oz(z,32,e,s,gg)){aB6.wxVkey=1
var tC6=_v()
_(aB6,tC6)
var eD6=_oz(z,34,e,s,gg)
var bE6=_gd(x[2],eD6,e_,d_)
if(bE6){
var oF6=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
tC6.wxXCkey=3
bE6(oF6,oF6,tC6,gg)
gg.f=cur_globalf
}
else _w(eD6,x[2],127,30)
}
aB6.wxXCkey=1
}
else if(_oz(z,35,e,s,gg)){x35.wxVkey=5
}
var o45=_v()
_(bM5,o45)
if(_oz(z,36,e,s,gg)){o45.wxVkey=1
var xG6=_n('view')
_rz(z,xG6,'class',37,e,s,gg)
var oH6=_v()
_(xG6,oH6)
if(_oz(z,38,e,s,gg)){oH6.wxVkey=1
var oL6=_n('view')
_rz(z,oL6,'class',39,e,s,gg)
var cM6=_v()
_(oL6,cM6)
if(_oz(z,40,e,s,gg)){cM6.wxVkey=1
var oN6=_v()
_(cM6,oN6)
if(_oz(z,41,e,s,gg)){oN6.wxVkey=1
}
oN6.wxXCkey=1
}
else{cM6.wxVkey=2
var lO6=_n('view')
_rz(z,lO6,'class',42,e,s,gg)
var aP6=_v()
_(lO6,aP6)
if(_oz(z,43,e,s,gg)){aP6.wxVkey=1
var tQ6=_v()
_(aP6,tQ6)
if(_oz(z,44,e,s,gg)){tQ6.wxVkey=1
}
var eR6=_mz(z,'view',['bindtap',45,'class',1],[],e,s,gg)
var bS6=_v()
_(eR6,bS6)
if(_oz(z,47,e,s,gg)){bS6.wxVkey=1
}
bS6.wxXCkey=1
_(aP6,eR6)
tQ6.wxXCkey=1
}
else{aP6.wxVkey=2
var oT6=_v()
_(aP6,oT6)
if(_oz(z,48,e,s,gg)){oT6.wxVkey=1
}
oT6.wxXCkey=1
}
aP6.wxXCkey=1
_(cM6,lO6)
}
cM6.wxXCkey=1
_(oH6,oL6)
var cJ6=_v()
_(oH6,cJ6)
if(_oz(z,49,e,s,gg)){cJ6.wxVkey=1
}
var hK6=_v()
_(oH6,hK6)
if(_oz(z,50,e,s,gg)){hK6.wxVkey=1
var xU6=_mz(z,'yoyocard',['allianceid',51,'autoGetVipCard',1,'bind:onGetVipCardSuccess',2,'hotelId',3,'id',4,'sid',5,'source',6,'unionVipFunc',7,'unionVipType',8],[],e,s,gg)
_(hK6,xU6)
}
var oV6=_v()
_(oH6,oV6)
var fW6=function(hY6,cX6,oZ6,gg){
var o26=_v()
_(oZ6,o26)
var l36=_oz(z,63,hY6,cX6,gg)
var a46=_gd(x[2],l36,e_,d_)
if(a46){
var t56=_1z(z,62,hY6,cX6,gg) || {}
var cur_globalf=gg.f
o26.wxXCkey=3
a46(t56,t56,o26,gg)
gg.f=cur_globalf
}
else _w(l36,x[2],247,38)
return oZ6
}
oV6.wxXCkey=2
_2z(z,61,fW6,e,s,gg,oV6,'seqItem','index','')
cJ6.wxXCkey=1
hK6.wxXCkey=1
hK6.wxXCkey=3
}
else if(_oz(z,64,e,s,gg)){oH6.wxVkey=2
var e66=_mz(z,'storeservice',['allianceid',65,'bind:showWifiList',1,'functionList',2,'hotelId',3,'hotelTel',4,'pageId',5,'sid',6,'sourceFrom',7],[],e,s,gg)
_(oH6,e66)
}
var fI6=_v()
_(xG6,fI6)
if(_oz(z,73,e,s,gg)){fI6.wxVkey=1
var o86=_mz(z,'waterfall',['bindgetCount',74,'cityId',1,'cityName',2,'class',3,'coordinate',4,'hotelId',5,'id',6,'sourceFrom',7],[],e,s,gg)
_(fI6,o86)
var b76=_v()
_(fI6,b76)
if(_oz(z,82,e,s,gg)){b76.wxVkey=1
}
b76.wxXCkey=1
}
oH6.wxXCkey=1
oH6.wxXCkey=3
oH6.wxXCkey=3
fI6.wxXCkey=1
fI6.wxXCkey=3
_(o45,xG6)
}
else{o45.wxVkey=2
var x96=_n('view')
_rz(z,x96,'class',83,e,s,gg)
var o06=_v()
_(x96,o06)
if(_oz(z,84,e,s,gg)){o06.wxVkey=1
}
else if(_oz(z,85,e,s,gg)){o06.wxVkey=2
}
else if(_oz(z,86,e,s,gg)){o06.wxVkey=3
}
else if(_oz(z,87,e,s,gg)){o06.wxVkey=4
var fA7=_v()
_(o06,fA7)
if(_oz(z,88,e,s,gg)){fA7.wxVkey=1
var hC7=_v()
_(fA7,hC7)
var oD7=function(oF7,cE7,lG7,gg){
var tI7=_v()
_(lG7,tI7)
if(_oz(z,92,oF7,cE7,gg)){tI7.wxVkey=1
var eJ7=_mz(z,'view',['bindtap',93,'class',1,'data-wifi',2,'id',3],[],oF7,cE7,gg)
var oL7=_n('view')
_rz(z,oL7,'class',97,oF7,cE7,gg)
var xM7=_v()
_(oL7,xM7)
if(_oz(z,98,oF7,cE7,gg)){xM7.wxVkey=1
}
var oN7=_v()
_(oL7,oN7)
if(_oz(z,99,oF7,cE7,gg)){oN7.wxVkey=1
}
var fO7=_v()
_(oL7,fO7)
if(_oz(z,100,oF7,cE7,gg)){fO7.wxVkey=1
}
xM7.wxXCkey=1
oN7.wxXCkey=1
fO7.wxXCkey=1
_(eJ7,oL7)
var bK7=_v()
_(eJ7,bK7)
if(_oz(z,101,oF7,cE7,gg)){bK7.wxVkey=1
}
bK7.wxXCkey=1
_(tI7,eJ7)
}
tI7.wxXCkey=1
return lG7
}
hC7.wxXCkey=2
_2z(z,90,oD7,e,s,gg,hC7,'wifi','index','index')
}
var cB7=_v()
_(o06,cB7)
if(_oz(z,102,e,s,gg)){cB7.wxVkey=1
}
fA7.wxXCkey=1
cB7.wxXCkey=1
}
o06.wxXCkey=1
_(o45,x96)
}
x35.wxXCkey=1
o45.wxXCkey=1
o45.wxXCkey=3
}
var oN5=_v()
_(eL5,oN5)
if(_oz(z,103,e,s,gg)){oN5.wxVkey=1
}
var xO5=_v()
_(eL5,xO5)
if(_oz(z,104,e,s,gg)){xO5.wxVkey=1
}
var oP5=_v()
_(eL5,oP5)
if(_oz(z,105,e,s,gg)){oP5.wxVkey=1
}
var fQ5=_v()
_(eL5,fQ5)
if(_oz(z,106,e,s,gg)){fQ5.wxVkey=1
}
var cR5=_v()
_(eL5,cR5)
if(_oz(z,107,e,s,gg)){cR5.wxVkey=1
var cP7=_mz(z,'view',['catchtouchmove',108,'class',1],[],e,s,gg)
var hQ7=_mz(z,'form',['bindreset',110,'bindsubmit',1,'class',2],[],e,s,gg)
var oR7=_v()
_(hQ7,oR7)
if(_oz(z,113,e,s,gg)){oR7.wxVkey=1
}
var cS7=_v()
_(hQ7,cS7)
if(_oz(z,114,e,s,gg)){cS7.wxVkey=1
var oT7=_v()
_(cS7,oT7)
if(_oz(z,115,e,s,gg)){oT7.wxVkey=1
}
oT7.wxXCkey=1
}
else if(_oz(z,116,e,s,gg)){cS7.wxVkey=2
}
oR7.wxXCkey=1
cS7.wxXCkey=1
_(cP7,hQ7)
_(cR5,cP7)
}
var hS5=_v()
_(eL5,hS5)
if(_oz(z,117,e,s,gg)){hS5.wxVkey=1
var lU7=_mz(z,'view',['catchtouchmove',118,'class',1],[],e,s,gg)
var aV7=_v()
_(lU7,aV7)
var tW7=_oz(z,121,e,s,gg)
var eX7=_gd(x[2],tW7,e_,d_)
if(eX7){
var bY7=_1z(z,120,e,s,gg) || {}
var cur_globalf=gg.f
aV7.wxXCkey=3
eX7(bY7,bY7,aV7,gg)
gg.f=cur_globalf
}
else _w(tW7,x[2],384,22)
_(hS5,lU7)
}
var oT5=_v()
_(eL5,oT5)
if(_oz(z,122,e,s,gg)){oT5.wxVkey=1
}
var cU5=_v()
_(eL5,cU5)
if(_oz(z,123,e,s,gg)){cU5.wxVkey=1
}
var oV5=_v()
_(eL5,oV5)
if(_oz(z,124,e,s,gg)){oV5.wxVkey=1
}
var lW5=_v()
_(eL5,lW5)
if(_oz(z,125,e,s,gg)){lW5.wxVkey=1
}
var oZ7=_mz(z,'yoyo-toast',['isConnecting',126,'isYoyoTest',1,'pageId',2],[],e,s,gg)
_(eL5,oZ7)
var aX5=_v()
_(eL5,aX5)
if(_oz(z,129,e,s,gg)){aX5.wxVkey=1
var x17=_mz(z,'view',['catchtouchmove',130,'class',1],[],e,s,gg)
var o27=_v()
_(x17,o27)
var f37=function(h57,c47,o67,gg){
var o87=_v()
_(o67,o87)
if(_oz(z,135,h57,c47,gg)){o87.wxVkey=1
}
o87.wxXCkey=1
return o67
}
o27.wxXCkey=2
_2z(z,133,f37,e,s,gg,o27,'tip','index','index')
_(aX5,x17)
}
var tY5=_v()
_(eL5,tY5)
if(_oz(z,136,e,s,gg)){tY5.wxVkey=1
}
bM5.wxXCkey=1
bM5.wxXCkey=3
oN5.wxXCkey=1
xO5.wxXCkey=1
oP5.wxXCkey=1
fQ5.wxXCkey=1
cR5.wxXCkey=1
hS5.wxXCkey=1
oT5.wxXCkey=1
cU5.wxXCkey=1
oV5.wxXCkey=1
lW5.wxXCkey=1
aX5.wxXCkey=1
tY5.wxXCkey=1
_(r,eL5)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/carModel/carModel.wxml'] = [$gwx21_XC_18, './pages/hotelplanning/components/carModel/carModel.wxml'];else __wxAppCode__['pages/hotelplanning/components/carModel/carModel.wxml'] = $gwx21_XC_18( './pages/hotelplanning/components/carModel/carModel.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/nearbyScenic/nearbyScenic.wxml'] = [$gwx21_XC_18, './pages/hotelplanning/components/nearbyScenic/nearbyScenic.wxml'];else __wxAppCode__['pages/hotelplanning/components/nearbyScenic/nearbyScenic.wxml'] = $gwx21_XC_18( './pages/hotelplanning/components/nearbyScenic/nearbyScenic.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/market/wifi/index.wxml'] = [$gwx21_XC_18, './pages/hotelplanning/market/wifi/index.wxml'];else __wxAppCode__['pages/hotelplanning/market/wifi/index.wxml'] = $gwx21_XC_18( './pages/hotelplanning/market/wifi/index.wxml' );
	;__wxRoute = "pages/hotelplanning/components/carModel/carModel";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/carModel/carModel.js";define("pages/hotelplanning/components/carModel/carModel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../cwx/cwx.js"),a=e(require("../../common/apis/restapi")),i=require("../../common/utils/util");Component({properties:{hotelId:{type:String,value:"",observer:function(){}},hotelName:{type:String,value:"",observer:function(){}},pageId:{type:String,value:"",observer:function(){}},coordinate:{type:Object,value:{}},isOversea:{type:Number,value:0}},data:{isShowShuttle:!1,shuttleAccount:0,url:"",isShowCar:!1,hotelCityId:0,cityIdList:[59,58],isShowBycity:!1},methods:{tabClick:function(e){wx.j("oqe");var a=e.currentTarget.dataset,o=a.type,n=a.text;if((0,i.logWithUbtTrace)("209423",{type:n,page:this.data.pageId}),2==o){var r="/pages/market/web/index?allianceid=3297573&sid=12923153&from=".concat(encodeURIComponent(this.data.url));t.cwx.navigateTo({url:r})}else t.cwx.cwx_navigateToMiniProgram({appId:"wxe4bc565cbbf5e289",path:"/pages/isd/indexNew/index?allianceid=3297573&sid=12922721&channelid=235523"})}},ready:function(){var e,t,i,o=this,n=(null==o||null===(e=o.data)||void 0===e||null===(t=e.coordinate)||void 0===t?void 0:t.cityId)||0,r=!o.data.cityIdList.includes(n),u=0===(null==o||null===(i=o.data)||void 0===i?void 0:i.isOversea);o.setData({isShowBycity:r&&u}),a.default.getShuttleCar(o.data.hotelId).then((function(e){wx.j("ygf"),e&&e.minAmount?o.setData({shuttleAccount:e.minAmount,url:e.url,isShowShuttle:!0,isShowCar:!0}):o.setData({isShowCar:!0})}),(function(e){wx.j("BJM"),o.setData({isShowCar:!0})}))}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/carModel/carModel.js'});require("pages/hotelplanning/components/carModel/carModel.js");;__wxRoute = "pages/hotelplanning/components/nearbyScenic/nearbyScenic";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/nearbyScenic/nearbyScenic.js";define("pages/hotelplanning/components/nearbyScenic/nearbyScenic.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../cwx/cwx.js"),r=e(require("../../common/apis/restapi")),a=require("../../common/utils/util"),i=require("../../common/utils/url"),n={1:"附近景点门票-单个景点",2:"附近景点门票-查看全部"};Component({properties:{hotelId:{type:String,value:"",observer:function(){}},pageId:{type:String,value:"",observer:function(){}}},data:{isNearbyScenic:!1,scenicList:{},moreUrl:""},methods:{jumpToMarket:function(e){wx.j("hsX"),this.trace(1);var r=e.currentTarget.dataset.url;(null==r?void 0:r.length)>0&&t.cwx.navigateTo({url:i.setParams(r,{allianceid:3297573,sid:12923153})})},trace:function(e){wx.j("VQY");var t={type:n[e],page:this.data.pageId};1==e&&(t.typeValue={masterhotelid:this.data.hotelId}),(0,a.logWithUbtTrace)("209423",t)},findMore:function(e){wx.j("X2I"),this.trace(2),this.data.moreUrl&&this.data.moreUrl.length>0&&t.cwx.navigateTo({url:"/pages/market/web/index?allianceid=3297573&sid=12923153&from=".concat(encodeURIComponent(this.data.moreUrl))})}},ready:function(){var e=this;r.default.getNearbySightTest(e.data.hotelId).then((function(t){var r;wx.j("wBs"),(null==t||null===(r=t.nearbySights)||void 0===r?void 0:r.length)>0?e.setData({scenicList:t.nearbySights,moreUrl:t.moreUrl,isNearbyScenic:!0}):e.setData({isNearbyScenic:!1})}))}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/nearbyScenic/nearbyScenic.js'});require("pages/hotelplanning/components/nearbyScenic/nearbyScenic.js");;__wxRoute = "pages/hotelplanning/market/wifi/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/market/wifi/index.js";define("pages/hotelplanning/market/wifi/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i,t,e,o,n,s,a=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../../@babel/runtime/helpers/defineProperty"),c=require("../../../../@babel/runtime/helpers/objectSpread2"),l=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),h=require("../../../../@babel/runtime/helpers/asyncToGenerator"),f=require("../../../../cwx/cwx.js"),d=a(require("../../common/apis/restapi.js")),u=a(require("../../common/hpage/hpromise")),w=a(require("../../common/trace/smztrace")),p=(a(require("../../common/utils/date.js")),a(require("../../common/commonrest"))),S=a(require("../../common/Const.js")),g=require("./wifirest.js"),I=require("../../components/roomlist/detaildata.js"),v=require("../../common/trace/wifitrace.js"),x=require("../../common/utils/util"),W=require("../../common/hpage/huser"),m=require("../../common/utils/storage"),y=new(require("../../common/geo/basegeo")),D=["startpage_coupon","coupon","common"],C=new Set;f.cwx.onAppHide((function(){wx.j("6UU");var i=f.cwx.getCurrentPage();if(i&&"10650022492"===i.pageId&&i.ubtTrace)try{i.ubtTrace("189996",{click_type:"2",source:"wifi-connect"})}catch(i){}})),(0,f.CPage)({pageId:"10650022492",timer:3e3,autoExpose:2,exposeThreshold:.3,exposeDuration:500,postIndex:-1,checkPerformance:!0,pageStatus:{checkStay:!1,fromStay:!1,stayTime:3e4,fakePromotionId:-1,sysInfo:wx.getSystemInfoSync(),isAndroid10:!1,newPwd:"",wifiEnabled:!1,isHTLNewUser:!1,enableWhiteList:!1,ignoreHtlNewUser:!1},info:{curWifiInfo:{},curWifiIndex:-1,localList:[],originList:[],originAllList:[],timer:null,loadTimer:null,showTimer:null,stepTimer:null},data:{pageId:"10650022492",sourceFrom:"",cardContent:"",hotelID:0,codeID:"",wifiList:[],searchWifiList:[],addList:[],filtedList:[],couponList:[],connectedIndex:-1,showCoupon:!1,postSSID:"",isIOS:!1,scrollViewHeight:0,topStyle:"",needSignal:"",isDoingConnect:!1,connectName:"",isAlertShow:!1,connectState:"",connectText:"",isJoinWifiAble:!1,showInitFail:!1,showSignalTip:!1,showSignalAlert:!1,loadStr:"",tipInfo:{baseUrl:"https://pages.c-ctrip.com/hotels/wechat/market/smz/wifi/",tipList:[{imgUrl:"tip0.png",text:"点击左上角“设置”返回设置列表"},{imgUrl:"tip1.png",text:"从设置列表顶部进入“无线局域网”"},{imgUrl:"tip2.png",text:"等待WiFi列表刷新"},{imgUrl:"tip3.png",text:"返回小程序选择信号最强的WiFi连接"}]},tipIndex:0,getWifiListErrCode:0,showOpenWifiGPSConfirm:!1,showIOSGetSignal:!1,showIosWifiGuide:!1,isIPhoneX:!1,connType:0,showStep:1,showFirstLoading:!0,neverShowStay:!1,loginStatus:!1,showShortList:!1,isCopyJoinWifiAble:!0,isCopyWifiAlertShow:!1,curWifi:null,isPwdErr:!1,isAndroid10:!1,isHotelWhiteList:!1,isNetSupervisorHotel:!1,showServiceComponent:!1,hotelBaseInfo:{},waterModuleSwitch:!1,wifiPageComponentSwitch:!1,hotelTel:"",functions:[],yoyocardBg:"https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/yoyocard_HTLold.png",yoyocardBg1:"https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/hotel-yoyo-card.png",yoyocardBtns:[],yoyoRights:[],showPassword:!1,lowDiscount:!1,sequence:[],nucleicImageUrl:"",discountValue:"",rightsTag:"",isShowModal:!1,communityQRCode:{},showPasswordToast:!1,wifiConnectTipText:"",showFailPage:!1,showCopyToast:!1,isIntersection:!1,isWifiMoreThen10:!1,isShowSearchMask:!1,isFocus:!1,isShowSwitchWifi:!1,showNearbyWifiSwitch:!1,isShowNearByWifi:!1,commonPassword:"",disablePlatformDiscount:!1,showCopySignal:0,isShowConnectBtn:!1,isHMOS:!1,showLottery:!1,lotteryTitle:"",lotterySubTitle:"",lotteryButtonText:"",isShowNewCouponStyle:!1,isYoyoTest:!1,isHideHead:!1,showCopyPassword:!1},onLoad:function(i){var t=this,e=this,o=wx.getSystemInfoSync(),n=o.platform,s=o.windowHeight,a=o.system,r=o.wifiEnabled,c=void 0!==r&&r,l=o.brand;this.pageStatus.wifiEnabled=c,e.options=i;var h=x.isIPhoneX(),d="HONOR"===l||"HUAWEI"===l,u=i.sourceFrom,p=i.isShowNewCouponStyle,S=void 0===p?"":p,g=i.isYoyoTest,W=void 0===g?"":g;i.continueLive;this.isXshuai(i.xshuaiWifi),setTimeout((function(){wx.j("ndQ"),e.setData({showFirstLoading:!1})}),1e3);var D=a.match(/(\d+)/)||[0],L=(D.length?D[0]:0)>=10&&-1==a.toLocaleLowerCase().indexOf("ios");this.pageStatus.isAndroid10=L;var T="ios"===n.toLowerCase();if(e.setData({isIOS:T,hotelID:parseInt(e.options.hotelId,10),codeID:e.options.codeID,windowHeight:s,isIPhoneX:h,isAndroid10:L,sid:e.options.sid,allianceid:e.options.aid,sourceFrom:u,isHMOS:d,isShowNewCouponStyle:"true"===S,isYoyoTest:"true"===W}),this.checkLoginStatus(),e.checkUniversalSwitches(),y.getPoint(!0,(function(){wx.j("m06"),t.fetchModuleList()}),(function(){wx.j("uad"),t.fetchModuleList()}),!0),I.doRequest({a:e.options.hotelId},this.detailLoad,this.detailLoadErr.bind(this),this),C&&C.clear(),setTimeout((function(){wx.j("ngP"),e.exposureOnScroll()}),5e3),w.default.pageScene(e,{page:e.pageId,scene_value:f.cwx.scene,source:(null==i?void 0:i.mini)||"",masterhotelid:(null==i?void 0:i.hotelId)||0,sourceFrom:u}),!T){var j=m.getStorage("wifi_has_success_".concat(e.options.hotelId));if(e.setData({showCopyPassword:j}),j){var b={hotelId:e.options.hotelId,sourceFrom:u};v.enterAfterSuccess(this,b)}}},fetchModuleList:function(){wx.j("YfF");var i=this;this.createTasksPromise(i.options.hotelId,i.options.codeID).then((function(t){wx.j("AfR"),i.handleCreateTasks(t),i.loadWifi(),t&&!1!==t[0].result||x.logException(i,1,"SmzGetModuleListV3",i.pageId)}))},getWifiConnectModules:(s=h(l().mark((function i(){var t,e,o;return l().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return wx.j("erG"),t=this,i.next=4,d.default.getWifiConnectModules({hotelId:this.data.hotelID});case 4:e=i.sent,o=e?null==e?void 0:e.modules:[],this.setData({sequence:o},(function(){wx.j("ORs"),setTimeout((function(){wx.j("aYD"),t.exposureOnScroll()}),1e3)}));case 7:case"end":return i.stop()}}),i,this)}))),function(){return s.apply(this,arguments)}),onShareAppMessage:function(){v.clickShare(this,{page:"10650022492"});var i=this.options,t=i.wifiPageUrl,e=void 0===t?"":t,o=i.hotelId,n=void 0===o?"":o;return{bu:"hotel",title:"一键连WIFI，续住更方便",path:e?decodeURIComponent(e):"/pages/hotelplanning/aggregate/main?a=".concat(n,"&channel=wifi-landing"),imageUrl:"https://pages.c-ctrip.com/hotels/wechat/market/smz/wifi/wifi-page-share.png"}},exposureOnScroll:function(){wx.j("H8k");var i=this,t=wx.getSystemInfoSync().windowHeight,e=wx.createSelectorQuery();e.selectAll(".wifi-label-exposure").boundingClientRect(),e.selectAll("#shuttle-car >>> .wifi-label-exposure").boundingClientRect(),e.exec((function(e){wx.j("p0m"),null==e||e.forEach((function(e){wx.j("vVy"),null==e||e.forEach((function(e){var o,n;(wx.j("bnF"),e.top<t&&e.top+e.height>0&&e.height>0)&&i.exposureTrace(null===(o=e.dataset)||void 0===o?void 0:o.type,null===(n=e.dataset)||void 0===n?void 0:n.text)}))}))}))},exposureTrace:function(i,t){wx.j("msD");if(i&&i.length>0&&t&&t.length>0&&C&&!C.has(i)){var e,o={page:this.pageId,type:t,typevalue:{masterhotelid:this.data.hotelID}};if("7"===i)o.typevalue={window_type:null===(e=this.data.communityQRCode)||void 0===e?void 0:e.qrCodeType};w.default.wifiConnShow(this,o),C.add(i)}},onSaveExitState:function(){return{data:{},expireTimeStamp:Date.now()+1728e5}},onScroll:x.throttle((function(i){wx.j("gT1");i.detail.scrollTop,wx.createSelectorQuery();this.exposureOnScroll()}),300),onShow:function(){var i=wx.getSystemInfoSync().wifiEnabled,t=void 0!==i&&i;this.isXshuaiConnected(),this.pageStatus.wifiEnabled=t,f.cwx.Observer.addObserverForKeyOnly("privacy_authorize",this.handleAuthorize)},handleAuthorize:function(i){wx.j("n0q"),null!=i&&i.agree||this.handleBack()},createTasksPromise:function(i,t){wx.j("KpM");var e=[];return e.push(d.default.getSmzModuleListV3({hotelId:i,codeID:t,unionId:f.cwx.cwx_mkt.unionid,source:"wifi_connect_suc"})),u.default.all(e)},handleCreateTasks:function(i){wx.j("RZD");var t=i[0],e=t.telephone,o=t.waterModuleSwitch,n=t.yoyoRights,s=t.communityQRCode,a=(t.unionVip,this.transModuleList(t,this.pageStatus.originList)),r=a.functions,c=a.uninonVipType,l=a.unionVipFunc,h=(a.wifiFunc,a.yoyocardBtns),f=this.data,d=(f.hotelId,f.source,f.hotelBaseInfo),u=this.pageStatus.ignoreHtlNewUser||t.isHTLNewUser;this.pageStatus.isHTLNewUser=u;var w=r.find((function(i){return"35"===i.id}));this.setData({functions:r,uninonVipType:c,unionVipFunc:l,hotelTel:e,waterModuleSwitch:o,yoyocardBg:u&&d.needShowPrimeIcon?"https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/yoyocard_HTLnew.png":"https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/yoyocard_HTLold.png",lowDiscount:u&&d.needShowPrimeIcon,yoyocardBtns:h,yoyoRights:n,communityQRCode:s,disablePlatformDiscount:!!w&&!w.open})},transModuleList:function(i){wx.j("7OY");var t=i.sourceFunctions||[],e=i.unionVip||{},o=i.ticket||{},n=[],s="unionvip",a=[],r={};e.hasOpenUnionVip?e.isBlackListHotel||!e.isSwitchEnable?s="":e.hasBindUnionVip?(s="unionvip",r=e):(s="pendingVip",r=e):s="";for(var c=0;c<t.length;c++)"9"===t[c].id&&"pendingVip"==s&&(s=""),"6"===t[c].id&&(t[c].name="切换WiFi"),"15"===t[c].id&&t[c].open&&t[c].moduleSwitch&&a.push({id:"15",title:"会员价续住本店"}),"16"===t[c].id&&t[c].open&&t[c].moduleSwitch&&a.push({id:"16",title:"会员价订下一程"}),n.push(t[c]);return{functions:n,uninonVipType:s,unionVipFunc:r,wifiFunc:{},ticket:o,yoyocardBtns:a}},onClickShowWifiList:function(){wx.j("smq"),this.data.showFailPage&&(this.setData({isCopyWifiAlertShow:!1,needSignal:"",showFailPage:!1,showCopyToast:!1}),v.wifiChangeClick(this,{page:this.data.pageId})),this.setData({showServiceComponent:!1,topStyle:""});var i={type:"切换wifi",page:this.data.pageId};w.default.wifiConnClick(this,i)},detailLoad:function(i){wx.j("PpU");var t=i.starLevel,e=i.customerEval;this.setData({highStar:t>=4||e>=4});var o=i.pictureHost||"https://dimg04.c-ctrip.com/images",n=i.headerPictureList||[];this.pageStatus.headPictureCount=n.length;var s={headPicture:n.map((function(i){wx.j("xpF");var t=i.params||"_C_750_375_Q70";return"".concat(o).concat(i.url).concat(t).concat(i.ext)}))[0],hotelBaseInfo:i,yoyocardBg:this.pageStatus.isHTLNewUser&&i.needShowPrimeIcon?"https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/yoyocard_HTLnew.png":"https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/yoyocard_HTLold.png",lowDiscount:this.pageStatus.isHTLNewUser&&i.needShowPrimeIcon,yoyocardBg1:t>=4||e>=4?"https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/hotel-union-card.png":"https://pages.c-ctrip.com/hotels/wechat/market/smz/aggregate/hotel-yoyo-card.png"};this.setData(s),this.getWifiConnectModules();var a=(this.options||{}).sourceFrom,r=void 0===a?"":a,c=S.default.WIFI_AGGREGATE_SOURCE,l=S.default.HIGH_WIFI_AGGREGATE_SOURCE;r!==c&&r!==l||this.setData({showLottery:!0})},detailLoadErr:function(i){wx.j("eZb");var t=i?0:1;x.logException(this,t,"gethoteldetail",this.pageId)},checkUniversalSwitches:function(){var i=this;wx.j("WJn");var t=S.default.SMZ_WIFI_CHECK_STAY,e=S.default.SMZ_WIFI_STAY_TIME,o=S.default.SMZ_FAKE_HOTEL_PROMTIONID,n=S.default.WIFI_HOTEL_IDS,s=S.default.WIFI_HOTEL_ENABLE_WHITELIST,a=S.default.WIFI_PAGE_ADD_COMPONENT,r=S.default.SWITCH_IOS_WHITE_LIST,c=S.default.SWITCH_SEARCHWIFI,l=S.default.IGNORE_HOTEL_NEW_USER,h=S.default.YOYOCARD_INSTRUCTION,f=S.default.NUCLEIC_ACID_IMAGE_URL,d=S.default.WIFI_CONNECT_NEW_CUSTOMER_DISCOUNT,u=S.default.WIFI_CONNECT_CONTINUE_LIVE_PROFIT,w=S.default.WIFI_CONNECT_TIP_TEXT,g=S.default.SHOW_NEARBYWIFI_SWITCH,I=S.default.SCAN_IN_PRICE_TAG,v=S.default.LIMIT_CHOOSE_DAY,W=S.default.CALENDAR_LIMIT_CHOOSE_DAY,m=S.default.COPY_PASSWORD_WIFI_SIGNAL,y=S.default.CONNECT_FRONTDESKK_SWITCH,D=S.default.LOTTERY_BANNER_TITLE,C=S.default.LOTTERY_BANNER_SUB_TITLE,L=S.default.LOTTERY_BANNER_BUTTON,T=[t,e,o,n,s,a,r,c,l,h,f,d,u,w,I,g,v,m,y,D,C,L];p.default.getWechatSoaSwitch(T,(function(p){if(wx.j("WiY"),null!=p&&p.result){var S=p.result;i.pageStatus.checkStay="1"===S[t],i.pageStatus.stayTime=~~S[e]||3e4,i.pageStatus.fakePromotionId=~~S[o]||"-1",i.pageStatus.hotelIds=JSON.parse(S[n]||"[]"),i.pageStatus.enableWhiteList=+(S[s]||"0");var T=i.pageStatus.hotelIds.includes(i.data.hotelID);i.pageStatus.enableIosWhiteList=+(S[r]||"0"),i.pageStatus.ignoreHtlNewUser="1"===S[l],i.setData({cardContent:S[h]||"",isHotelWhiteList:T,wifiPageComponentSwitch:"1"===S[a],enableSearchWifi:+(S[c]||"0"),nucleicImageUrl:S[f]||"https://pages.c-ctrip.com/hotels/wechat/market/smz/wifi/nucleicAcid.png",discountValue:S[d]||"",rightsTag:S[u]||"",wifiConnectTipText:S[w]||"",scanPriceTag:p.result[I]||"",showNearbyWifiSwitch:"1"===p.result[g],calendarLimitChooseDay:p.result[v]||W,showCopySignal:Number(S[m])||0,isShowConnectBtn:"1"===S[y],lotteryTitle:S[D]||"",lotterySubTitle:S[C]||"",lotteryButtonText:S[L]||""})}else x.logException(i,1,"getH5SwitchResult",i.pageId);i.checkStay()}),"json")},loadWifi:function(){var i,t=this;wx.j("mKN"),g.getWifiInit(this.data.hotelID,!!this.isEnableHotelWhiteList(),null===(i=this.options)||void 0===i?void 0:i.materialKey).then((function(i){if(wx.j("vRG"),i&&i.result){var e,o;if(t.info.originList=t.transParams(i.wifiList||[]),t.isEnableHotelWhiteList()&&(t.info.originList=t.info.originList.filter((function(i){return 1===i.type}))),null!==(e=t.xshuaiInfo)&&void 0!==e&&e.ssid){var n=t.xshuaiInfo,s=n.ssid,a=n.password;t.info.originList=[{SSID:s,ssid:s,pbulicFlag:!1,password:a,type:1,secure:!0}]}t.info.originAllList=f.cwx.util.copy(t.info.originList),t.setData({isNetSupervisorHotel:null==i?void 0:i.netSupervisorHotel,searchWifiList:t.info.originAllList,isShowSwitchWifi:!(null===(o=t.info.originAllList)||void 0===o||!o.length)}),t.startWifi()}else x.logException(t,1,"wifiHome",t.pageId)}))},bindKeyWordInput:function(i){wx.j("DEu"),this.setData({wifi_search_keyword:i.detail.value}),this.ubtTrace("htl_c_wechat_wificonnect_click",{click_type:2}),this.debounce(this.searchWiFiByKeyWord,500,!1)()},bindClearKeyWordInput:function(){wx.j("cOF"),this.setData({wifi_search_keyword:""}),this.ubtTrace("htl_c_wechat_wificonnect_click",{click_type:3}),this.debounce(this.searchWiFiByKeyWord,500,!1)()},searchWiFiByKeyWord:function(){wx.j("VD9");try{var i=new RegExp(this.data.wifi_search_keyword,"gi"),t=this.info.originAllList.filter((function(t){return wx.j("m4T"),i.lastIndex=0,i.test(t.SSID)||i.test(t.roomId)}));this.setData({searchWifiList:t}),null!=t&&t.length||f.cwx.showToast({title:"抱歉，您搜索的wifi信息酒店尚未维护",icon:"none",duration:3e3})}catch(i){console.error(i)}},checkLoginStatus:function(){wx.j("aYQ");var i=this;W.checkLoginStatus(!0).then((function(t){wx.j("sbS"),i.setData({loginStatus:t})})).catch((function(){wx.j("Vbg"),x.logException(i,2,"userLogin",i.pageId)}))},onUnload:function(){this.ubtTrace("189996",{click_type:"4",source:"wifi-connect"}),wx.stopWifi(),this.pageStatus.isAndroid10=!1,this.pageStatus.newPwd="",this.info.curWifiInfo={},this.info.curWifiIndex=-1,wx.offGetWifiList&&wx.offGetWifiList()},startWifi:function(){wx.j("fTB");var i=this,t=this.data,e=t.isAndroid10,o=t.showCopyPassword;wx.startWifi({success:function(t){wx.j("DM0"),i.isEnableHotelWhiteList()?h(l().mark((function t(){var e;return l().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("4jP"),t.next=3,i.generalWxPromise(wx.getConnectedWifi)().catch((function(i){return i}));case 3:(e=t.sent)&&e.wifi?o||(i.info.curWifiInfo=e.wifi,i.onConnectWifiSuccess.apply(i)):i.data.isIOS&&!wx.getSystemInfoSync().wifiEnabled&&i.setData({showOpenWifiGPSConfirm:!0}),i.buildWifiList();case 6:case"end":return t.stop()}}),t)})))():i.data.isIOS||(i.searchWiFi(e),i.wifiList(e,o))},fail:function(t){wx.j("rsW"),i.setData({showInitFail:!0}),x.logException(i,2,"startWifi",i.pageId)}})},searchWiFi:function(i){wx.j("8et");var t=this;wx.getWifiList({success:function(i){},fail:function(i){wx.j("rg9"),console.error("searchWiFi: fail! ",i),t.buildWifiList();var e=0;e=103==i.errno?12006:1505002==i.errno?12005:i.errCode,t.setData({showOpenWifiGPSConfirm:!0,getWifiListErrCode:e});var o={hotelId:t.data.hotelID,errmsg:i.errMsg,errCode:i.errCode,errno:i.errno};v.failGetWifiList(t,o)}})},wifiList:function(i,t){wx.j("ymg");var e=this.data,o=e.hotelBaseInfo,n=e.hotelID,s=this;wx.onGetWifiList((function(i){var e;if(wx.j("K7c"),s.info.localList=i.wifiList,null!=i&&null!==(e=i.wifiList)&&void 0!==e&&e.length){var a={page:"10650022492",masterhotelid:n,hotelname:o.name,star:o.starLevel,wifi_info:i.wifiList.map((function(i){return{wifi_name:i.SSID,wifi_signal_strength:i.signalStrength}}))};v.androidWifiStrength(s,a)}s.setData({needSignal:"success"}),t?s.buildWifiList():s.getCurWifiInfo(),wx.offGetWifiList&&wx.offGetWifiList()}))},getCurWifiInfo:function(i){wx.j("hJ9");var t=this;wx.getConnectedWifi({success:function(e){var o;(wx.j("FeU"),e&&e.wifi)&&(e.wifi.SSID==(null===(o=t.info.curWifiInfo)||void 0===o?void 0:o.SSID)&&i&&t.traceSuccess(),t.info.curWifiInfo=e.wifi,t.onConnectWifiSuccess.apply(t))},fail:function(e){wx.j("bkc"),console.error("getCurWifiInfo fail.",e),i&&(t.info.curWifiInfo=i,t.info.curWifiIndex=t.data.wifiList.findIndex((function(t){return t.SSID===i.SSID})))},complete:function(){wx.j("4D2"),t.data.isIOS&&t.setData({showIOSGetSignal:!0}),t.buildWifiList()}})},handleGetSignal:function(){wx.j("7Yk"),this.data.isIOS?(this.setData({showSignalTip:!0,showSignalAlert:!1}),this.handleTipAnimation()):this.handleReload()},handleReload:function(){wx.j("QxI"),this.setData({needSignal:"load"}),this.checkStay();var i=this;wx.getWifiList({success:function(){wx.j("9m4"),i.getSignal()},fail:function(t){wx.j("Zu6"),console.error("searchWiFi: fail! ",t),i.setData({needSignal:"fail"}),i.data.isIOS||f.cwx.showToast({title:"WiFi列表刷新失败，请稍后重试",icon:"none",duration:1500});var e={hotelId:i.data.hotelID,errmsg:t.errMsg,errCode:t.errCode};v.failGetWifiList(i,e),i.checkStay()},complete:function(){wx.j("kDr"),i.closeTip(),i.handleLoadAnimation()}})},closeTip:function(){wx.j("jYO"),this.setData({showSignalTip:!1,tipIndex:0}),clearInterval(this.info.showTimer)},getSignal:function(){var i=this;wx.j("QLt");var t=this;wx.onGetWifiList((function(e){wx.j("XEw"),wx.offGetWifiList&&wx.offGetWifiList(),clearInterval(i.info.loadTimer),e.wifiList.length>0?(t.data.isIOS?t.setData({needSignal:"success",showIOSGetSignal:!1}):t.setData({needSignal:"success",showOpenWifiGPSConfirm:!1,getWifiListErrCode:0}),t.info.localList=e.wifiList,t.buildWifiList()):(t.setData({needSignal:"fail",isDoingConnect:!1,connectState:""}),t.data.isIOS||f.cwx.showToast({title:"WiFi列表刷新失败，请稍后重试",icon:"none",duration:1500})),t.checkStay()}))},buildWifiList:function(i){var t,e,o=this;wx.j("nEA");var n=[];this.info.localList||(this.info.localList=[]),this.info.originList||(this.info.originList=[]);var s=f.cwx.util.copy(this.info.originList);this.info.localList.sort((function(i,t){return wx.j("12J"),t.signalStrength-i.signalStrength})),this.info.localList.forEach((function(i){wx.j("S5j"),o.data.isIOS&&(i.signalStrength=parseInt(100*i.signalStrength)),i.signal=i.signalStrength,i.signalStrength=o.transSignal(i.signalStrength)})),this.info.localList.forEach((function(i){if(wx.j("vOo"),""!==i.SSID){var t=o.checkInList(i,s);-1===t?(i.local=!0,i.type=0,n.push(i)):-1===t||s[t].local||(s[t]=c(c({},s[t]),{},{local:!0,signalStrength:i.signalStrength,signal:i.signal,status:i.signal<o.data.showCopySignal?2:s[t].status}),""===s[t].BSSID&&(s[t].BSSID=i.BSSID))}})),"success"==this.data.needSignal&&(s=s.filter((function(i){return wx.j("uDs"),i.local})));var a=f.cwx.util.copy(s);this.data.isIOS||(a=a.filter((function(i){return wx.j("RVl"),i.local})),s.sort(this.sortRule),n.sort(this.sortRule)),this.handleHighSrengthWifi(s);var r=(null===(t=this.info.curWifiInfo)||void 0===t?void 0:t.SSID)&&this.info.curWifiInfo.SSID.length>0&&!this.info.curWifiInfo.SSID.includes("unknown"),l=this.data.isShowSwitchWifi;if(r){var h=this.checkInList(this.info.curWifiInfo,s);if(-1!==h)this.info.curWifiInfo=s[h],this.info.curWifiIndex=h,1==s.length&&(l=!1);else{-1!==(h=this.checkInList(this.info.curWifiInfo,n))&&n.splice(h,1);var d=this.info.curWifiInfo,u={SSID:d.SSID,password:"",secure:d.secure,type:-1,signal:d.signalStrength||0,signalStrength:this.transSignal(d.signalStrength||0)};s.push(u),this.info.curWifiInfo=u,this.info.curWifiIndex=s.length-1}}var p=!(this.data.isIOS||a.length>0),S=!1,g=[];if(p&&(w.default.showIntersection(this,{page:this.pageId,masterhotelid:this.data.hotelID}),this.data.showNearbyWifiSwitch)){var I,x=this.hasSamePassword();if(g=n.filter((function(i){return i.signal>=88})),S=x&&(null===(I=g)||void 0===I?void 0:I.length)>0){var W=this.data,y=W.hotelBaseInfo,D={page:"10650022492",masterhotelid:W.hotelID,hotelname:y.name,wifilist:g,key:this.options.materialKey};v.showNearbyWifiList(this,D),this.setData({isShowNearByWifi:!0})}}var C=this.info.curWifiIndex>=0&&r?this.info.curWifiIndex:-1,L=this.data,T=L.wifi_search_keyword,j=L.searchWifiList,b=p?S?g:this.info.originList:f.cwx.util.copy(s),_=b.length>10,k=m.getStorage("showSearchMask"),P=!1;_&&!k&&this.data.isIOS&&-1==C&&(m.setStorage("showSearchMask",!0),P=!0),-1!=C||null!==(e=this.info.originAllList)&&void 0!==e&&e.length||this.toastForNoWifi(0),this.setData({wifiList:s,addList:n,isIntersection:p,searchWifiList:T?j:b,connectedIndex:C,scrollViewHeight:this.transListHeight(C,n,b),isWifiMoreThen10:_,isShowSearchMask:P,isFocus:!P&&_,isShowSwitchWifi:l,isDoingConnect:!1,connectState:""}),this.trasnContentStyle(),this.traceWifiLoad([].concat(s,n)),this.systemTrace("onload"),this.checkStay(),this.isXshuaiConnected()},hasSamePassword:function(){wx.j("fry");for(var i=this.info.originList,t="",e=(null==i?void 0:i.length)>0,o=0;o<i.length;o++){var n,s=(null===(n=i[o])||void 0===n?void 0:n.password)||"";if(s&&s!==t){if(t){e=!1;break}t=s}}return this.setData({commonPassword:t}),e},handleHighSrengthWifi:function(i){if(wx.j("0lG"),(null==i?void 0:i.length)>0){var t=[];i.map((function(i){wx.j("4he"),(null==i?void 0:i.signal)>=88&&t.push({ssid:i.SSID,signalStrength:i.signal})})),null!=t&&t.length&&this.recordQrCodeNearbyWifi(t)}},recordQrCodeNearbyWifi:(n=h(l().mark((function i(t){var e;return l().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return wx.j("C3i"),e={hotelId:this.data.hotelID,urlKey:this.options.materialKey,nearbyWifiList:t},i.prev=2,i.next=5,d.default.recordQrCodeNearbyWifi(e);case 5:i.next=10;break;case 7:i.prev=7,i.t0=i.catch(2),console.error(i.t0);case 10:case"end":return i.stop()}}),i,this,[[2,7]])}))),function(i){return n.apply(this,arguments)}),trasnContentStyle:function(){wx.j("JKE");var i=this.data,t=i.isIOS,e=i.connectedIndex,o=i.needSignal,n=i.showFailPage,s="";s=e>-1||(""==o||"init"==o)&&!n&&t?"":"list-top",this.setData({topStyle:s})},transSignal:function(i){wx.j("80d");var t=0;return i>=88?t=3:i>=77?t=2:i>=55&&(t=1),t},transListHeight:function(i,t,e){wx.j("WLu");var o=0,n=this.data,s=n.enableSearchWifi,a=n.isIOS;return t.length>0&&(o+=54+48*t.length),e.forEach((function(t,e){wx.j("fdS"),e!=i&&(1===t.type||t.userName?o+=84:o+=48)})),o>0&&(o+=10),o>0&&s&&a?(o+=66)>400?400:o:o>350?350:o},isEnableHotelWhiteList:function(){wx.j("vxl");var i=this.data,t=i.isHotelWhiteList;return i.isIOS?(this.setData({whiteList:this.pageStatus.enableIosWhiteList}),this.pageStatus.enableIosWhiteList):(this.setData({whiteList:t&&this.pageStatus.enableWhiteList}),t&&this.pageStatus.enableWhiteList)},connectWifi:(o=h(l().mark((function i(t){var e,o,n,s,a,r,c,h,f,d,u,w,p,S;return l().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:wx.j("g0l"),s=t.currentTarget,a=s.idx,r=void 0===a?-1:a,c=s.dataset,f=(null==(h=void 0===c?{}:c)?void 0:h.wifi)||null,d=this.data,u=d.searchWifiList,w=void 0===u?[]:u,p=d.isShowNearByWifi,S=f||w[r]||null,this.info.curWifiIndex=this.data.wifiList.findIndex((function(i){return i.SSID===(null==S?void 0:S.SSID)})),this.info.curWifiInfo=p?f:this.data.wifiList[this.info.curWifiIndex],this.wxConnectWifi(),v.connectWifi(this,{hotelId:this.data.hotelID,wifiName:null===(e=this.data.wifiList[r])||void 0===e?void 0:e.SSID,wifitype:null===(o=this.data.wifiList[r])||void 0===o?void 0:o.type,isSecure:null===(n=this.data.wifiList[r])||void 0===n?void 0:n.secure,type:p?2:""});case 9:case"end":return i.stop()}}),i,this)}))),function(i){return o.apply(this,arguments)}),wxConnectWifi:function(){wx.j("Xi5");var i=this,t=this.info.curWifiInfo,e=this.data,o=e.isShowNearByWifi,n=e.commonPassword;t&&t.SSID&&(this.setData({isDoingConnect:!0,connectState:"",connectName:t.SSID,currentWifi:t}),wx.connectWifi({SSID:(null==t?void 0:t.SSID)||"",password:o?n:(null==t?void 0:t.password)||"",success:function(t){wx.j("5ra"),i.checkConnectedWiFi.apply(i)},fail:function(e){wx.j("wHJ"),i.isEnableHotelWhiteList(),i.setData({isDoingConnect:!1}),i.pageStatus.isPwdErr=12002===e.errCode,i.showCopyWifiAlert(t),i.failtrace(e,"wxConnectWifi"),i.checkStay(),clearInterval(i.info.timer),i.info.timer=setInterval(i.handleStayState,i.pageStatus.stayTime)}}))},checkConnectedWiFi:function(){wx.j("NeQ");var i=this,t=this.info.curWifiInfo;this.data.isHotelWhiteList;wx.getConnectedWifi({success:function(t){if(wx.j("rbM"),t&&t.wifi){var e,o,n,s,a,r,l,h,f,d,u;if((null===(e=t.wifi)||void 0===e?void 0:e.SSID)!==(null===(o=i.info.curWifiInfo)||void 0===o?void 0:o.SSID))return i.isEnableHotelWhiteList(),i.setData({isDoingConnect:!1,connectedIndex:-1}),void i.showCopyWifiAlert(i.info.curWifiInfo);i.recordWifiConnectSuc();var w=i.data,p=w.isShowNearByWifi,S=w.commonPassword,g=p?S:null===(n=i.info.curWifiInfo)||void 0===n?void 0:n.password;v.sucConnected(i,{hotelId:i.data.hotelID,wifiName:null===(s=i.info.curWifiInfo)||void 0===s?void 0:s.SSID,wifitype:i.info.curWifiIndex>=0?i.info.curWifiInfo.type:2,isSecure:!!i.info.curWifiInfo.password,materialKey:i.options.materialKey,model:(null===(a=i.pageStatus)||void 0===a||null===(r=a.sysInfo)||void 0===r?void 0:r.model)||"",brand:null===(l=i.pageStatus)||void 0===l||null===(h=l.sysInfo)||void 0===h?void 0:h.brand,BSSID:(null===(f=t.wifi)||void 0===f?void 0:f.BSSID)||"",password:g||"",type:i.data.isShowNearByWifi?2:""});var I=i.info.curWifiInfo;if((null===(d=i.info)||void 0===d?void 0:d.curWifiIndex)<0){var x={SSID:null==I?void 0:I.SSID,password:I.password,secure:I.password&&I.password.length>0,type:0,signal:I.signal||t.wifi.signalStrength,signalStrength:I.signalStrength||i.transSignal(t.wifi.signalStrength)};-1!==i.postIndex&&i.data.addList.splice(i.postIndex,1),i.info.originList.push(x),i.data.wifiList.push(x),i.info.curWifiIndex=i.data.wifiList.length-1,i.setData({wifiList:i.data.wifiList,addList:i.data.addList}),i.closeAlert()}var W=i.data.wifiList.map((function(i,t){return wx.j("zSV"),c(c({},i),{},{idx:t})}));W=(W=W.filter((function(t){return wx.j("JYA"),t.idx!=i.info.curWifiIndex}))).slice(0,Math.min(W.length,2)),i.onConnectWifiSuccess.apply(i);var m=i.data,y=m.isShowSwitchWifi,D=m.searchWifiList,C=void 0===D?[]:D;1==(null==C?void 0:C.length)&&(null==I?void 0:I.SSID)==(null===(u=C[0])||void 0===u?void 0:u.SSID)&&(y=!1),i.setData({connectedIndex:i.info.curWifiIndex,showCoupon:!0,scrollViewHeight:i.transListHeight(i.info.curWifiIndex,i.data.addList,i.data.wifiList),connectState:"connected",connectText:"网络安全保护中",connectName:"",neverShowStay:!0,filtedList:W,showShortList:!i.data.loginStatus,isShowSwitchWifi:y,isDoingConnect:!1}),i.postIndex=-1,i.clearDoingConnect(i.timmer),i.info.curWifiInfo={},i.info.curWifiIndex=-1,i.checkStay()}},fail:function(e){wx.j("6Po"),console.error("get connectedWifi fail");var o=i.data.isCopyWifiAlertShow;i.pageStatus.isPwdErr=12002===e.errCode,!o&&i.showCopyWifiAlert(t),i.failtrace(e,"getConnectedWifi"),i.checkStay(),clearInterval(i.info.timer),i.info.timer=setInterval(i.handleStayState,i.pageStatus.stayTime)}})},recordWifiConnectSuc:(e=h(l().mark((function i(){var t;return l().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(wx.j("BP8"),!(t=this.info.curWifiInfo)||!t.SSID){i.next=6;break}return i.next=5,d.default.recordWifiConnectSuc({hotelId:this.data.hotelID,urlKey:this.options.materialKey,ssid:t.SSID});case 5:i.sent;case 6:case"end":return i.stop()}}),i,this)}))),function(){return e.apply(this,arguments)}),onConnectWifiSuccess:function(){wx.j("vel");var i=this.options||{},t=i.aid,e=void 0===t?"":t,o=i.codeID,n=void 0===o?"":o,s=i.sid,a=void 0===s?"":s,r=i.materialKey,c=void 0===r?"":r,l=i.hotelId,h=void 0===l?"":l,d=i.sourceFrom,u=void 0===d?"":d;if(!m.getStorage("wifi_has_success_".concat(h))&&!this.data.isIOS){m.setStorage("wifi_has_success_".concat(h),!0);var p={hotelId:h,sourceFrom:u};v.connectSuccess(this,p)}if(this.data.isYoyoTest)this.setData({isHideHead:!0}),f.cwx.redirectTo({url:"/pages/hotelplanning/aggregate/main?a=".concat(h,"&b=").concat(n,"&channel=").concat(u,"&source=wifi&allianceid=").concat(e,"&sid=").concat(a,"&key=").concat(c,"&fromWifi=success")});else{this.setData({showServiceComponent:!0});var S=this.data.uninonVipType;w.default.yoyoCardShow(this,{IsYoyoCardShow:"unionvip"===S?"T":"F",source:"wifi-connect"})}},checkInList:function(i,t){wx.j("WCM");for(var e=-1,o=0,n=t.length;o<n;o++)if(i.SSID===t[o].SSID){e=o;break}return e},transFailReason:function(i){switch(wx.j("oCG"),i){case 12002:return"密码错误";case 12003:return"连接超时";case 12005:return"wifi关闭";case 12006:return"GPS关闭";default:return i}},connectLocalSecure:function(i){wx.j("GLI"),this.setData({isAlertShow:!1}),this.joinWifi({password:i.detail.value.pwd,secure:!0})},closeAlert:function(){wx.j("xH1"),this.info.curWifiInfo={},this.setData({isAlertShow:!1,postSSID:""})},showCopyWifiAlert:function(i){if(wx.j("60N"),i){i.target&&(i=null);var t=this.pageStatus.isPwdErr,e=(this.info||{}).curWifiInfo,o=(e||{}).SSID,n=this.data,s=n.highStar,a=n.uninonVipType,r=!s&&!t&&i&&"unionvip"===a;i=i||o&&e||null,this.setData({isCopyWifiAlertShow:!0,isDoingConnect:!1,curWifi:i,isPwdErr:t,showFailPage:r});var c={page:this.data.pageId};v.errorShow(this,c),r&&v.wifiConnectFailure(this,c)}},closeCopyWifiAlert:function(){wx.j("LBA"),this.setData({isCopyWifiAlertShow:!1,needSignal:""})},closeSignalAlert:function(){wx.j("Nnu"),this.setData({showSignalAlert:!1})},throttle:function(i,t){wx.j("GMv");var e=0;t=t||200;return function(){wx.j("HrP");var o=(new Date).getTime();if(!(o-e<t))return e=o,i.apply(void 0,arguments)}},checkPwdInput:function(i){if(wx.j("cTO"),i&&i.detail&&i.detail.cursor){var t=i.detail.cursor>7;this.data.isJoinWifiAble!=t&&this.setData({isJoinWifiAble:i.detail.cursor>7})}},checkCopyPwdInput:function(i){wx.j("5HL");var t=this.data.isCopyJoinWifiAble;if(i&&i.detail&&i.detail.cursor){var e=i.detail.cursor>7;if(this.pageStatus.newPwd=e?i.detail.value:"",t===e)return;this.setData({isCopyJoinWifiAble:e})}},connectIOSWiFi:function(i){var t;wx.j("W8j");var e=i.detail.value,o=e.pwd,n=e.ssid;x.isEmpty(n)?f.cwx.showToast({title:"请输入WiFi名",icon:"none",duration:1e3}):o.length>0&&o.length<8?f.cwx.showToast({title:"WiFi密码位数不足",icon:"none",duration:1e3}):(this.info.curWifiInfo={SSID:n,BSSID:"",password:o,secure:o.length>0,needPost:!0},this.info.curWifiIndex=-1,this.wxConnectWifi(),v.connectWifi(this,{hotelId:this.data.hotelID,wifiName:null===(t=this.info.curWifiInfo)||void 0===t?void 0:t.SSID,wifitype:0,isSecure:this.info.curWifiInfo.secure,connType:D[this.data.connType]}))},joinWifi:function(i){var t;wx.j("2ai"),this.info.curWifiInfo.password=i.password,this.info.curWifiInfo.secure=i.secure,this.wxConnectWifi(),v.connectWifi(this,{hotelId:this.data.hotelID,wifiName:null===(t=this.info.curWifiInfo)||void 0===t?void 0:t.SSID,wifitype:2,isSecure:this.info.curWifiInfo.secure})},clearDoingConnect:function(i,t){var e=this;wx.j("9YL"),setTimeout((function(){var i;(wx.j("rST"),e.setData({isDoingConnect:!1}),t)&&(12002===t?e.setData({isAlertShow:!0,postSSID:null===(i=e.info.curWifiInfo)||void 0===i?void 0:i.SSID}):(e.info.curWifiInfo={},e.info.curWifiIndex=-1,e.postIndex=-1))}),i)},transParams:function(i){return wx.j("39g"),i.map((function(i){return wx.j("u2v"),c({SSID:i.ssid,BSSID:i.bssid,password:i.password},i)}))},traceWifiLoad:function(i){wx.j("pSL");var t=i.map((function(i){return wx.j("t3A"),{wifiName:i.SSID,wifitype:i.type,isSecure:i.secure}}));v.wifiLoad(this,{hotelId:this.data.hotelID,wifiList:t,source:this.options.source||""})},systemTrace:function(){var i,t,e,o,n,s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"load",a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{errMsg:"",errCode:""};wx.j("r7O");var r=this.pageStatus.sysInfo,c=r.model,l=r.system,h=r.version,f=r.brand,d={masterhotelid:this.data.hotelID,wifiname:(null===(i=this.info.curWifiInfo)||void 0===i?void 0:i.SSID)||"",wifitype:this.info.curWifiIndex>=0?null===(t=this.info.curWifiInfo)||void 0===t?void 0:t.type:2,ispassword:(null===(e=this.info.curWifiInfo)||void 0===e?void 0:e.isSecure)||!1,password:(null===(o=this.info.curWifiInfo)||void 0===o?void 0:o.password)||"",signalStrength:(null===(n=this.info.curWifiInfo)||void 0===n?void 0:n.signalStrength)||0,errmsg:a.errMsg,errCode:a.errCode,failurereasons:this.transFailReason(a.errCode),api:s,version:h,system:l,model:c,brand:f};this.ubtTrace&&this.ubtTrace(184945,d)},failtrace:function(i,t){var e,o,n,s,a,c,l,h,d;wx.j("Aud");var u=this.pageStatus.sysInfo,w=u.model,p=u.system,S=u.version,g=this.data,I=g.isShowNearByWifi,x=g.commonPassword,W=I?x:null===(e=this.info.curWifiInfo)||void 0===e?void 0:e.password,m=(d={hotelId:this.data.hotelID,wifiName:(null===(o=this.info.curWifiInfo)||void 0===o?void 0:o.SSID)||"",wifitype:this.info.curWifiIndex>=0?this.info.curWifiInfo.type:2,isSecure:!(null===(n=this.info.curWifiInfo)||void 0===n||!n.password),password:W||"",signalStrength:(null===(s=this.info.curWifiInfo)||void 0===s?void 0:s.signalStrength)||0,reason:this.transFailReason(i.errCode),errmsg:i.errMsg,errCode:i.errCode,errno:i.errno,api:t,version:S,system:p,model:w,openid:f.cwx.cwx_mkt?f.cwx.cwx_mkt.openid:"",materialKey:this.options.materialKey},r(d,"model",(null===(a=this.pageStatus)||void 0===a||null===(c=a.sysInfo)||void 0===c?void 0:c.model)||""),r(d,"brand",null===(l=this.pageStatus)||void 0===l||null===(h=l.sysInfo)||void 0===h?void 0:h.brand),r(d,"type",this.data.isShowNearByWifi?2:""),d);v.failConnected(this,m),v.failConnectedMsg(this,m)},sortRule:function(i,t){wx.j("xCg");var e=i.signalStrength>=0?i.signalStrength:-1;return(t.signalStrength>=0?t.signalStrength:-1)-e},checkStay:function(){wx.j("eKE");var i=this.pageStatus.checkStay,t=this.data.isCopyWifiAlertShow;!i||t||this.isEnableHotelWhiteList()||("success"===this.data.needSignal?this.info.timer||(this.info.timer=setInterval(this.handleStayState,this.pageStatus.stayTime)):clearInterval(this.info.timer))},handleStayState:function(){wx.j("TXh");var i=this.data.isCopyWifiAlertShow;this.isEnableHotelWhiteList()||(this.setData({needSignal:"stay",showSignalAlert:!1,isCopyWifiAlertShow:i,isDoingConnect:!1}),clearInterval(this.info.timer))},handleTipAnimation:function(){wx.j("lEs");var i=this;this.info.showTimer=setInterval((function(){wx.j("VVz"),i.data.tipIndex<3?i.setData({tipIndex:i.data.tipIndex+1}):clearInterval(i.info.showTimer)}),600)},handleLoadAnimation:function(){wx.j("Y9F");var i=this;this.info.loadTimer=setInterval((function(){wx.j("iTg"),i.data.loadStr.length<6?i.setData({loadStr:i.data.loadStr+"· "}):i.setData({loadStr:""})}),600)},debounce:function(i,t,e){var o,n,s,a,r;wx.j("GRv");var c=function c(){wx.j("Fky");var l=(new Date).getTime()-a;l<t&&l>0?o=setTimeout(c,t-l):(o=null,e||(r=i.apply(s,n),o||(s=n=null)))};return function(){wx.j("t6I"),s=this,n=arguments,a=(new Date).getTime();var l=e&&!o;return o||(o=setTimeout(c,t)),l&&(r=i.apply(s,n),s=n=null),r}},checkWifiGPSOpened:function(){wx.j("ebd");var i=this;i.data.isIOS||(i.setData({isDoingConnect:!0,connectState:"loading"}),i.checkStay(),wx.getWifiList({success:function(i){},fail:function(t){wx.j("Tem"),console.error("searchWiFi: fail! ",t);var e=0;12005!==(e=103==t.errno?12006:1505002==t.errno?12005:t.errCode)&&12006!==e||f.cwx.showToast({title:"你还未打开".concat(12005===t.errCode?"WiFi":"GPS","，请前往开启"),icon:"none"});var o={hotelId:i.data.hotelID,errmsg:t.errMsg,errCode:t.errCode,errno:t.errno};v.failGetWifiList(i,o),i.setData({needSignal:"fail",showOpenWifiGPSConfirm:!0,getWifiListErrCode:e||0,isDoingConnect:!1,connectState:""}),i.checkStay()},complete:function(){wx.j("UoP"),i.handleLoadAnimation()}}),i.getSignal())},handleReloadWifi:function(){wx.j("vQv");var i=this;if(i.checkStay(),i.data.isIOS)return i.setData({showIosWifiGuide:!0,showStep:1}),i.stepAnimation(),void(this.pageStatus.fromStay=!0);wx.getWifiList({success:function(){wx.j("PMZ"),i.getSignal()},fail:function(t){wx.j("8q2"),console.error("searchWiFi: fail! ",t),i.setData({needSignal:"stay"}),f.cwx.showToast({title:"WiFi列表刷新失败，请稍后重试",icon:"none",duration:1500});var e={hotelId:i.data.hotelID,errmsg:t.errMsg,errCode:t.errCode};v.failGetWifiList(i,e),i.checkStay()},complete:function(){}})},stepAnimation:function(){wx.j("JfW");var i=this;this.info.stepTimer=setInterval((function(){wx.j("0e0");var t=i.data.showStep;4===t&&clearInterval(i.info.stepTimer),t++,i.setData({showStep:t})}),600)},goWifiGuide:function(){wx.j("zUG"),this.setData({showIosWifiGuide:!0,showStep:1}),this.stepAnimation(),this.pageStatus.fromStay=!1},getIosWifiOpenCheck:function(){wx.j("qqS");var i=this,t=wx.getSystemInfoSync().wifiEnabled,e=void 0!==t&&t;i.ubtTrace("htl_c_wechat_wificonnect_click",{click_type:1}),e?(i.ubtTrace("htl_c_wechat_wificonnect_toast_show",{IsRetryWiFiShow:"F"}),i.setData({showOpenWifiGPSConfirm:!1}),h(l().mark((function t(){var e;return l().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("WI3"),t.next=3,i.generalWxPromise(wx.getConnectedWifi)().catch((function(i){return i}));case 3:(e=t.sent)&&e.wifi&&(i.info.curWifiInfo=e.wifi),i.buildWifiList();case 6:case"end":return t.stop()}}),t)})))(),i.toastForNoWifi(0)):(i.ubtTrace("htl_c_wechat_wificonnect_toast_show",{IsRetryWiFiShow:"T"}),f.cwx.showToast({title:"正在检测WIFI状态, 请打开后连接",icon:"none",duration:1500}))},getIosSignal:function(){wx.j("dPm");var i=this;i.setData({showIosWifiGuide:!1}),this.checkStay(),wx.getWifiList({success:function(){},fail:function(t){wx.j("zFW"),console.error("searchWiFi: fail! ",t),i.setData({needSignal:i.pageStatus.fromStay?"stay":"fail"}),f.cwx.showToast({title:"获取失败，请稍后重试",icon:"none",duration:1500});var e={hotelId:i.data.hotelID,errmsg:t.errMsg,errCode:t.errCode};v.failGetWifiList(i,e),i.checkStay()},complete:function(){}}),i.getSignal()},closeSignalGuide:function(){wx.j("Zkz"),this.setData({showIosWifiGuide:!1})},handleShowMore:function(){wx.j("FRF"),this.setData({showShortList:!1})},copyOrConnectWifi:(t=h(l().mark((function i(){var t,e,o,n,s,a,r,c,d,u,w;return l().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(wx.j("Oil"),t={page:this.data.pageId,button_type:"1"},v.errorClick(this,t),e=this.data,o=e.curWifi,n=e.isPwdErr,s=e.isIOS,a=(a=this.pageStatus.newPwd)||o.password,r=this,!n||!a){i.next=22;break}return this.setData({isDoingConnect:!0,connectName:o.SSID,connectState:"",isCopyWifiAlertShow:!1}),c=Object.assign({},o,{password:a}),d=c.SSID,u=c.password,i.next=13,new Promise((function(i){wx.j("334"),wx.connectWifi({SSID:d,password:u,success:function(t){if(wx.j("bNC"),r.info.curWifiInfo=c,r.info.curWifiIndex=r.data.wifiList.findIndex((function(i){return i.SSID===c.SSID})),s)return r.checkConnectedWiFi.apply(r),void i(1);r.setData({connectState:"connected",isDoingConnect:!1});var e=r.pageStatus.newPwd?r.data.isShowNearByWifi?3:1:0;r.traceSuccess(e),r.updateEbkWifi(),i(1)},fail:function(t){wx.j("KbM"),r.setData({connectedIndex:-1,isDoingConnect:!1,showFailPage:!r.data.highStar}),i(0)}})}));case 13:if(w=i.sent,!s||3!==(null==o?void 0:o.status)){i.next=16;break}return i.abrupt("return");case 16:if(f.cwx.showToast({title:w?"连接成功":"连接失败",icon:"none",duration:1e3}),w){i.next=20;break}return h(l().mark((function i(){var t;return l().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return wx.j("gLV"),i.next=3,r.generalWxPromise(wx.getConnectedWifi)().catch((function(i){return i}));case 3:(t=i.sent)&&!t.errMsg.includes("fail")&&r.traceSuccess();case 5:case"end":return i.stop()}}),i)})))(),i.abrupt("return");case 20:return this.getCurWifiInfo(c),i.abrupt("return");case 22:if(i.t0=o.password,!i.t0){i.next=26;break}return i.next=26,f.cwx.setClipboardData({data:o.password,success:function(i){wx.j("Ya5"),f.cwx.showToast({title:"密码已复制",icon:"none",duration:2e3})}});case 26:if(i.prev=26,!s){i.next=30;break}i.next=32;break;case 30:return i.next=32,wx.connectWifi({SSID:null==o?void 0:o.SSID,password:a,maunal:!0});case 32:i.next=37;break;case 34:i.prev=34,i.t1=i.catch(26),console.error("err: ",i.t1);case 37:this.closeCopyWifiAlert();case 38:case"end":return i.stop()}}),i,this,[[26,34]])}))),function(){return t.apply(this,arguments)}),updateEbkWifi:(i=h(l().mark((function i(){var t,e,o,n,s;return l().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(wx.j("aL5"),t=this.data,e=t.hotelID,o=t.curWifi,n=this.pageStatus.newPwd,null!=o&&o.SSID&&n){i.next=5;break}return i.abrupt("return");case 5:return s={masterHotelId:e,ssid:null==o?void 0:o.SSID,oldPassWord:null==o?void 0:o.password,newPassWord:n},i.prev=6,i.next=9,d.default.updateEbkWifi(s);case 9:i.sent,i.next=15;break;case 12:i.prev=12,i.t0=i.catch(6),console.error(i.t0);case 15:case"end":return i.stop()}}),i,this,[[6,12]])}))),function(){return i.apply(this,arguments)}),generalWxPromise:function(i){return wx.j("f7G"),function(t){for(var e=arguments.length,o=new Array(e>1?e-1:0),n=1;n<e;n++)o[n-1]=arguments[n];return wx.j("8q7"),new Promise((function(e,n){wx.j("GZj"),i.apply(void 0,[Object.assign({},t,{success:function(i){wx.j("HIB"),e(i)},fail:n})].concat(o))}))}},traceSuccess:function(i){var t,e,o,n,s,a,r;wx.j("mLz");var c=this.data,l=c.isShowNearByWifi,h=c.commonPassword,f=(c.hotelID,l?h:null===(t=this.info.curWifiInfo)||void 0===t?void 0:t.password);(null===(e=this.info.curWifiInfo)||void 0===e?void 0:e.SSID)&&v.sucConnected(this,{hotelId:this.data.hotelID,wifiName:this.info.curWifiInfo.SSID,wifitype:this.info.curWifiIndex>=0?this.info.curWifiInfo.type:2,isSecure:!!this.info.curWifiInfo.password,materialKey:this.options.materialKey,model:(null===(o=this.pageStatus)||void 0===o||null===(n=o.sysInfo)||void 0===n?void 0:n.model)||"",brand:null===(s=this.pageStatus)||void 0===s||null===(a=s.sysInfo)||void 0===a?void 0:a.brand,BSSID:(null===(r=this.info.curWifiInfo)||void 0===r?void 0:r.BSSID)||"",password:f||"",type:i||""})},handleBack:function(i){wx.j("OqT");var t=getCurrentPages(),e=this.options||{},o=e.mini,n=void 0===o?"":o,s=e.aid,a=void 0===s?"":s,r=e.codeID,c=void 0===r?"":r,l=e.sid,h=void 0===l?"":l,d=e.materialKey,u=void 0===d?"":d,w=e.hotelId,p=void 0===w?"":w,S=e.sourceFrom,g=void 0===S?"":S;if(t.length>1&&"10320613574"===t[0].pageId&&"10650022492"===t[1].pageId){var I="a=".concat(this.options.hotelId,"&b=").concat(this.options.codeID);f.cwx.redirectTo({url:"/pages/hotelplanning/aggregate/main?".concat(I,"&channel=wifi-landing")})}else n?f.cwx.redirectTo({url:"/pages/hotelplanning/aggregate/main?a=".concat(p,"&b=").concat(c,"&channel=").concat(g,"&source=wifi&allianceid=").concat(a,"&sid=").concat(h,"&key=").concat(u)}):f.cwx.navigateBack()},toastForNoWifi:function(i){wx.j("DYU");this.data.searchWifiList.length==i&&f.cwx.showToast({title:"抱歉！该酒店尚未维护wifi信息",icon:"none",duration:3e3})},bindConnectWifi:function(i){var t,e;wx.j("r5z");var o=this.data,n=o.isIntersection,s=o.isShowNearByWifi,a=o.isIOS,r=o.showCopyPassword,c=(null==i||null===(t=i.currentTarget)||void 0===t||null===(e=t.dataset)||void 0===e?void 0:e.wifi)||{},l=c.SSID,h=c.status,f=void 0===h?"":h;if(n&&!a||3!=f)if(n&&!s||2==f||r)this.showPassword(l);else{this.debounce(this.connectWifi,500,!1)(i)}else this.setData({curWifi:c,isCopyWifiAlertShow:!0,isPwdErr:!0,isCopyJoinWifiAble:!1})},showPassword:function(i){wx.j("Xey");var t=this.data.searchWifiList,e=void 0===t?[]:t;if(i&&!(e.length<0)){var o=f.cwx.util.copy(e);o.map((function(t,e){wx.j("kvv"),t.SSID===i&&(o[e].isShowPassword=!o[e].isShowPassword)})),this.setData({searchWifiList:o})}},copyWifiPassword:function(i){var t,e;wx.j("cyT");var o=(null===(t=i.currentTarget)||void 0===t||null===(e=t.dataset)||void 0===e?void 0:e.wifi)||{},n=o.SSID,s=void 0===n?"":n,a=o.password,r=void 0===a?"":a,c=o.status,l=void 0===c?"":c,h=o.signal,f=this.data,d=f.showCopySignal,u=f.hotelID,w=f.isIntersection;if(this.showPassword(s),wx.setClipboardData({data:r||" ",success:function(i){}}),!this.data.isIOS){if(!w&&2==l&&h<d){var p={page:this.pageId,masterhotelid:u,wifiname:s};v.weakSignalCopyPsw(this,p)}wx.connectWifi({SSID:s,password:r,maunal:!0})}},onClickShowPassword:function(){wx.j("xlY"),this.setData({showPassword:!this.data.showPassword});var i={type:"查看密码",page:this.data.pageId};w.default.wifiConnClick(this,i)},openModal:function(){wx.j("Drm");var i=this.data,t=i.pageId,e=i.communityQRCode,o=i.hotelID;this.setData({isShowModal:!0});var n={type:"社群模块",page:t,typevalue:{masterhotelid:o,window_type:null==e?void 0:e.qrCodeType}};w.default.wifiConnClick(this,n);var s={page:t,window_type:e.qrCodeType,masterhotelid:o};w.default.groupToastShow(this,s)},setVipLayerShow:function(){wx.j("PVy");var i=this.selectComponent("#yoyocard");i&&i.setVipLayerShow&&i.setVipLayerShow()},onGetVipCardSuccess:function(){wx.j("3s3"),this.fetchModuleList()},handlePasswordToast:function(i){wx.j("ZF5");var t,e,o=this.data,n=o.showPasswordToast,s=o.isShowNearByWifi,a=o.commonPassword;n||("notConectTip"===((null==i||null===(t=i.currentTarget)||void 0===t?void 0:t.dataset)||{}).type&&v.passwordToastClick(this,{page:this.pageId}),v.passwordToastShow(this,{page:this.pageId}),wx.setClipboardData({data:s?a:(null===(e=this.info.curWifiInfo)||void 0===e?void 0:e.password)||"",success:function(i){}}));this.setData({showPasswordToast:!n})},handleCopyPassword:function(){wx.j("iJn");var i=this.data.curWifi;wx.setClipboardData({data:(null==i?void 0:i.password)||"",success:function(i){}}),this.setData({showCopyToast:!0}),v.wifiCopyPassword(this,{page:this.data.pageId}),this.data.isHMOS&&wx.connectWifi({SSID:(null==i?void 0:i.SSID)||"",password:(null==i?void 0:i.password)||"",maunal:!0})},xshuaiAuth:function(){var i,t;wx.j("o4k"),null!==(i=this.xshuaiInfo)&&void 0!==i&&i.url&&f.cwx.request({url:null===(t=this.xshuaiInfo)||void 0===t?void 0:t.url,method:"GET",timeout:2e3,success:function(i){wx.j("GAx"),"ok"===i.data?f.cwx.showToast({title:"投屏功能已授权",icon:"none",duration:3e3}):f.cwx.showToast({title:"授权失败，请稍后再试",icon:"none",duration:3e3})},fail:function(i){wx.j("CLT"),f.cwx.showToast({title:"授权失败，请稍后再试",icon:"none",duration:3e3})}})},isXshuai:function(i){var t=this;return h(l().mark((function e(){var o,n,s,a,r,c,h,f,u,w,p,S,g,I,v;return l().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(wx.j("lDN"),o=t,n=t.options,s=n.tpid,a=n.scene,!i){e.next=18;break}if(wx.onWifiConnected((function(i){var t;(wx.j("jfS"),i&&i.wifi)&&(i.wifi.SSID==(null===(t=o.xshuaiInfo)||void 0===t?void 0:t.ssid)&&o.xshuaiAuth())})),r={},"third"!==a){e.next=12;break}return e.next=9,d.default.getThirdPartyUrl({appid:s,devid:i});case 9:r=e.sent,e.next=15;break;case 12:return e.next=14,d.default.videoRoom({codefrom:i});case 14:r=e.sent;case 15:h=(c=r).code,f=c.data,w=(u=void 0===f?{}:f).ssid,p=void 0===w?"":w,S=u.password,g=void 0===S?"":S,I=u.url,v=void 0===I?"":I,"0"!==h&&0!==u.code||(t.setData({xshuaiInfo:{ssid:p,password:g,url:v}}),t.xshuaiInfo={ssid:p,password:g,url:v});case 18:case"end":return e.stop()}}),e)})))()},xshuaiConnectWifi:function(){wx.j("b8p"),this.info.curWifiInfo=this.info.originList[0];var i=this.info.curWifiInfo,t=this;t.setData({isDoingConnect:!0}),wx.connectWifi({SSID:(null==i?void 0:i.SSID)||"",password:(null==i?void 0:i.password)||"",success:function(i){wx.j("6Qc"),t.checkConnectedWiFi.apply(t)},fail:function(e){wx.j("ajx"),t.isEnableHotelWhiteList(),t.setData({isDoingConnect:!1,connectedIndex:-1}),t.pageStatus.isPwdErr=12002===e.errCode,t.showCopyWifiAlert(i),t.failtrace(e,"wxConnectWifi"),t.checkStay(),clearInterval(t.info.timer),t.info.timer=setInterval(t.handleStayState,t.pageStatus.stayTime)}})},isXshuaiConnected:function(){var i;wx.j("IVj");var t=this;null!==(i=this.xshuaiInfo)&&void 0!==i&&i.ssid&&wx.getConnectedWifi({success:function(i){var e;(wx.j("w11"),i&&i.wifi)&&(i.wifi.SSID==(null===(e=t.xshuaiInfo)||void 0===e?void 0:e.ssid)?t.xshuaiAuth():t.xshuaiConnectWifi())},fail:function(){wx.j("crS"),t.xshuaiConnectWifi()},complete:function(){}})},closeSearchMask:function(){wx.j("zCs"),this.setData({isShowSearchMask:!1,isFocus:!0})},closeFocus:function(){wx.j("hX4"),this.setData({isFocus:!1})},openSetting:function(){wx.j("bs7");var i=this;wx.openSetting({success:function(t){wx.j("PJ9"),i.checkWifiGPSOpened()}})},callHotelPhone:function(){wx.j("NTn"),f.cwx.makePhoneCall({phoneNumber:this.data.hotelTel})},goLottery:function(){wx.j("3lG");var i=this.data,t=i.pageId,e=void 0===t?"":t,o=i.hotelID,n={type:"下单抽奖活动",page:e,typevalue:{masterhotelid:void 0===o?"":o}};w.default.wifiConnClick(this,n);var s=this.options,a=s.continueLive,r=void 0===a?"":a,c=s.wifiPageUrl,l=decodeURIComponent(void 0===c?"":c),h="".concat(l.split("?")[0],"?").concat(encodeURIComponent(l.split("?")[1])),d=S.default.LOTTERY_H5_URL,u="true"==r?h:"/pages/hotelsearch/search/index?sourcefromtag=hotelplanning";d="".concat(d,"?targetUrl=").concat(encodeURIComponent(u)),f.cwx.navigateTo({url:"/pages/hotel/components/webview/webview?data="+JSON.stringify({url:encodeURIComponent(d)})})}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/market/wifi/index.js'});require("pages/hotelplanning/market/wifi/index.js");$gwx21_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_19 || [];
function gz$gwx21_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_19=true;
var x=['./pages/hotelplanning/components/webp/webp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_19_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/components/webp/webp.wxml'] = [$gwx21_XC_19, './pages/hotelplanning/components/webp/webp.wxml'];else __wxAppCode__['pages/hotelplanning/components/webp/webp.wxml'] = $gwx21_XC_19( './pages/hotelplanning/components/webp/webp.wxml' );
	;__wxRoute = "pages/hotelplanning/components/webp/webp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/components/webp/webp.js";define("pages/hotelplanning/components/webp/webp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{isSupportWebp:!1},ready:function(){},methods:{imageSuccess:function(t){wx.j("YCT"),this.setData({isSupportWebp:!0}),this.triggerEvent("pageImageSuccess",{isSupportWebp:!0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/hotelplanning/components/webp/webp.js'});require("pages/hotelplanning/components/webp/webp.js");