var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/market/web/cwebview',{"usingComponents":{"collectionMiniapp":"/pages/market/components/collection/collection","taskCountDown":"/pages/market/directory/components/taskCountDown/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"collectionMiniapp":"cover-view","taskCountDown":"cover-view"}});__wxCodeSpace__.addComponentStaticConfig('pages/market/web/index',{"usingComponents":{"collectionMiniapp":"/pages/market/components/collection/collection","taskCountDown":"/pages/market/directory/components/taskCountDown/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"collectionMiniapp":"cover-view","taskCountDown":"cover-view"}});__wxCodeSpace__.addComponentStaticConfig('pages/market/web/midpage',{"usingComponents":{"collectionMiniapp":"/pages/market/components/collection/collection","taskCountDown":"/pages/market/directory/components/taskCountDown/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"collectionMiniapp":"cover-view","taskCountDown":"cover-view"}});__wxCodeSpace__.addComponentStaticConfig('pages/market/web/mwebview',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/market/web/webview',{"usingComponents":{"collectionMiniapp":"/pages/market/components/collection/collection","taskCountDown":"/pages/market/directory/components/taskCountDown/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"collectionMiniapp":"cover-view","taskCountDown":"cover-view"}});__wxCodeSpace__.addTemplateDependencies("pages/market/web/cwebview",["pages/market/web/webviewTemplate"]);__wxCodeSpace__.addTemplateDependencies("pages/market/web/mwebview",["pages/market/web/webviewTemplate"]);__wxCodeSpace__.addTemplateDependencies("pages/market/web/webview",["pages/market/web/webviewTemplate"]);__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("__COMMON__",["pages/market/web/webviewTemplate"]);__wxCodeSpace__.initializeCodeChunk("pages/market/web/chunk_0",["pages/market/web/cwebview"]);__wxCodeSpace__.initializeCodeChunk("pages/market/web/chunk_1",["pages/market/web/index"]);__wxCodeSpace__.initializeCodeChunk("pages/market/web/chunk_2",["pages/market/web/midpage"]);__wxCodeSpace__.initializeCodeChunk("pages/market/web/chunk_3",["pages/market/web/mwebview"]);__wxCodeSpace__.initializeCodeChunk("pages/market/web/chunk_4",["pages/market/web/webview"]);var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[7],[3,'url']])
Z([3,'onWebMessage'])
Z(z[1])
Z([3,'wx_unlimit_qrcode_wrap'])
Z([3,'widthFix'])
Z([3,'https://images4.c-ctrip.com/img3/marketing/2017/08/wx_marathon/user_photo03.png'])
Z([3,'loading_tips'])
Z([3,'精彩内容加载中'])
Z([3,'ani_dot'])
Z([3,'...'])
Z([[7],[3,'maskType']])
Z([3,'button'])
Z([3,'popup-cover'])
Z([3,'handleCloseShare'])
Z([3,'popup-mask'])
Z([[2,'>'],[[7],[3,'maskType']],[1,0]])
Z([[2,'=='],[[7],[3,'maskType']],[1,1]])
Z([3,'doNothing'])
Z([3,'share-bg'])
Z([3,'popop_title'])
Z([a,[[2,'||'],[[7],[3,'pageBottomShareTitle']],[1,'请选择分享方式']]])
Z(z[14])
Z([3,'close'])
Z([3,'close-img'])
Z([3,'https://pages.ctrip.com/hotel_h5/wechat/duanwu/dw-close2.png'])
Z([[2,'=='],[[7],[3,'pageBottomShareType']],[1,'A']])
Z([3,'share-wechat'])
Z([3,'padding:0;'])
Z([3,'item reset-button'])
Z([3,'share'])
Z([3,'img share_button'])
Z([3,'https://pages.c-ctrip.com/market/components/static/icon-weixin.png'])
Z([3,'发送到好友'])
Z([[2,'=='],[[7],[3,'pageBottomShareType']],[1,'B']])
Z(z[27])
Z([3,'openPoster'])
Z([3,'item'])
Z([1,11])
Z(z[28])
Z([3,'img share_poster'])
Z([3,'https://pages.c-ctrip.com/market/components/static/icon-friend.png'])
Z([3,'分享到朋友圈'])
Z([[2,'=='],[[7],[3,'pageBottomShareType']],[1,'C']])
Z(z[27])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z([[2,'=='],[[7],[3,'maskType']],[1,2]])
Z([3,'qq-share'])
Z([3,'qq-share-image'])
Z([3,'https://images3.c-ctrip.com/marketing/task_components/static/arraw.png'])
Z([3,'qq-share-text1'])
Z([3,'发送给QQ好友'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'pageScene']],[1,1069]],[[7],[3,'url']]],[[2,'!='],[[6],[[7],[3,'pageOptions']],[3,'isbackapp']],[1,0]]])
Z(z[12])
Z([3,'tools_popup_layout'])
Z([3,'tools_box_mask'])
Z([1,true])
Z([3,'tools_box_bg'])
Z(z[1])
Z([3,'launchAppError'])
Z([3,'mkt_bar_backapp'])
Z([3,'launchApp'])
Z([3,'returnapp_img'])
Z([[2,'||'],[[6],[[7],[3,'pageOptions']],[3,'iconBackAppImage']],[1,'https://images3.c-ctrip.com/marketing/2023/02/tencent/icon_returnapp_bar.png']])
Z(z[66])
Z(z[66])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'webviewSharePopup']],[[6],[[7],[3,'webviewSharePopup']],[3,'show']]],[[2,'==='],[[6],[[7],[3,'webviewSharePopup']],[3,'type']],[1,'2']]])
Z(z[12])
Z([3,'closeWebviewSharePopup'])
Z([3,'signin-popup-webview'])
Z([3,'signin-share-layout'])
Z([[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'autoHeight']])
Z([3,'signin-share-card-top'])
Z([a,[3,'width: '],[[7],[3,'webviewCustomPopupWidth']],[3,'px;']])
Z(z[78])
Z([3,'signin-share-card-top-img'])
Z([[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'savePoster']])
Z([3,'signin-share-card'])
Z(z[78])
Z([3,''])
Z(z[86])
Z([3,'signin-share-card-menu-panel'])
Z([3,'closeWebviewCustomPopup'])
Z([3,'signin-close'])
Z([3,'signin-close-img'])
Z(z[25])
Z(z[18])
Z([3,'signin-share-card-title'])
Z([3,'分享至'])
Z([3,'signin-share-card-menu'])
Z([3,'signin-menu-item signin-menu-share signin-reset-button'])
Z([[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'shareCardImg']])
Z([[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'shareCardTitle']])
Z([[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'shareCardUrl']])
Z(z[30])
Z([3,'signin-menu-item-icon'])
Z([3,'https://images3.c-ctrip.com/train/activity/20230425-ctrip-special-forces-travel-activity/icon-wechat.png'])
Z([3,'signin-menu-item-text'])
Z([3,'微信'])
Z([3,'webviewSavePoster'])
Z([3,'signin-menu-item menu-save signin-reset-button'])
Z(z[105])
Z([3,'https://images3.c-ctrip.com/train/activity/20230425-ctrip-special-forces-travel-activity/icon-download.png'])
Z(z[107])
Z([3,'保存到相册'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'webviewSharePopup']],[[6],[[7],[3,'webviewSharePopup']],[3,'show']]],[[2,'==='],[[6],[[7],[3,'webviewSharePopup']],[3,'type']],[1,'1']]])
Z([3,'popup-webview'])
Z(z[18])
Z([3,'share-layout-mask'])
Z(z[92])
Z([3,'close-webview-popup'])
Z([3,'width'])
Z([3,'https://images3.c-ctrip.com/marketing/2023/04/tencentwxq/main/icon_close.png'])
Z([3,'share-layout'])
Z(z[78])
Z([3,'share-card'])
Z(z[78])
Z(z[24])
Z(z[121])
Z(z[86])
Z([[2,'?:'],[[7],[3,'webviewSharePopupPicMask']],[1,true],[1,false]])
Z([3,'share-card-menu-mask'])
Z([3,'share-card-menu'])
Z([3,'menu-item menu-share'])
Z(z[101])
Z(z[102])
Z(z[103])
Z(z[30])
Z([3,'menu-item-text'])
Z([[2,'||'],[[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'shareButtonImg']],[1,'https://dimg04.c-ctrip.com/images/0zg1n12000d5guyly64D8.png']])
Z(z[109])
Z([3,'menu-item menu-save'])
Z(z[138])
Z([[2,'||'],[[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'savePosterButtonImg']],[1,'https://dimg04.c-ctrip.com/images/0zg1o12000d5gvjviEFF2.png']])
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
var hG=_mz(z,'web-view',['bindmessage',2,'src',1],[],e,s,gg)
_(oB,hG)
}
else{oB.wxVkey=2
var oH=_n('view')
_rz(z,oH,'class',4,e,s,gg)
var cI=_mz(z,'image',['mode',5,'src',1],[],e,s,gg)
_(oH,cI)
var oJ=_n('view')
_rz(z,oJ,'class',7,e,s,gg)
var lK=_n('text')
var aL=_oz(z,8,e,s,gg)
_(lK,aL)
_(oJ,lK)
var tM=_n('text')
_rz(z,tM,'class',9,e,s,gg)
var eN=_oz(z,10,e,s,gg)
_(tM,eN)
_(oJ,tM)
_(oH,oJ)
_(oB,oH)
}
var xC=_v()
_(r,xC)
if(_oz(z,11,e,s,gg)){xC.wxVkey=1
var bO=_mz(z,'cover-view',['ariaRole',12,'class',1],[],e,s,gg)
var oP=_mz(z,'cover-view',['catchtap',14,'class',1,'show',2],[],e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,17,e,s,gg)){xQ.wxVkey=1
var fS=_mz(z,'cover-view',['catchtap',18,'class',1],[],e,s,gg)
var cW=_n('cover-view')
_rz(z,cW,'class',20,e,s,gg)
var oX=_oz(z,21,e,s,gg)
_(cW,oX)
_(fS,cW)
var lY=_mz(z,'cover-view',['bindtap',22,'class',1],[],e,s,gg)
var aZ=_mz(z,'cover-image',['class',24,'src',1],[],e,s,gg)
_(lY,aZ)
_(fS,lY)
var cT=_v()
_(fS,cT)
if(_oz(z,26,e,s,gg)){cT.wxVkey=1
var t1=_mz(z,'cover-view',['class',27,'style',1],[],e,s,gg)
var e2=_mz(z,'button',['class',29,'openType',1],[],e,s,gg)
var b3=_mz(z,'cover-image',['class',31,'src',1],[],e,s,gg)
_(e2,b3)
var o4=_n('cover-view')
var x5=_oz(z,33,e,s,gg)
_(o4,x5)
_(e2,o4)
_(t1,e2)
_(cT,t1)
}
var hU=_v()
_(fS,hU)
if(_oz(z,34,e,s,gg)){hU.wxVkey=1
var o6=_n('cover-view')
_rz(z,o6,'class',35,e,s,gg)
var f7=_mz(z,'cover-view',['bindtap',36,'class',1,'data-status',2,'style',3],[],e,s,gg)
var c8=_mz(z,'cover-image',['class',40,'src',1],[],e,s,gg)
_(f7,c8)
var h9=_n('cover-view')
var o0=_oz(z,42,e,s,gg)
_(h9,o0)
_(f7,h9)
_(o6,f7)
_(hU,o6)
}
var oV=_v()
_(fS,oV)
if(_oz(z,43,e,s,gg)){oV.wxVkey=1
var cAB=_n('cover-view')
_rz(z,cAB,'class',44,e,s,gg)
var oBB=_mz(z,'cover-view',['bindtap',45,'class',1,'data-status',2],[],e,s,gg)
var lCB=_mz(z,'cover-image',['class',48,'src',1],[],e,s,gg)
_(oBB,lCB)
var aDB=_n('cover-view')
var tEB=_oz(z,50,e,s,gg)
_(aDB,tEB)
_(oBB,aDB)
_(cAB,oBB)
var eFB=_mz(z,'button',['class',51,'openType',1],[],e,s,gg)
var bGB=_mz(z,'cover-image',['class',53,'src',1],[],e,s,gg)
_(eFB,bGB)
var oHB=_n('cover-view')
var xIB=_oz(z,55,e,s,gg)
_(oHB,xIB)
_(eFB,oHB)
_(cAB,eFB)
_(oV,cAB)
}
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
_(xQ,fS)
}
var oR=_v()
_(oP,oR)
if(_oz(z,56,e,s,gg)){oR.wxVkey=1
var oJB=_n('cover-view')
_rz(z,oJB,'class',57,e,s,gg)
var fKB=_mz(z,'cover-image',['class',58,'src',1],[],e,s,gg)
_(oJB,fKB)
var cLB=_n('cover-view')
_rz(z,cLB,'class',60,e,s,gg)
var hMB=_oz(z,61,e,s,gg)
_(cLB,hMB)
_(oJB,cLB)
_(oR,oJB)
}
xQ.wxXCkey=1
oR.wxXCkey=1
_(bO,oP)
_(xC,bO)
}
var oD=_v()
_(r,oD)
if(_oz(z,62,e,s,gg)){oD.wxVkey=1
var oNB=_mz(z,'cover-view',['ariaRole',63,'class',1],[],e,s,gg)
var cOB=_mz(z,'cover-view',['class',65,'show',1],[],e,s,gg)
var oPB=_n('cover-view')
_rz(z,oPB,'class',67,e,s,gg)
var lQB=_mz(z,'button',['appParameter',68,'binderror',1,'class',2,'openType',3],[],e,s,gg)
var aRB=_mz(z,'cover-image',['class',72,'src',1],[],e,s,gg)
_(lQB,aRB)
_(oPB,lQB)
_(cOB,oPB)
_(oNB,cOB)
_(oD,oNB)
}
var tSB=_n('collectionMiniapp')
_rz(z,tSB,'isWebview',74,e,s,gg)
_(r,tSB)
var eTB=_n('taskCountDown')
_rz(z,eTB,'isInWebView',75,e,s,gg)
_(r,eTB)
var fE=_v()
_(r,fE)
if(_oz(z,76,e,s,gg)){fE.wxVkey=1
var bUB=_mz(z,'cover-view',['ariaRole',77,'catchtap',1,'class',2],[],e,s,gg)
var oVB=_n('cover-view')
_rz(z,oVB,'class',80,e,s,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,81,e,s,gg)){xWB.wxVkey=1
var oXB=_mz(z,'cover-view',['class',82,'style',1],[],e,s,gg)
var fYB=_mz(z,'cover-image',['bindtap',84,'class',1,'src',2],[],e,s,gg)
_(oXB,fYB)
_(xWB,oXB)
}
else{xWB.wxVkey=2
var cZB=_n('cover-view')
_rz(z,cZB,'class',87,e,s,gg)
var h1B=_mz(z,'cover-image',['bindtap',88,'class',1,'src',2],[],e,s,gg)
_(cZB,h1B)
_(xWB,cZB)
}
var o2B=_n('cover-view')
_rz(z,o2B,'class',91,e,s,gg)
var c3B=_mz(z,'cover-view',['bindtap',92,'class',1],[],e,s,gg)
var o4B=_mz(z,'cover-image',['class',94,'src',1],[],e,s,gg)
_(c3B,o4B)
_(o2B,c3B)
var l5B=_n('cover-view')
_rz(z,l5B,'catchtap',96,e,s,gg)
var a6B=_n('cover-view')
_rz(z,a6B,'class',97,e,s,gg)
var t7B=_oz(z,98,e,s,gg)
_(a6B,t7B)
_(l5B,a6B)
var e8B=_n('cover-view')
_rz(z,e8B,'class',99,e,s,gg)
var b9B=_mz(z,'button',['class',100,'data-share-img',1,'data-share-title',2,'data-share-url',3,'openType',4],[],e,s,gg)
var o0B=_mz(z,'cover-image',['class',105,'src',1],[],e,s,gg)
_(b9B,o0B)
var xAC=_n('cover-view')
_rz(z,xAC,'class',107,e,s,gg)
var oBC=_oz(z,108,e,s,gg)
_(xAC,oBC)
_(b9B,xAC)
_(e8B,b9B)
var fCC=_mz(z,'button',['bindtap',109,'class',1],[],e,s,gg)
var cDC=_mz(z,'cover-image',['class',111,'src',1],[],e,s,gg)
_(fCC,cDC)
var hEC=_n('cover-view')
_rz(z,hEC,'class',113,e,s,gg)
var oFC=_oz(z,114,e,s,gg)
_(hEC,oFC)
_(fCC,hEC)
_(e8B,fCC)
_(l5B,e8B)
_(o2B,l5B)
_(oVB,o2B)
xWB.wxXCkey=1
_(bUB,oVB)
_(fE,bUB)
}
var cF=_v()
_(r,cF)
if(_oz(z,115,e,s,gg)){cF.wxVkey=1
var cGC=_n('cover-view')
_rz(z,cGC,'class',116,e,s,gg)
var oHC=_mz(z,'cover-view',['catchtap',117,'class',1],[],e,s,gg)
_(cGC,oHC)
var lIC=_mz(z,'cover-image',['bindtap',119,'class',1,'mode',2,'src',3],[],e,s,gg)
_(cGC,lIC)
var aJC=_n('cover-view')
_rz(z,aJC,'class',123,e,s,gg)
var eLC=_mz(z,'cover-view',['bindtap',124,'class',1],[],e,s,gg)
var bMC=_mz(z,'cover-image',['bindtap',126,'class',1,'mode',2,'src',3],[],e,s,gg)
_(eLC,bMC)
_(aJC,eLC)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,130,e,s,gg)){tKC.wxVkey=1
var oNC=_n('cover-view')
_rz(z,oNC,'class',131,e,s,gg)
_(tKC,oNC)
}
var xOC=_n('cover-view')
_rz(z,xOC,'class',132,e,s,gg)
var oPC=_mz(z,'button',['class',133,'data-share-img',1,'data-share-title',2,'data-share-url',3,'openType',4],[],e,s,gg)
var fQC=_mz(z,'cover-image',['class',138,'src',1],[],e,s,gg)
_(oPC,fQC)
_(xOC,oPC)
var cRC=_mz(z,'button',['bindtap',140,'class',1],[],e,s,gg)
var hSC=_mz(z,'cover-image',['class',142,'src',1],[],e,s,gg)
_(cRC,hSC)
_(xOC,cRC)
_(aJC,xOC)
tKC.wxXCkey=1
_(cGC,aJC)
_(cF,cGC)
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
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
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/web/webviewTemplate.wxml'] = [$gwx27, './pages/market/web/webviewTemplate.wxml'];else __wxAppCode__['pages/market/web/webviewTemplate.wxml'] = $gwx27( './pages/market/web/webviewTemplate.wxml' );
	;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/market/components/unlimitQRCode/qrcode.wxss'))__COMMON_STYLESHEETS__['./pages/market/components/unlimitQRCode/qrcode.wxss']=[".",[1],"wx_unlimit_qrcode_wrap{font-family:Source Han Sans CN,Hiragino Sans GB,Microsoft Yahei,sans-serif;text-align:center}\n.",[1],"wx_unlimit_qrcode_wrap wx-image{display:block;margin:45% auto 20px;width:140px}\n.",[1],"ani_dot{display:inline-block;font-family:simsun;overflow:hidden;vertical-align:bottom;width:1.5em}\n@-webkit-keyframes dot{0%{margin-right:1.5em;width:0}\n33%{margin-right:1em;width:.5em}\n66%{margin-right:.5em;width:1em}\n100%{margin-right:0;width:1.5em}\n}.",[1],"ani_dot{animation:dot 2s step-start infinite;-webkit-animation:dot 2s step-start infinite}\n@keyframes dot{0%{margin-right:1.5em;width:0}\n33%{margin-right:1em;width:.5em}\n66%{margin-right:.5em;width:1em}\n100%{margin-right:0;width:1.5em}\n}",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/market/web/index.wxss'))__COMMON_STYLESHEETS__['./pages/market/web/index.wxss']=[[2,"./pages/market/components/unlimitQRCode/qrcode.wxss"],[2,"./pages/market/web/popup.wxss"],[2,"./pages/market/web/signin-popup.wxss"],".",[1],"share-bg{background-color:#fff;border-radius:",[0,24]," ",[0,24]," 0 0;bottom:0;color:#333;font-size:",[0,28],";left:0;padding:",[0,0]," 0 ",[0,70],";position:absolute;right:0;text-align:center;z-index:1100}\n.",[1],"share-bg .",[1],"popop_title{margin:",[0,0]," auto ",[0,10],";padding-top:",[0,30],"}\n.",[1],"share-wechat{border-radius:",[0,24]," ",[0,24]," 0 0}\n.",[1],"share-bg .",[1],"item,.",[1],"share-wechat{align-items:center;display:flex;justify-content:center}\n.",[1],"share-bg .",[1],"item{flex-direction:column;margin:0 ",[0,30],";padding-right:",[0,140],"}\n.",[1],"share-bg .",[1],"close{height:",[0,84],";position:absolute;right:0;top:0;width:",[0,84],"}\n.",[1],"share-bg .",[1],"close-img{height:",[0,24],";padding:",[0,30],";width:",[0,24],"}\n.",[1],"share-wechat .",[1],"img{margin-bottom:",[0,10],";margin-top:",[0,15],"}\n.",[1],"share-wechat .",[1],"reset-button{align-items:center;background:#fff;border:none;display:flex;flex-direction:column;font-size:inherit;justify-content:center;line-height:inherit;margin:0;padding:0;width:",[0,200],"}\n.",[1],"share-wechat .",[1],"reset-button:after{display:none}\n.",[1],"qq-share{height:",[0,120],";position:fixed;right:",[0,120],";top:",[0,30],";width:",[0,200],";z-index:1e+22}\n.",[1],"qq-share-text1{color:#fff;font-size:",[0,30],";margin-top:",[0,20],";position:relative}\n.",[1],"qq-share-image{height:",[0,44.6],";margin-left:",[0,60],";width:",[0,100],"}\n.",[1],"popup-cover{background:rgba(0,0,0,.411);position:fixed;top:0;z-index:100000000000000}\n.",[1],"popup-cover,.",[1],"popup-mask{height:100vh;left:0;width:100vw}\n.",[1],"popup-mask{bottom:0;position:absolute;z-index:1e+22}\n.",[1],"share-layer{box-sizing:border-box;height:100%;left:0;position:fixed;right:0;text-align:center;top:0;width:100%;z-index:1100}\n.",[1],"share-layer .",[1],"img{left:0;position:absolute;right:0;top:",[0,0],";width:",[0,750],"}\n.",[1],"share_poster{height:",[0,95],";width:",[0,95],"}\n.",[1],"share_button{height:",[0,94],";margin:0 auto;width:",[0,100],"}\n.",[1],"post_canvas{position:fixed;top:9999px;width:375px}\n.",[1],"tools_box_bg{bottom:0;display:inline-flex;left:",[0,0],";overflow:hidden;padding:",[0,10]," ",[0,6]," ",[0,10]," 0;position:relative;right:0;text-align:center;z-index:1100}\n.",[1],"tools_box_mask{bottom:",[0,300],";display:inline-flex;left:0;right:0;width:",[0,120],";z-index:9999999}\n.",[1],"tools_popup_layout{bottom:",[0,300],";height:",[0,80],";left:0;position:fixed;width:",[0,120],";z-index:100000000000000}\n.",[1],"returnapp_img{height:",[0,45],";width:",[0,100],"}\n.",[1],"mkt_bar_backapp{align-items:center;background:transparent!important;border:none!important;border-radius:0!important;display:inline-flex;justify-content:center;outline:none!important}\n.",[1],"mkt_bar_backapp::after,.",[1],"mkt_bar_backapp::before{border:none;outline:none}\n.",[1],"collection_comp_layout{align-items:center;border-radius:",[0,10],";color:#fff;display:flex;font-size:",[0,22],";height:",[0,80],";opacity:1;position:fixed!important;position:fixed;top:0;width:100vw!important;z-index:100000000000000}\n.",[1],"collection_comp_layout .",[1],"comp_box{align-items:center;display:inline-flex;justify-content:center;z-index:9999999}\n.",[1],"collection_virtual_button{display:flex;display:inline-flex;left:",[0,0],";padding:",[0,10]," ",[0,6]," ",[0,10]," 0;position:relative;right:0;text-align:center;z-index:1100}\n.",[1],"collection_virtual_button,.",[1],"collection_virtual_comp_box{align-items:center;bottom:0;height:",[0,82],";max-width:100vw!important;min-width:100vw}\n.",[1],"collection_virtual_comp_box{display:flex;opacity:1;position:relative!important;top:0;z-index:200;z-index:99999999}\n.",[1],"custom_subscribe_layout{background:transparent!important;height:",[0,100],";left:0;margin:auto;position:fixed;right:0;top:",[0,800],";width:",[0,460],";z-index:100000000000000}\n.",[1],"custom_subscribe_mask{bottom:",[0,300],";display:inline-flex;left:0;right:0;width:",[0,460],";z-index:9999999}\n.",[1],"custom_subscribe_bg{background:transparent!important;background-position:50%;background-repeat:no-repeat;background-size:100% 100%;bottom:0;display:inline-flex;left:",[0,0],";overflow:hidden;position:relative;right:0;text-align:center;width:100%;z-index:1100}\n.",[1],"custom_subscribe_button{align-items:center;background:transparent!important;border:none!important;border-radius:0!important;color:#fff;display:inline-flex;justify-content:center;outline:none!important;width:100%}\n.",[1],"custom_subscribe_button::after,.",[1],"custom_subscribe_button::before{border:none;outline:none}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/market/web/popup.wxss'))__COMMON_STYLESHEETS__['./pages/market/web/popup.wxss']=[".",[1],"popup-webview{background:rgba(0,0,0,.7);height:100vh;left:0;position:fixed;top:0;width:100vw;z-index:100000000000000}\n.",[1],"share-layout-mask{bottom:0;height:100vh;left:0;position:absolute;width:100vw}\n.",[1],"share-layout{border-radius:",[0,24]," ",[0,24]," 0 0;color:#333;font-size:",[0,28],";height:100vh;left:0;margin:auto;overflow:hidden;padding:",[0,0]," 0 ",[0,70],";position:fixed;right:0;text-align:center;top:0;width:",[0,660],";z-index:1100}\n.",[1],"close-webview-popup{display:inline-flex;height:",[0,52],";position:absolute;right:",[0,8],";top:",[0,8],";width:",[0,52],";z-index:99}\n.",[1],"share-card{max-width:",[0,660],";overflow:hidden;top:",[0,43],"}\n.",[1],"share-card,.",[1],"share-card-menu{left:0;margin:auto;position:absolute;right:0;width:",[0,660],"}\n.",[1],"share-card-menu{bottom:",[0,140],"}\n.",[1],"share-card-menu,.",[1],"share-card-menu-mask{align-items:center;display:flex;justify-content:space-between}\n.",[1],"share-card-menu-mask{background-color:rgba(0,0,0,.8);bottom:",[0,0],";height:",[0,250],";left:0;margin:auto;position:absolute;right:0;width:",[0,660],"}\n.",[1],"share-card-menu .",[1],"menu-item{align-items:flex-end;border:none;border-radius:",[0,43],";font-family:PingFangSC-Medium;font-size:",[0,36],";font-weight:500;height:",[0,96],";margin:0;outline:none;padding:0;width:",[0,320],"}\n.",[1],"share-card-menu .",[1],"menu-item,.",[1],"share-card-menu .",[1],"menu-item-text{background:transparent!important;display:flex;justify-content:center}\n.",[1],"share-card-menu .",[1],"menu-item-text{align-items:center;border:none!important;border-radius:",[0,43],";height:",[0,88],"!important;outline:none!important;overflow:hidden;width:",[0,320],"!important}\n.",[1],"share-card-menu .",[1],"menu-share::after{border:none!important;content:\x22\x22;display:none!important;outline:none!important}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/market/web/signin-popup.wxss'))__COMMON_STYLESHEETS__['./pages/market/web/signin-popup.wxss']=[".",[1],"signin-popup-webview{background:rgba(0,0,0,.7);height:100vh;left:0;position:fixed;top:0;width:100vw;z-index:100000000000000}\n.",[1],"legao-popup-webview .",[1],"signin-close-img{height:",[0,27],";width:",[0,27],"}\n.",[1],"legao-popup-webview .",[1],"signin-share-card-menu-panel{background:#f5f5f5;font-size:",[0,32],"}\n.",[1],"signin-share-layout-mask{bottom:0;height:100vh;left:0;position:absolute;width:100vw}\n.",[1],"signin-share-layout{border-radius:",[0,24]," ",[0,24]," 0 0;color:#333;font-size:",[0,28],";height:100vh;left:0;margin:auto;overflow:hidden;padding:",[0,0]," 0 ",[0,70],";position:fixed;right:0;text-align:center;top:0;z-index:1100}\n.",[1],"signin-close-webview-popup{display:inline-flex;height:",[0,52],";position:absolute;right:",[0,8],";top:",[0,8],";width:",[0,52],";z-index:99}\n.",[1],"signin-share-card{border-radius:",[0,32],";bottom:",[0,460],"}\n.",[1],"signin-share-card,.",[1],"signin-share-card-top{left:0;margin:auto;max-width:",[0,630],";overflow:hidden;position:absolute;right:0;width:",[0,630],"}\n.",[1],"signin-share-card-top{border-radius:",[0,2],"!important;top:",[0,20],"}\n.",[1],"signin-share-card-top-img{display:flex;justify-content:center;max-height:",[0,1070],";object-fit:contain;width:auto}\n.",[1],"signin-share-card-menu-panel{background-color:#fff;border-radius:",[0,16]," ",[0,16]," 0 0;bottom:0;margin:auto;padding-bottom:",[0,95],";position:absolute}\n.",[1],"signin-share-card-menu{align-items:center;box-sizing:border-box;display:flex;height:",[0,200],";justify-content:center;margin:0 auto;width:",[0,750],"}\n.",[1],"signin-share-card-title{color:#111;font-family:PingFangSC-Regular;font-size:",[0,32],";padding:",[0,20]," 0}\n.",[1],"legao-popup-webview .",[1],"signin-share-card-title{color:#555;transform:translateX(",[0,12],")}\n.",[1],"legao-popup-webview .",[1],"share-card{max-height:",[0,1110],";overflow:hidden;overflow-y:scroll}\n.",[1],"legao-popup-webview .",[1],"share-card-withcoupon{max-height:",[0,890],"}\n.",[1],"legao-popup-webview .",[1],"share-card .",[1],"img{display:flex}\n.",[1],"signin-share-card-menu .",[1],"signin-menu-item{align-items:center;background:transparent!important;border:none;display:flex;justify-content:center;margin:0;outline:none;padding:0;padding-bottom:",[0,2],"!important}\n.",[1],"signin-share-card-menu .",[1],"signin-menu-item:nth-child(1){margin-right:",[0,160],"}\n.",[1],"legao-popup-webview .",[1],"signin-share-card-menu .",[1],"signin-menu-item:nth-child(1){margin-right:",[0,0],"}\n.",[1],"legao-popup-webview .",[1],"signin-share-card-menu .",[1],"signin-menu-item:nth-child(2){margin-left:",[0,110],";margin-right:",[0,110],"}\n.",[1],"legao-popup-webview-withcoupon .",[1],"signin-share-card-menu .",[1],"signin-menu-item:nth-child(2){margin-left:",[0,142],";margin-right:",[0,142],"}\n.",[1],"legao-popup-webview-withpyq .",[1],"signin-share-card-menu .",[1],"signin-menu-item{margin-left:",[0,90],"!important;margin-right:",[0,90],"!important}\n.",[1],"legao-popup-webview-withpyq .",[1],"share-card-hidden{display:none;opacity:0}\n.",[1],"legao-popup-webview .",[1],"signin-share-coupon-title{color:#555;font-size:",[0,30],";font-weight:400;letter-spacing:0;padding-left:",[0,68],";text-align:left}\n.",[1],"legao-popup-webview .",[1],"signin-share-coupon-img{display:flex;height:",[0,164],";margin:",[0,10]," auto;width:",[0,640],"}\n.",[1],"legao-popup-webview-withcoupon .",[1],"signin-share-card-menu-panel{height:",[0,492],"}\n.",[1],"legao-popup-webview-withcoupon .",[1],"signin-share-card-menu{height:",[0,180],"}\n.",[1],"signin-share-card-menu .",[1],"signin-menu-item-icon{background:transparent!important;border:none!important;border-radius:50%;height:",[0,86],"!important;margin:0 auto;outline:none!important;width:",[0,86],"!important}\n.",[1],"signin-share-card-menu .",[1],"signin-menu-share::after{border:none!important;content:\x22\x22;display:none!important;outline:none!important}\n.",[1],"signin-menu-item-text{color:#111;display:inline-flex;font-family:PingFangSC-Regular;font-size:",[0,24],";height:",[0,28],";margin-bottom:",[0,2],";margin-top:",[0,14],";padding-bottom:",[0,2],"}\n.",[1],"legao-popup-webview .",[1],"signin-menu-item-text{color:#555}\n.",[1],"signin-reset-button{align-items:center;background:#fff;border:none;display:flex;flex-direction:column;font-size:inherit;justify-content:center;line-height:inherit;margin:0;padding:0}\n.",[1],"signin-reset-button:after{display:none}\n.",[1],"signin-close{height:",[0,84],";left:0;position:absolute;top:0;width:",[0,84],";z-index:100}\n.",[1],"signin-close-img{height:",[0,24],";padding:",[0,30],";width:",[0,24],"}\n",];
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
setCssToHead([])();setCssToHead([],undefined,{path:"./pages/market/web/app.wxss"})();;__wxAppCode__['pages/market/web/webviewTemplate.wxss'] = setCssToHead([],undefined,{path:"./pages/market/web/webviewTemplate.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/market/web/');$gwx27_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/web/cwebview.wxml'] = [$gwx27_XC_0, './pages/market/web/cwebview.wxml'];else __wxAppCode__['pages/market/web/cwebview.wxml'] = $gwx27_XC_0( './pages/market/web/cwebview.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/market/web/cwebview.wxss'] = setCssToHead([[2,"./pages/market/web/index.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/market/web/cwebview.wxss:1:142)",{path:"./pages/market/web/cwebview.wxss"});
}$gwx27_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[7],[3,'url']])
Z([3,'onWebMessage'])
Z(z[0])
Z([3,'wx_unlimit_qrcode_wrap'])
Z([3,'widthFix'])
Z([3,'https://images4.c-ctrip.com/img3/marketing/2017/08/wx_marathon/user_photo03.png'])
Z([3,'loading_tips'])
Z([3,'精彩内容加载中'])
Z([3,'ani_dot'])
Z([3,'...'])
Z([[7],[3,'maskType']])
Z([3,'button'])
Z([3,'popup-cover'])
Z([3,'handleCloseShare'])
Z([3,'popup-mask'])
Z([[2,'>'],[[7],[3,'maskType']],[1,0]])
Z([[2,'=='],[[7],[3,'maskType']],[1,1]])
Z([3,'doNothing'])
Z([3,'share-bg'])
Z([3,'popop_title'])
Z([a,[[2,'||'],[[7],[3,'pageBottomShareTitle']],[1,'请选择分享方式']]])
Z(z[13])
Z([3,'close'])
Z([3,'close-img'])
Z([3,'https://pages.ctrip.com/hotel_h5/wechat/duanwu/dw-close2.png'])
Z([[2,'=='],[[7],[3,'pageBottomShareType']],[1,'A']])
Z([3,'share-wechat'])
Z([3,'padding:0;'])
Z([3,'item reset-button'])
Z([3,'share'])
Z([3,'img share_button'])
Z([3,'https://pages.c-ctrip.com/market/components/static/icon-weixin.png'])
Z([3,'发送到好友'])
Z([[2,'=='],[[7],[3,'pageBottomShareType']],[1,'B']])
Z(z[26])
Z([3,'openPoster'])
Z([3,'item'])
Z([1,11])
Z(z[27])
Z([3,'img share_poster'])
Z([3,'https://pages.c-ctrip.com/market/components/static/icon-friend.png'])
Z([3,'分享到朋友圈'])
Z([[2,'=='],[[7],[3,'pageBottomShareType']],[1,'C']])
Z(z[26])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z([[2,'=='],[[7],[3,'maskType']],[1,2]])
Z([3,'qq-share'])
Z([3,'qq-share-image'])
Z([3,'https://images3.c-ctrip.com/marketing/task_components/static/arraw.png'])
Z([3,'qq-share-text1'])
Z([3,'发送给QQ好友'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'pageScene']],[1,1069]],[[7],[3,'url']]],[[2,'!='],[[6],[[7],[3,'pageOptions']],[3,'isbackapp']],[1,0]]])
Z(z[11])
Z([3,'tools_popup_layout'])
Z([3,'tools_box_mask'])
Z([1,true])
Z([3,'tools_box_bg'])
Z(z[0])
Z([3,'launchAppError'])
Z([3,'mkt_bar_backapp'])
Z([3,'launchApp'])
Z([3,'returnapp_img'])
Z([[2,'||'],[[6],[[7],[3,'pageOptions']],[3,'iconBackAppImage']],[1,'https://images3.c-ctrip.com/marketing/2023/02/tencent/icon_returnapp_bar.png']])
Z(z[65])
Z(z[65])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'webviewSharePopup']],[[6],[[7],[3,'webviewSharePopup']],[3,'show']]],[[2,'=='],[[6],[[7],[3,'webviewSharePopup']],[3,'type']],[1,'2']]])
Z(z[11])
Z([3,'closeWebviewSharePopup'])
Z([3,'signin-popup-webview'])
Z([3,'signin-share-layout'])
Z([[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'autoHeight']])
Z([3,'signin-share-card-top'])
Z([a,[3,'width: '],[[7],[3,'webviewCustomPopupWidth']],[3,'px;']])
Z(z[77])
Z([3,'signin-share-card-top-img'])
Z([[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'savePoster']])
Z([3,'signin-share-card'])
Z(z[77])
Z([3,''])
Z(z[85])
Z([3,'signin-share-card-menu-panel'])
Z(z[77])
Z([3,'signin-close'])
Z([3,'signin-close-img'])
Z(z[24])
Z(z[17])
Z([3,'signin-share-card-title'])
Z([3,'分享至'])
Z([3,'signin-share-card-menu'])
Z([3,'signin-menu-item signin-menu-share signin-reset-button'])
Z([[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'shareCardImg']])
Z([[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'shareCardTitle']])
Z([[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'shareCardUrl']])
Z(z[29])
Z([3,'signin-menu-item-icon'])
Z([3,'https://images3.c-ctrip.com/train/activity/20230425-ctrip-special-forces-travel-activity/icon-wechat.png'])
Z([3,'signin-menu-item-text'])
Z([3,'微信'])
Z([3,'webviewSavePoster'])
Z([3,'signin-menu-item menu-save signin-reset-button'])
Z(z[104])
Z([3,'https://images3.c-ctrip.com/train/activity/20230425-ctrip-special-forces-travel-activity/icon-download.png'])
Z(z[106])
Z([3,'保存到相册'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'webviewSharePopup']],[[6],[[7],[3,'webviewSharePopup']],[3,'show']]],[[2,'=='],[[6],[[7],[3,'webviewSharePopup']],[3,'type']],[1,'1']]])
Z([3,'popup-webview'])
Z(z[17])
Z([3,'share-layout-mask'])
Z(z[77])
Z([3,'close-webview-popup'])
Z([3,'width'])
Z([3,'https://images3.c-ctrip.com/marketing/2023/04/tencentwxq/main/icon_close.png'])
Z([3,'share-layout'])
Z(z[77])
Z([3,'share-card'])
Z(z[77])
Z(z[23])
Z(z[120])
Z(z[85])
Z([[2,'?:'],[[7],[3,'webviewSharePopupPicMask']],[1,true],[1,false]])
Z([3,'share-card-menu-mask'])
Z([3,'share-card-menu'])
Z([3,'menu-item menu-share'])
Z(z[100])
Z(z[101])
Z(z[102])
Z(z[29])
Z([3,'menu-item-text'])
Z([[2,'||'],[[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'shareButtonImg']],[1,'https://dimg04.c-ctrip.com/images/0zg1n12000d5guyly64D8.png']])
Z(z[108])
Z([3,'menu-item menu-save'])
Z(z[137])
Z([[2,'||'],[[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'savePosterButtonImg']],[1,'https://dimg04.c-ctrip.com/images/0zg1o12000d5gvjviEFF2.png']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'webviewSharePopup']],[[6],[[7],[3,'webviewSharePopup']],[3,'show']]],[[2,'=='],[[6],[[7],[3,'webviewSharePopup']],[3,'type']],[1,'3']]])
Z(z[11])
Z([a,[3,'signin-popup-webview legao-popup-webview '],[[2,'?:'],[[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'shareCoupon']],[1,'legao-popup-webview-withcoupon'],[1,'']],[3,' '],[[2,'?:'],[[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'hiddenPyqPoster']],[1,'legao-popup-webview-withpyq'],[1,'']]])
Z(z[79])
Z([a,[3,'share-card '],[[2,'?:'],[[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'shareCoupon']],[1,'share-card-withcoupon'],[1,'']],z[145][3],[[2,'?:'],[[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'hiddenPyqPoster']],[1,'share-card-hidden'],[1,'']]])
Z([3,'img'])
Z(z[120])
Z(z[85])
Z(z[90])
Z(z[77])
Z(z[92])
Z(z[93])
Z([3,'https://images3.c-ctrip.com/marketing/2025/06/signin/close.png'])
Z(z[17])
Z(z[96])
Z(z[97])
Z(z[98])
Z(z[99])
Z(z[100])
Z(z[101])
Z(z[102])
Z(z[29])
Z(z[104])
Z([3,'https://images3.c-ctrip.com/marketing/2025/06/signin/menu_wechat.png'])
Z(z[106])
Z([3,'发送给好友'])
Z([[2,'!'],[[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'hiddenPyqPoster']]])
Z(z[108])
Z(z[109])
Z(z[104])
Z([3,'https://images3.c-ctrip.com/marketing/2025/06/signin/menu_pyq.png'])
Z(z[106])
Z(z[41])
Z([3,'webviewCopyLink'])
Z(z[109])
Z(z[104])
Z([3,'https://images3.c-ctrip.com/marketing/2025/06/signin/menu_copy.png'])
Z(z[106])
Z([3,'复制链接'])
Z([[6],[[6],[[7],[3,'webviewSharePopup']],[3,'content']],[3,'shareCoupon']])
Z([3,'signin-share-coupon-title'])
Z([3,'分享可得'])
Z(z[182])
Z([3,'signin-share-coupon-img'])
Z(z[182])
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
var bO=_mz(z,'web-view',['bindmessage',1,'src',1],[],e,s,gg)
_(cI,bO)
}
else{cI.wxVkey=2
var oP=_n('view')
_rz(z,oP,'class',3,e,s,gg)
var xQ=_mz(z,'image',['mode',4,'src',1],[],e,s,gg)
_(oP,xQ)
var oR=_n('view')
_rz(z,oR,'class',6,e,s,gg)
var fS=_n('text')
var cT=_oz(z,7,e,s,gg)
_(fS,cT)
_(oR,fS)
var hU=_n('text')
_rz(z,hU,'class',8,e,s,gg)
var oV=_oz(z,9,e,s,gg)
_(hU,oV)
_(oR,hU)
_(oP,oR)
_(cI,oP)
}
var oJ=_v()
_(r,oJ)
if(_oz(z,10,e,s,gg)){oJ.wxVkey=1
var cW=_mz(z,'cover-view',['ariaRole',11,'class',1],[],e,s,gg)
var oX=_mz(z,'cover-view',['catchtap',13,'class',1,'show',2],[],e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,16,e,s,gg)){lY.wxVkey=1
var t1=_mz(z,'cover-view',['catchtap',17,'class',1],[],e,s,gg)
var x5=_n('cover-view')
_rz(z,x5,'class',19,e,s,gg)
var o6=_oz(z,20,e,s,gg)
_(x5,o6)
_(t1,x5)
var f7=_mz(z,'cover-view',['bindtap',21,'class',1],[],e,s,gg)
var c8=_mz(z,'cover-image',['class',23,'src',1],[],e,s,gg)
_(f7,c8)
_(t1,f7)
var e2=_v()
_(t1,e2)
if(_oz(z,25,e,s,gg)){e2.wxVkey=1
var h9=_mz(z,'cover-view',['class',26,'style',1],[],e,s,gg)
var o0=_mz(z,'button',['class',28,'openType',1],[],e,s,gg)
var cAB=_mz(z,'cover-image',['class',30,'src',1],[],e,s,gg)
_(o0,cAB)
var oBB=_n('cover-view')
var lCB=_oz(z,32,e,s,gg)
_(oBB,lCB)
_(o0,oBB)
_(h9,o0)
_(e2,h9)
}
var b3=_v()
_(t1,b3)
if(_oz(z,33,e,s,gg)){b3.wxVkey=1
var aDB=_n('cover-view')
_rz(z,aDB,'class',34,e,s,gg)
var tEB=_mz(z,'cover-view',['bindtap',35,'class',1,'data-status',2,'style',3],[],e,s,gg)
var eFB=_mz(z,'cover-image',['class',39,'src',1],[],e,s,gg)
_(tEB,eFB)
var bGB=_n('cover-view')
var oHB=_oz(z,41,e,s,gg)
_(bGB,oHB)
_(tEB,bGB)
_(aDB,tEB)
_(b3,aDB)
}
var o4=_v()
_(t1,o4)
if(_oz(z,42,e,s,gg)){o4.wxVkey=1
var xIB=_n('cover-view')
_rz(z,xIB,'class',43,e,s,gg)
var oJB=_mz(z,'cover-view',['bindtap',44,'class',1,'data-status',2],[],e,s,gg)
var fKB=_mz(z,'cover-image',['class',47,'src',1],[],e,s,gg)
_(oJB,fKB)
var cLB=_n('cover-view')
var hMB=_oz(z,49,e,s,gg)
_(cLB,hMB)
_(oJB,cLB)
_(xIB,oJB)
var oNB=_mz(z,'button',['class',50,'openType',1],[],e,s,gg)
var cOB=_mz(z,'cover-image',['class',52,'src',1],[],e,s,gg)
_(oNB,cOB)
var oPB=_n('cover-view')
var lQB=_oz(z,54,e,s,gg)
_(oPB,lQB)
_(oNB,oPB)
_(xIB,oNB)
_(o4,xIB)
}
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
_(lY,t1)
}
var aZ=_v()
_(oX,aZ)
if(_oz(z,55,e,s,gg)){aZ.wxVkey=1
var aRB=_n('cover-view')
_rz(z,aRB,'class',56,e,s,gg)
var tSB=_mz(z,'cover-image',['class',57,'src',1],[],e,s,gg)
_(aRB,tSB)
var eTB=_n('cover-view')
_rz(z,eTB,'class',59,e,s,gg)
var bUB=_oz(z,60,e,s,gg)
_(eTB,bUB)
_(aRB,eTB)
_(aZ,aRB)
}
lY.wxXCkey=1
aZ.wxXCkey=1
_(cW,oX)
_(oJ,cW)
}
var lK=_v()
_(r,lK)
if(_oz(z,61,e,s,gg)){lK.wxVkey=1
var oVB=_mz(z,'cover-view',['ariaRole',62,'class',1],[],e,s,gg)
var xWB=_mz(z,'cover-view',['class',64,'show',1],[],e,s,gg)
var oXB=_n('cover-view')
_rz(z,oXB,'class',66,e,s,gg)
var fYB=_mz(z,'button',['appParameter',67,'binderror',1,'class',2,'openType',3],[],e,s,gg)
var cZB=_mz(z,'cover-image',['class',71,'src',1],[],e,s,gg)
_(fYB,cZB)
_(oXB,fYB)
_(xWB,oXB)
_(oVB,xWB)
_(lK,oVB)
}
var h1B=_n('collectionMiniapp')
_rz(z,h1B,'isWebview',73,e,s,gg)
_(r,h1B)
var o2B=_n('taskCountDown')
_rz(z,o2B,'isInWebView',74,e,s,gg)
_(r,o2B)
var aL=_v()
_(r,aL)
if(_oz(z,75,e,s,gg)){aL.wxVkey=1
var c3B=_mz(z,'cover-view',['ariaRole',76,'catchtap',1,'class',2],[],e,s,gg)
var o4B=_n('cover-view')
_rz(z,o4B,'class',79,e,s,gg)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,80,e,s,gg)){l5B.wxVkey=1
var a6B=_mz(z,'cover-view',['class',81,'style',1],[],e,s,gg)
var t7B=_mz(z,'cover-image',['bindtap',83,'class',1,'src',2],[],e,s,gg)
_(a6B,t7B)
_(l5B,a6B)
}
else{l5B.wxVkey=2
var e8B=_n('cover-view')
_rz(z,e8B,'class',86,e,s,gg)
var b9B=_mz(z,'cover-image',['bindtap',87,'class',1,'src',2],[],e,s,gg)
_(e8B,b9B)
_(l5B,e8B)
}
var o0B=_n('cover-view')
_rz(z,o0B,'class',90,e,s,gg)
var xAC=_mz(z,'cover-view',['bindtap',91,'class',1],[],e,s,gg)
var oBC=_mz(z,'cover-image',['class',93,'src',1],[],e,s,gg)
_(xAC,oBC)
_(o0B,xAC)
var fCC=_n('cover-view')
_rz(z,fCC,'catchtap',95,e,s,gg)
var cDC=_n('cover-view')
_rz(z,cDC,'class',96,e,s,gg)
var hEC=_oz(z,97,e,s,gg)
_(cDC,hEC)
_(fCC,cDC)
var oFC=_n('cover-view')
_rz(z,oFC,'class',98,e,s,gg)
var cGC=_mz(z,'button',['class',99,'data-share-img',1,'data-share-title',2,'data-share-url',3,'openType',4],[],e,s,gg)
var oHC=_mz(z,'cover-image',['class',104,'src',1],[],e,s,gg)
_(cGC,oHC)
var lIC=_n('cover-view')
_rz(z,lIC,'class',106,e,s,gg)
var aJC=_oz(z,107,e,s,gg)
_(lIC,aJC)
_(cGC,lIC)
_(oFC,cGC)
var tKC=_mz(z,'button',['bindtap',108,'class',1],[],e,s,gg)
var eLC=_mz(z,'cover-image',['class',110,'src',1],[],e,s,gg)
_(tKC,eLC)
var bMC=_n('cover-view')
_rz(z,bMC,'class',112,e,s,gg)
var oNC=_oz(z,113,e,s,gg)
_(bMC,oNC)
_(tKC,bMC)
_(oFC,tKC)
_(fCC,oFC)
_(o0B,fCC)
_(o4B,o0B)
l5B.wxXCkey=1
_(c3B,o4B)
_(aL,c3B)
}
var tM=_v()
_(r,tM)
if(_oz(z,114,e,s,gg)){tM.wxVkey=1
var xOC=_n('cover-view')
_rz(z,xOC,'class',115,e,s,gg)
var oPC=_mz(z,'cover-view',['catchtap',116,'class',1],[],e,s,gg)
_(xOC,oPC)
var fQC=_mz(z,'cover-image',['bindtap',118,'class',1,'mode',2,'src',3],[],e,s,gg)
_(xOC,fQC)
var cRC=_n('cover-view')
_rz(z,cRC,'class',122,e,s,gg)
var oTC=_mz(z,'cover-view',['bindtap',123,'class',1],[],e,s,gg)
var cUC=_mz(z,'cover-image',['bindtap',125,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oTC,cUC)
_(cRC,oTC)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,129,e,s,gg)){hSC.wxVkey=1
var oVC=_n('cover-view')
_rz(z,oVC,'class',130,e,s,gg)
_(hSC,oVC)
}
var lWC=_n('cover-view')
_rz(z,lWC,'class',131,e,s,gg)
var aXC=_mz(z,'button',['class',132,'data-share-img',1,'data-share-title',2,'data-share-url',3,'openType',4],[],e,s,gg)
var tYC=_mz(z,'cover-image',['class',137,'src',1],[],e,s,gg)
_(aXC,tYC)
_(lWC,aXC)
var eZC=_mz(z,'button',['bindtap',139,'class',1],[],e,s,gg)
var b1C=_mz(z,'cover-image',['class',141,'src',1],[],e,s,gg)
_(eZC,b1C)
_(lWC,eZC)
_(cRC,lWC)
hSC.wxXCkey=1
_(xOC,cRC)
_(tM,xOC)
}
var eN=_v()
_(r,eN)
if(_oz(z,143,e,s,gg)){eN.wxVkey=1
var o2C=_mz(z,'cover-view',['ariaRole',144,'class',1],[],e,s,gg)
var x3C=_n('cover-view')
_rz(z,x3C,'class',146,e,s,gg)
var o4C=_n('cover-view')
_rz(z,o4C,'class',147,e,s,gg)
var f5C=_mz(z,'cover-image',['class',148,'mode',1,'src',2],[],e,s,gg)
_(o4C,f5C)
_(x3C,o4C)
var c6C=_n('cover-view')
_rz(z,c6C,'class',151,e,s,gg)
var h7C=_mz(z,'cover-view',['bindtap',152,'class',1],[],e,s,gg)
var o8C=_mz(z,'cover-image',['class',154,'src',1],[],e,s,gg)
_(h7C,o8C)
_(c6C,h7C)
var c9C=_n('cover-view')
_rz(z,c9C,'catchtap',156,e,s,gg)
var aBD=_n('cover-view')
_rz(z,aBD,'class',157,e,s,gg)
var tCD=_oz(z,158,e,s,gg)
_(aBD,tCD)
_(c9C,aBD)
var eDD=_n('cover-view')
_rz(z,eDD,'class',159,e,s,gg)
var oFD=_mz(z,'button',['class',160,'data-share-img',1,'data-share-title',2,'data-share-url',3,'openType',4],[],e,s,gg)
var xGD=_mz(z,'cover-image',['class',165,'src',1],[],e,s,gg)
_(oFD,xGD)
var oHD=_n('cover-view')
_rz(z,oHD,'class',167,e,s,gg)
var fID=_oz(z,168,e,s,gg)
_(oHD,fID)
_(oFD,oHD)
_(eDD,oFD)
var bED=_v()
_(eDD,bED)
if(_oz(z,169,e,s,gg)){bED.wxVkey=1
var cJD=_mz(z,'button',['bindtap',170,'class',1],[],e,s,gg)
var hKD=_mz(z,'cover-image',['class',172,'src',1],[],e,s,gg)
_(cJD,hKD)
var oLD=_n('cover-view')
_rz(z,oLD,'class',174,e,s,gg)
var cMD=_oz(z,175,e,s,gg)
_(oLD,cMD)
_(cJD,oLD)
_(bED,cJD)
}
var oND=_mz(z,'button',['bindtap',176,'class',1],[],e,s,gg)
var lOD=_mz(z,'cover-image',['class',178,'src',1],[],e,s,gg)
_(oND,lOD)
var aPD=_n('cover-view')
_rz(z,aPD,'class',180,e,s,gg)
var tQD=_oz(z,181,e,s,gg)
_(aPD,tQD)
_(oND,aPD)
_(eDD,oND)
bED.wxXCkey=1
_(c9C,eDD)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,182,e,s,gg)){o0C.wxVkey=1
var eRD=_n('cover-view')
_rz(z,eRD,'class',183,e,s,gg)
var bSD=_oz(z,184,e,s,gg)
_(eRD,bSD)
_(o0C,eRD)
}
var lAD=_v()
_(c9C,lAD)
if(_oz(z,185,e,s,gg)){lAD.wxVkey=1
var oTD=_mz(z,'cover-image',['class',186,'src',1],[],e,s,gg)
_(lAD,oTD)
}
o0C.wxXCkey=1
lAD.wxXCkey=1
_(c6C,c9C)
_(x3C,c6C)
_(o2C,x3C)
_(eN,o2C)
}
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/web/index.wxml'] = [$gwx27_XC_1, './pages/market/web/index.wxml'];else __wxAppCode__['pages/market/web/index.wxml'] = $gwx27_XC_1( './pages/market/web/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/market/web/index.wxss'] = setCssToHead([[2,"./pages/market/web/index.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/market/web/index.wxss:1:142)",{path:"./pages/market/web/index.wxss"});
}$gwx27_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([3,'wx_unlimit_qrcode_wrap'])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_2=true;
var x=['./pages/market/web/midpage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_2_1()
var oVD=_n('view')
_rz(z,oVD,'class',0,e,s,gg)
_(r,oVD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/web/midpage.wxml'] = [$gwx27_XC_2, './pages/market/web/midpage.wxml'];else __wxAppCode__['pages/market/web/midpage.wxml'] = $gwx27_XC_2( './pages/market/web/midpage.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/market/web/midpage.wxss'] = setCssToHead([[2,"./pages/market/web/index.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/market/web/midpage.wxss:1:142)",{path:"./pages/market/web/midpage.wxss"});
}$gwx27_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var cXD=e_[x[0]].i
_ai(cXD,x[1],e_,x[0],1,1)
var hYD=_v()
_(r,hYD)
var oZD=_oz(z,1,e,s,gg)
var c1D=_gd(x[0],oZD,e_,d_)
if(c1D){
var o2D=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
hYD.wxXCkey=3
c1D(o2D,o2D,hYD,gg)
gg.f=cur_globalf
}
else _w(oZD,x[0],2,14)
cXD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/web/mwebview.wxml'] = [$gwx27_XC_3, './pages/market/web/mwebview.wxml'];else __wxAppCode__['pages/market/web/mwebview.wxml'] = $gwx27_XC_3( './pages/market/web/mwebview.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/market/web/mwebview.wxss'] = setCssToHead([[2,"./pages/market/web/index.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/market/web/mwebview.wxss:1:142)",{path:"./pages/market/web/mwebview.wxss"});
}$gwx27_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var a4D=e_[x[0]].i
_ai(a4D,x[1],e_,x[0],1,1)
var t5D=_v()
_(r,t5D)
var e6D=_oz(z,1,e,s,gg)
var b7D=_gd(x[0],e6D,e_,d_)
if(b7D){
var o8D=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
t5D.wxXCkey=3
b7D(o8D,o8D,t5D,gg)
gg.f=cur_globalf
}
else _w(e6D,x[0],2,14)
a4D.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/web/webview.wxml'] = [$gwx27_XC_4, './pages/market/web/webview.wxml'];else __wxAppCode__['pages/market/web/webview.wxml'] = $gwx27_XC_4( './pages/market/web/webview.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/market/web/webview.wxss'] = setCssToHead([[2,"./pages/market/web/index.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/market/web/webview.wxss:1:142)",{path:"./pages/market/web/webview.wxss"});
}