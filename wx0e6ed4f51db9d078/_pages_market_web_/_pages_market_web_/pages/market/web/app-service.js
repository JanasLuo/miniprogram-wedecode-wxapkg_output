var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/market/web/cwebview',{"usingComponents":{"collectionMiniapp":"/pages/market/components/collection/collection","taskCountDown":"/pages/market/directory/components/taskCountDown/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"collectionMiniapp":"cover-view","taskCountDown":"cover-view"}});__wxCodeSpace__.addComponentStaticConfig('pages/market/web/index',{"usingComponents":{"collectionMiniapp":"/pages/market/components/collection/collection","taskCountDown":"/pages/market/directory/components/taskCountDown/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"collectionMiniapp":"cover-view","taskCountDown":"cover-view"}});__wxCodeSpace__.addComponentStaticConfig('pages/market/web/midpage',{"usingComponents":{"collectionMiniapp":"/pages/market/components/collection/collection","taskCountDown":"/pages/market/directory/components/taskCountDown/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"collectionMiniapp":"cover-view","taskCountDown":"cover-view"}});__wxCodeSpace__.addComponentStaticConfig('pages/market/web/mwebview',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/market/web/webview',{"usingComponents":{"collectionMiniapp":"/pages/market/components/collection/collection","taskCountDown":"/pages/market/directory/components/taskCountDown/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"collectionMiniapp":"cover-view","taskCountDown":"cover-view"}});__wxCodeSpace__.addTemplateDependencies("pages/market/web/cwebview",["pages/market/web/webviewTemplate"]);__wxCodeSpace__.addTemplateDependencies("pages/market/web/mwebview",["pages/market/web/webviewTemplate"]);__wxCodeSpace__.addTemplateDependencies("pages/market/web/webview",["pages/market/web/webviewTemplate"]);__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("__COMMON__",["pages/market/web/webviewTemplate"]);__wxCodeSpace__.initializeCodeChunk("pages/market/web/chunk_0",["pages/market/web/cwebview"]);__wxCodeSpace__.initializeCodeChunk("pages/market/web/chunk_1",["pages/market/web/index"]);__wxCodeSpace__.initializeCodeChunk("pages/market/web/chunk_2",["pages/market/web/midpage"]);__wxCodeSpace__.initializeCodeChunk("pages/market/web/chunk_3",["pages/market/web/mwebview"]);__wxCodeSpace__.initializeCodeChunk("pages/market/web/chunk_4",["pages/market/web/webview"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27 || [];
function gz$gwx27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_1)return __WXML_GLOBAL__.ops_cached.$gwx27_1
__WXML_GLOBAL__.ops_cached.$gwx27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'webviewTemplate'])
Z([[7],[3,'maskType']])
Z([3,'handleCloseShare'])
Z([3,'popup-mask'])
Z([[2,'>'],[[7],[3,'maskType']],[1,0]])
Z([[2,'=='],[[7],[3,'maskType']],[1,1]])
Z([3,'doNothing'])
Z([3,'share-bg'])
Z([[2,'=='],[[7],[3,'pageBottomShareType']],[1,'A']])
Z([[2,'=='],[[7],[3,'pageBottomShareType']],[1,'B']])
Z([[2,'=='],[[7],[3,'pageBottomShareType']],[1,'C']])
Z([[2,'=='],[[7],[3,'maskType']],[1,2]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'pageScene']],[1,1069]],[[7],[3,'url']]],[[2,'!='],[[6],[[7],[3,'pageOptions']],[3,'isbackapp']],[1,0]]])
Z([1,true])
Z(z[13])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'webviewSharePopup']],[[6],[[7],[3,'webviewSharePopup']],[3,'show']]],[[2,'==='],[[6],[[7],[3,'webviewSharePopup']],[3,'type']],[1,'2']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'webviewSharePopup']],[[6],[[7],[3,'webviewSharePopup']],[3,'show']]],[[2,'==='],[[6],[[7],[3,'webviewSharePopup']],[3,'type']],[1,'1']]])
Z([[2,'?:'],[[7],[3,'webviewSharePopupPicMask']],[1,true],[1,false]])
})(__WXML_GLOBAL__.ops_cached.$gwx27_1);return __WXML_GLOBAL__.ops_cached.$gwx27_1
}
__WXML_GLOBAL__.ops_set.$gwx27=z;
__WXML_GLOBAL__.ops_init.$gwx27=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/market/web/webviewTemplate.wxml'];d_[x[0]]={}
d_[x[0]]["webviewTemplate"]=function(e,s,r,gg){
var z=gz$gwx27_1()
var b=x[0]+':webviewTemplate'
r.wxVkey=b
gg.f=$gdc(f_["./pages/market/web/webviewTemplate.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var cF=_mz(z,'cover-view',['catchtap',2,'class',1,'show',2],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,5,e,s,gg)){hG.wxVkey=1
var cI=_mz(z,'cover-view',['catchtap',6,'class',1],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,8,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,9,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,10,e,s,gg)){aL.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(hG,cI)
}
var oH=_v()
_(cF,oH)
if(_oz(z,11,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(oB,cF)
}
var xC=_v()
_(r,xC)
if(_oz(z,12,e,s,gg)){xC.wxVkey=1
}
var tM=_n('collectionMiniapp')
_rz(z,tM,'isWebview',13,e,s,gg)
_(r,tM)
var eN=_n('taskCountDown')
_rz(z,eN,'isInWebView',14,e,s,gg)
_(r,eN)
var oD=_v()
_(r,oD)
if(_oz(z,15,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(r,fE)
if(_oz(z,16,e,s,gg)){fE.wxVkey=1
var bO=_v()
_(fE,bO)
if(_oz(z,17,e,s,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx27_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/web/webviewTemplate.wxml'] = [$gwx27, './pages/market/web/webviewTemplate.wxml'];else __wxAppCode__['pages/market/web/webviewTemplate.wxml'] = $gwx27( './pages/market/web/webviewTemplate.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/market/web/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0,exports.isInQQ=r,exports.jumpMpComment=c,exports.requestQrcode=o,exports.thirdTrace=t,require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../cwx/cwx.js"),a={fat:"https://gateway.m.fws.qa.nt.ctripcorp.com/restapi/soa2",uat:"https://gateway.m.uat.qa.nt.ctripcorp.com/restapi/soa2",prd:"https://m.ctrip.com/restapi/soa2"};function o(o,t,n){wx.j("ln4"),wx.showLoading({title:"正在生成海报",mask:!0});var r={};r={appId:e.cwx.appId||"",buType:"mkt",page:"pages/market/midpage/midpage",aid:o.allianceid||"",sid:o.sid||"",pathName:"relayPage",centerUrl:"centerUrl",fromId:"".concat(o.pageId)||"10650061670",needData:!1,autoColor:!1,lineColor:{r:"0",g:"0",b:"0"}},console.log("分享路径是",o.sharePath||""),r.path=o.sharePath||"";try{e.cwx.request({url:"/restapi/soa2/13242/getWxqrCode",data:r,success:function(n){if(wx.j("GI1"),n&&n.data&&0===n.data.errcode){if(o.activityId){wx.hideLoading();var r=function(o,t){wx.j("tXg");var n="".concat(a[e.__global.env],"/22559/relayPagePoster?sharePath=").concat(t||"","&activityId=").concat(o.activityId||"","&avatarUrl=").concat(o.userAvatar||"","&nickName=").concat(o.userName||"","&posterBgImg=").concat(encodeURIComponent(o.posterBgImg||""));try{o.queryQrCodeSize&&(n="".concat(n,"&queryQrCodeSize=").concat(o.queryQrCodeSize||"")),o.queryQrCodeCoordinate&&(n="".concat(n,"&queryQrCodeCoordinate=").concat(o.queryQrCodeCoordinate||"")),o.queryHeadSize&&(n="".concat(n,"&queryHeadSize=").concat(o.queryHeadSize||"")),o.queryHeadCoordinate&&(n="".concat(n,"&queryHeadCoordinate=").concat(o.queryHeadCoordinate||"")),o.queryNicknameSize&&(n="".concat(n,"&queryNicknameSize=").concat(o.queryNicknameSize||"")),o.queryNicknameColor&&(n="".concat(n,"&queryNicknameColor=").concat(o.queryNicknameColor||"")),o.queryNicknameCoordinate&&(n="".concat(n,"&queryNicknameCoordinate=").concat(o.queryNicknameCoordinate||"")),o.otherContent&&(n="".concat(n,"&otherContent=").concat(encodeURIComponent(o.otherContent)||"")),o.contentModule&&(n="".concat(n,"&contentModule=").concat(o.contentModule||""))}catch(r){n="".concat(a[e.__global.env],"/22559/relayPagePoster?sharePath=").concat(t||"","&activityId=").concat(o.activityId||"","&avatarUrl=").concat(o.userAvatar||"","&nickName=").concat(o.userName||"","&posterBgImg=").concat(encodeURIComponent(o.posterBgImg||""))}return n}(o,n.data.qrUrl);t(r)}}else wx.hideLoading(),wx.showToast({title:"图片小哥跑偏了，再重试下吧",icon:"none",mask:!0})},fail:function(e){wx.j("8d2"),wx.hideLoading(),n(),wx.showToast({title:"图片小哥跑偏了，再重试下吧",icon:"none",mask:!0})}})}catch(e){n(),wx.showToast({title:"图片小哥跑偏了，再重试下吧",icon:"none",mask:!0})}}function t(a){wx.j("pSt"),e.cwx.request({url:"/restapi/soa2/22559/thirdTrace",data:a})}var n={};function r(e){wx.j("63A");var a,o,t=!1,r=decodeURIComponent(e.from);return t=!!e.isInQQApp,r.includes("isInQQApp")&&(t=!0),"function"==typeof wx.getAppBaseInfo?"wxf0a80d0ac2e82aa7"===(null===(a=n=n.host?n:wx.getAppBaseInfo())||void 0===a||null===(o=a.host)||void 0===o?void 0:o.appId)?(console.log("miniEnv=====appBaseInfo存在, 是qq环境"),!0):(console.log("miniEnv=====appBaseInfo存在, 非qq环境"),!1):(console.log("miniEnv=====不存在, isInQQParam",t?"是qq环境":"不是qq环境"),t)}function c(e,a){}exports.default={requestQrcode:o,thirdTrace:t,isInQQ:r,jumpMpComment:c};
},{isPage:false,isComponent:false,currentFile:'pages/market/web/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/market/web/webviewBase.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.createWebviewPage=function(e){wx.j("rV3");var t={pageId:r.pageId,loginErrorUrl:r.loginErrorUrl,doRefreshWhileBack:r.doRefreshWhileBack,doShowFirstTime:r.doShowFirstTime,loadedUrl:r.loadedUrl,hideSharePop:r.hideSharePop,webviewType:e,data:i({},r.baseData),shareData:{title:"",path:"",imageUrl:""},miniEnv:"wx",mktSocket:null,socketDataList:[],keywords:["sourceType","_miniprogram","contentText","method","data"],rewardedVideoAd:null,interstitialAd:null,timeConnect:0,isDevelop:!1,sharePosterOptions:{},webviewAbsolutSubscribe:!1,webviewCustomPopupWidth:0};return Object.keys(r.methods).forEach((function(e){wx.j("EFi"),t[e]=r.methods[e]})),t.onLoad=function(e){var t,i=this;wx.j("n0m"),console.log("公共页面收到的options",e),this.setMiniEnv(e);var a=wx.getAccountInfoSync(),r="develop"===(null==a||null===(t=a.miniProgram)||void 0===t?void 0:t.envVersion);if(this.isDevelop=r,this.setData({pageOptions:e,pageScene:o.cwx.scene,title:e.title?decodeURIComponent(e.title):"携程旅行",imageUrl:e.img?decodeURIComponent(e.img):""}),e.useMktsocket&&1==e.useMktsocket?this.setData({useMktsocket:!0}):n.getOpenid((function(){wx.j("y81"),i.setData({useMktsocket:!0}),i.create()})),void 0!==e.doRefreshWhileBack&&(this.doRefreshWhileBack=e.doRefreshWhileBack),e.from)this.beforeLoadWeb(e.from,e);else{var s,c=this,d=o.cwx.mkt.getUnion();this.unionData=d,s={allianceID:String(d.allianceid),sID:String(d.sid),oUID:String(d.ouid),sourceID:String(d.sourceid),appID:o.cwx.appId},o.cwx.request({data:s,url:"/restapi/soa2/12673/getWechatAppWebviewURL",success:function(t){wx.j("13R"),t&&t.data&&t.data.webviewURL?c.beforeLoadWeb(t.data.webviewURL,e):c.showError()},fail:function(e){wx.j("tyR"),c.showError()}})}},t},exports.webviewBase=void 0;var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../cwx/cwx.js"),a=require("./utils"),n=require("../common/utils.js"),r=exports.webviewBase={pageId:"10650001341",loginErrorUrl:"",doRefreshWhileBack:!1,doShowFirstTime:!0,loadedUrl:"",hideSharePop:!1,baseData:{url:"",isShow:!0,useMktsocket:!1,maskType:0,pageBottomShareType:"C",pageOptions:{isbackapp:1,hideCollection:"FALSE"},pageScene:1e3,webviewSharePopup:{show:!1,type:"1"},webviewSharePopupPicMask:!0},methods:{beforeLoadWeb:function(e,t){wx.j("o5V");var i=this;o.cwx.shareTicket&&t.checkShareTicket&&wx.authPrivateMessage?(o.cwx.cwx_mkt.refreshSessionKey(),wx.authPrivateMessage({shareTicket:o.cwx.shareTicket,success:function(a){wx.j("qOU"),"authPrivateMessage:ok"==a.errMsg&&(i.privateData=a),i.loadWeb(e,t),i.ubtTrace(254711,{openId:o.cwx.cwx_mkt.openid||"",type:"authPrivateMessage",shareTicket:o.cwx.shareTicket,res:a})},fail:function(a){wx.j("OUr"),i.loadWeb(e,t),i.ubtTrace(254711,{openId:o.cwx.cwx_mkt.openid||"",type:"authPrivateMessage_fail",shareTicket:o.cwx.shareTicket,res:a})}})):i.loadWeb(e,t)},loadWeb:function(e,t){wx.j("Oyf");var i=this,a=decodeURIComponent(e);if(console.log("webview url------",e),!e)return console.error("URL 为空，显示错误"),void this.showError();n.getOpenid((function(){wx.j("pk1");try{var r;if((a=decodeURIComponent(decodeURIComponent(e))).indexOf("addhtml")>-1){do{e=a,a=decodeURIComponent(e)}while(a!=e);n.getUrlQuery(a,"addhtml")&&(a=a.replace("?",".html?"))}if(console.log("处理后的H5地址",a),a.indexOf("hideshare=true")>0&&wx.hideShareMenu(),null!=t&&t.checkCtripVersion)a=i.changeUrlArg(a,"miniversion",encodeURIComponent((null===o.cwx||void 0===o.cwx||null===(r=o.cwx.cverInfo)||void 0===r?void 0:r.version)||"1.1.204"));a=i.changeUrlArg(a,"mpopenid",o.cwx.cwx_mkt.openid),a=i.changeUrlArg(a,"mpunionid",o.cwx.cwx_mkt.unionid),a=i.changeUrlArg(a,"popup","close"),a=i.changeUrlArg(a,"autoawaken","close"),a=i.changeUrlArg(a,"clientid",o.cwx.clientID),a=i.changeUrlArg(a,"appid",o.cwx.appId),a=i.changeUrlArg(a,"ismkt","true"),a=i.changeUrlArg(a,"mktwebviewtype",i.webviewType||"webview"),i.privateData&&(a=i.changeUrlArg(a,"valid",i.privateData.valid),a=i.changeUrlArg(a,"iv",encodeURIComponent(i.privateData.iv||"")),a=i.changeUrlArg(a,"encryptedData",encodeURIComponent(i.privateData.encryptedData||"")));var s=i.data.pageOptions;null!=s&&s.encrypted_codes&&a&&(a+=(a.indexOf("&")>-1?"&":"?")+"encrypted_codes=".concat(null==s?void 0:s.encrypted_codes)),console.log("newUrl------",a),i.ubtTrace(254711,{newUrl:a});var c=!(!t.needLogin||t.noForceLogin)&&{};c&&(t.IsAuthentication&&(c.IsAuthentication=t.IsAuthentication),t.showDirectLoginBtn&&(c.showDirectLoginBtn=t.showDirectLoginBtn)),"true"==(null==t?void 0:t.cancelLogin)&&t.needLogin&&(c={isLogin:c,cancelLogin:!0}),console.log("最终的路径是",a),o.cwx.syncLogin.load({url:a,isLogin:c,loginErrorUrl:a,success:function(e){wx.j("IBs"),console.log("打开webview success====",e),i.loadedUrl=e,console.log("设置前的 url:",i.data.url),i.setData({url:e},(function(){wx.j("8Y9");var e=getCurrentPages(),t=e[e.length-1].route;i.logTrace("onshow","webview加载成功",{"pages/market/web/webview":"298457","pages/market/web/mwebview":"298459","pages/market/web/cwebview":"298458"}[t])})),i.onLoadSuccess&&i.onLoadSuccess(e)},fail:function(e){wx.j("JEU"),console.log("打开webview fail====",e),i.loadedUrl=e,i.setData({url:e})}})}catch(e){console.error("loadWeb 方法出错:",e),i.showError()}}))},changeUrlArg:function(e,t,i){wx.j("okY");var o=e.split("?"),a="?",n=!1;if(o.length<2||!o[1])a+=t+"="+i;else{var r=o[1].split("&").filter((function(e){return wx.j("vkN"),e})).map((function(e,o){wx.j("6iz");var a=e.indexOf("="),r=e.substring(0,a)||"",s=e.substring(a+1)||"";if(r)return r===t&&(s=i,n=!0),"".concat(r,"=").concat(s)}));!n&&r.push("".concat(t,"=").concat(i)),a+=r.join("&")}return o[0]+a},showError:function(){wx.j("4OX"),wx.showModal({title:"没有找到页面"})},setMiniEnv:function(e){wx.j("Nqq");try{var t=(0,a.isInQQ)(e);this.miniEnv=t?"qq":"wx",this.logTrace("miniEnv",this.miniEnv),console.log("miniEnv=====",this.miniEnv)}catch(e){console.log("miniEnverror")}},create:function(){if(wx.j("mBO"),this.data.useMktsocket&&!this.mktSocket&&!this.isDevelop&&this.data.isShow&&this.data.url&&!(this.timeConnect>3)){this.timeConnect++;var e=this,t="wss://m.ctrip.com/restapi/soa2/22559/mktSocket";"fat"===o.__global.env?t="wss://gateway.m.fws.qa.nt.ctripcorp.com/restapi/soa2/22559/mktSocket":"uat"===o.__global.env&&(t="wss://gateway.m.uat.qa.nt.ctripcorp.com/restapi/soa2/22559/mktSocket"),this.mktSocket=wx.connectSocket({url:t,success:function(t){wx.j("Atz"),console.log("socket连接成功",t),e.logTrace("socket连接成功",t)},fail:function(t){wx.j("DOS"),console.log("socket连接失败",t),e.logTrace("socket连接失败",t)}}),this.mktSocket.onOpen((function(t){wx.j("5MD"),console.log("WebSocket连接已打开！"),e.logTrace("WebSocket连接已打开！",t),e.socketDataList=[],e.uniqueSend({method:"init",data:{url:e.data.url,openid:o.cwx.cwx_mkt.openid,unionid:o.cwx.cwx_mkt.unionid,appid:o.cwx.appId,clientid:o.cwx.clientID,miniEnv:e.miniEnv,webviewType:e.webviewType||"webview"}})})),this.mktSocket.onMessage((function(t){wx.j("93r"),console.log("收到服务器内容：",t);try{var i=JSON.parse(t.data);if("health"===i.method)return void e.health();if("minishare"===i.method)return void e.miniShare(i);if("openCustomWebviewPopup"===i.method)return void e.openCustomWebviewPopup(i.contentText.data,i.contentText.type);if("openJumpChannelsUserProfile"===i.method)return void e.openJumpChannelsUserProfile(i.contentText.data);if("initAd"===i.method)return void e.initAd(i);if("showAd"===i.method)return void e.showAd(i);if("navigateToMiniProgram"===i.method)return void e.navigateToMiniProgram(i);if("jumpMpComment"===i.method)return void(0,a.jumpMpComment)(e,i.contentText.data);if("openSubscribe"===i.method)return void e.openScribe();if("showWebviewAbsolutSubscribe"===i.method)return void e.setData({webviewAbsolutSubscribe:!0});if("hideWebviewAbsolutSubscribe"===i.method)return void e.setData({webviewAbsolutSubscribe:!1})}catch(t){console.log("socket解析失败",t),e.logTrace("socket解析失败",t)}})),this.mktSocket.onClose((function(t){wx.j("rHQ"),console.log("WebSocket 已关闭！",t),e.logTrace("WebSocket 已关闭！",t),e.mktSocket=null})),this.mktSocket.onError((function(t){wx.j("SiE"),console.log("WebSocket连接打开失败，请检查！",t),e.logTrace("WebSocket连接打开失败，请检查！",t),e.mktSocket=null}))}},uniqueSend:function(e){if(wx.j("ZOM"),!this.mktSocket)return this.socketDataList.push(e),void this.create();try{this.mktSocket.send({data:JSON.stringify(e),success:function(e){wx.j("8Hc"),console.log("发送成功",e)},fail:function(e){wx.j("Mab"),console.log("发送失败",e)}})}catch(e){console.log("socket发送失败",e)}},initAd:function(e){wx.j("wPq");var t=e.contentText,i=t.imptype,o=t.unitCode;1==i?this.loadRewardedVideoAd(o):2==i&&this.loadInterstitialAd(o)},showAd:function(e){var t=this;wx.j("IOZ");var i=e.contentText.imptype,o={method:"showAd",data:2,imptype:i};1==i?this.rewardedVideoAd?this.rewardedVideoAd.show().catch((function(){wx.j("fzi"),o.data=2,t.uniqueSend(o)})):(o.data=2,this.uniqueSend(o)):2==i&&(this.interstitialAd?this.interstitialAd.show().catch((function(){wx.j("iSj"),o.data=2,t.uniqueSend(o)})):(o.data=2,this.uniqueSend(o)))},navigateToMiniProgram:function(e){var t=this;wx.j("Pri");var i=e.contentText.data,o=i.appId,a=i.path,n=i.extraData,r=i.envVersion;wx.navigateToMiniProgram({appId:o,path:a,extraData:n,envVersion:r,success:function(e){wx.j("OqS"),t.uniqueSend({method:"navigateToMiniProgramSuccess",data:e})},fail:function(e){wx.j("fUM"),t.uniqueSend({method:"navigateToMiniProgramFail",data:e})}})},loadRewardedVideoAd:function(e){var t=this;wx.j("VGp");var i={method:"initAd",data:2,imptype:1};wx.createRewardedVideoAd&&(this.rewardedVideoAd=wx.createRewardedVideoAd({adUnitId:e}),this.rewardedVideoAd.onLoad((function(){wx.j("t4n");var e=JSON.parse(JSON.stringify(i));e.data=1,t.uniqueSend(e),t.logTrace("rewardedVideoAd onLoad")})),this.rewardedVideoAd.onShow((function(){wx.j("f9x");var e=JSON.parse(JSON.stringify(i));e.data=3,t.uniqueSend(e),t.logTrace("rewardedVideoAd onShow")})),this.rewardedVideoAd.onError((function(e){wx.j("nJ2");var o=JSON.parse(JSON.stringify(i));o.data=2,t.uniqueSend(o),t.logTrace("rewardedVideoAd onError",e)})),this.rewardedVideoAd.onClose((function(e){wx.j("NV5");var o=JSON.parse(JSON.stringify(i));if(o.data=4,t.uniqueSend(o),t.logTrace("rewardedVideoAd onClose",e),e&&e.isEnded){var a=JSON.parse(JSON.stringify(i));a.data=5,t.uniqueSend(a)}else{var n=JSON.parse(JSON.stringify(i));n.data=6,t.uniqueSend(n)}})))},loadInterstitialAd:function(e){var t=this;wx.j("Bqb");var i={method:"initAd",data:2,imptype:2};wx.createInterstitialAd&&(this.interstitialAd=wx.createInterstitialAd({adUnitId:e}),this.interstitialAd.onLoad((function(){wx.j("8fn"),i.data=1,t.uniqueSend(i),t.logTrace("interstitialAd onLoad")})),this.interstitialAd.onError((function(e){wx.j("aZB"),i.data=2,t.uniqueSend(i),t.logTrace("interstitialAd onError",e)})),this.interstitialAd.onClose((function(e){wx.j("BYH"),i.data=4,t.uniqueSend(i),t.logTrace("interstitialAd onClose",e)})))},miniShare:function(e){var t=this;wx.j("JuE");var n=e.contentText.data,r=n.pageBottomShareType,s=n.pageBottomShareTitle,c=n.hideSharePop,d=void 0!==c&&c,h=e.contentText.data,l=h.shareTitle,u=h.sharePath,w=h.shareBg,p=h.isPrivateMessage,g=h.activityId;this.socketShareData={title:l||"",path:u||"",imageUrl:w||""},this.hideSharePop=d,this.sharePosterOptions=i({},e.contentText.data),console.log("分享类型",o.cwx.scene,this.miniEnv),"qq"===this.miniEnv?this.setData({maskType:2}):d||this.setData({maskType:1,pageBottomShareType:r,pageBottomShareTitle:s}),p&&g&&wx.updateShareMenu({withShareTicket:!0,isPrivateMessage:!0,activityId:g,success:function(i){wx.j("665"),t.ubtTrace(254711,{openId:o.cwx.cwx_mkt.openid||"",type:"updateShareMenu_success",shareData:e.contentText.data,res:i})},fail:function(i){wx.j("6fk"),t.ubtTrace(254711,{openId:o.cwx.cwx_mkt.openid||"",type:"updateShareMenu_fail",shareData:e.contentText.data,res:i})}}),this.logTrace("MP-minishare","receive"),(0,a.thirdTrace)({title:"mktWebsocket",message:"MP-minishare",addInfo:{action:"receive"}})},health:function(){wx.j("IdV"),this.uniqueSend({method:"health"})},openScribe:function(){return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),t)})))()},handleClick:function(){},handleCloseShare:function(){wx.j("wpa"),this.setData({maskType:0}),this.socketShareData=null,this.uniqueSend({method:"shareModalClosed"})},openPoster:function(){var e=this;wx.j("8nL");var t=this.unionData,o=this.pageId;console.log("分享参数",this.sharePosterOptions),(0,a.requestQrcode)(i(i(i({},this.sharePosterOptions),t),{},{pageId:o}),(function(t){wx.j("T7b"),console.log("posterImg====",t),e.setData({posterImg:t}),wx.previewImage({urls:[t],success:function(){},fail:function(){},complete:function(){}})}))},launchAppError:function(e){wx.j("B4o");var t=o.cwx.scene;console.log("当前组件 的入口场景值",t),console.log("唤醒失败",e),wx.showToast({title:"返回失败",icon:"none"}),this.logTrace("launchAppError",e||"")},logTrace:function(e,t){var i=arguments.length>2&&void 0!==arguments[2]&&arguments[2];wx.j("luH");try{var a={keyname:"mkt_2021Activity",PlatForm:"miniapp",actioncode:e||"",actionMsg:t||"",pageId:this.pageId||"",openId:o.cwx.cwx_mkt.openid||"",activityName:"web/index",activityId:""};i?(console.log("开发埋点",i),this.ubtTrace(i,a)):this.ubtTrace(201002,a)}catch(e){console.log("埋点报错",e)}},doNothing:function(e){wx.j("z1R"),console.log("doNothing")},openCustomWebviewPopup:function(e,t){if(wx.j("uXd"),e&&null!=e&&e.shareCardUrl){var i,o=this,a={show:!0,type:t,content:e};this.setData({webviewSharePopup:a}),wx.getImageInfo({src:null==a||null===(i=a.content)||void 0===i?void 0:i.savePoster,success:function(e){wx.j("xw3");try{var t=e.height*(750/e.width);if(o.setData({webviewSharePopupPicMask:t>1334}),e.height>=560){var i=e.width/e.height*560;o.setData({webviewCustomPopupWidth:i})}}catch(e){}}})}},webviewSavePoster:function(){var e,t;wx.j("1wA");var i=this.data.webviewSharePopup;n.handleSocketPopup((null==i||null===(e=i.content)||void 0===e?void 0:e.savePoster)||(null==i||null===(t=i.content)||void 0===t?void 0:t.sharePoster))},closeWebviewCustomPopup:function(){wx.j("pMk"),this.closeWebviewSharePopup()},closeWebviewSharePopup:function(){wx.j("33a"),this.setData({webviewSharePopup:{show:!1}}),this.uniqueSend({method:"closeSharePopup",imptype:"",data:""})},openJumpChannelsUserProfile:function(e){wx.j("r3I"),e&&null!=e&&e.autoJump&&null!=e&&e.finderUserName&&wx.openChannelsUserProfile({finderUserName:null==e?void 0:e.finderUserName})},onWebMessage:function(e){wx.j("7Ls"),console.log("webview 接收H5传递过来的数据",e);for(var t=e.detail.data,i=t.length,a=0;a<i;a++){var n=t[a];n&&n.type&&"onshare"===n.type.toLowerCase()&&(this.shareData=n.shareData,console.log("webview",this.shareData))}try{if(i)t.find((function(e){return wx.j("dJh"),"emit"===e.type&&e.data&&"mkt_task_event_ttlxj"==e.data.key}))&&o.cwx.Observer.noti("mkt_webview_h5_task_event_ttlxj",{postion:"true"})}catch(e){}},onShareAppMessage:function(e){if("button"==e.from&&this.socketShareData||this.hideSharePop&&this.socketShareData)return{title:this.socketShareData.title||"",imageUrl:this.socketShareData.imageUrl||"",path:this.socketShareData.path||""};if("button"==e.from&&e.target){var t=e.target.dataset;if(t.shareUrl)return{title:t.shareTitle||"",imageUrl:t.shareImg||"",path:t.shareUrl||""}}return this.shareData?{title:this.shareData.title||"",imageUrl:this.shareData.imageUrl||"",path:this.shareData.path||""}:{title:this.data.title||"",imageUrl:this.data.imageUrl||"",path:""}},onLoadSuccess:function(e){wx.j("hbD"),this.create()},onShow:function(){this.setData({isShow:!0}),this.doRefreshWhileBack&&this.loadedUrl&&this.setData({url:this.loadedUrl}),this.create()},onHide:function(){this.setData({isShow:!1})},onUnload:function(){this.setData({isShow:!1}),this.mktSocket&&(this.mktSocket.close(),this.mktSocket=null)}}};
},{isPage:false,isComponent:false,currentFile:'pages/market/web/webviewBase.js'});$gwx27_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_0 || [];
function gz$gwx27_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'url',[[7],[3,'url']]],[[8],'isShow',[[7],[3,'isShow']]]],[[8],'useMktsocket',[[7],[3,'useMktsocket']]]],[[8],'maskType',[[7],[3,'maskType']]]],[[8],'pageBottomShareType',[[7],[3,'pageBottomShareType']]]],[[8],'pageOptions',[[7],[3,'pageOptions']]]],[[8],'pageScene',[[7],[3,'pageScene']]]],[[8],'webviewSharePopup',[[7],[3,'webviewSharePopup']]]],[[8],'webviewSharePopupPicMask',[[7],[3,'webviewSharePopupPicMask']]]],[[8],'pageBottomShareTitle',[[7],[3,'pageBottomShareTitle']]]],[[8],'webviewCustomPopupWidth',[[7],[3,'webviewCustomPopupWidth']]]],[[8],'posterImg',[[7],[3,'posterImg']]]])
Z([3,'webviewTemplate'])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_0=true;
var x=['./pages/market/web/cwebview.wxml','./webviewTemplate.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_0_1()
var xC=e_[x[0]].i
_ai(xC,x[1],e_,x[0],1,1)
var oD=_v()
_(r,oD)
var fE=_oz(z,1,e,s,gg)
var cF=_gd(x[0],fE,e_,d_)
if(cF){
var hG=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oD.wxXCkey=3
cF(hG,hG,oD,gg)
gg.f=cur_globalf
}
else _w(fE,x[0],2,14)
xC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/web/cwebview.wxml'] = [$gwx27_XC_0, './pages/market/web/cwebview.wxml'];else __wxAppCode__['pages/market/web/cwebview.wxml'] = $gwx27_XC_0( './pages/market/web/cwebview.wxml' );
	;__wxRoute = "pages/market/web/cwebview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/web/cwebview.js";define("pages/market/web/cwebview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js"),o=(0,require("./webviewBase.js").createWebviewPage)("newindex"),i=o.onLoad;o.onLoad=function(e){wx.j("WXq"),console.log("newindex onLoad called with options:",e),i.call(this,e)},(0,e.CPage)(o);
},{isPage:true,isComponent:true,currentFile:'pages/market/web/cwebview.js'});require("pages/market/web/cwebview.js");$gwx27_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_1 || [];
function gz$gwx27_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'maskType']])
Z([3,'handleCloseShare'])
Z([3,'popup-mask'])
Z([[2,'>'],[[7],[3,'maskType']],[1,0]])
Z([[2,'=='],[[7],[3,'maskType']],[1,1]])
Z([3,'doNothing'])
Z([3,'share-bg'])
Z([[2,'=='],[[7],[3,'pageBottomShareType']],[1,'A']])
Z([[2,'=='],[[7],[3,'pageBottomShareType']],[1,'B']])
Z([[2,'=='],[[7],[3,'pageBottomShareType']],[1,'C']])
Z([[2,'=='],[[7],[3,'maskType']],[1,2]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'pageScene']],[1,1069]],[[7],[3,'url']]],[[2,'!='],[[6],[[7],[3,'pageOptions']],[3,'isbackapp']],[1,0]]])
Z([1,true])
Z(z[12])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'webviewSharePopup']],[[6],[[7],[3,'webviewSharePopup']],[3,'show']]],[[2,'=='],[[6],[[7],[3,'webviewSharePopup']],[3,'type']],[1,'2']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'webviewSharePopup']],[[6],[[7],[3,'webviewSharePopup']],[3,'show']]],[[2,'=='],[[6],[[7],[3,'webviewSharePopup']],[3,'type']],[1,'1']]])
Z([[2,'?:'],[[7],[3,'webviewSharePopupPicMask']],[1,true],[1,false]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'webviewSharePopup']],[[6],[[7],[3,'webviewSharePopup']],[3,'show']]],[[2,'=='],[[6],[[7],[3,'webviewSharePopup']],[3,'type']],[1,'3']]])
Z(z[5])
Z([[2,'!'],[[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'hiddenPyqPoster']]])
Z([[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'shareCoupon']])
Z(z[20])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_1=true;
var x=['./pages/market/web/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_1_1()
var cI=_v()
_(r,cI)
if(_oz(z,0,e,s,gg)){cI.wxVkey=1
var eN=_mz(z,'cover-view',['catchtap',1,'class',1,'show',2],[],e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,4,e,s,gg)){bO.wxVkey=1
var xQ=_mz(z,'cover-view',['catchtap',5,'class',1],[],e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,7,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,8,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(xQ,cT)
if(_oz(z,9,e,s,gg)){cT.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
cT.wxXCkey=1
_(bO,xQ)
}
var oP=_v()
_(eN,oP)
if(_oz(z,10,e,s,gg)){oP.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
_(cI,eN)
}
var oJ=_v()
_(r,oJ)
if(_oz(z,11,e,s,gg)){oJ.wxVkey=1
}
var hU=_n('collectionMiniapp')
_rz(z,hU,'isWebview',12,e,s,gg)
_(r,hU)
var oV=_n('taskCountDown')
_rz(z,oV,'isInWebView',13,e,s,gg)
_(r,oV)
var lK=_v()
_(r,lK)
if(_oz(z,14,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(r,aL)
if(_oz(z,15,e,s,gg)){aL.wxVkey=1
var cW=_v()
_(aL,cW)
if(_oz(z,16,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
}
var tM=_v()
_(r,tM)
if(_oz(z,17,e,s,gg)){tM.wxVkey=1
var oX=_n('cover-view')
_rz(z,oX,'catchtap',18,e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,19,e,s,gg)){lY.wxVkey=1
}
var aZ=_v()
_(oX,aZ)
if(_oz(z,20,e,s,gg)){aZ.wxVkey=1
}
var t1=_v()
_(oX,t1)
if(_oz(z,21,e,s,gg)){t1.wxVkey=1
}
lY.wxXCkey=1
aZ.wxXCkey=1
t1.wxXCkey=1
_(tM,oX)
}
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/web/index.wxml'] = [$gwx27_XC_1, './pages/market/web/index.wxml'];else __wxAppCode__['pages/market/web/index.wxml'] = $gwx27_XC_1( './pages/market/web/index.wxml' );
	;__wxRoute = "pages/market/web/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/web/index.js";define("pages/market/web/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/typeof"),o=require("../../../cwx/cwx.js"),n=require("./utils"),s=require("../common/utils.js");(0,o.CPage)({pageId:"10650001341",loginErrorUrl:"",doRefreshWhileBack:!1,doShowFirstTime:!0,loadedUrl:"",hideSharePop:!1,data:{url:"",isShow:!0,useMktsocket:!1,maskType:0,pageBottomShareType:"C",pageOptions:{isbackapp:1,hideCollection:"FALSE"},pageScene:1e3,webviewSharePopup:{show:!1,type:"1"},webviewSharePopupPicMask:!0},shareData:{title:"",path:"",imageUrl:""},miniEnv:"wx",mktSocket:null,socketDataList:[],keywords:["sourceType","_miniprogram","contentText","method","data"],rewardedVideoAd:null,interstitialAd:null,timeConnect:0,isDevelop:!1,sharePosterOptions:{},webviewAbsolutSubscribe:!1,webviewCustomPopupWidth:0,onLoad:function(e){var t,i=this;this.setMiniEnv(e);var a=wx.getAccountInfoSync(),n="develop"===(null==a||null===(t=a.miniProgram)||void 0===t?void 0:t.envVersion);if(this.isDevelop=n,this.setData({pageOptions:e,pageScene:o.cwx.scene,title:e.title?decodeURIComponent(e.title):"携程旅行",imageUrl:e.img?decodeURIComponent(e.img):""}),e.useMktsocket&&1==e.useMktsocket?this.setData({useMktsocket:!0}):s.getOpenid((function(){wx.j("abb"),i.setData({useMktsocket:!0}),i.create()})),void 0!==e.doRefreshWhileBack&&(this.doRefreshWhileBack=e.doRefreshWhileBack),e.from)this.beforeLoadWeb(e.from,e);else{var r,c=this,d=o.cwx.mkt.getUnion();this.unionData=d,r={allianceID:String(d.allianceid),sID:String(d.sid),oUID:String(d.ouid),sourceID:String(d.sourceid),appID:o.cwx.appId},o.cwx.request({data:r,url:"/restapi/soa2/12673/getWechatAppWebviewURL",success:function(t){wx.j("ypN"),t&&t.data&&t.data.webviewURL?c.beforeLoadWeb(t.data.webviewURL,e):c.showError()},fail:function(e){wx.j("Ghe"),c.showError()}})}},beforeLoadWeb:function(e,t){wx.j("4X7");var i=this;o.cwx.shareTicket&&t.checkShareTicket&&wx.authPrivateMessage?(o.cwx.cwx_mkt.refreshSessionKey(),wx.authPrivateMessage({shareTicket:o.cwx.shareTicket,success:function(a){wx.j("8Ih"),"authPrivateMessage:ok"==a.errMsg&&(i.privateData=a),i.loadWeb(e,t),i.ubtTrace(254711,{openId:o.cwx.cwx_mkt.openid||"",type:"authPrivateMessage",shareTicket:o.cwx.shareTicket,res:a})},fail:function(a){wx.j("nvP"),i.loadWeb(e,t),i.ubtTrace(254711,{openId:o.cwx.cwx_mkt.openid||"",type:"authPrivateMessage_fail",shareTicket:o.cwx.shareTicket,res:a})}})):i.loadWeb(e,t)},loadWeb:function(e,t){wx.j("AaA");var i=this,a=e;console.log("webview url------",e),e?s.getOpenid((function(){var n;if(wx.j("vtJ"),(a=decodeURIComponent(e)).indexOf("addhtml")>-1){do{e=a,a=decodeURIComponent(e)}while(a!=e);s.getUrlQuery(a,"addhtml")&&(a=a.replace("?",".html?"))}(a.indexOf("hideshare=true")>0&&wx.hideShareMenu(),null!=t&&t.checkCtripVersion)&&(a=i.changeUrlArg(a,"miniversion",encodeURIComponent((null===o.cwx||void 0===o.cwx||null===(n=o.cwx.cverInfo)||void 0===n?void 0:n.version)||"1.1.204")));a=i.changeUrlArg(a,"mpopenid",o.cwx.cwx_mkt.openid),a=i.changeUrlArg(a,"mpunionid",o.cwx.cwx_mkt.unionid),a=i.changeUrlArg(a,"popup","close"),a=i.changeUrlArg(a,"autoawaken","close"),a=i.changeUrlArg(a,"clientid",o.cwx.clientID),a=i.changeUrlArg(a,"appid",o.cwx.appId),a=i.changeUrlArg(a,"ismkt","true"),a=i.changeUrlArg(a,"mktwebviewtype","index"),i.privateData&&(a=i.changeUrlArg(a,"valid",i.privateData.valid),a=i.changeUrlArg(a,"iv",encodeURIComponent(i.privateData.iv||"")),a=i.changeUrlArg(a,"encryptedData",encodeURIComponent(i.privateData.encryptedData||"")));var r=i.data.pageOptions;null!=r&&r.encrypted_codes&&a&&(a+=(a.indexOf("&")>-1?"&":"?")+"encrypted_codes=".concat(null==r?void 0:r.encrypted_codes)),console.log("newUrl------",a),i.ubtTrace(254711,{newUrl:a});var c=!(!t.needLogin||t.noForceLogin)&&{};c&&(t.IsAuthentication&&(c.IsAuthentication=t.IsAuthentication),t.showDirectLoginBtn&&(c.showDirectLoginBtn=t.showDirectLoginBtn)),"true"==(null==t?void 0:t.cancelLogin)&&t.needLogin&&(c={isLogin:c,cancelLogin:!0}),o.cwx.syncLogin.load({url:a,isLogin:c,loginErrorUrl:a,success:function(e){wx.j("DyD"),console.log("success====",e),i.loadedUrl=e,i.setData({url:e}),i.onLoadSuccess(e)},fail:function(e){wx.j("SJw"),console.log("fail====",e),i.loadedUrl=e,i.setData({url:e})}})})):this.showError()},changeUrlArg:function(e,t,i){wx.j("SjE");var a=e.split("?"),o="?",n=!1;if(a.length<2||!a[1])o+=t+"="+i;else{var s=a[1].split("&").filter((function(e){return wx.j("Bku"),e})).map((function(e,a){wx.j("hCs");var o=e.indexOf("="),s=e.substring(0,o)||"",r=e.substring(o+1)||"";if(s)return s===t&&(r=i,n=!0),"".concat(s,"=").concat(r)}));!n&&s.push("".concat(t,"=").concat(i)),o+=s.join("&")}return a[0]+o},showError:function(){wx.j("NzJ"),wx.showModal({title:"没有找到页面"})},onShow:function(){this.setData({isShow:!0}),this.data.useMktsocket&&(this.create(),this.timeConnect=0),this.doRefreshWhileBack&&this.loadedUrl&&!this.doShowFirstTime&&this.setData({url:this.loadedUrl}),this.doShowFirstTime=!1},onHide:function(){this.setData({isShow:!1}),this.isHide=!0,this.data.useMktsocket&&this.distory(),this.doRefreshWhileBack&&this.loadedUrl&&this.setData({url:""})},onUnload:function(){this.setData({isShow:!1}),this.data.useMktsocket&&this.distory()},onLoadSuccess:function(){wx.j("E8u");var e=this.data.pageOptions.wx_pay_id;this.logTrace("wx_pay_id",e),e&&(0,n.jumpMpComment)(this,e)},isJSON:function(e){if(wx.j("DCp"),"string"==typeof e)try{var t=JSON.parse(e);return!("object"!=a(t)||!t)}catch(e){return!1}},onOpenMsg:function(e){wx.j("yN2"),this.mktSocket&&this.mktSocket.onOpen((function(t){wx.j("zDc"),"function"==typeof e&&e(t)}))},onClose:function(e){var t=this;wx.j("RIv"),this.mktSocket&&this.mktSocket.onClose((function(i){wx.j("V4w"),t.mktSocket=null,"function"==typeof e&&e(i),t.timeConnect<=20&&t.data.isShow&&(t.timeConnect++,t.create())}))},onError:function(e){var t=this;wx.j("FYD"),this.mktSocket&&this.mktSocket.onError((function(i){wx.j("Dqd"),t.mktSocket=null,"function"==typeof e&&e(i)}))},onMessage:function(e){var t=this;wx.j("fkT"),this.mktSocket&&this.mktSocket.onMessage((function(i){if(wx.j("9wl"),t.isJSON(i.data)){var a=!0;if(t.keywords.forEach((function(e){wx.j("XQa"),new RegExp(e,"gi").test(i.data)||(a=!1)})),a){i.data=JSON.parse(i.data);var n=i.data;n.sourceType&&n.sourceType==o.cwx.cwx_mkt.openid+"_miniprogram"&&(t.adBriage(n),"function"==typeof e&&e(i))}}}))},send:function(e){wx.j("nqf"),this.mktSocket&&this.mktSocket.send({data:e})},uniqueSend:function(e){wx.j("0gM"),console.log("收到了通信",e);var t={sourceType:o.cwx.cwx_mkt.openid+"_h5",contentText:{method:e.method,imptype:e.imptype,data:e.data||""}};if(this.mktSocket)for(this.socketDataList.push(t);this.socketDataList.length>0;){var i=this.socketDataList.shift();this.send(JSON.stringify(i))}else this.socketDataList.push(t)},distory:function(){wx.j("qv0"),this.mktSocket&&(this.mktSocket.close&&this.mktSocket.close(),this.mktSocket=null)},adBriage:function(e){var t,i,a=this;if(wx.j("2Sq"),"initAd"==(null==e||null===(t=e.contentText)||void 0===t?void 0:t.method)){var o=e.contentText.imptype||6,s=e.contentText.data;if(!s)return!1;s=s.trim(),6==o&&this.loadRewardAd(s),2==o&&this.loadInterstitialAd(s)}if("showAd"==(null==e||null===(i=e.contentText)||void 0===i?void 0:i.method)){var r=e.contentText.imptype||6;if(6==r){var c={method:"showAd",data:0,imptype:r};this.rewardedVideoAd&&this.rewardedVideoAd.show().then((function(){wx.j("W1o"),c.data=7,a.uniqueSend(c)})).catch((function(e){wx.j("X8F"),c.data=8,a.uniqueSend(c)})),this.logTrace("MP-rewardAd","receive"),(0,n.thirdTrace)({title:"mktWebsocket",message:"MP-rewardAd",addInfo:{action:"receive"}})}if(2==r){var d={method:"showAd",data:0,imptype:r};this.interstitialAd.show().then((function(){wx.j("yBY"),d.data=7,a.uniqueSend(d)})).catch((function(e){wx.j("Ozr"),d.data=8,a.uniqueSend(d)})),this.logTrace("MP-interstitialAd","receive"),(0,n.thirdTrace)({title:"mktWebsocket",message:"MP-interstitialAd",addInfo:{action:"receive"}})}}},loadRewardAd:function(e){var t=this;wx.j("fA1");var i={method:"initAd",data:2,imptype:6};wx.createRewardedVideoAd&&(this.rewardedVideoAd=wx.createRewardedVideoAd({adUnitId:e}),this.rewardedVideoAd.onLoad((function(){wx.j("rgb"),t.logTrace("rewardedVideoAd onLoad")})),this.rewardedVideoAd.onError((function(e){wx.j("Ck4");var a=JSON.parse(JSON.stringify(i));a.data=2,t.uniqueSend(a),t.logTrace("rewardedVideoAd onError",e)})),this.rewardedVideoAd.onClose((function(e){wx.j("aGI");var a=JSON.parse(JSON.stringify(i));if(a.data=4,t.uniqueSend(a),t.logTrace("rewardedVideoAd onClose",e),e&&e.isEnded){var o=JSON.parse(JSON.stringify(i));o.data=5,t.uniqueSend(o)}else{var n=JSON.parse(JSON.stringify(i));n.data=6,t.uniqueSend(n)}})))},loadInterstitialAd:function(e){var t=this;wx.j("Wh4");var i={method:"initAd",data:2,imptype:2};wx.createInterstitialAd&&(this.interstitialAd=wx.createInterstitialAd({adUnitId:e}),this.interstitialAd.onLoad((function(){wx.j("weE"),i.data=1,t.uniqueSend(i),t.logTrace("interstitialAd onLoad")})),this.interstitialAd.onError((function(e){wx.j("BkY"),i.data=2,t.uniqueSend(i),t.logTrace("interstitialAd onError",e)})),this.interstitialAd.onClose((function(e){wx.j("lJM"),i.data=4,t.uniqueSend(i),t.logTrace("interstitialAd onClose",e)})))},create:function(){var e=this;if(wx.j("zeH"),!this.mktSocket){var t={fat:"wss://mktwebsocket.fws.qa.nt.ctripcorp.com/ws",uat:"wss://mktwebsocket.uat.qa.nt.ctripcorp.com/ws",prd:"wss://mktwebsocket.ctrip.com/ws"}[o.__global.env];try{this.mktSocket=wx.connectSocket({url:"".concat(t,"?ids=").concat(o.cwx.cwx_mkt.openid,"&mktwebsocketfromminiapp=trip"),success:function(){},fail:function(t){wx.j("Ltr"),e.logTrace("MP-connectSocket fail",t),(0,n.thirdTrace)({title:"mktWebsocket",message:"MP-connectSocket",addInfo:{action:"fail:"+t}})},complete:function(){}})}catch(e){this.logTrace("connectSocketFail",e)}this.onOpenMsg((function(){wx.j("iED"),e.isHide&&(e.uniqueSend({method:"h5Refresh",imptype:"",data:""}),e.isHide=!1)})),this.onMessage((function(t){var i;wx.j("FSL"),console.log(t.data);var a=t.data.contentText;switch(a.method){case"miniShare":e.miniShare(t.data);break;case"openScribe":e.openScribe(t.data);break;case"health":e.health();break;case"openMiniSub":e.setData({webviewAbsolutSubscribe:!0});break;case"embededJump":console.log("embededJump===",a);var n=a.data||{},r=n.appId,c=n.content,d=n.path,h=n.openEmbedded,l=n.failCallback,u=n.jumpType,p=n.useCwxApi,w=void 0===p||p;wx.showModal({title:"提示",content:c||"跳转到携程小程序",success:function(e){if(wx.j("s6A"),e.confirm){var t={appId:r||"wx0e6ed4f51db9d078",path:u&&"thirdAppId"===u?d:s.patchUrl(d),openEmbedded:h,success:function(){},fail:function(e){wx.j("F0R"),l&&s.goTargetUrl(l)}};w?o.cwx.cwx_navigateToMiniProgram(t):wx.navigateToMiniProgram(t)}else e.cancel&&console.log("用户点击取消")}});break;case"jumpMiniApp":var m={appId:r||"wx0e6ed4f51db9d078",path:s.patchUrl(d),openEmbedded:h,success:function(){},fail:function(e){wx.j("HIN"),l&&s.goTargetUrl(l)}};o.cwx.cwx_navigateToMiniProgram(m);break;case"openCustomWebviewPopup":e.openCustomWebviewPopup((null==a?void 0:a.data)||{},(null==a||null===(i=a.data)||void 0===i?void 0:i.type)||"2");break;case"openSigninWebviewPopup":e.openCustomWebviewPopup((null==a?void 0:a.data)||{},"2");break;case"openLegaoWebviewPopup":e.openCustomWebviewPopup((null==a?void 0:a.data)||{},"3");break;case"closeWebviewSharePopup":e.closeWebviewSharePopup();break;case"openJumpChannelsUserProfile":e.openJumpChannelsUserProfile((null==a?void 0:a.data)||{});break;default:console.log("没有注册[".concat(a.method,"]对应的方法"))}})),this.onClose(),this.onError((function(e){wx.j("fJA"),console.log(e)}))}},onWebMessage:function(e){wx.j("gj9");console.log("webview 接收H5传递过来的数据",e);for(var t=e.detail.data,i=t.length,a=0;a<i;a++){var n=t[a];n&&n.type&&"onshare"===n.type.toLowerCase()&&(this.shareData=n.shareData,console.log("webview",this.shareData))}try{if(i)t.find((function(e){return wx.j("vYt"),"emit"===e.type&&e.data&&"mkt_task_event_ttlxj"==e.data.key}))&&o.cwx.Observer.noti("mkt_webview_h5_task_event_ttlxj",{postion:"true"})}catch(e){}},setMiniEnv:function(e){wx.j("ujr");try{var t=(0,n.isInQQ)(e);this.miniEnv=t?"qq":"wx",this.logTrace("miniEnv",this.miniEnv),console.log("miniEnv=====",this.miniEnv)}catch(e){console.log("miniEnverror")}},onShareAppMessage:function(e){if("button"==e.from&&this.socketShareData||this.hideSharePop&&this.socketShareData)return{title:this.socketShareData.title||"",imageUrl:this.socketShareData.imageUrl||"",path:this.socketShareData.path||""};if("qq"===this.miniEnv&&this.socketShareData){var t=i({},this.socketShareData);return this.handleCloseShare(),{title:t.title||"",imageUrl:t.imageUrl||"",path:t.path||"",preview:t.imageUrl||""}}this.shareData.title||(this.shareData.title=this.data.title),this.shareData.imageUrl||(this.shareData.imageUrl=this.data.imageUrl),this.shareData.preview=this.shareData.imageUrl,this.shareData.path||(this.shareData.path="/pages/market/web/index?from=".concat(encodeURIComponent(e.webViewUrl),"&title=").concat(encodeURIComponent(this.shareData.title),"&img=").concat(encodeURIComponent(this.shareData.imageUrl)));var a,o,n,s=this.data.webviewSharePopup;s&&null!=s&&s.show&&e&&"button"==e.from&&(this.shareData=i(i({},this.shareData),{},{imageUrl:null==s||null===(a=s.content)||void 0===a?void 0:a.shareCardImg,path:null==s||null===(o=s.content)||void 0===o?void 0:o.shareCardUrl,title:null==s||null===(n=s.content)||void 0===n?void 0:n.shareCardTitle}),this.uniqueSend({method:"echoWebviewShare",imptype:"",data:""}));return console.log("分享参数",this.shareData),this.shareData},miniShare:function(e){var t=this;wx.j("qFG");var a=e.contentText.data,s=a.pageBottomShareType,r=a.pageBottomShareTitle,c=a.hideSharePop,d=void 0!==c&&c,h=e.contentText.data,l=h.shareTitle,u=h.sharePath,p=h.shareBg,w=h.isPrivateMessage,m=h.activityId;this.socketShareData={title:l||"",path:u||"",imageUrl:p||""},this.hideSharePop=d,this.sharePosterOptions=i({},e.contentText.data),console.log("分享类型",o.cwx.scene,this.miniEnv),"qq"===this.miniEnv?this.setData({maskType:2}):d||this.setData({maskType:1,pageBottomShareType:s,pageBottomShareTitle:r}),w&&m&&wx.updateShareMenu({withShareTicket:!0,isPrivateMessage:!0,activityId:m,success:function(i){wx.j("Vev"),t.ubtTrace(254711,{openId:o.cwx.cwx_mkt.openid||"",type:"updateShareMenu_success",shareData:e.contentText.data,res:i})},fail:function(i){wx.j("Ria"),t.ubtTrace(254711,{openId:o.cwx.cwx_mkt.openid||"",type:"updateShareMenu_fail",shareData:e.contentText.data,res:i})}}),this.logTrace("MP-minishare","receive"),(0,n.thirdTrace)({title:"mktWebsocket",message:"MP-minishare",addInfo:{action:"receive"}})},health:function(){wx.j("cju"),this.uniqueSend({method:"health"})},openScribe:function(){return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),t)})))()},handleClick:function(){},handleCloseShare:function(){wx.j("CwX"),this.setData({maskType:0}),this.socketShareData=null,this.uniqueSend({method:"shareModalClosed"})},openPoster:function(){var e=this;wx.j("1wM");var t=this.unionData,a=this.pageId;console.log("分享参数",this.sharePosterOptions),(0,n.requestQrcode)(i(i(i({},this.sharePosterOptions),t),{},{pageId:a}),(function(t){wx.j("37a"),console.log("posterImg====",t),e.setData({posterImg:t}),wx.previewImage({urls:[t],success:function(){},fail:function(){},complete:function(){}})}))},launchAppError:function(e){wx.j("HTW");var t=o.cwx.scene;console.log("当前组件 的入口场景值",t),console.log("唤醒失败",e),wx.showToast({title:"返回失败",icon:"none"}),this.logTrace("launchAppError",e||"")},logTrace:function(e,t){wx.j("ZdP");try{var i={keyname:"mkt_2021Activity",PlatForm:"miniapp",actioncode:e||"",actionMsg:t||"",pageId:this.pageId||"",openId:o.cwx.cwx_mkt.openid||"",activityName:"web/index",activityId:""};this.ubtTrace(201002,i)}catch(e){console.log("埋点报错",e)}},doNothing:function(e){wx.j("atu"),console.log("doNothing")},openCustomWebviewPopup:function(e,t){if(wx.j("g4l"),console.log("自定义webview弹窗-打开分享面板",e,t),e&&null!=e&&e.shareCardUrl){var i,a,o=this,n={show:!0,type:t,content:e};3==t&&o.setData({webviewCustomPopupWidth:272}),console.log("打开分享面板",n),this.setData({webviewSharePopup:n}),wx.getImageInfo({src:(null==n||null===(i=n.content)||void 0===i?void 0:i.savePoster)||(null==n||null===(a=n.content)||void 0===a?void 0:a.sharePoster),success:function(e){wx.j("FOY");try{var t,i=e.height*(750/e.width);if(o.setData({webviewSharePopupPicMask:i>1334}),e.height>=(null!=n&&null!==(t=n.content)&&void 0!==t&&t.shareCoupon?420:555)){var a,s=e.width/e.height*(null!=n&&null!==(a=n.content)&&void 0!==a&&a.shareCoupon?420:555);console.log,o.setData({webviewCustomPopupWidth:s})}}catch(e){}}})}},webviewSavePoster:function(){var e,t,i,a=this;wx.j("4uu");var o=this.data.webviewSharePopup;console.log("保存图片 webviewSavePoster",o,null==o||null===(e=o.content)||void 0===e?void 0:e.sharePoster),s.handleSocketPopup((null==o||null===(t=o.content)||void 0===t?void 0:t.savePoster)||(null==o||null===(i=o.content)||void 0===i?void 0:i.sharePoster),(function(){wx.j("XjF"),console.log("保存成功"),a.uniqueSend({method:"echoWebviewSaveposter",imptype:"",data:""})}))},webviewCopyLink:function(){var e,t=this;wx.j("Ij2");var i=this.data.webviewSharePopup,a=null==i||null===(e=i.content)||void 0===e?void 0:e.link;a?wx.setClipboardData({data:a,success:function(){wx.j("8Hg"),wx.showToast({title:"链接已复制",icon:"success",duration:2e3}),t.uniqueSend({method:"echoWebviewCopylink",imptype:"",data:""})},fail:function(){wx.j("grN"),wx.showToast({title:"复制失败",icon:"none",duration:2e3})}}):wx.showToast({title:"链接不存在",icon:"none",duration:2e3})},closeWebviewSharePopup:function(){wx.j("eDq"),this.setData({webviewSharePopup:{show:!1}}),this.uniqueSend({method:"closeSharePopup",imptype:"",data:""})},openJumpChannelsUserProfile:function(e){wx.j("Wan"),e&&null!=e&&e.autoJump&&null!=e&&e.finderUserName&&wx.openChannelsUserProfile({finderUserName:null==e?void 0:e.finderUserName})}});
},{isPage:true,isComponent:true,currentFile:'pages/market/web/index.js'});require("pages/market/web/index.js");$gwx27_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_2 || [];
function gz$gwx27_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_2=true;
var x=['./pages/market/web/midpage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/web/midpage.wxml'] = [$gwx27_XC_2, './pages/market/web/midpage.wxml'];else __wxAppCode__['pages/market/web/midpage.wxml'] = $gwx27_XC_2( './pages/market/web/midpage.wxml' );
	;__wxRoute = "pages/market/web/midpage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/web/midpage.js";define("pages/market/web/midpage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator");require("../../../@babel/runtime/helpers/Arrayincludes");var i=require("../../../cwx/cwx.js"),n=(require("./utils"),require("../common/utils.js"));(0,i.CPage)({pageId:"10650001341",data:{},getRandomString:function(e){if(wx.j("FeK"),!Array.isArray(e)||0===e.length)throw new Error("请传入一个非空数组");return e[Math.floor(Math.random()*e.length)]},onLoad:function(e){var t=this;this.determineTargetPage(e).then((function(r){wx.j("sdZ"),console.log("返回哪个可用的webview壳子",r);var i=t.buildParamsString(e);console.log("跳转到第二层的webview参数",e),t.logTrace("marketWebviewRouteDispatch",{targetPage:r,options:JSON.stringify(e)}),r&&["webview","cwebview","mwebview"].includes(r)&&wx.redirectTo({url:"/pages/market/web/".concat(r).concat(i),fail:function(e){wx.j("qcn"),t.logTrace("redirectToWebviewFail",e)}})})).catch((function(e){wx.j("8p8"),t.logTrace("determineTargetPageError",e)}))},determineTargetPage:function(){var e=this;return r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("KEi"),t.abrupt("return",new Promise((function(t,r){wx.j("Nax"),n.fetch("18083","getActivityConfig",{activityId:"fat"===i.__global.env?"MKT_zeroConfig_1747131155948":"MKT_zeroConfig_1747130869408"}).then((function(r){var i;wx.j("zhO"),t(e.getRandomString(JSON.parse((null==r||null===(i=r.activityCustomfields)||void 0===i?void 0:i.webviewPages)||"[]")||[]))})).catch((function(e){wx.j("qpx"),t("webview")}))})));case 2:case"end":return t.stop()}}),r)})))()},buildParamsString:function(e){if(wx.j("Hi5"),!e||0===Object.keys(e).length)return"";var t=[];for(var r in e)e.hasOwnProperty(r)&&t.push("".concat(r,"=").concat(encodeURIComponent(e[r])));return t.length>0?"?".concat(t.join("&")):""},logTrace:function(t,r){wx.j("C6j");try{var n={keyname:"mkt_2021Activity",PlatForm:"miniapp",actioncode:t||"",actionMsg:"object"===e(r)?JSON.stringify(r):r||"",pageId:this.pageId||"",openId:i.cwx.cwx_mkt.openid||"",activityName:"web/midpage",activityId:""};this.ubtTrace(201002,n),this.ubtDevTrace(298460,n)}catch(e){console.log("埋点报错",e)}}});
},{isPage:true,isComponent:true,currentFile:'pages/market/web/midpage.js'});require("pages/market/web/midpage.js");$gwx27_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_3 || [];
function gz$gwx27_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'url',[[7],[3,'url']]],[[8],'isShow',[[7],[3,'isShow']]]],[[8],'useMktsocket',[[7],[3,'useMktsocket']]]],[[8],'maskType',[[7],[3,'maskType']]]],[[8],'pageBottomShareType',[[7],[3,'pageBottomShareType']]]],[[8],'pageOptions',[[7],[3,'pageOptions']]]],[[8],'pageScene',[[7],[3,'pageScene']]]],[[8],'webviewSharePopup',[[7],[3,'webviewSharePopup']]]],[[8],'webviewSharePopupPicMask',[[7],[3,'webviewSharePopupPicMask']]]],[[8],'pageBottomShareTitle',[[7],[3,'pageBottomShareTitle']]]],[[8],'webviewCustomPopupWidth',[[7],[3,'webviewCustomPopupWidth']]]],[[8],'posterImg',[[7],[3,'posterImg']]]])
Z([3,'webviewTemplate'])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_3=true;
var x=['./pages/market/web/mwebview.wxml','./webviewTemplate.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_3_1()
var o4=e_[x[0]].i
_ai(o4,x[1],e_,x[0],1,1)
var x5=_v()
_(r,x5)
var o6=_oz(z,1,e,s,gg)
var f7=_gd(x[0],o6,e_,d_)
if(f7){
var c8=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
x5.wxXCkey=3
f7(c8,c8,x5,gg)
gg.f=cur_globalf
}
else _w(o6,x[0],2,14)
o4.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/web/mwebview.wxml'] = [$gwx27_XC_3, './pages/market/web/mwebview.wxml'];else __wxAppCode__['pages/market/web/mwebview.wxml'] = $gwx27_XC_3( './pages/market/web/mwebview.wxml' );
	;__wxRoute = "pages/market/web/mwebview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/web/mwebview.js";define("pages/market/web/mwebview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js"),o=(0,require("./webviewBase.js").createWebviewPage)("newindex"),i=o.onLoad;o.onLoad=function(e){wx.j("gc0"),console.log("newindex onLoad called with options:",e),i.call(this,e)},(0,e.CPage)(o);
},{isPage:true,isComponent:true,currentFile:'pages/market/web/mwebview.js'});require("pages/market/web/mwebview.js");$gwx27_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_4 || [];
function gz$gwx27_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'url',[[7],[3,'url']]],[[8],'isShow',[[7],[3,'isShow']]]],[[8],'useMktsocket',[[7],[3,'useMktsocket']]]],[[8],'maskType',[[7],[3,'maskType']]]],[[8],'pageBottomShareType',[[7],[3,'pageBottomShareType']]]],[[8],'pageOptions',[[7],[3,'pageOptions']]]],[[8],'pageScene',[[7],[3,'pageScene']]]],[[8],'webviewSharePopup',[[7],[3,'webviewSharePopup']]]],[[8],'webviewSharePopupPicMask',[[7],[3,'webviewSharePopupPicMask']]]],[[8],'pageBottomShareTitle',[[7],[3,'pageBottomShareTitle']]]],[[8],'webviewCustomPopupWidth',[[7],[3,'webviewCustomPopupWidth']]]],[[8],'posterImg',[[7],[3,'posterImg']]]])
Z([3,'webviewTemplate'])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_4=true;
var x=['./pages/market/web/webview.wxml','./webviewTemplate.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_4_1()
var o0=e_[x[0]].i
_ai(o0,x[1],e_,x[0],1,1)
var cAB=_v()
_(r,cAB)
var oBB=_oz(z,1,e,s,gg)
var lCB=_gd(x[0],oBB,e_,d_)
if(lCB){
var aDB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cAB.wxXCkey=3
lCB(aDB,aDB,cAB,gg)
gg.f=cur_globalf
}
else _w(oBB,x[0],2,14)
o0.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/web/webview.wxml'] = [$gwx27_XC_4, './pages/market/web/webview.wxml'];else __wxAppCode__['pages/market/web/webview.wxml'] = $gwx27_XC_4( './pages/market/web/webview.wxml' );
	;__wxRoute = "pages/market/web/webview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/web/webview.js";define("pages/market/web/webview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../cwx/cwx.js"),o=(0,require("./webviewBase.js").createWebviewPage)("newindex"),i=o.onLoad;o.onLoad=function(e){wx.j("hZr"),console.log("newindex onLoad called with options:",e),i.call(this,e)},(0,e.CPage)(o);
},{isPage:true,isComponent:true,currentFile:'pages/market/web/webview.js'});require("pages/market/web/webview.js");