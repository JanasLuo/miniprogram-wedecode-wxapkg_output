var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/market/activity/activity',{"usingComponents":{"banner":"./legaoComponents/banner/banner","imageSlider":"./legaoComponents/imageSlider/imageSlider","multibanner":"./legaoComponents/multibanner/multibanner","picture":"./legaoComponents/picture/picture","ruleV2":"./legaoComponents/ruleV2/ruleV2","skyline_bar":"./legaoComponents/navbar/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"disableScroll":true,"renderer":"skyline","navigationStyle":"custom","lazyCodeLoading":"requiredComponents","componentFramework":"glass-easel","rendererOptions":{"skyline":{"disableABTest":true,"defaultDisplayBlock":true}}});__wxCodeSpace__.addComponentStaticConfig('pages/market/activity/legaoComponents/banner/banner',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/market/activity/legaoComponents/imageSlider/imageSlider',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/market/activity/legaoComponents/multibanner/multibanner',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/market/activity/legaoComponents/navbar/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/market/activity/legaoComponents/picture/picture',{"component":true,"usingComponents":{"cimage":"/cwx/component/cimage/cimage","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/market/activity/legaoComponents/ruleV2/ruleV2',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/market/activity/result',{"usingComponents":{"cimage":"/cwx/component/cimage/cimage","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.setStyleScope('pages/market/activity/activity',undefined);__wxCodeSpace__.setStyleScope('pages/market/activity/legaoComponents/banner/banner','E');__wxCodeSpace__.setStyleScope('pages/market/activity/legaoComponents/imageSlider/imageSlider','F');__wxCodeSpace__.setStyleScope('pages/market/activity/legaoComponents/multibanner/multibanner','G');__wxCodeSpace__.setStyleScope('pages/market/activity/legaoComponents/navbar/index','H');__wxCodeSpace__.setStyleScope('pages/market/activity/legaoComponents/picture/picture','I');__wxCodeSpace__.setStyleScope('pages/market/activity/legaoComponents/ruleV2/ruleV2','J');__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("pages/market/activity/chunk_0",["pages/market/activity/activity","pages/market/activity/legaoComponents/banner/banner","pages/market/activity/legaoComponents/imageSlider/imageSlider","pages/market/activity/legaoComponents/multibanner/multibanner","pages/market/activity/legaoComponents/navbar/index","pages/market/activity/legaoComponents/picture/picture","pages/market/activity/legaoComponents/ruleV2/ruleV2"]);__wxCodeSpace__.initializeCodeChunk("pages/market/activity/chunk_1",["pages/market/activity/result"]);var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28 || [];
__WXML_GLOBAL__.ops_set.$gwx28=z;
__WXML_GLOBAL__.ops_init.$gwx28=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx28();__wxCodeSpace__.batchAddCompiledScripts(function(R,D,Q,gdc){});;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead([])();setCssToHead([],undefined,{path:"./pages/market/activity/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/market/activity/');__wxCodeSpace__.batchAddCompiledTemplate(function(G,R,D,Q,gdc,X,Y,Z,RG={}){var P=RG.P||function(a){return typeof a==='function'?a:()=>{}};return {'pages/market/activity/activity':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H["banner"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b=(C)=>{},a=(C,T,E)=>{E("banner",{},(N,C)=>{if(C||K||U.data)O(N,"item",D.data);if(C||K||U.tplId)O(N,"tplId",D.tplId);if(C||K||U.tplName)O(N,"tplName",D.tplName);if(C||K||U.componentId)O(N,"componentId",D.componentId);if(C||K||U.componentName)O(N,"componentName",D.componentName)},b)};;return {C:a,B:A}};H["imageSlider"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b=(C)=>{},a=(C,T,E)=>{E("imageSlider",{},(N,C)=>{if(C||K||U.data)O(N,"item",D.data);if(C||K||U.tplId)O(N,"tplId",D.tplId);if(C||K||U.tplName)O(N,"tplName",D.tplName);if(C||K||U.componentId)O(N,"componentId",D.componentId);if(C||K||U.componentName)O(N,"componentName",D.componentName)},b)};;return {C:a,B:A}};H["multibanner"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b=(C)=>{},a=(C,T,E)=>{E("multibanner",{},(N,C)=>{if(C||K||U.data)O(N,"item",D.data);if(C||K||U.tplId)O(N,"tplId",D.tplId);if(C||K||U.tplName)O(N,"tplName",D.tplName);if(C||K||U.componentId)O(N,"componentId",D.componentId);if(C||K||U.componentName)O(N,"componentName",D.componentName)},b)};;return {C:a,B:A}};H["picture"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b=(C)=>{},a=(C,T,E)=>{E("picture",{},(N,C)=>{if(C||K||U.data)O(N,"item",D.data)},b)};;return {C:a,B:A}};H["ruleV2"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b=(C)=>{},a=(C,T,E)=>{E("ruleV2",{},(N,C)=>{if(C||K||U.data)O(N,"item",D.data)},b)};;return {C:a,B:A}};H["lucky"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b=(C)=>{},a=(C,T,E)=>{E("lucky",{},(N,C)=>{if(C||K||U.data)O(N,"item",D.data);if(C)R.v(N,"share","buildFn",!1,!1,!1,!1)},b)};;return {C:a,B:A}};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={"pageProps":new Array(2),"pageTitle":new Array(1)},K=U===true,b=(C)=>{},e=(C,f,g,h,i,j,T,E,B,F,S,J)=>{var k,l=(C,T,E,B,F,S,J)=>{var $A=I(k);if(k&&$A)$A(R,C,Object.assign({},X(f),{}),K||(U?(h)===true||Object.assign({},X(h),{}):Object.create(null))).C(C,T,E,B,F,S,J)};k=X(f).tpl;B(k,l)},d=(C,T,E,B,F)=>{F(D.dataList,"idx",U?U.dataList:undefined,[0,"dataList"],e)},f,h=(C,T)=>{C?T("去携程旅行小程序 发现更多优惠"):T()},g=(C,T,E)=>{if(f===1){E("view",{},(N,C)=>{if(C)L(N,"btn-home");if(C)O(N,"bindtap","jump");if(C)R.d(N,"url","/pages/home/homepage")},h)}},c=(C,T,E,B)=>{E("view",{},(N,C)=>{var $A=X(D.pageProps).backgroundcolor;if(C||K||!!(Z(U.pageProps,"backgroundcolor")||($A?Z(U.pageProps,"backgroundcolor"):undefined))||undefined)R.y(N,"background-color:"+Y($A?X(D.pageProps).backgroundcolor:"transparent")+";min-height:100vh;");A["pageProps"][0]=A["pageProps"][1]=(D,E,T)=>{var $B=X(D.pageProps).backgroundcolor;R.y(N,"background-color:"+Y($B?X(D.pageProps).backgroundcolor:"transparent")+";min-height:100vh;")}},d);f=D.isHomeBtn?1:0;B(f,g)},a=(C,T,E)=>{E("skyline_bar",{},(N,C)=>{if(C)O(N,"back",true);if(C||K||U.pageTitle)O(N,"title",D.pageTitle);A["pageTitle"][0]=(D,E,T)=>{O(N,"title",D.pageTitle);E(N)};if(C)R.v(N,"lefttap","backWebAct",!1,!1,!1,!1)},b);E("scroll-view",{},(N,C)=>{if(C)R.y(N,"flex: 1; width: 100%; overflow: hidden; padding-bottom: 0;");if(C)O(N,"scroll-y",true);if(C)O(N,"type","list");if(C||K||undefined)O(N,"show-scrollbar",false)},c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/market/activity/legaoComponents/banner/banner':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={"item":new Array(7)},K=U===true,c=(C)=>{},b=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"cimage");if(C)O(N,"lazy-load",true);if(C||K||Z(U.item,"background"))O(N,"src",X(D.item).background);A["item"][6]=(D,E,T)=>{O(N,"src",X(D.item).background);E(N)};if(C)O(N,"bindtap","_handleClick")},c)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"m-banner");var $A=X(D.item).top>0;if(C||K||!!(Z(U.item,"top")||($A?!!Z(U.item,"top")||undefined:!!Z(U.item,"top")||undefined)||Z(U.item,"paddingLR")||Z(U.item,"paddingLR")||Z(U.item,"height"))||undefined)R.y(N,"box-sizing: border-box;"+Y($A?"padding-top:"+X(D.item).top+"px;":"margin-top:"+X(D.item).top+"px;")+" padding-left:"+Y(X(D.item).paddingLR)+"px; padding-right:"+Y(X(D.item).paddingLR)+"px; width: 100%; vertical-align: middle; display: block; height: "+Y(X(D.item).height)+"px");A["item"][0]=A["item"][1]=A["item"][2]=A["item"][3]=A["item"][4]=A["item"][5]=(D,E,T)=>{var $B=X(D.item).top>0;R.y(N,"box-sizing: border-box;"+Y($B?"padding-top:"+X(D.item).top+"px;":"margin-top:"+X(D.item).top+"px;")+" padding-left:"+Y(X(D.item).paddingLR)+"px; padding-right:"+Y(X(D.item).paddingLR)+"px; width: 100%; vertical-align: middle; display: block; height: "+Y(X(D.item).height)+"px")}},b)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/market/activity/legaoComponents/imageSlider/imageSlider':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,d=(C,e,f,g,h,i,T,E)=>{var k=(C)=>{},j=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"slide-image");if(C)R.y(N,"width:100%;height:100%;");if(C||K||Z(g,"image"))O(N,"src",X(e).image);if(C)O(N,"mode","scaleToFill")},k)};E("swiper-item",{},(N,C)=>{if(C)O(N,"bindtap","_handleClick");if(C||K||g)R.d(N,"item",e)},j)},c=(C,T,E,B,F)=>{F(X(D.item).sliderData,"idx",U?Z(U.item,"sliderData"):undefined,[0,"item","sliderData"],d)},b=(C,T,E)=>{E("swiper",{},(N,C)=>{if(C||K||!!Z(U.item,"itemHeight")||undefined)R.y(N,"height:"+Y(X(D.item).itemHeight||150)+"px;");if(C)O(N,"indicator-dots","true");if(C)O(N,"indicator-color","hsla(0,0%,100%,.6)");if(C)O(N,"indicator-active-color","#099fde");if(C||K||Z(U.item,"autoPlay"))O(N,"autoplay",X(D.item).autoPlay);if(C||K||!!Z(U.item,"delaySec")||undefined)O(N,"interval",X(D.item).delaySec*1000);if(C)O(N,"duration","500");if(C||K||Z(U.item,"needLoop"))O(N,"circular",X(D.item).needLoop)},c)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"m-imageSlider");var $A=X(D.item).bgImage;if(C||K||!!(Z(U.item,"sliderPadding")||Z(U.item,"bgColor")||Z(U.item,"bgImage")||($A?!!Z(U.item,"bgImage")||undefined:undefined))||undefined)R.y(N,"padding:"+Y(X(D.item).sliderPadding)+"; background-color:"+Y(X(D.item).bgColor)+"; background-size:100% 100%; background-image:"+Y($A?"url("+X(D.item).bgImage+")":"")+";")},b)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/market/activity/legaoComponents/multibanner/multibanner':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,d,f=(C,g,h,i,j,k,T,E)=>{var m=(C,n,o,p,q,r,T,E)=>{var t=(C)=>{},s=(C,T,E)=>{E("image",{},(N,C)=>{if(C||K||!!Z(U.item,"borderRadius")||undefined)R.y(N,"border-radius:"+Y(X(D.item).borderRadius)+";height:100%;");if(C||K||Z(p,"fig"))O(N,"src",X(n).fig);if(C)O(N,"mode","heightFix");if(C)O(N,"bindtap","handleJump");if(C||K||Z(p,"mpUrl"))R.d(N,"mpurl",X(n).mpUrl)},t)};E("view",{},(N,C)=>{if(C)L(N,"item");var $A=o===X(g).length-1;if(C||K||!!(q||Z(i,"length")||($A?undefined:Z(U.item,"spacing")))||undefined)R.y(N,"display:inline-block;margin-right:"+Y($A?0:X(D.item).spacing)+";height:100%;")},s)},l=(C,T,E,B,F)=>{F(g,"idx2",U?i:undefined,[...k],m)};E("scroll-view",{},(N,C)=>{if(C)L(N,"row");var $A=h>=P(D.Number)(X(D.item).rows);var $B=h===0;if(C||K||!!(Z(U.item,"spacing")||j||U.Number||Z(U.item,"rows")||($A?undefined:undefined)||j||($B?undefined:undefined)||Z(U.item,"rowHeight"))||undefined)R.y(N,"white-space:nowrap;margin-top:"+Y(X(D.item).spacing)+";"+Y($A?"display:none;":"")+Y($B?"margin-top:0;":"")+"height:"+Y(X(D.item).rowHeight)+";");if(C)O(N,"type","list");if(C)O(N,"scroll-x",true);if(C||K||undefined)O(N,"show-scrollbar",false)},l)},g=(C,h,i,j,k,l,T,E)=>{var n=(C,o,p,q,r,s,T,E)=>{var u=(C)=>{},t=(C,T,E)=>{E("image",{},(N,C)=>{if(C)R.y(N,"width:100%");if(C||K||Z(q,"fig"))O(N,"src",X(o).fig);if(C)O(N,"mode","widthFix");if(C)O(N,"bindtap","_handleClick");if(C||K||q)R.d(N,"item",o)},u)};E("view",{},(N,C)=>{if(C)L(N,"item");var $A=p===X(h).length-1;if(C||K||!!(r||Z(j,"length")||($A?undefined:Z(U.item,"spacing")))||undefined)R.y(N,"margin-right:"+Y($A?0:X(D.item).spacing)+";")},t)},m=(C,T,E,B,F)=>{F(h,"idx2",U?j:undefined,[...l],n)};E("view",{},(N,C)=>{if(C)L(N,"row");var $A=X(D.item).showMore;var $B=!X(D.item).showMore&&i>=X(D.item).rows;var $C=i===0;if(C||K||!!(Z(U.item,"spacing")||Z(U.item,"showMore")||($A?undefined:undefined)||Z(U.item,"showMore")||k||Z(U.item,"rows")||($B?undefined:undefined)||k||($C?undefined:undefined))||undefined)R.y(N,"margin-top:"+Y(X(D.item).spacing)+";"+Y($A?"display:flex;":"")+Y($B?"display:none;":"")+Y($C?"margin-top:0;":""))},m)},e=(C,T,E,B,F)=>{if(d===1){F(X(D.item).list,"idx1",U?Z(U.item,"list"):undefined,[0,"item","list"],f)}else{F(X(D.item).list,"idx1",U?Z(U.item,"list"):undefined,[0,"item","list"],g)}},c=(C,T,E,B)=>{d=X(D.item).isScrollx?1:0;B(d,e)},i=(C)=>{},h=(C,T,E)=>{C?T("\n    展开更多\n    "):T();E("i",{},(N,C)=>{if(C)L(N,"icon-arrow")},i)},b=(C,T,E)=>{E("view",{},(N,C)=>{var $A=X(D.item).showMore;if(C||K||!!(Z(U.item,"showMore")||($A?undefined:undefined))||undefined)L(N,"list "+Y($A?"active":""))},c);E("view",{},(N,C)=>{var $A=X(D.item).showMore;if(C||K||!!(Z(U.item,"showMore")||($A?undefined:undefined))||undefined)L(N,"btn-expend "+Y($A?"active":""));var $B=X(D.item).isExt;if(C||K||!!(Z(U.item,"isExt")||($B?undefined:undefined))||undefined)R.y(N,"display:"+Y($B?"block":"none")+";");if(C)O(N,"bindtap","_handleExpand")},h)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"m-multibanner");var $A=X(D.item).isSideSpace;if(C||K||!!(Z(U.item,"isSideSpace")||($A?undefined:undefined)||Z(U.item,"top"))||undefined)R.y(N,Y($A?"margin: 0 10px;":"")+"padding-top:"+Y(X(D.item).top)+";")},b)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/market/activity/legaoComponents/navbar/index':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={"leftWidth":new Array(1),"navBarHeight":new Array(1),"displayStyle":new Array(1),"innerPaddingRight":new Array(1),"extClass":new Array(1),"statusBarHeight":new Array(1),"color":new Array(1),"background":new Array(1)},K=U===true,e,i=(C)=>{},h=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__button weui-navigation-bar__btn_goback")},i)},g=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__btn_goback_wrapper");if(C)O(N,"bindtap","back");if(C)O(N,"hover-class","weui-active");if(C)O(N,"aria-role","button");if(C)O(N,"aria-label","返回")},h)},f=(C,T,E,B,F,S)=>{if(e===1){E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__buttons")},g)}else{S("left")}},d=(C,T,E,B)=>{e=D.back?1:0;B(e,f)},k,n=(C)=>{},m=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"weui-loading");if(C||K||!!(Z(U.size,"width")||Z(U.size,"height"))||undefined)R.y(N,"width:"+Y(X(D.size).width)+"rpx;height:"+Y(X(D.size).height)+"rpx;");if(C)O(N,"aria-role","img");if(C)O(N,"aria-label","加载中")},n)},l=(C,T,E)=>{if(k===1){E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__loading");if(C)O(N,"aria-role","alert")},m)}},o,q=(C,T)=>{C||K||U.title?T(Y(D.title)):T()},p=(C,T,E,B,F,S)=>{if(o===1){E("text",{},(N,C)=>{},q)}else{S("center")}},j=(C,T,E,B)=>{k=D.loading?1:0;B(k,l);o=D.title?1:0;B(o,p)},r=(C,T,E,B,F,S)=>{S("right")},c=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__left");if(C||K||U.leftWidth)R.y(N,D.leftWidth);A["leftWidth"][0]=(D,E,T)=>{R.y(N,D.leftWidth)}},d);E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__center")},j);E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__right")},r)},b=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__inner");if(C||K||!!(U.statusBarHeight||U.navBarHeight||U.color||U.background||U.displayStyle||U.innerPaddingRight)||undefined)R.y(N,"padding-top: "+Y(D.statusBarHeight)+"px; height: "+Y(D.navBarHeight)+"px; color: "+Y(D.color)+"; background: "+Y(D.background)+"; "+Y(D.displayStyle)+"; "+Y(D.innerPaddingRight)+";");A["statusBarHeight"][0]=A["navBarHeight"][0]=A["color"][0]=A["background"][0]=A["displayStyle"][0]=A["innerPaddingRight"][0]=(D,E,T)=>{R.y(N,"padding-top: "+Y(D.statusBarHeight)+"px; height: "+Y(D.navBarHeight)+"px; color: "+Y(D.color)+"; background: "+Y(D.background)+"; "+Y(D.displayStyle)+"; "+Y(D.innerPaddingRight)+";")}},c)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C||K||!!U.extClass||undefined)L(N,"weui-navigation-bar "+Y(D.extClass));A["extClass"][0]=(D,E,T)=>{L(N,"weui-navigation-bar "+Y(D.extClass))}},b)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/market/activity/legaoComponents/picture/picture':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={"item":new Array(2)},K=U===true,c=(C)=>{},b=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"picture-image");if(C||K||Z(U.item,"background"))O(N,"src",X(D.item).background);A["item"][1]=(D,E,T)=>{O(N,"src",X(D.item).background);E(N)};if(C)O(N,"mode","widthFix")},c)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C||K||!!Z(U.item,"top")||undefined)R.y(N,"margin-top: "+Y(X(D.item).top));A["item"][0]=(D,E,T)=>{R.y(N,"margin-top: "+Y(X(D.item).top))}},b)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/market/activity/legaoComponents/ruleV2/ruleV2':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,d=(C)=>{},c=(C,T,E)=>{C?T("活动规则"):T();E("view",{},(N,C)=>{var $A=X(D.item).isOpen;if(C||K||!!(Z(U.item,"isOpen")||($A?undefined:undefined))||undefined)L(N,"carrot "+Y($A?"":"active"));if(C||K||!!Z(U.item,"titleColor")||undefined)R.y(N,"border-top-color: "+Y(X(D.item).titleColor))},d)},e,h=(C,i,j,k,l,m,T,E)=>{var n=(C,T)=>{C||K||!!k||undefined?T(Y("\n\t  \t"+Y(i)+"\n\t  \t")):T()};E("view",{},(N,C)=>{if(C)L(N,"li")},n)},g=(C,T,E,B,F)=>{F(X(D.item).rules,"{{idx}}",U?Z(U.item,"rules"):undefined,[0,"item","rules"],h)},f=(C,T,E)=>{if(e===1){E("view",{},(N,C)=>{if(C||K||!!Z(U.item,"rulesColor")||undefined)R.y(N,"color: "+Y(X(D.item).rulesColor))},g)}},b=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"tt");if(C||K||!!Z(U.item,"titleColor")||undefined)R.y(N,"color: "+Y(X(D.item).titleColor));if(C)O(N,"bindtap","toggleRule")},c);e=X(D.item).isOpen?1:0;B(e,f)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"m-rule");if(C||K||!!(Z(U.item,"top")||Z(U.item,"bgContent"))||undefined)R.y(N,"margin-top: "+Y(X(D.item).top)+";background:"+Y(X(D.item).bgContent)+" ")},b)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),}});
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/market/activity/activity.wxss'] = setCssToHead(["body{display:flex;flex-direction:column;height:100vh}\n.",[1],"container{background-repeat:repeat;font-size:",[0,28],";padding:",[0,30]," 0}\n.",[1],"btn-home{border:",[0,1]," solid #e3e3e3;border-radius:",[0,50],";bottom:10%;color:rgba(0,0,0,.3);font-size:16px;left:10%;line-height:",[0,84],";position:absolute;text-align:center;width:80%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/market/activity/activity.wxss:1:1)",{path:"./pages/market/activity/activity.wxss"});__wxAppCode__['pages/market/activity/legaoComponents/banner/banner.wxss'] = setCssToHead([".",[1],"m-banner{display:block;width:100%}\n.",[1],"m-banner .",[1],"cimage,.",[1],"m-banner wx-image{height:100%;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/market/activity/legaoComponents/banner/banner.wxss:1:64)",{path:"./pages/market/activity/legaoComponents/banner/banner.wxss"});__wxAppCode__['pages/market/activity/legaoComponents/imageSlider/imageSlider.wxss'] = setCssToHead([".",[1],"slide-image wx-image{height:100%;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/market/activity/legaoComponents/imageSlider/imageSlider.wxss:1:14)",{path:"./pages/market/activity/legaoComponents/imageSlider/imageSlider.wxss"});__wxAppCode__['pages/market/activity/legaoComponents/multibanner/multibanner.wxss'] = setCssToHead([".",[1],"m-multibanner{min-height:50px}\n.",[1],"m-multibanner .",[1],"list .",[1],"row{display:flex;width:100%}\n.",[1],"m-multibanner .",[1],"list{display:flex;flex-wrap:wrap;overflow:hidden;position:relative}\n.",[1],"m-multibanner .",[1],"list .",[1],"item{flex:1;overflow:hidden}\n.",[1],"m-multibanner .",[1],"list .",[1],"item wx-image{display:block;height:100%;width:100%}\n.",[1],"m-multibanner .",[1],"btn-expend{background:#fff;border-top:1px solid #e8e8e8;color:#666;padding:15px 0;text-align:center}\n.",[1],"m-multibanner .",[1],"btn-expend.",[1],"active .",[1],"icon-arrow{transform:translate(-25%,-25%) rotate(-135deg)}\n.",[1],"m-multibanner .",[1],"icon-arrow{border-bottom:1px solid #666;border-right:1px solid #666;display:inline-block;height:9px;margin:0 10px;transform:translate(-25%,-25%) rotate(45deg);transform-origin:75% 75%;width:9px}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/market/activity/legaoComponents/multibanner/multibanner.wxss:1:242)",{path:"./pages/market/activity/legaoComponents/multibanner/multibanner.wxss"});__wxAppCode__['pages/market/activity/legaoComponents/navbar/index.wxss'] = setCssToHead([".",[1],"weui-navigation-bar{color:rgba(0,0,0,.9);overflow:hidden;width:100vw}\n.",[1],"weui-navigation-bar__placeholder{background:#f7f7f7;position:relative}\n.",[1],"weui-navigation-bar__inner,.",[1],"weui-navigation-bar__inner .",[1],"weui-navigation-bar__left{align-items:center;display:flex;flex-direction:row}\n.",[1],"weui-navigation-bar__inner{box-sizing:border-box;padding-right:95px;position:relative;width:100vw}\n.",[1],"weui-navigation-bar__inner .",[1],"weui-navigation-bar__left{box-sizing:border-box;padding-left:16px;position:relative;width:95px}\n.",[1],"weui-navigation-bar__btn_goback_wrapper{margin:-11px -18px -11px -16px;padding:11px 18px 11px 16px}\n.",[1],"weui-navigation-bar__inner .",[1],"weui-navigation-bar__left .",[1],"weui-navigation-bar__btn_goback{background:url(\x22data:image/svg+xml;charset\x3dutf8,%3Csvg xmlns\x3d\x27http://www.w3.org/2000/svg\x27 width\x3d\x2712\x27 height\x3d\x2724\x27 viewBox\x3d\x270 0 12 24\x27%3E %3Cpath fill-opacity\x3d\x27.9\x27 fill-rule\x3d\x27evenodd\x27 d\x3d\x27M10 19.438L8.955 20.5l-7.666-7.79a1.02 1.02 0 0 1 0-1.42L8.955 3.5 10 4.563 2.682 12 10 19.438z\x27/%3E%3C/svg%3E\x22) no-repeat 50% 50%;background-size:cover;font-size:12px;height:24px;width:12px}\n.",[1],"weui-navigation-bar__inner .",[1],"weui-navigation-bar__center{align-items:center;display:flex;flex:1;flex-direction:column;font-size:17px;font-weight:700;justify-content:center;position:relative;text-align:center}\n@media(prefers-color-scheme:dark){.",[1],"weui-navigation-bar{color:hsla(0,0%,100%,.8)}\n.",[1],"weui-navigation-bar__inner{background-color:#1f1f1f}\n}",],undefined,{path:"./pages/market/activity/legaoComponents/navbar/index.wxss"});__wxAppCode__['pages/market/activity/legaoComponents/picture/picture.wxss'] = setCssToHead([".",[1],"picture-image{display:block;width:100%}\n.",[1],"picture-image wx-image{display:inline-flex;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/market/activity/legaoComponents/picture/picture.wxss:1:56)",{path:"./pages/market/activity/legaoComponents/picture/picture.wxss"});__wxAppCode__['pages/market/activity/legaoComponents/ruleV2/ruleV2.wxss'] = setCssToHead([".",[1],"m-rule{color:#333;font-size:",[0,28],";line-height:1.5;padding:",[0,20]," ",[0,40],"}\n.",[1],"m-rule .",[1],"tt{font-size:",[0,30],";font-weight:700;position:relative;text-align:center}\n.",[1],"m-rule .",[1],"carrot{border:",[0,10]," solid transparent;border-top-color:#333;display:inline-block;left:",[0,6],";position:relative;top:",[0,4],"}\n.",[1],"m-rule .",[1],"carrot.",[1],"active{transform:translateY(-50%) rotate(180deg)}\n.",[1],"m-rule .",[1],"li::before{content:\x22•\x22;display:inline-block;font-weight:700;left:",[0,-6],";position:absolute;top:",[0,4],"}\n.",[1],"m-rule .",[1],"li{padding:",[0,4]," 0 ",[0,4]," ",[0,16],";position:relative}\n",],undefined,{path:"./pages/market/activity/legaoComponents/ruleV2/ruleV2.wxss"});
}$gwx28_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_0 || [];
function gz$gwx28_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jump'])
Z([3,'hd-bg'])
Z([[6],[[7],[3,'banner']],[3,'url']])
Z([3,'widthFix'])
Z([[6],[[7],[3,'banner']],[3,'img']])
Z([3,'title'])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'dataList']])
Z([[7],[3,'idx']])
Z([3,'list'])
Z(z[7])
Z([3,'detail'])
Z([3,'fig'])
Z([[6],[[7],[3,'item']],[3,'imgurl']])
Z([3,'desc'])
Z([3,'tt'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([a,[[6],[[7],[3,'item']],[3,'date']]])
Z([[6],[[7],[3,'item']],[3,'isBtn']])
Z(z[0])
Z([3,'btn btn-addr'])
Z([[6],[[7],[3,'item']],[3,'link']])
Z([a,[[6],[[7],[3,'item']],[3,'btn']]])
Z([[6],[[7],[3,'item']],[3,'isMore']])
Z([3,'togglePromotion'])
Z([a,[3,'icon-arrow '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isChildShow']],[1,'down'],[1,'']]])
Z(z[9])
Z([[6],[[7],[3,'item']],[3,'proCode']])
Z(z[22])
Z([a,[3,'child-wrap '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isChildShow']],[1,''],[1,'hidden']]])
Z([3,'cidx'])
Z([3,'child'])
Z([[6],[[7],[3,'item']],[3,'children']])
Z([[7],[3,'cidx']])
Z([3,'item child-cnt'])
Z(z[12])
Z(z[13])
Z([[6],[[7],[3,'child']],[3,'fig']])
Z(z[15])
Z(z[16])
Z([a,[[6],[[7],[3,'child']],[3,'name']]])
Z([[6],[[7],[3,'child']],[3,'isThirdCoupon']])
Z([3,'toggleModal'])
Z([3,'btn'])
Z([[6],[[7],[3,'child']],[3,'code']])
Z([[6],[[7],[3,'child']],[3,'proCode']])
Z([3,'去查看'])
Z(z[0])
Z(z[44])
Z([[6],[[7],[3,'child']],[3,'link']])
Z([a,[[6],[[7],[3,'child']],[3,'btn']]])
Z([[2,'!'],[[7],[3,'isHomeBtn']]])
Z([3,'ft'])
Z([3,'没有更多了'])
Z([[7],[3,'isModalShow']])
Z([3,'modal'])
Z(z[43])
Z([3,'mask'])
Z([3,'bd'])
Z(z[16])
Z([3,'tc'])
Z(z[15])
Z([3,'如需用券，请向商家展示二维码'])
Z([3,'qrcode'])
Z([[6],[[7],[3,'couponCode']],[3,'qrcode']])
Z(z[61])
Z(z[15])
Z([3,'如需用券，请向商家展示条形码'])
Z([3,'barcode'])
Z(z[3])
Z([[6],[[7],[3,'couponCode']],[3,'barcode']])
Z(z[61])
Z([a,[[6],[[7],[3,'couponCode']],[3,'code']]])
Z([[7],[3,'isHomeBtn']])
Z(z[0])
Z([3,'btn-home'])
Z([3,'/pages/home/homepage'])
Z([3,'margin-top: 80rpx'])
Z([3,'去携程旅行小程序 发现更多优惠'])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_0=true;
var x=['./pages/market/activity/result.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_0_1()
var fE=_mz(z,'image',['bindtap',0,'class',1,'data-url',1,'mode',2,'src',3],[],e,s,gg)
_(r,fE)
var cF=_n('view')
_rz(z,cF,'class',5,e,s,gg)
_(r,cF)
var hG=_n('view')
var oH=_v()
_(hG,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_n('view')
_rz(z,eN,'class',10,lK,oJ,gg)
var bO=_n('view')
_rz(z,bO,'class',11,lK,oJ,gg)
var oR=_n('view')
_rz(z,oR,'class',12,lK,oJ,gg)
var fS=_mz(z,'image',['class',13,'src',1],[],lK,oJ,gg)
_(oR,fS)
var cT=_n('view')
_rz(z,cT,'class',15,lK,oJ,gg)
var hU=_n('text')
_rz(z,hU,'class',16,lK,oJ,gg)
var oV=_oz(z,17,lK,oJ,gg)
_(hU,oV)
_(cT,hU)
var cW=_n('text')
var oX=_oz(z,18,lK,oJ,gg)
_(cW,oX)
_(cT,cW)
_(oR,cT)
_(bO,oR)
var oP=_v()
_(bO,oP)
if(_oz(z,19,lK,oJ,gg)){oP.wxVkey=1
var lY=_mz(z,'view',['bindtap',20,'class',1,'data-url',2],[],lK,oJ,gg)
var aZ=_oz(z,23,lK,oJ,gg)
_(lY,aZ)
_(oP,lY)
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,24,lK,oJ,gg)){xQ.wxVkey=1
var t1=_mz(z,'view',['bindtap',25,'class',1,'data-idx',2,'data-procode',3,'data-url',4],[],lK,oJ,gg)
_(xQ,t1)
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(eN,bO)
var e2=_n('view')
_rz(z,e2,'class',30,lK,oJ,gg)
var b3=_v()
_(e2,b3)
var o4=function(o6,x5,f7,gg){
var h9=_n('view')
_rz(z,h9,'class',35,o6,x5,gg)
var cAB=_n('view')
_rz(z,cAB,'class',36,o6,x5,gg)
var oBB=_mz(z,'image',['class',37,'src',1],[],o6,x5,gg)
_(cAB,oBB)
var lCB=_n('view')
_rz(z,lCB,'class',39,o6,x5,gg)
var aDB=_n('text')
_rz(z,aDB,'class',40,o6,x5,gg)
var tEB=_oz(z,41,o6,x5,gg)
_(aDB,tEB)
_(lCB,aDB)
_(cAB,lCB)
_(h9,cAB)
var o0=_v()
_(h9,o0)
if(_oz(z,42,o6,x5,gg)){o0.wxVkey=1
var eFB=_mz(z,'view',['bindtap',43,'class',1,'data-code',2,'data-procode',3],[],o6,x5,gg)
var bGB=_oz(z,47,o6,x5,gg)
_(eFB,bGB)
_(o0,eFB)
}
else{o0.wxVkey=2
var oHB=_mz(z,'view',['bindtap',48,'class',1,'data-url',2],[],o6,x5,gg)
var xIB=_oz(z,51,o6,x5,gg)
_(oHB,xIB)
_(o0,oHB)
}
o0.wxXCkey=1
_(f7,h9)
return f7
}
b3.wxXCkey=2
_2z(z,33,o4,lK,oJ,gg,b3,'child','cidx','{{cidx}}')
_(eN,e2)
_(aL,eN)
return aL
}
oH.wxXCkey=2
_2z(z,8,cI,e,s,gg,oH,'item','idx','{{idx}}')
_(r,hG)
var oB=_v()
_(r,oB)
if(_oz(z,52,e,s,gg)){oB.wxVkey=1
var oJB=_n('view')
_rz(z,oJB,'class',53,e,s,gg)
var fKB=_oz(z,54,e,s,gg)
_(oJB,fKB)
_(oB,oJB)
}
var xC=_v()
_(r,xC)
if(_oz(z,55,e,s,gg)){xC.wxVkey=1
var cLB=_n('view')
_rz(z,cLB,'class',56,e,s,gg)
var hMB=_mz(z,'view',['bindtap',57,'class',1],[],e,s,gg)
_(cLB,hMB)
var oNB=_n('view')
_rz(z,oNB,'class',59,e,s,gg)
var cOB=_n('view')
_rz(z,cOB,'class',60,e,s,gg)
_(oNB,cOB)
var oPB=_n('view')
_rz(z,oPB,'class',61,e,s,gg)
var lQB=_n('view')
_rz(z,lQB,'class',62,e,s,gg)
var aRB=_oz(z,63,e,s,gg)
_(lQB,aRB)
_(oPB,lQB)
var tSB=_mz(z,'image',['class',64,'src',1],[],e,s,gg)
_(oPB,tSB)
_(oNB,oPB)
var eTB=_n('view')
_rz(z,eTB,'class',66,e,s,gg)
var bUB=_n('view')
_rz(z,bUB,'class',67,e,s,gg)
var oVB=_oz(z,68,e,s,gg)
_(bUB,oVB)
_(eTB,bUB)
var xWB=_mz(z,'image',['class',69,'mode',1,'src',2],[],e,s,gg)
_(eTB,xWB)
_(oNB,eTB)
var oXB=_n('view')
_rz(z,oXB,'class',72,e,s,gg)
var fYB=_oz(z,73,e,s,gg)
_(oXB,fYB)
_(oNB,oXB)
_(cLB,oNB)
_(xC,cLB)
}
var oD=_v()
_(r,oD)
if(_oz(z,74,e,s,gg)){oD.wxVkey=1
var cZB=_mz(z,'view',['bindtap',75,'class',1,'data-url',2,'style',3],[],e,s,gg)
var h1B=_oz(z,79,e,s,gg)
_(cZB,h1B)
_(oD,cZB)
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_0";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/activity/result.wxml'] = [$gwx28_XC_0, './pages/market/activity/result.wxml'];else __wxAppCode__['pages/market/activity/result.wxml'] = $gwx28_XC_0( './pages/market/activity/result.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/market/activity/result.wxss'] = setCssToHead([".",[1],"hd-bg{width:100%}\n.",[1],"hd-bg wx-image{display:inline-flex;width:100%}\n.",[1],"list{background:#fff}\n.",[1],"item{border-bottom:",[0,1]," solid #ccc;font-size:",[0,28],";position:relative}\n.",[1],"item .",[1],"detail{display:flex;padding:",[0,10]," ",[0,140]," ",[0,10]," ",[0,10],"}\n.",[1],"item .",[1],"detail .",[1],"fig{align-self:center;flex-shrink:0;height:",[0,170],";width:",[0,170],"}\n.",[1],"item .",[1],"detail .",[1],"desc{display:flex;flex-direction:column;justify-content:space-around;margin-left:",[0,10],"}\n.",[1],"item .",[1],"btn{border:",[0,2]," solid #7fa7c3;border-radius:",[0,10],";color:#7fa7c3;font-size:",[0,24],";padding:",[0,4]," ",[0,16],";position:absolute;right:",[0,30],";top:50%;transform:translateY(-50%)}\n.",[1],"item .",[1],"btn.",[1],"btn-addr{position:absolute;right:",[0,20],";top:50%}\n.",[1],"icon-arrow{display:inline-block;height:",[0,60],";padding:",[0,20],";position:absolute;right:",[0,0],";top:25%;transform:rotate(0);transition:all .15s linear;width:",[0,60],"}\n.",[1],"icon-arrow.",[1],"down{transform:rotate(180deg);transition:all .15s linear}\n.",[1],"icon-arrow::before{border-right:1px solid #666;border-top:1px solid #666;content:\x22\x22;display:block;height:8px;left:50%;position:absolute;top:50%;transform:translate(-50%,-50%) rotate(-45deg);width:8px}\n.",[1],"child-cnt{background:#eee}\n.",[1],"child-cnt:first-child{box-shadow:inset 0 3px 6px 0 #ddd}\n.",[1],"child-cnt:last-child{box-shadow:inset 0 -3px 6px 0 #ddd}\n.",[1],"child-cnt:only-child{box-shadow:inset 0 0 6px 3px #ddd}\n.",[1],"ft{line-height:3}\n.",[1],"btn-home,.",[1],"ft{text-align:center}\n.",[1],"btn-home{border:",[0,1]," solid #e3e3e3;border-radius:",[0,50],";color:rgba(0,0,0,.3);font-size:16px;line-height:",[0,84],";margin:",[0,20]," auto ",[0,40],";width:80%}\n.",[1],"modal,.",[1],"modal .",[1],"mask{height:100%;left:0;position:fixed;top:0;width:100%}\n.",[1],"modal .",[1],"mask{background:rgba(0,0,0,.6);z-index:99}\n.",[1],"modal .",[1],"bd{background:#fff;border-radius:",[0,10],";left:50%;min-height:",[0,50],";padding:",[0,20],";position:absolute;top:50%;transform:translate(-50%,-50%);width:80%;z-index:100}\n.",[1],"modal .",[1],"qrcode{height:",[0,300],";width:",[0,300],"}\n.",[1],"modal .",[1],"barcode{height:",[0,90],";width:90%}\n.",[1],"modal .",[1],"desc{margin:",[0,20]," auto}\n.",[1],"tc{text-align:center}\n.",[1],"hidden{display:none}\n@keyframes bounceIn{0%{transform:scale(0)}\n80%{transform:scale(1.2)}\n100%{transform:scale(1)}\n}",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/market/activity/result.wxss:1:26)",{path:"./pages/market/activity/result.wxss"});
}